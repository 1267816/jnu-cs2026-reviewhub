/* 会话域：练习会话的创建、恢复、计时、自动存档。
   本层不直接渲染，需要刷新界面时广播 'render'。 */
import { state } from '../core/state.js';
import { store, persist } from '../core/store.js';
import { QMAP } from '../data/index.js';
import { mmss } from '../core/utils.js';
import { emit } from '../core/bus.js';

let timerId = null;

function seedAnswers(ids, mode){
  const out = {};
  if(mode === 'exam') return out;
  ids.forEach(id=>{
    const p = store.progress[id];
    if(!p) return;
    const q = QMAP[id];
    if(!q) return;
    const ok = p === 'ok';
    const a = {submitted:true, ok, prev:true, v:null};
    if(ok){
      if(q.type==='choice' || q.type==='tf') a.v = q.ans;
      else if(q.type==='fill') a.v = Array.isArray(q.ans) ? q.ans[0] : q.ans;
      else if(q.type==='output') a.v = (q.ans && q.ans[0]) || '';
      else if(q.type==='codefill'){
        a.v = q.blanks.map(b=>b.a[0]);
        a.parts = q.blanks.map(()=>true);
      }
    }else if(q.type==='codefill'){
      a.parts = q.blanks.map(()=>false);
    }
    out[id] = a;
  });
  return out;
}
function makeSession({ids, mode, title, duration, baseElapsed, set, answers, fresh}){
  return {
    ids, mode, title, set: set || null,
    idx: 0,
    answers: answers || (fresh ? {} : seedAnswers(ids, mode)),
    fresh: !!fresh,
    startAt: Date.now(),
    baseElapsed: baseElapsed || 0,
    duration: duration || 0,
    revealed: false,
    finished: false
  };
}
function startSession(opts){
  const s = makeSession(opts);
  state.session = s;
  state.view = 'quiz';
  emit('render');
  startTimer();
  window.scrollTo({top:0, behavior:'smooth'});
}

/* ---- 进度留存：退出、关页面、刷新都不丢 ---- */
function sessionElapsed(s){
  return (s.baseElapsed || 0) + (Date.now() - s.startAt)/1000;
}
function answeredCount(s){
  return Object.keys(s.answers || {}).filter(id=>{
    const a = s.answers[id];
    return a && (a.submitted || a.v != null);
  }).length;
}
function persistSession(){
  const s = state.session;
  if(!s || s.finished) return;
  if(answeredCount(s) === 0 && s.idx === 0) return;   // 一题没做就不占位
  store.session = {
    ids: s.ids, mode: s.mode, title: s.title, set: s.set || null, idx: s.idx, answers: s.answers,
    duration: s.duration || 0, fresh: !!s.fresh, elapsed: Math.round(sessionElapsed(s)),
    answered: answeredCount(s), savedAt: Date.now()
  };
  persist();
}
function clearSession(){
  if(store.session){ delete store.session; persist(); }
}
function resumeSaved(){
  const sv = store.session;
  if(!sv || !Array.isArray(sv.ids) || !sv.ids.length) return false;
  const ids = sv.ids.filter(id=>QMAP[id]);
  if(!ids.length) return false;
  const mode = sv.mode || 'practice';
  const fresh = !!sv.fresh;
  const answers = Object.assign({}, fresh ? {} : seedAnswers(ids, mode), sv.answers || {});
  state.session = {
    ids,
    mode,
    title: sv.title || '继续上次练习',
    set: sv.set || null,
    idx: Math.min(sv.idx || 0, ids.length - 1),
    answers,
    fresh,
    startAt: Date.now(),
    baseElapsed: sv.elapsed || 0,
    duration: sv.duration || 0,
    revealed: !!sv.revealed,
    finished: false
  };
  state.view = 'quiz';
  emit('render');
  startTimer();
  return true;
}
/* 某一套是否有可恢复的存档 */
function savedForSet(no, setIds){
  const sv = store.session;
  if(!sv || sv.mode !== 'practice' || !Array.isArray(sv.ids) || !sv.ids.length) return null;
  if(sv.set === no) return sv;
  if(!sv.set && setIds && sv.ids.length === setIds.length && sv.ids[0] === setIds[0]) return sv;
  return null;
}

function curQ(){
  const s = state.session;
  return QMAP[s.ids[s.idx]];
}

function startTimer(){
  stopTimer();
  timerId = setInterval(tick, 250);
  tick();
}
function stopTimer(){
  if(timerId){ clearInterval(timerId); timerId = null; }
}
function tick(){
  const s = state.session;
  if(!s) return;
  if(s.finished){ stopTimer(); return; }
  const used = sessionElapsed(s);
  if(s.mode==='exam' && s.duration){
    const left = s.duration - used;
    emit('tick', {text: mmss(left), warn: left < 300});
    if(left <= 0){ emit('exam:timeout'); return; }
  }else{
    emit('tick', {text: mmss(used), warn: false});
  }
  if(!s._lastSave || Date.now() - s._lastSave > 4000){
    s._lastSave = Date.now();
    persistSession();
  }
}

export { seedAnswers, makeSession, startSession, sessionElapsed, answeredCount,
         persistSession, clearSession, resumeSaved, savedForSet, curQ, startTimer, stopTimer };
