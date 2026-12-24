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
  let total = 0, sumScore = 0;
  for (const s of sets) {
    assert.ok(s.id && s.name && Array.isArray(s.questions), label + ' set fields');
    for (const q of s.questions) {
      total++;
      assert.ok(q.id && !ids.has(q.id), label + ' duplicate/missing id ' + q.id);
      ids.add(q.id);
      assert.ok(['choice', 'calc'].includes(q.type), label + ' type ' + q.id);
      assert.ok(Number.isFinite(q.score) && q.score > 0, label + ' score ' + q.id);
      sumScore += q.score;
      assert.ok(Array.isArray(q.point) && q.point.length >= 2, label + ' point ' + q.id);
      assert.ok(q.point.every(x => typeof x === 'string' && x.trim()), label + ' point string ' + q.id);
      assert.ok(typeof q.q === 'string' && q.q.trim(), label + ' q ' + q.id);
      assert.ok(typeof q.ans === 'string' && q.ans.trim(), label + ' ans ' + q.id);
      assert.ok(typeof q.exp === 'string', label + ' exp ' + q.id);
      if (q.type === 'choice') {
        assert.ok(Array.isArray(q.opts) && q.opts.length >= 2, label + ' opts ' + q.id);
        assert.ok('ABCD'.includes(q.ans) && q.ans.length === 1, label + ' choice ans ' + q.id);
      }
      assert.ok(Array.isArray(q.rubric) && q.rubric.length > 0, label + ' rubric ' + q.id);
      const rs = q.rubric.reduce((a, r) => a + Number(r.score || 0), 0);
      assert.equal(rs, q.score, label + ' rubric sum ' + q.id + ' ' + rs + '!=' + q.score);
      for (const field of ['q', 'ans', 'exp']) {
        assert.ok(balanced(q[field]), label + ' $ unbalanced ' + q.id + ' ' + field);
      }
      for (const r of q.rubric) assert.ok(balanced(r.text), label + ' rubric $ ' + q.id);
      for (const o of q.opts || []) assert.ok(balanced(o), label + ' opt $ ' + q.id);
    }
  }
  console.log(label, 'sets', sets.length, 'questions', total, 'score', sumScore, 'OK');
  return { total, sumScore };
}

const g = await validateMath('gaoshu', '高等数学（上）/1267816/高等数学习题网站/web/assets/js/');
const x = await validateMath('xiandai', '线性代数/1267816/线性代数习题网站/web/assets/js/');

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
const judge = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/core/judge.js');
assert.equal(judge.isRight({ type: 'choice', ans: 'B' }, 'B'), true);
assert.equal(judge.isRight({ type: 'choice', ans: 'B' }, 'A'), false);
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
console.log('judge & score OK');

// Sync: encode/decode + monotonic merge
const sync = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/domain/sync.js');
const storeMod = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/core/store.js');
const { store } = storeMod;
store.progress = { 'ch1-1-q1': 'no', 'ch1-1-q2': 'ok', 'ch1-2-q1': 'partial' };
store.scores = { 'ch1-1-q1': 0, 'ch1-1-q2': 8, 'ch1-2-q1': 5 };
store.wrong = { 'ch1-1-q1': 2, 'ch1-2-q1': 1 };
store.fav = { 'ch1-1-q2': 1 };
const code = sync.encodeSyncCode();
assert.ok(code.startsWith('3.'), 'sync code is version 3');
store.progress = { 'ch1-1-q1': 'ok', 'ch1-2-q1': 'partial' }; // local better on q1, lower partial on ch1-2-q1
store.scores = { 'ch1-1-q1': 10, 'ch1-2-q1': 3 };
store.wrong = {};
store.fav = {};
const dec = sync.decodeSyncCode(code);
assert.equal(dec.s['ch1-2-q1'], 5, 'partial score survives sync code');
const changed = sync.mergeProgress(dec);
assert.equal(store.progress['ch1-1-q1'], 'ok', 'monotonic keeps local ok');
assert.equal(store.progress['ch1-1-q2'], 'ok', 'merge adds remote ok');
assert.equal(store.progress['ch1-2-q1'], 'partial', 'partial stays partial');
assert.equal(store.scores['ch1-2-q1'], 5, 'partial keeps the higher earned score');
assert.equal(store.scores['ch1-1-q2'], 8, 'ok score equals full score');
assert.equal(store.fav['ch1-1-q2'], 1, 'merge adds fav');
assert.equal(changed, 2, 'changed items: new ok + raised partial score');
console.log('sync monotonic OK', changed);

