/* 把教材多小题解答题按 (1)(2)... 拆成独立小题，供模拟考试按小题抽题。
   题干、参考答案、思路提示与配图均取自原题，不改写题意、不凭空编题；
   短答案且同题有足够互异答案时组选择题（干扰项取自同题其他小题的教材答案），
   二元结论组判断题，其余保持填空题形式（短答案自动判分、长答案自评）。 */
import { normAns } from '../../高等数学（上）/1267816/高等数学习题网站/web/assets/js/core/judge.js';

function splitParts(s, loose) {
  const re = loose ? /(?:^|(?<=[\s　。：；$]))\((\d+)\)\s*/g : /(?:^|\n)\s*\((\d+)\)\s*/g;
  const marks = [...s.matchAll(re)];
  if (marks.length < 2) return null;
  return marks.map((m, i) => ({
    no: Number(m[1]),
    text: s.slice(m.index + m[0].length, marks[i + 1] ? marks[i + 1].index : s.length).trim()
  }));
}

/* 只提取高置信度唯一结论：整段单个公式，或单个判断词。 */
function shortAnswer(seg) {
  const s = seg.trim();
  const only = s.match(/^\$([^$]+)\$\.?$/);
  if (only) return '$' + only[1] + '$';
  const word = s.match(/^(是|不是|相同|不同|正确|错误|成立|不成立|收敛|发散|有|无)[。．.]?$/);
  if (word) return word[1];
  return s;
}

/* 题干为陈述且答案为明确肯定/否定时，转判断题。 */
function tfAnswer(seg) {
  const m = String(seg).trim().match(/^(对|错|是|不是|相同|不同|正确|错误|成立|不成立|收敛|发散)[。．.]/);
  if (!m) return null;
  return ['对', '是', '相同', '正确', '成立', '收敛'].includes(m[1]);
}

function splitSubquestions(q) {
  const parts = splitParts(q.q, true);
  const answers = splitParts(String(q.ans || ''), false);
  if (!parts || !answers || parts.length !== answers.length) return [];
  if (parts.some((p, i) => p.no !== i + 1 || answers[i].no !== p.no)) return [];
  const pos = q.q.indexOf('(1)') >= 0 ? q.q.indexOf('(1)') : q.q.search(/(?:^|(?<=[\s　。：；$]))\(1\)/);
  const inDisplay = (q.q.slice(0, pos).match(/\$\$/g) || []).length % 2 === 1;
  const lead = (inDisplay ? q.q.slice(0, pos).replace(/\$\$\s*$/, '') : q.q.slice(0, pos)).trim();
  const n = parts.length;
  const score = Math.max(1, Math.round((Number(q.score) || n) / n));
  const items = parts.map((p, i) => {
    let stem = p.text.replace(/^\\\s*/, '').replace(/^\$\$/, '').trim();
    stem = stem.replace(/\$\$\s*$/, '').replace(/(?:\\qquad|[；;。．]|\s)+$/, '').replace(/\$\$\s*$/, '').trim();
    if (inDisplay && !stem.includes('$$')) stem = '$$' + stem + '$$';
    const seg = answers[i].text;
    const ans = shortAnswer(seg);
    return {
      id: 'o-' + q.id + '-s' + (i + 1),
      src: q.id,
      point: q.point,
      type: 'fill',
      score,
      q: (lead ? lead + '\n' : '') + stem + '\n______',
      stem: (lead ? lead + '\n' : '') + stem,
      ans,
      seg,
      exp: q.exp || '',
      rubric: [],
      fig: q.fig || ''
    };
  });

  /* 同题内有4个以上互异短答案时，把其中短答案小题改成选择题，干扰项全取自该题其它小题的教材答案。 */
  const short = items.filter(x => /^\$[^$]+\$\.?$/.test(x.ans) && normAns(x.ans).length <= 40);
  const unique = [];
  const seen = new Set();
  for (const x of short) {
    const k = normAns(x.ans);
    if (!seen.has(k)) { seen.add(k); unique.push(x); }
  }
  if (unique.length >= 4) {
    const pool = unique.map(x => x.ans);
    const picked = new Set();
    unique.forEach((x, idx) => {
      const distractors = [];
      for (let j = 1; j < pool.length && distractors.length < 3; j++) {
        const cand = pool[(idx + j) % pool.length];
        if (cand !== x.ans && normAns(cand) !== normAns(x.ans)) distractors.push(cand);
      }
      if (distractors.length < 3) return;
      const opts = [x.ans, ...distractors];
      const at = idx % 4;
      const sorted = opts.slice(1);
      sorted.splice(at, 0, opts[0]);
      x.type = 'choice';
      x.opts = sorted;
      x.ans = 'ABCD'[at];
      x.q = x.stem + '\n（　）';
      picked.add(x.id);
    });
  }

  /* 二元结论小题改判断题，思路提示保留完整解答说明。 */
  for (const x of items) {
    if (x.type !== 'fill') continue;
    const tf = tfAnswer(x.seg);
    if (tf == null || /求|计算|证明/.test(x.stem)) continue;
    x.type = 'tf';
    x.ans = tf;
    x.q = x.stem + '（判断对错）';
  }
  return items.map(({ stem, seg, opts, ...rest }) => opts ? { ...rest, opts } : rest);
}

export { splitParts, shortAnswer, tfAnswer, splitSubquestions };
