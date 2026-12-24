import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = pathToFileURL(repoRoot + '/').href;
const mem = {};
globalThis.localStorage = {
  getItem: k => (k in mem ? mem[k] : null),
  setItem: (k, v) => { mem[k] = String(v); },
  removeItem: k => { delete mem[k]; }
};
globalThis.window = { scrollTo: () => {} };

const judge = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/core/judge.js');
const { store } = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/core/store.js');

function balanced(s) {
  // Remove escaped dollars then check $$ and single $ pairing
  const t = String(s).replace(/\\\$/g, '');
  let i = 0, disp = 0, inline = 0;
  while (i < t.length) {
    if (t[i] === '$' && t[i + 1] === '$') { disp++; i += 2; }
    else if (t[i] === '$') { inline++; i++; }
    else i++;
  }
  return disp % 2 === 0 && inline % 2 === 0;
}

async function validateMath(label, base) {
  const sets = (await import(root + base + 'data/sets.js')).default;
  const ids = new Set();
  const all = [];
  let total = 0, sumScore = 0;
  for (const s of sets) {
    assert.ok(s.id && s.name && Array.isArray(s.questions), label + ' set fields');
    for (const q of s.questions) {
      total++;
      assert.ok(q.id && !ids.has(q.id), label + ' duplicate/missing id ' + q.id);
      ids.add(q.id);
      all.push(q);
      assert.ok(['calc', 'choice'].includes(q.type), label + ' practice type ' + q.id);
      assert.ok(q.auto === undefined, label + ' practice auto ' + q.id);
      assert.ok(Number.isFinite(q.score) && q.score > 0, label + ' score ' + q.id);
      sumScore += q.score;
      assert.ok(Array.isArray(q.point) && q.point.length >= 2, label + ' point ' + q.id);
      assert.ok(q.point.every(x => typeof x === 'string' && x.trim()), label + ' point string ' + q.id);
      assert.ok(typeof q.q === 'string' && q.q.trim(), label + ' q ' + q.id);
      assert.ok(typeof q.exp === 'string', label + ' exp ' + q.id);
      if (q.type === 'tf') {
        assert.equal(typeof q.ans, 'boolean', label + ' tf ans ' + q.id);
      } else if (q.type === 'fill') {
        const list = Array.isArray(q.ans) ? q.ans : [q.ans];
        assert.ok(list.length > 0 && list.every(a => typeof a === 'string' && a.trim()), label + ' fill ans ' + q.id);
        assert.ok(list.every(a => judge.normAns(a).trim()), label + ' empty normAns fill ' + q.id);
        assert.ok(q.opts === undefined, label + ' fill opts ' + q.id);
      } else {
        assert.ok(typeof q.ans === 'string' && q.ans.trim(), label + ' ans ' + q.id);
      }
      if (q.type === 'choice') {
        assert.ok(Array.isArray(q.opts) && q.opts.length >= 2, label + ' opts ' + q.id);
        assert.ok(q.opts.every(o => typeof o === 'string' && o.trim() && judge.normAns(o).trim()), label + ' opt text ' + q.id);
        assert.ok('ABCD'.slice(0, q.opts.length).includes(q.ans) && q.ans.length === 1, label + ' choice ans range ' + q.id);
        const seen = new Set(q.opts.map(o => judge.normAns(o)));
        assert.equal(seen.size, q.opts.length, label + ' duplicate choice opts ' + q.id);
      }
      if (q.type === 'calc') {
        assert.ok(Array.isArray(q.rubric) && q.rubric.length > 0, label + ' rubric ' + q.id);
        const rs = q.rubric.reduce((a, r) => a + Number(r.score || 0), 0);
        assert.equal(rs, q.score, label + ' rubric sum ' + q.id + ' ' + rs + '!=' + q.score);
        for (const r of q.rubric) assert.ok(balanced(r.text), label + ' rubric $ ' + q.id);
      }
      for (const field of ['q', 'exp']) {
        assert.ok(balanced(q[field]), label + ' $ unbalanced ' + q.id + ' ' + field);
      }
      if (typeof q.ans === 'string') assert.ok(balanced(q.ans), label + ' $ unbalanced ' + q.id + ' ans');
      if (Array.isArray(q.ans)) for (const a of q.ans) assert.ok(balanced(a), label + ' $ unbalanced ' + q.id + ' ans');
      for (const o of q.opts || []) assert.ok(balanced(o), label + ' opt $ ' + q.id);
    }
  }
  console.log(label, 'practice', sets.length, 'questions', total, 'score', sumScore, 'OK');
  return { total, sumScore, all };
}

