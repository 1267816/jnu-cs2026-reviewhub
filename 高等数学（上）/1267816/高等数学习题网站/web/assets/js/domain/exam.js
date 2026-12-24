/* 模拟考试组卷域：按范围、薄弱点或试卷结构模板抽题。
   纯逻辑，不碰 DOM；随机源可注入，便于 Node 测试。 */
import { EXAM_QUESTIONS, QMAP } from '../data/index.js';
import { store } from '../core/store.js';
import { EXAM_TEMPLATES } from '../config.js';
import { chapterOf, pointsOf, kindOf, storePointStats } from './points.js';

function shuffleWith(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* 按章节、考点筛选；不设章节内截止点，所选章节的全部题目都可组卷。 */
function inScope(q, chapters, points) {
  if (chapters && chapters.length && chapters.indexOf(chapterOf(q)) < 0) return false;
  if (points && points.length) {
    const own = pointsOf(q);
    if (!own.some(p => points.indexOf(p) >= 0)) return false;
  }
  return true;
}

/* 客观题的 src 指向原课后习题，薄弱画像沿用原题的练习记录。 */
function originId(q) {
  return q.src || q.id;
}

/* 单题薄弱权重：题目涉及的考点越弱、错题次数越多，权重越高。 */
function weakWeight(q, profile) {
  let w = 1;
  pointsOf(q).forEach(p => {
    const e = profile.get(p);
    if (e) w += e.weak * 1.5;
  });
  const oid = originId(q);
  const st = store.progress[oid];
  if (st === 'partial') w += 1.2;
  else if (st === 'no') w += 1.8;
  w += Math.min(2, (Number(store.wrong[oid]) || 0) * 0.5);
  return w;
}

function isWeakQuestion(q, profile) {
  if (pointsOf(q).some(p => {
    const e = profile.get(p);
    return e && e.weak > 0;
  })) return true;
  const st = store.progress[originId(q)];
  return st === 'partial' || st === 'no';
}

function weightedPick(pool, weightFn, count, rng) {
  const rest = pool.slice();
  const out = [];
  while (out.length < count && rest.length) {
    const weights = rest.map(weightFn);
    const total = weights.reduce((a, b) => a + b, 0);
    if (total <= 0) break;
    let r = rng() * total;
    let idx = rest.length - 1;
    for (let i = 0; i < rest.length; i++) {
      r -= weights[i];
      if (r < 0) { idx = i; break; }
    }
    out.push(rest[idx]);
    rest.splice(idx, 1);
  }
  return out;
}

/* 总分模式：在候选题里用子集和找一份总分尽量接近目标的随机试卷。 */
function pickByTotal(candidates, target, rng) {
  const pool = shuffleWith(candidates, rng);
  const scores = pool.map(q => Number(q.score) || 0);
  const dp = new Array(target + 1).fill(null);
  dp[0] = {i: -1, prev: -1};
  for (let i = 0; i < pool.length; i++) {
    const sc = scores[i];
    if (sc <= 0) continue;
    for (let s = target; s >= sc; s--) {
      if (!dp[s] && dp[s - sc]) dp[s] = {i, prev: s - sc};
    }
  }
  let best = target;
  while (best > 0 && !dp[best]) best--;
  if (best === 0) return pool.slice(0, 1);
  const picked = [];
  let cur = best;
  while (cur > 0 && dp[cur] && dp[cur].i >= 0) {
    const step = dp[cur];
    picked.push(pool[step.i]);
    cur = step.prev;
  }
  return picked.reverse();
}

function templateNeed(tpl) {
  return tpl.sections.reduce((n, s) => n + (Array.isArray(s.scores) ? s.scores.length : s.count), 0);
}

const OBJECTIVE_KINDS = new Set(['choice', 'fill', 'tf', 'judge']);

/* 客观题栏位只在客观题型内回退，不足时明确报错，不用解答题顶替；
   主观题栏位允许在相近主观题型与客观题间回退。 */
function templateFallbackOrder(kind) {
  if (kind === 'choice') return ['choice', 'fill', 'tf'];
  if (kind === 'fill') return ['fill', 'choice', 'tf'];
  if (kind === 'judge' || kind === 'tf') return ['tf', 'judge', 'choice', 'fill'];
  if (kind === 'proof') return ['proof', 'calc', 'app', 'fill', 'choice', 'tf'];
  if (kind === 'app') return ['app', 'calc', 'proof', 'fill', 'choice', 'tf'];
  return ['calc', 'app', 'proof', 'fill', 'choice', 'tf'];
}

/* 在满足题型偏好的候选中，优先抽当前卷面出现次数最少的考点，避免同考点扎堆。 */
function pickBalanced(pool, used, pointUsed, kind, rng) {
  const cands = pool.filter(q => !used.has(q.id) && kindOf(q) === kind);
  if (!cands.length) return null;
  const minUse = Math.min(...cands.map(q => pointsOf(q).reduce((a, p) => a + (pointUsed.get(p) || 0), 0)));
  const least = cands.filter(q => pointsOf(q).reduce((a, p) => a + (pointUsed.get(p) || 0), 0) === minUse);
  return least[Math.floor(rng() * least.length)];
}

function planTemplate(opts, candidates, rng) {
  const tpl = EXAM_TEMPLATES.find(t => t.id === opts.templateId) || EXAM_TEMPLATES[0];
  const need = templateNeed(tpl);
  if (candidates.length < need) {
    return {ok: false, error: '所选范围题量不足：模板需要' + need + '题，当前范围内只有' + candidates.length + '题'};
  }
  const pool = shuffleWith(candidates, rng);
  const used = new Set();
  const pointUsed = new Map();
  const ids = [];
  const scores = {};
  const sections = [];
  for (const sec of tpl.sections) {
    const itemScores = Array.isArray(sec.scores) ? sec.scores : new Array(sec.count).fill(sec.score);
    const order = templateFallbackOrder(sec.kind);
    const picked = [];
    const actual = {};
    for (const sc of itemScores) {
      let chosen = null;
      for (const k of order) {
        chosen = pickBalanced(pool, used, pointUsed, k, rng);
        if (chosen) break;
      }
      if (!chosen && OBJECTIVE_KINDS.has(sec.kind)) {
        return {ok: false, error: '所选范围的客观题不足，无法组出「' + sec.name + '」栏位，请扩大章节或考点范围'};
      }
      if (!chosen) chosen = pool.find(q => !used.has(q.id));
      if (!chosen) return {ok: false, error: '所选范围题量不足，无法完成模板'};
      used.add(chosen.id);
      pointsOf(chosen).forEach(p => pointUsed.set(p, (pointUsed.get(p) || 0) + 1));
      ids.push(chosen.id);
      scores[chosen.id] = Number(sc);
      picked.push(chosen.id);
      const k = kindOf(chosen);
      actual[k] = (actual[k] || 0) + 1;
    }
    if (picked.length) sections.push({name: sec.name, kind: sec.kind, actual,
      score: picked.reduce((a, id) => a + scores[id], 0), count: picked.length});
  }
  const totalScore = ids.reduce((a, id) => a + scores[id], 0);
  return {
    ok: true, ids, scores, totalScore, count: ids.length,
    meta: {paperMode: 'template', templateId: tpl.id, templateName: tpl.name, sections,
      chapters: opts.chapters || [], points: opts.points || [], scores, totalScore},
    title: '模拟考试 · ' + tpl.name
  };
}

function planExam(opts, rng) {
  rng = rng || Math.random;
  const o = Object.assign({
    mode: 'scope', chapters: [], points: [], templateId: '', countMode: 'count',
    count: 20, totalScore: 100, onlyWeak: false, weightByWeak: true
  }, opts || {});
  const all = EXAM_QUESTIONS.filter(q => inScope(q, o.chapters, o.points));
  if (!all.length) return {ok: false, error: '当前筛选范围内没有题目，请调整章节或考点'};

  if (o.mode === 'template') return planTemplate(o, all, rng);

  if (o.mode === 'weak') {
    const profile = storePointStats();
    let pool = all;
    if (o.onlyWeak) pool = all.filter(q => isWeakQuestion(q, profile));
    if (!pool.length) {
      return {ok: false, error: '当前范围内还没有薄弱点记录；先做几套练习，或取消“只抽薄弱点”'};
    }
    const want = Math.max(1, Number(o.count) || 10);
    let picked;
    if (o.countMode === 'score') {
      const target = Math.max(1, Math.round(Number(o.totalScore) || 100));
      picked = [];
      let sum = 0;
      let rest = pool.slice();
      while (rest.length && sum < target) {
        const pick = weightedPick(rest, q => o.weightByWeak ? weakWeight(q, profile) : 1, 1, rng)[0];
        if (!pick) break;
        picked.push(pick);
        sum += Number(pick.score) || 0;
        rest = rest.filter(q => q.id !== pick.id);
      }
    } else {
      picked = weightedPick(pool, q => o.weightByWeak ? weakWeight(q, profile) : 1, Math.min(want, pool.length), rng);
    }
    const ids = picked.map(q => q.id);
    return {
      ok: true, ids, scores: null, count: ids.length,
      totalScore: picked.reduce((a, q) => a + (Number(q.score) || 0), 0),
      meta: {paperMode: 'weak', chapters: o.chapters || [], points: o.points || [],
        onlyWeak: !!o.onlyWeak, weightByWeak: !!o.weightByWeak},
      title: '模拟考试 · 薄弱点组卷 · ' + ids.length + '题'
    };
  }

  /* 按范围组卷 */
  let picked;
  if (o.countMode === 'score') {
    const target = Math.max(1, Math.round(Number(o.totalScore) || 100));
    picked = pickByTotal(all, target, rng);
  } else {
    const want = Math.max(1, Number(o.count) || 20);
    picked = shuffleWith(all, rng).slice(0, Math.min(want, all.length));
  }
  const ids = picked.map(q => q.id);
  return {
    ok: true, ids, scores: null, count: ids.length,
    totalScore: picked.reduce((a, q) => a + (Number(q.score) || 0), 0),
    meta: {paperMode: 'scope', chapters: o.chapters || [], points: o.points || []},
    title: '模拟考试 · 范围组卷 · ' + ids.length + '题'
  };
}

/* 把组卷结果包装成 startSession 的参数。 */
function examSessionOpts(plan, minutes) {
  const mins = Math.max(1, Math.round(Number(minutes) || 120));
  return {
    ids: plan.ids,
    mode: 'exam',
    title: plan.title,
    duration: mins * 60,
    meta: Object.assign({}, plan.meta, {minutes: mins}),
    fresh: true
  };
}

export { planExam, examSessionOpts, weakWeight, isWeakQuestion, templateNeed,
         inScope, shuffleWith, weightedPick };
