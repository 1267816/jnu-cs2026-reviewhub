/* 进度域：三档自评记录、得分、错题本、收藏、统计。 */
import { store, persist } from '../core/store.js';
import { QUESTIONS, QMAP } from '../data/index.js';
import { emit } from '../core/bus.js';

function normStatus(v) {
  if (v === true || v === 'ok') return 'ok';
  if (v === 'partial') return 'partial';
  return 'no';
}

function scoreOf(q, status, full) {
  const max = full != null ? Number(full) : (Number(q && q.score) || 0);
  if (status === 'ok') return max;
  if (status === 'partial') return Math.round(max * 0.5);
  return 0;
}

function stats() {
  const ids = Object.keys(store.progress).filter(id => QMAP[id]);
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
  const wrong = Object.keys(store.wrong).filter(id => QMAP[id]).length;
  const fav = Object.keys(store.fav).filter(id => QMAP[id]).length;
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

function record(q, status, score, silent) {
  const st = normStatus(status);
  store.progress[q.id] = st;
  store.scores[q.id] = score != null ? Number(score) : scoreOf(q, st);
  if (st === 'ok') {
    if (store.wrong[q.id]) {
      delete store.wrong[q.id];
      if (!silent) emit('toast', '已从错题本移除');
    }
  } else {
    store.wrong[q.id] = (store.wrong[q.id] || 0) + 1;
  }
  persist();
}

export {normStatus, scoreOf, stats, setStats, typeStats, record};