async function validateExamBank(label, base, practice) {
  const sets = (await import(root + base + 'data/obj/sets.js')).default;
  const byId = new Map(practice.all.map(q => [q.id, q]));
  const ids = new Set();
  const all = [];
  let total = 0, sumScore = 0;
  for (const s of sets) {
    assert.ok(s.id && s.name && Array.isArray(s.questions), label + ' exam set fields');
    for (const q of s.questions) {
      total++;
      assert.ok(q.id && !ids.has(q.id) && !byId.has(q.id), label + ' exam id collision ' + q.id);
      ids.add(q.id);
      all.push(q);
      assert.ok(['choice', 'fill', 'tf'].includes(q.type), label + ' exam type ' + q.id);
      assert.ok(Number.isFinite(q.score) && q.score > 0, label + ' exam score ' + q.id);
      sumScore += q.score;
      assert.ok(Array.isArray(q.point) && q.point.length === 2, label + ' exam point ' + q.id);
      assert.ok(typeof q.q === 'string' && q.q.trim() && balanced(q.q), label + ' exam q ' + q.id);
      assert.ok(typeof q.exp === 'string' && balanced(q.exp), label + ' exam exp ' + q.id);
      if (q.type === 'tf') assert.equal(typeof q.ans, 'boolean', label + ' exam tf ans ' + q.id);
      else if (q.type === 'fill') {
        assert.ok(typeof q.ans === 'string' && q.ans.trim() && judge.normAns(q.ans).trim(), label + ' exam fill ans ' + q.id);
        assert.ok(q.opts === undefined, label + ' exam fill opts ' + q.id);
      } else {
        assert.ok(Array.isArray(q.opts) && q.opts.length >= 2, label + ' exam opts ' + q.id);
        assert.ok('ABCD'.slice(0, q.opts.length).includes(q.ans) && q.ans.length === 1, label + ' exam choice ans ' + q.id);
        assert.equal(new Set(q.opts.map(o => judge.normAns(o))).size, q.opts.length, label + ' exam duplicate opts ' + q.id);
      }
      if (q.src) {
        const src = byId.get(q.src);
        assert.ok(src, label + ' exam src missing ' + q.id);
        assert.ok(q.id.startsWith('o-'), label + ' exam id prefix ' + q.id);
        assert.deepEqual(q.point, src.point, label + ' exam point matches src ' + q.id);
      } else {
        assert.ok(/^ex-xd-\d+$/.test(q.id), label + ' exam standalone id ' + q.id);
      }
    }
  }
  console.log(label, 'exam bank', sets.length, 'questions', total, 'score', sumScore, 'OK');
  return { total, sumScore, all };
}

const g = await validateMath('gaoshu', '高等数学（上）/1267816/高等数学习题网站/web/assets/js/');
const x = await validateMath('xiandai', '线性代数/1267816/线性代数习题网站/web/assets/js/');
const ge = await validateExamBank('gaoshu', '高等数学（上）/1267816/高等数学习题网站/web/assets/js/', g);
const xe = await validateExamBank('xiandai', '线性代数/1267816/线性代数习题网站/web/assets/js/', x);
assert.equal(g.total, 566); assert.equal(g.sumScore, 4310);
assert.equal(x.total, 148); assert.equal(x.sumScore, 1187);
assert.equal(ge.total, 729); assert.equal(ge.sumScore, 1486);
assert.equal(xe.total, 187); assert.equal(xe.sumScore, 553);
assert.equal(new Set(g.all.map(q => q.point[1])).size, 28, 'gaoshu core 考点 count');
assert.equal(new Set(x.all.map(q => q.point[1])).size, 17, 'xiandai core 考点 count');
assert.equal(new Set(ge.all.map(q => q.point[1])).size, 27, 'gaoshu exam 考点 count');
assert.equal(new Set(xe.all.map(q => q.point[1])).size, 17, 'xiandai exam 考点 count');
const gSplits = ge.all.filter(q => /-s\d+$/.test(q.id));
const xSplits = xe.all.filter(q => /-s\d+$/.test(q.id));
assert.ok(gSplits.length >= 500 && xSplits.length >= 50, 'multi-subquestion split coverage');
for (const q of [...gSplits, ...xSplits]) {
  assert.ok(q.src && ['choice', 'fill', 'tf'].includes(q.type), 'split subquestion fields ' + q.id);
  assert.ok(q.q.includes(q.type === 'choice' ? '（　）' : q.type === 'tf' ? '判断对错' : '______'), 'split subquestion marker ' + q.id);
}

