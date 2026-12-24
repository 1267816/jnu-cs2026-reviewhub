/* 进度域：对错记录、错题本、收藏、统计。 */
import { store, persist } from '../core/store.js';
import { QUESTIONS, QMAP } from '../data/index.js';
import { emit } from '../core/bus.js';

/* ==================== 统计 ==================== */
function stats(){
  const ids = Object.keys(store.progress).filter(id=>QMAP[id]);
  let ok = 0;
  ids.forEach(id=>{ if(store.progress[id]==='ok') ok++; });
  const wrong = Object.keys(store.wrong).filter(id=>QMAP[id]).length;
  const fav = Object.keys(store.fav).filter(id=>QMAP[id]).length;
  return {
    done: ids.length,
    ok,
    wrong,
    fav,
    acc: ids.length ? ok / ids.length : 0,
    mastery: QUESTIONS.length ? ok / QUESTIONS.length : 0
  };
}
function setStats(set){
  const done = set.ids.filter(id=>store.progress[id]).length;
  const ok = set.ids.filter(id=>store.progress[id]==='ok').length;
  return {done, ok, pct: done/set.total, acc: done? ok/done : 0};
}
function typeStats(type){
  const ids = QUESTIONS.filter(q=>q.type===type).map(q=>q.id);
  const done = ids.filter(id=>store.progress[id]).length;
  const ok = ids.filter(id=>store.progress[id]==='ok').length;
  return {total:ids.length, done, ok, acc: done? ok/done : 0};
}

/* 错题本需连续2次答对才移出，避免一次蒙对就消掉错题。 */
function record(q, ok, silent){
  store.progress[q.id] = ok ? 'ok' : 'no';
  if(ok){
    if(store.wrong[q.id]){
      const n = (store.streak[q.id]||0) + 1;
      if(n >= 2){
        delete store.wrong[q.id];
        delete store.streak[q.id];
        if(!silent) emit('toast', '连续两次答对，已移出错题本 ✓');
      }else{
        store.streak[q.id] = n;
        if(!silent) emit('toast', '答对1次，再答对1次移出错题本');
      }
    }else delete store.streak[q.id];
  }else{
    delete store.streak[q.id];
    store.wrong[q.id] = (store.wrong[q.id]||0) + 1;
  }
  persist();
}

export { stats, setStats, typeStats, record };
