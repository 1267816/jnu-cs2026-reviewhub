/* 平衡客观题库题型比例：把部分短答案填空题改造成选择题。
   干扰项只取自同一核心考点下其它教材题的真实答案，不凭空编造选项；
   每道选择题的四个选项归一化后互异，答案字母按序号轮转。 */
import { normAns } from '../../高等数学（上）/1267816/高等数学习题网站/web/assets/js/core/judge.js';

const rawCode = s => 'String.raw`' + s + '`';

function parse(block) {
  const get = re => (block.match(re) || [])[1];
  const optsAll = get(/opts: \[([\s\S]*?)\],\s*\n\s*ans:/);
  return {
    id: get(/id: '([^']+)'/),
    src: get(/src: '([^']+)'/) || '',
    point: get(/point: (\[[^\]]*\])/),
    pointKey: get(/point: \['[^']+', '([^']+)'\]/) || '',
    type: get(/type: '([^']+)'/),
    score: get(/score: ([\d.]+)/),
    q: get(/q: String\.raw`([\s\S]*?)`/),
    opts: optsAll ? [...optsAll.matchAll(/String\.raw`([\s\S]*?)`|'([^']*)'/g)].map(m => m[1] != null ? m[1] : m[2]) : null,
    ans: (() => {
      const m = block.match(/ans: (?:String\.raw`([\s\S]*?)`|'([^']*)'|(true|false))/);
      return m ? (m[1] != null ? m[1] : m[2] != null ? m[2] : m[3] === 'true') : undefined;
    })(),
    exp: get(/exp: String\.raw`([\s\S]*?)`/),
    auto: /auto: false/.test(block),
    fig: get(/fig: '([^']*)'/) || ''
  };
}

function build(x) {
  const ansCode = x.type === 'tf' ? String(x.ans) : x.type === 'choice' ? "'" + x.ans + "'" : rawCode(x.ans);
  const opts = Array.isArray(x.opts) ? ',\n      opts: [' + x.opts.map(rawCode).join(', ') + ']' : '';
  return '\n    {\n      id: \'' + x.id + '\',\n'
    + (x.src ? '      src: \'' + x.src + '\',\n' : '')
    + '      point: ' + x.point + ',\n      type: \'' + x.type + '\',\n      score: ' + x.score + ',\n'
    + '      q: ' + rawCode(x.q) + opts + ',\n      ans: ' + ansCode + ',\n'
    + '      exp: ' + rawCode(x.exp) + ',\n      rubric: []'
    + (x.fig ? ',\n      fig: \'' + x.fig + '\'' : '') + '\n    }';
}

function isShortFormula(ans) {
  return typeof ans === 'string' && /^\$[^$]+\$\.?$/.test(ans.trim()) && normAns(ans).length <= 40;
}

/* 从完整解答里取最后一个数学结论作为选项，干扰项同样取自同考点其它教材题的真实结论。 */
function conclusion(ans) {
  const s = String(ans || '');
  const blocks = [...s.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$]+)\$/g)];
  if (!blocks.length) return null;
  const last = blocks[blocks.length - 1];
  const expr = (last[1] != null ? '$$' + last[1] + '$$' : '$' + last[2] + '$').replace(/\s*\.\s*$/, '');
  return /^=\s*/.test(expr) ? expr.replace(/^=\s*/, '$') : expr;
}

function pickDistractors(tiers, correct, count) {
  const target = normAns(correct).length;
  const used = new Set([normAns(correct)]);
  const out = [];
  for (const cand of tiers) {
    for (const c of cand || []) {
      const k = normAns(c);
      if (!k || used.has(k)) continue;
      used.add(k);
      out.push({ text: c, dist: Math.abs(k.length - target) });
    }
    if (out.length >= 12) break;
  }
  out.sort((a, b) => a.dist - b.dist || (a.text > b.text ? 1 : -1));
  return out.slice(0, count).map(x => x.text);
}

function balanceBlocks(blocks) {
  const items = blocks.map(parse);
  const add = (map, key, val) => {
    if (!map.has(key)) map.set(key, []);
    const arr = map.get(key);
    const k = normAns(val);
    if (!arr.some(a => normAns(a) === k)) arr.push(val);
  };
  const shortPool = new Map(), conclPool = new Map();
  for (const x of items) {
    if (x.type !== 'fill') continue;
    const ch = (x.point.match(/'([^']+)',/) || [])[1] || '';
    if (isShortFormula(x.ans)) add(shortPool, x.pointKey, x.ans);
    const c = isShortFormula(x.ans) ? x.ans : conclusion(x.ans);
    if (c) {
      add(conclPool, x.pointKey, c);
      add(conclPool, ch, c);
      add(conclPool, '*', c);
      if (isShortFormula(x.ans)) { add(shortPool, ch, x.ans); add(shortPool, '*', x.ans); }
    }
  }
  let converted = 0;
  const toChoice = (x, correct, pool, idx) => {
    const ch = (x.point.match(/'([^']+)',/) || [])[1] || '';
    const tiers = [pool.get(x.pointKey), pool.get(ch), pool.get('*')];
    const distractors = pickDistractors(tiers, correct, 3);
    if (distractors.length < 3) return false;
    const at = idx % 4;
    const opts = distractors.slice();
    opts.splice(at, 0, correct);
    x.type = 'choice';
    x.opts = opts;
    x.ans = 'ABCD'[at];
    x.q = x.q.replace(/\n______\s*$/, '\n（　）');
    converted++;
    return true;
  };
  /* 目标：选择题与填空题约 1:1，按隔题轮转保留各章题型分布，达额即停 */
  const baseChoice = items.filter(x => x.type === 'choice').length;
  const fills = items.filter(x => x.type === 'fill');
  let need = Math.max(0, Math.floor((baseChoice + fills.length) / 2) - baseChoice);
  const pass = (list, pool, correctOf, parity) => {
    for (let i = 0; i < list.length && need > 0; i++) {
      if (i % 2 !== parity) continue;
      const x = list[i];
      const correct = correctOf(x);
      if (correct && toChoice(x, correct, pool, i)) need--;
    }
  };
  const shortFills = fills.filter(x => isShortFormula(x.ans));
  const longFills = fills.filter(x => !isShortFormula(x.ans));
  for (const parity of [0, 1]) pass(shortFills, shortPool, x => x.ans, parity);
  for (const parity of [0, 1]) pass(longFills, conclPool, x => conclusion(x.ans), parity);
  return { blocks: items.map(build), converted };
}

export { balanceBlocks, parse, build };