// C bank
const S1 = (await import(root + 'C语言/woteteow/期末刷题网站/quiz/assets/js/data/set1.js')).default;
const S2 = (await import(root + 'C语言/woteteow/期末刷题网站/quiz/assets/js/data/set2.js')).default;
const S3 = (await import(root + 'C语言/woteteow/期末刷题网站/quiz/assets/js/data/set3.js')).default;
const cIds = new Set();
let cTotal = 0;
for (const arr of [S1, S2, S3]) for (const q of arr) {
  cTotal++;
  assert.ok(q.id && !cIds.has(q.id), 'C duplicate id ' + q.id);
  cIds.add(q.id);
  assert.ok(Array.isArray(q.point) && q.point.length >= 2, 'C point ' + q.id);
  assert.ok(q.q && q.exp, 'C fields ' + q.id);
  if (q.type === 'codefill') assert.ok(Array.isArray(q.blanks) && q.blanks.length > 0, 'C blanks ' + q.id);
  else assert.ok(q.ans != null, 'C ans ' + q.id);
}
assert.equal(cTotal, 150);
console.log('C bank questions', cTotal, 'OK');

// Scoring / judgment
assert.equal(judge.isRight({ type: 'choice', ans: 'B' }, 'B'), true);
assert.equal(judge.isRight({ type: 'choice', ans: 'B' }, 'A'), false);
for (const [std, input] of [
  [String.raw`$\dfrac{3}{4}$`, '3/4'],
  [String.raw`$\dfrac{\pi}{2}$`, 'π/2'],
  [String.raw`$\sqrt{1-x^2}$`, '√(1-x^2)'],
  [String.raw`$\mathrm{e}^x$`, 'e^x'],
  [String.raw`$\begin{pmatrix}1&2\\3&4\end{pmatrix}$`, '(1,2;3,4)'],
  [String.raw`$\begin{vmatrix}1&2\\3&4\end{vmatrix}$`, '|1,2;3,4|'],
  [String.raw`$\ln|x+3|+C$`, 'ln|x+3|+C'],
  [String.raw`$\sqrt[3]{8}$`, '3√8'],
  [String.raw`$\sqrt[3]{8}$`, '8^(1/3)'],
  [String.raw`$\sqrt[3]{8}$`, '(8)^(1/3)'],
  [String.raw`$\dfrac{1}{2}$`, '0.5'],
  [String.raw`$(1,2;3,4)$`, '[1,2;3,4]'],
  [String.raw`$\log_2 8$`, 'log2(8)'],
  [String.raw`$\pm1$`, '+-1'],
  [String.raw`$\varnothing$`, '∅']
]) assert.equal(judge.isRight({ type: 'fill', ans: std }, input), true, 'fill symbol ' + input);
assert.equal(judge.isRight({ type: 'fill', ans: String.raw`$\dfrac{1}{2}$` }, '-1'), false, 'decimals only equivalent for pure rationals');
const progress = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/domain/progress.js');
assert.equal(progress.scoreOf({ score: 10 }, 'ok'), 10);
assert.equal(progress.scoreOf({ score: 10 }, 'partial'), 0, 'partial without earned score is 0');
assert.equal(progress.scoreOf({ score: 10 }, 'partial', 10, 6), 6, 'partial uses earned score');
assert.equal(progress.scoreOf({ score: 8 }, 'partial', 8, 12), 8, 'earned score clamped to full');
assert.equal(progress.scoreOf({ score: 10 }, 'no'), 0);
const rq = { score: 10, rubric: [{ score: 4 }, { score: 3 }, { score: 3 }] };
assert.equal(progress.rubricScore(rq, [true, false, false]), 4);
assert.equal(progress.rubricScore(rq, [true, true, false]), 7);
assert.equal(progress.rubricScore(rq, [true, true, true]), 10);
const rq6 = { score: 6, rubric: [{ score: 4 }, { score: 2 }] };
assert.deepEqual(progress.rubricScores(rq6, 10), [7, 3], 'exam score scales rubric items');
assert.equal(progress.rubricScore(rq6, [true, false], 10), 7);
assert.equal(progress.rubricScore(rq6, [true, true], 10), 10);
assert.equal(progress.statusForScore(progress.rubricScore(rq6, [true, true], 10), 10), 'ok');
assert.deepEqual(progress.rubricScores(rq6, 8), [5, 3]);
const rq1 = { score: 10, rubric: Array.from({ length: 10 }, () => ({ score: 1 })) };
assert.equal(progress.rubricScores(rq1, 7).reduce((a, b) => a + b, 0), 7, 'scaled rubric sums to exam full');
assert.equal(progress.rubricScores(rq1, 7).every(x => x >= 0), true);
assert.equal(progress.statusForScore(10, 10), 'ok');
assert.equal(progress.statusForScore(7, 10), 'partial');
assert.equal(progress.statusForScore(0, 10), 'no');
// 自评填空题与解答题共用「查看参考答案→自评」通道，仍按 fill 计题型
const gsSelfFills = ge.all.filter(q => q.type === 'fill' && q.auto === false);
const xdSelfFills = xe.all.filter(q => q.type === 'fill' && q.auto === false);
assert.equal(ge.all.filter(q => q.type === 'fill').length, 348);
assert.equal(ge.all.filter(q => q.type === 'choice').length, 347);
assert.equal(ge.all.filter(q => q.type === 'tf').length, 34);
assert.equal(xe.all.filter(q => q.type === 'fill').length, 72);
assert.equal(xe.all.filter(q => q.type === 'choice').length, 72);
assert.equal(xe.all.filter(q => q.type === 'tf').length, 43);
assert.equal(gsSelfFills.length, 288, 'gaoshu self-assess fills');
assert.equal(xdSelfFills.length, 61, 'xiandai self-assess fills');
assert.ok(Math.abs(ge.all.filter(q => q.type === 'choice').length - ge.all.filter(q => q.type === 'fill').length) <= 1, 'gaoshu choice:fill ~1:1');
assert.ok(Math.abs(xe.all.filter(q => q.type === 'choice').length - xe.all.filter(q => q.type === 'fill').length) <= 1, 'xiandai choice:fill ~1:1');
assert.ok(ge.all.filter(q => q.type !== 'fill' || q.auto !== false).length / ge.total > 0.35, 'gaoshu auto-judge ratio');
assert.equal(judge.isSelfAssess(gsSelfFills[0]), true);
assert.equal(judge.isRight(gsSelfFills[0], judge.fmtAns(gsSelfFills[0])), false, 'self-assess fill never auto-judges');
const sessionMod = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/domain/session.js');
const flow = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/domain/quiz-flow.js');
store.progress = {}; store.scores = {}; store.wrong = {}; store.streak = {}; store.fav = {};
sessionMod.startSession({ ids: [gsSelfFills[0].id], mode: 'practice', title: '自评填空测试', fresh: true });
flow.revealCalc();
flow.setCalcAll('ok');
assert.equal(store.progress[gsSelfFills[0].id], 'ok', 'self-assess fill records ok via progress.record');
assert.equal(store.scores[gsSelfFills[0].id], gsSelfFills[0].score);
// applyCalc 错题移出：首次满分需计入连续答对，不能空转一轮
const calcQ = g.all.find(q => q.type === 'calc');
store.progress = {}; store.scores = {}; store.wrong = { [calcQ.id]: 2 }; store.streak = {};
sessionMod.startSession({ ids: [calcQ.id], mode: 'practice', title: '错题移出测试', fresh: true });
flow.revealCalc();
flow.setCalcAll('no');
assert.equal(store.wrong[calcQ.id], 3, 'first wrong assessment logs once');
flow.setCalcAll('ok');
assert.equal(store.streak[calcQ.id], 1, 'first full score bumps streak');
sessionMod.startSession({ ids: [calcQ.id], mode: 'practice', title: '错题移出测试2', fresh: true });
flow.revealCalc();
flow.setCalcAll('ok');
assert.equal(store.wrong[calcQ.id], undefined, 'two full scores clear wrong book');
sessionMod.stopTimer();
console.log('judge & score OK');