// Plan exam
const examG = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/domain/exam.js');
const pointsG = await import(root + '高等数学（上）/1267816/高等数学习题网站/web/assets/js/domain/points.js');
const rng = () => 0.37;
const CH1 = '第1章 函数与极限';
let p = examG.planExam({ mode: 'scope', chapters: [CH1], countMode: 'count', count: 10 }, rng);
assert.ok(p.ok); assert.equal(p.count, 10); assert.equal(new Set(p.ids).size, 10);
assert.ok(p.ids.every(id => g.total > 0));
p = examG.planExam({ mode: 'scope', chapters: [CH1], countMode: 'score', totalScore: 100 }, rng);
assert.ok(p.ok); assert.equal(p.totalScore, 100);
p = examG.planExam({ mode: 'template', chapters: [CH1], templateId: 'gn-a' }, rng);
assert.ok(p.ok); assert.equal(p.count, 22); assert.equal(p.totalScore, 100);
p = examG.planExam({ mode: 'template', chapters: [CH1], templateId: 'gn-b' }, rng);
assert.ok(p.ok); assert.equal(p.totalScore, 100);
p = examG.planExam({ mode: 'template', chapters: [CH1], templateId: 'wz' }, rng);
assert.ok(p.ok); assert.equal(p.totalScore, 100);

// Weak weighting: seed weak points
store.progress = {};
store.scores = {};
store.wrong = {};
store.progress['ch1-1-q1'] = 'no'; store.scores['ch1-1-q1'] = 0; store.wrong['ch1-1-q1'] = 3;
store.progress['ch1-2-q5'] = 'partial'; store.scores['ch1-2-q5'] = 4; store.wrong['ch1-2-q5'] = 1;
const prof = pointsG.storePointStats();
assert.ok(prof.get('函数自然定义域').weak > 0);
const onlyWeak = examG.planExam({ mode: 'weak', chapters: [CH1], onlyWeak: true, countMode: 'count', count: 2 }, () => 0.01);
assert.ok(onlyWeak.ok && onlyWeak.count <= 2);
assert.ok(onlyWeak.ids.includes('ch1-1-q1') || onlyWeak.ids.includes('ch1-2-q5'));
const weighted = examG.planExam({ mode: 'weak', chapters: [CH1], onlyWeak: false, countMode: 'count', count: 5 }, rng);
assert.ok(weighted.ok && weighted.count === 5);
// point filtering
const filterPoint = '函数自然定义域';
const fp = examG.planExam({ mode: 'scope', chapters: [CH1], points: [filterPoint], count: 5 }, rng);
assert.ok(fp.ok && fp.ids.every(id => id === 'ch1-1-q1'));
// point stats
const sess = { ids: ['ch1-1-q1', 'ch1-1-q2'], answers: {
  'ch1-1-q1': { submitted: true, ok: true, status: 'ok', score: 10 },
  'ch1-1-q2': { submitted: true, ok: false, status: 'partial', score: 4 }
}, meta: null };
const ps = pointsG.pointStatsFor(sess);
assert.equal(ps.length, 2);
const p1 = ps.find(e => e.name === '函数自然定义域');
assert.equal(p1.ok, 1); assert.equal(p1.rate, 1);
console.log('planExam & point stats OK');

// xiandai scope + insufficient template error
const examX = await import(root + '线性代数/1267816/线性代数习题网站/web/assets/js/domain/exam.js');
let px = examX.planExam({ mode: 'scope', chapters: ['第1章 行列式'], countMode: 'count', count: 5 }, rng);
assert.ok(px.ok && px.count === 5);
px = examX.planExam({ mode: 'scope', chapters: ['第1章 行列式'], countMode: 'score', totalScore: 50 }, rng);
assert.ok(px.ok && px.totalScore === 50);
px = examX.planExam({ mode: 'template', chapters: ['第1章 行列式'], templateId: 'gn-a' }, rng);
assert.equal(px.ok, false);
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

console.log('ALL TESTS PASSED');
