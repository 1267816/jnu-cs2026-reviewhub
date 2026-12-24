/* 进度域：自评记录、得分、错题本、收藏、统计。
   解答题按评分标准逐项给分，status 由得分推出：满分 ok、0 分 no、其余 partial。 */
import { store, persist } from '../core/store.js';
import { QUESTIONS, QMAP } from '../data/index.js';
import { emit } from '../core/bus.js';

function normStatus(v) {
  if (v === true || v === 'ok') return 'ok';
  if (v === 'partial') return 'partial';
  return 'no';
}

/* 已得分数 got 优先；未给时 ok 取满分，其余取 0。 */
function scoreOf(q, status, full, got) {
  const max = full != null ? Number(full) : (Number(q && q.score) || 0);
  if (status === 'ok') return max;
  if (status !== 'partial') return 0;
  if (got == null) return 0;
  return Math.max(0, Math.min(max, Number(got) || 0));
}

/* 评分项分值：练习时用题库分值；考试按模板给分（full 与题库满分不同）时按比例折算，最大余数法取整。 */
function rubricScores(q, full) {
  const list = Array.isArray(q && q.rubric) ? q.rubric : [];
  const scores = list.map(r => Number(r && r.score) || 0);
  const base = scores.reduce((a, b) => a + b, 0);
  const max = full != null ? Number(full) : base;
  if (!base || !Number.isFinite(max) || max === base) return scores;
  const target = Math.max(0, Math.round(max));
  const raw = scores.map(s => s * target / base);
  const out = raw.map(Math.floor);
  let rem = target - out.reduce((a, b) => a + b, 0);
  const order = raw.map((v, i) => [v - Math.floor(v), i]).sort((a, z) => z[0] - a[0]);
  for (let k = 0; k < rem && order.length; k++) out[order[k % order.length][1]]++;
  return out;
}

/* 按评分标准逐项累计：items[i] 为 true 表示该条得分。 */
function rubricScore(q, items, full) {
  const pts = rubricScores(q, full);
  let sum = 0;
  pts.forEach((p, i) => { if (items && items[i]) sum += p; });
  const max = full != null ? Number(full) : pts.reduce((a, b) => a + b, 0);
  return Math.max(0, Math.min(max, sum));
}

function statusForScore(score, full) {
  if (full > 0 && score >= full) return 'ok';
  if (score > 0) return 'partial';
  return 'no';
}

function stats() {
  const own = new Set(QUESTIONS.map(q => q.id));
  const ids = Object.keys(store.progress).filter(id => own.has(id));
  let ok = 0, partial = 0, no = 0, score = 0, maxScore = 0;
  ids.forEach(id => {
    const st = store.progress[id];
    const q = QMAP[id];
    if (st === 'ok') ok++;
    else if (st === 'partial') partial++;
    else no++;
    score += Number(store.scores[id]) || 0;
    maxScore += Number(q.score) || 0;
  });
  const wrong = Object.keys(store.wrong).filter(id => own.has(id)).length;
  const fav = Object.keys(store.fav).filter(id => own.has(id)).length;
  return {
    done: ids.length,
    ok,
    partial,
    no,
    score,
    maxScore,
    wrong,
    fav,
    acc: ids.length ? ok / ids.length : 0,
    mastery: QUESTIONS.length ? ok / QUESTIONS.length : 0
  };
}

function setStats(set) {
  const done = set.ids.filter(id => store.progress[id]).length;
  const ok = set.ids.filter(id => store.progress[id] === 'ok').length;
  const partial = set.ids.filter(id => store.progress[id] === 'partial').length;
  let score = 0, maxScore = 0;
  set.ids.forEach(id => {
    score += Number(store.scores[id]) || 0;
    maxScore += Number((QMAP[id] || {}).score) || 0;
  });
  return {done, ok, partial, score, maxScore, pct: set.total ? done / set.total : 0, acc: done ? ok / done : 0};
}

function typeStats(type) {
  const ids = QUESTIONS.filter(q => q.type === type).map(q => q.id);
  const done = ids.filter(id => store.progress[id]).length;
  const ok = ids.filter(id => store.progress[id] === 'ok').length;
  const partial = ids.filter(id => store.progress[id] === 'partial').length;
  return {total: ids.length, done, ok, partial, acc: done ? ok / done : 0};
}

/* 错题本需连续2次完全答对才移出，避免一次蒙对就消掉错题；
   noBump 为真时只更新状态与得分，不重复计次（同一题反复勾选评分项时使用）。 */
function record(q, status, score, silent, noBump) {
  const st = normStatus(status);
  const own = Number(q && q.score) || 0;
  let sv = score != null ? Number(score) : scoreOf(q, st);
  if (st === 'ok') sv = own || sv;
  else if (st === 'partial') sv = Math.max(0, Math.min(own || sv, sv));
  else sv = 0;
  store.progress[q.id] = st;
  store.scores[q.id] = sv;
  if (st === 'ok') {
    if (store.wrong[q.id]) {
      if (!noBump) {
        const n = (store.streak[q.id] || 0) + 1;
        if (n >= 2) {
          delete store.wrong[q.id];
          delete store.streak[q.id];
          if (!silent) emit('toast', '连续两次答对，已移出错题本');
        } else {
          store.streak[q.id] = n;
          if (!silent) emit('toast', '答对1次，再答对1次移出错题本');
        }
      }
    } else {
      delete store.streak[q.id];
    }
  } else {
    delete store.streak[q.id];
    if (!noBump) store.wrong[q.id] = (store.wrong[q.id] || 0) + 1;
  }
  persist();
}

export {normStatus, scoreOf, rubricScores, rubricScore, statusForScore, stats, setStats, typeStats, record};