// Sync: encode/decode + monotonic merge
const sync = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/domain/sync.js');
store.progress = { 'ch1-1-q1': 'no', 'ch1-3-q1': 'ok', 'ch2-1-q1': 'partial' };
store.scores = { 'ch1-1-q1': 0, 'ch1-3-q1': 6, 'ch2-1-q1': 5 };
store.wrong = { 'ch1-1-q1': 2, 'ch2-1-q1': 1 };
store.fav = { 'ch1-3-q1': 1 };
const code = sync.encodeSyncCode();
assert.equal(code, '3.ch1-1-q1:2w2,ch1-3-q1:1f,ch2-1-q1:3sA', 'v3 sync code is id-based');
store.progress = { 'ch1-1-q1': 'ok', 'ch2-1-q1': 'partial' }; // local better on q1, lower partial on ch2-1-q1
store.scores = { 'ch1-1-q1': 10, 'ch2-1-q1': 3 };
store.wrong = {};
store.fav = {};
const dec = sync.decodeSyncCode(code);
assert.equal(dec.s['ch2-1-q1'], 5, 'partial score survives sync code');
const changed = sync.mergeProgress(dec);
assert.equal(store.progress['ch1-1-q1'], 'ok', 'monotonic keeps local ok');
assert.equal(store.progress['ch1-3-q1'], 'ok', 'merge adds remote ok');
assert.equal(store.progress['ch2-1-q1'], 'partial', 'partial stays partial');
assert.equal(store.scores['ch2-1-q1'], 5, 'partial keeps the higher earned score');
assert.equal(store.scores['ch1-3-q1'], 6, 'ok score equals full score');
assert.equal(store.fav['ch1-3-q1'], 1, 'merge adds fav');
assert.equal(changed, 2, 'changed items: new ok + raised partial score');
console.log('sync monotonic OK', changed);

