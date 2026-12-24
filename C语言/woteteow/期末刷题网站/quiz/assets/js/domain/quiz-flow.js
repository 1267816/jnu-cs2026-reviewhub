/* 答题流程域：选中、确认、提交、翻页、交卷。只改数据并发事件，不碰 DOM。 */
import { state } from '../core/state.js';
import { persist } from '../core/store.js';
import { QMAP } from '../data/index.js';
import { isRight, judgeCodefill } from '../core/judge.js';
import { record } from './progress.js';
import { curQ, clearSession, stopTimer, sessionElapsed } from './session.js';
import { emit } from '../core/bus.js';

function selectAnswer(v){
  const s = state.session, q = curQ();
  if(!s || !q) return;
  const a = s.answers[q.id] || {};
  if(a.submitted && s.mode==='practice') return;
  if(s.mode==='exam' && s.revealed) return;
  s.answers[q.id] = {v, submitted:false};   // 只选中，不判题
  emit('render');
}
function confirmAnswer(){
  const s = state.session, q = curQ();
  if(!s || !q) return;
  const a = s.answers[q.id];
  if(!a || a.v == null || a.submitted) return;
  a.ok = isRight(q, a.v);
  a.submitted = true;
  if(s.mode==='practice') record(q, a.ok);
  emit('render');
}

function submitText(val){
  const s = state.session, q = curQ();
  if(!s) return;
  const a = s.answers[q.id] || {};
  if(a.submitted && s.mode !== 'exam') return;
  if(s.mode === 'exam' && s.revealed) return;
  const ok = isRight(q, val);
  s.answers[q.id] = {v:val, ok, submitted:true};
  if(s.mode==='practice') record(q, ok);
  emit('render');
  if(s.mode==='practice') emit('feedback');
}
function submitCodefill(vals){
  const s = state.session, q = curQ();
  if(!s || !q) return;
  const a = s.answers[q.id] || {};
  if(a.submitted && s.mode !== 'exam') return;
  if(s.mode === 'exam' && s.revealed) return;
  vals = Array.isArray(vals) ? vals : [];
  const {ok, parts} = judgeCodefill(q, vals);
  s.answers[q.id] = {v:vals, ok, submitted:true, parts};
  if(s.mode==='practice') record(q, ok);
  emit('render');
}
function overrideCorrect(){
  const s = state.session, q = curQ();
  const a = s.answers[q.id];
  if(!a) return;
  a.ok = true;
  if(q.type==='codefill') a.parts = q.blanks.map(()=>true);
  record(q, true);
  emit('render');
  emit('toast', '已记为答对');
}

function go(delta){
  const s = state.session;
  if(!s) return;
  const n = s.idx + delta;
  if(n < 0) return;
  if(n >= s.ids.length){
    if(s.mode==='exam' && !s.revealed){ finishExam(); return; }
    finishPractice(); return;
  }
  s.idx = n;
  emit('render');
  window.scrollTo({top:0, behavior:'smooth'});
}
function jump(i){
  const s = state.session; if(!s) return;
  s.idx = Math.max(0, Math.min(s.ids.length-1, i));
  emit('render');
  window.scrollTo({top:0, behavior:'smooth'});
}

function sessionStats(s){
  let ok=0, no=0, answered=0;
  s.ids.forEach(id=>{
    const a = s.answers[id];
    const counted = a && (a.submitted || (s.mode==='exam' && a.v != null));
    if(!counted) return;
    answered++;
    const right = (a.ok === true) || (a.ok == null && isRight(QMAP[id], a.v));
    right ? ok++ : no++;
  });
  return {ok, no, answered, total:s.ids.length};
}
function finishPractice(){
  const s = state.session;
  if(!s) return;
  if(s.finished && state.lastResult){
    state.lastResult = {session:s, elapsed:state.lastResult.elapsed != null ? state.lastResult.elapsed : Math.round(sessionElapsed(s)), ...sessionStats(s)};
    stopTimer();
    emit('result');
    return;
  }
  s.revealed = true;
  s.finished = true;
  state.lastResult = {session:s, elapsed:Math.round(sessionElapsed(s)), ...sessionStats(s)};
  clearSession();
  stopTimer();
  emit('result');
}
function finishExam(auto){
  const s = state.session;
  if(!s || s.revealed) return;
  s.revealed = true;
  s.ids.forEach(id=>{
    const a = s.answers[id];
    if(a && (a.submitted || a.v != null)){
      const q = QMAP[id];
      if(q.type==='codefill'){
        const res = judgeCodefill(q, a.v);
        a.ok = res.ok; a.parts = res.parts;
      }else{
        a.ok = isRight(q, a.v);
      }
      a.submitted = true;
      record(q, a.ok, true);
    }
  });
  persist();
  s.finished = true;
  state.lastResult = {session:s, elapsed:Math.round(sessionElapsed(s)), ...sessionStats(s)};
  clearSession();
  stopTimer();
  emit('result', auto ? '时间到，已自动交卷' : '');
}

export { selectAnswer, confirmAnswer, submitText, submitCodefill, overrideCorrect,
         go, jump, sessionStats, finishPractice, finishExam };