// 旧码兼容：2. 位图按题库顺序解码，JSON/b64 旧长链接仍可导入
const pack = (arr, per) => {
  const bytes = []; let cur = 0, bits = 0;
  arr.forEach(v => {
    cur |= (v & ((1 << per) - 1)) << bits; bits += per;
    while (bits >= 8) { bytes.push(cur & 255); cur >>= 8; bits -= 8; }
  });
  if (bits) bytes.push(cur & 255);
  return Buffer.from(bytes).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const order = g.all.map(q => q.id);
const sigStr = order.join('|');
let hash = 5381;
for (let i = 0; i < sigStr.length; i++) hash = (((hash * 33) ^ sigStr.charCodeAt(i)) >>> 0);
const legacyCode = '2.' + hash.toString(36) + '.' + pack(order.map((_, i) => i === 0 ? 1 : 0), 2)
  + '.' + pack(order.map(() => 0), 1) + '..';
assert.equal(sync.decodeSyncCode(legacyCode).p['ch1-1-q1'], 'ok', 'legacy v2 bitmap decodes');
const longJson = JSON.stringify({ progress: { 'ch1-1-q1': 'ok' }, fav: { 'ch1-1-q1': 1 } });
assert.equal(sync.decodeSyncCode(longJson).progress['ch1-1-q1'], 'ok', 'legacy JSON link decodes');
assert.equal(sync.decodeSyncCode(Buffer.from(longJson).toString('base64url')).progress['ch1-1-q1'], 'ok', 'legacy b64 link decodes');
assert.equal(sync.decodeSyncCode('3.ch1-1-q1:2wF').w['ch1-1-q1'], 15, 'uppercase F in w is not fav');
assert.equal(sync.decodeSyncCode('3.ch1-1-q1:2wF').f['ch1-1-q1'], undefined);
assert.equal(sync.decodeSyncCode('3.ch1-1-q1:2w3f').f['ch1-1-q1'], 1, 'trailing f is fav');
assert.equal(sync.decodeSyncCode('3.ch1-1-q1:f').f['ch1-1-q1'], 1, 'fav-only entry');
assert.equal(sync.decodeSyncCode('3.ch1-1-q1:3w2s6f').s['ch1-1-q1'], 3, 'partial score with fav');
console.log('sync legacy decode OK');

// Plan exam: 只从改造的客观题考试库抽题，与章节练习原题库分离
const dataG = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/data/index.js');
const QMAP_G = dataG.QMAP;
const EXAM_IDS_G = new Set(ge.all.map(q => q.id));
const examG = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/domain/exam.js');
const pointsG = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/domain/points.js');
const rng = () => 0.37;
const CH1 = '第1章 函数与极限';
let p = examG.planExam({ mode: 'scope', chapters: [CH1], countMode: 'count', count: 10 }, rng);
assert.ok(p.ok); assert.equal(p.count, 10); assert.equal(new Set(p.ids).size, 10);
assert.ok(p.ids.every(id => EXAM_IDS_G.has(id)));
p = examG.planExam({ mode: 'scope', chapters: [CH1], countMode: 'score', totalScore: 100 }, rng);
assert.ok(p.ok && p.totalScore > 0 && p.totalScore <= 100);
// 第6章无 cutoff 死链，27道客观题（含拆分小题）全部可组卷
const CH6 = '第6章 定积分的应用';
p = examG.planExam({ mode: 'scope', chapters: [CH6], countMode: 'count', count: 27 }, rng);
assert.ok(p.ok); assert.equal(p.count, 27);
assert.ok(p.ids.every(id => (QMAP_G[id] || {}).point[0] === CH6));
// 默认范围（1-6章）模板客观题栏位不被 calc 顶替
const DEFAULT_CH = ['第1章 函数与极限', '第2章 导数与微分', '第3章 微分中值定理与导数的应用',
  '第4章 不定积分', '第5章 定积分', CH6];
const OBJ = new Set(['choice', 'fill', 'tf']);
for (const tpl of ['gn-a', 'gn-b', 'wz']) {
  p = examG.planExam({ mode: 'template', chapters: DEFAULT_CH, templateId: tpl }, rng);
  assert.ok(p.ok && p.totalScore === 100, 'default range template ' + tpl);
  for (const sec of p.meta.sections) {
    if (!OBJ.has(sec.kind)) continue;
    assert.ok(Object.keys(sec.actual).every(k => OBJ.has(k)), 'objective slot not replaced by calc: ' + tpl + ' ' + sec.name);
  }
}
p = examG.planExam({ mode: 'template', chapters: [CH1], templateId: 'gn-a' }, rng);
assert.ok(p.ok); assert.equal(p.count, 22); assert.equal(p.totalScore, 100);
assert.ok(p.ids.every(id => EXAM_IDS_G.has(id)), 'template draws only objective exam bank');
// 拆分后高数各单章均可组出模板；线代第3章题量不足时明确报错
p = examG.planExam({ mode: 'template', chapters: ['第7章 微分方程'], templateId: 'gn-a' }, rng);
assert.ok(p.ok && p.totalScore === 100, 'CH7 template after split');

// Weak weighting: seed weak points
store.progress = {};
store.scores = {};
store.wrong = {};
store.progress['ch1-1-q1'] = 'no'; store.scores['ch1-1-q1'] = 0; store.wrong['ch1-1-q1'] = 3;
store.progress['ch1-2-q5'] = 'partial'; store.scores['ch1-2-q5'] = 4; store.wrong['ch1-2-q5'] = 1;
const prof = pointsG.storePointStats();
assert.ok(prof.get('函数').weak > 0);
const onlyWeak = examG.planExam({ mode: 'weak', chapters: [CH1], onlyWeak: true, countMode: 'count', count: 2 }, () => 0.01);
assert.ok(onlyWeak.ok && onlyWeak.count <= 2);
assert.ok(onlyWeak.ids.every(id => EXAM_IDS_G.has(id)), 'weak exam draws only objective bank');
assert.ok(onlyWeak.ids.every(id => QMAP_G[id].point[1] === '函数'), 'weak profile selects weak 考点');
const weighted = examG.planExam({ mode: 'weak', chapters: [CH1], onlyWeak: false, countMode: 'count', count: 5 }, rng);
assert.ok(weighted.ok && weighted.count === 5);
// point filtering
const filterPoint = '函数';
const fp = examG.planExam({ mode: 'scope', chapters: [CH1], points: [filterPoint], count: 5 }, rng);
assert.ok(fp.ok && fp.ids.every(id => QMAP_G[id].point[1] === filterPoint));
// point stats
const sess = { ids: ['ch1-1-q1', 'ch1-1-q2'], answers: {
  'ch1-1-q1': { submitted: true, ok: true, status: 'ok', score: 10 },
  'ch1-1-q2': { submitted: true, ok: false, status: 'partial', score: 4 }
}, meta: null };
const ps = pointsG.pointStatsFor(sess);
assert.equal(ps.length, 1, 'two questions share one core 考点');
const p1 = ps.find(e => e.name === '函数');
assert.equal(p1.ok, 1); assert.ok(p1.rate > 0);
console.log('planExam & point stats OK');

// xiandai scope + insufficient template error
const examX = await import(root + '线性代数/1267816/线性代数习题网站/web/assets/js/domain/exam.js');
let px = examX.planExam({ mode: 'scope', chapters: ['第1章 行列式'], countMode: 'count', count: 5 }, rng);
assert.ok(px.ok && px.count === 5);
px = examX.planExam({ mode: 'scope', chapters: ['第1章 行列式'], countMode: 'score', totalScore: 50 }, rng);
assert.ok(px.ok && px.totalScore > 0 && px.totalScore <= 50);
px = examX.planExam({ mode: 'template', chapters: ['第1章 行列式'], templateId: 'gn-a' }, rng);
assert.ok(px.ok && px.totalScore === 100, 'xiandai CH1 template after split');
px = examX.planExam({ mode: 'template', chapters: ['第6章 线性空间与线性变换'], templateId: 'gn-a' }, rng);
assert.equal(px.ok, false);
assert.ok(/题量不足/.test(px.error), 'explicit shortage error: ' + px.error);
console.log('xiandai planExam OK');

// Check source file untouched C judge logic (smoke): import judge
const cjudge = await import(root + 'C语言/woteteow/期末刷题网站/quiz/assets/js/core/judge.js');
assert.equal(typeof cjudge.isRight, 'function');

// C sync v3: id-based, order-independent; legacy v2 still decodes by fixed order
const cstore = (await import(root + 'C语言/woteteow/期末刷题网站/quiz/assets/js/core/store.js')).store;
const csync = await import(root + 'C语言/woteteow/期末刷题网站/quiz/assets/js/domain/sync.js');
cstore.progress = { 's1-choice-1': 'ok', 's1-choice-2': 'no', 's3-codefill-7': 'ok' };
cstore.wrong = { 's1-choice-2': 3 };
cstore.fav = { 's1-choice-1': 1 };
const ccode = csync.encodeSyncCode();
assert.ok(ccode.startsWith('3.'), 'C sync code is version 3');
const cdec = csync.decodeSyncCode(ccode);
assert.equal(cdec.p['s1-choice-1'], 'ok');
assert.equal(cdec.p['s1-choice-2'], 'no');
assert.equal(cdec.w['s1-choice-2'], 3);
assert.equal(cdec.f['s1-choice-1'], 1);
assert.equal(cdec.p['s3-codefill-7'], 'ok');
const legacy = csync.decodeSyncCode('2.AQ..');
assert.equal(legacy.p['s1-choice-1'], 'ok', 'v2 decodes by legacy order');
console.log('C sync v3 & legacy v2 OK');

// Search index matches question banks
const gIdx = (await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/data/search-index.js')).default;
const xIdx = (await import(root + '线性代数/1267816/线性代数习题网站/web/assets/js/data/search-index.js')).default;
const cIdx = (await import(root + 'C语言/woteteow/期末刷题网站/quiz/assets/js/data/search-index.js')).default;
const gSets = (await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/data/sets.js')).default;
const xSets = (await import(root + '线性代数/1267816/线性代数习题网站/web/assets/js/data/sets.js')).default;
const cData = await import(root + 'C语言/woteteow/期末刷题网站/quiz/assets/js/data/index.js');
assert.deepEqual(gIdx.map(e => e.id).sort(), gSets.flatMap(s => s.questions.map(q => q.id)).sort(), 'gaoshu index');
assert.deepEqual(xIdx.map(e => e.id).sort(), xSets.flatMap(s => s.questions.map(q => q.id)).sort(), 'xiandai index');
assert.deepEqual(cIdx.map(e => e.id).sort(), cData.QUESTIONS.map(q => q.id).sort(), 'C index');
assert.ok(gIdx.every(e => typeof e.o === 'string' && typeof e.a === 'string'), 'gaoshu index covers options & answers');
assert.ok(xIdx.every(e => typeof e.o === 'string' && typeof e.a === 'string'), 'xiandai index covers options & answers');
assert.ok(gIdx.some(e => e.o.length > 0) && gIdx.some(e => e.a.length > 0), 'index fields populated');
console.log('search index OK', gIdx.length, xIdx.length, cIdx.length);

// Wrong-book rule: 2 consecutive correct answers to clear
const qTest = { id: 'ch1-1-q1', score: 10 };
store.streak = {};
store.progress = {};
store.scores = {};
store.wrong = { 'ch1-1-q1': 2 };
progress.record(qTest, 'ok', 10, true, false);
assert.equal(store.wrong['ch1-1-q1'], 2, 'one correct keeps wrong item');
assert.equal(store.streak['ch1-1-q1'], 1);
progress.record(qTest, 'ok', 10, true, false);
assert.equal(store.wrong['ch1-1-q1'], undefined, 'two consecutive correct clears wrong item');
assert.equal(store.streak['ch1-1-q1'], undefined);
store.wrong = { 'ch1-1-q1': 1 };
progress.record(qTest, 'ok', 10, true, false);
progress.record(qTest, 'no', 0, true, false);
assert.equal(store.streak['ch1-1-q1'], undefined, 'wrong answer resets streak');
assert.equal(store.wrong['ch1-1-q1'], 2);

const cprog = await import(root + 'C语言/woteteow/期末刷题网站/quiz/assets/js/domain/progress.js');
cstore.streak = {};
cstore.progress = {};
cstore.wrong = { 's1-choice-1': 1 };
cprog.record({ id: 's1-choice-1' }, true, true);
assert.equal(cstore.wrong['s1-choice-1'], 1, 'C one correct keeps wrong item');
assert.equal(cstore.streak['s1-choice-1'], 1);
cprog.record({ id: 's1-choice-1' }, true, true);
assert.equal(cstore.wrong['s1-choice-1'], undefined, 'C two consecutive correct clears');
console.log('wrong-book streak rule OK');

// 收录边界：两站前端与说明文档不得出现与收录边界冲突的表述
for (const base of [
  '高等数学（上）/1267816/高等数学习题网站',
  '线性代数/1267816/线性代数习题网站'
]) {
  const dir = repoRoot + '/' + base;
  const files = ['README.md', 'index.html'];
  const walk = d => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = d + '/' + e.name;
      if (e.isDirectory()) walk(p);
      else if (/\.(js|css|html)$/.test(e.name)) files.push(p.slice(dir.length + 1));
    }
  };
  walk(dir + '/web');
  const banned = ['真' + '题', '内' + '招', '外' + '招', '考试' + '范围', '对齐20\\d\\d'].join('|');
  for (const rel of files) {
    const txt = fs.readFileSync(dir + '/' + rel, 'utf8');
    assert.ok(!new RegExp(banned).test(txt), 'disallowed wording in ' + base + '/' + rel);
  }
}
console.log('neutral wording OK');

for (const [name, dir] of [
  ['gaoshu', '高等数学（上）/1267816/高等数学习题网站/web/assets/js/data/'],
  ['xiandai', '线性代数/1267816/线性代数习题网站/web/assets/js/data/']
]) {
  for (const [src, out] of [['sets.js', 'all.js'], ['obj/sets.js', 'obj/all.js']]) {
    const a = (await import(root + dir + src)).default;
    const b = (await import(root + dir + out)).default;
    assert.deepEqual(b, a, name + ' bundle ' + out);
  }
}
console.log('data bundle OK');

console.log('ALL TESTS PASSED');
