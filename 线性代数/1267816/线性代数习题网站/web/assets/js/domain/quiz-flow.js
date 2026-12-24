/* 答题流程域：选中、确认、提交、翻页、自评。只改数据并发事件，不碰DOM。 */
import { state } from '../core/state.js';
import { persist } from '../core/store.js';
import { QMAP } from '../data/index.js';
import { isRight, judgeFill } from '../core/judge.js';
import { record, normStatus, scoreOf } from './progress.js';
import { curQ, clearSession, stopTimer, sessionElapsed, scoreFor } from './session.js';
import { emit } from '../core/bus.js';

function selectAnswer(v) {
  const s = state.session;
  const q = curQ();
  if (!s || !q) return;
  const a = s.answers[q.id] || {};
  if (a.submitted && s.mode === 'practice') return;
  if (s.mode === 'exam' && s.revealed) return;
  s.answers[q.id] = {v, submitted: false};
  emit('render');
}

function toggleMulti(v) {
  const s = state.session;
  const q = curQ();
  if (!s || !q || q.type !== 'multi') return;
  const a = s.answers[q.id] || {};
  if (a.submitted && s.mode === 'practice') return;
  if (s.mode === 'exam' && s.revealed) return;
  const arr = Array.isArray(a.v) ? a.v.slice() : [];
  const i = arr.indexOf(v);
  if (i >= 0) arr.splice(i, 1);
  else arr.push(v);
  s.answers[q.id] = {v: arr, submitted: false};
  emit('render');
}

function confirmAnswer() {
  const s = state.session;
  const q = curQ();
  if (!s || !q) return;
  const a = s.answers[q.id];
  if (!a || a.v == null) return;
  if (a.submitted && s.mode === 'practice') return;
  if (Array.isArray(a.v) && !a.v.length) return;
  a.ok = isRight(q, a.v);
  a.status = a.ok ? 'ok' : 'no';
  a.submitted = true;
  if (s.mode === 'practice') record(q, a.status, a.ok ? scoreFor(q, s) : 0);
  emit('render');
  if (s.mode === 'practice') emit('feedback');
}

function submitText(val) {
  const s = state.session;
  const q = curQ();
  if (!s || !q) return;
  const a = s.answers[q.id] || {};
  if (a.submitted && s.mode !== 'exam') return;
  if (s.mode === 'exam' && s.revealed) return;
  const ok = isRight(q, val);
  const status = ok ? 'ok' : 'no';
  s.answers[q.id] = {v: val, ok, status, score: ok ? q.score : 0, submitted: true};
  if (s.mode === 'practice') record(q, status, ok ? q.score : 0);
  emit('render');
  if (s.mode === 'practice') emit('feedback');
}

function submitFill(vals) {
  const s = state.session;
  const q = curQ();
  if (!s || !q) return;
  const a = s.answers[q.id] || {};
  if (a.submitted && s.mode !== 'exam') return;
  if (s.mode === 'exam' && s.revealed) return;
  vals = Array.isArray(vals) ? vals : [vals];
  const {ok, parts} = judgeFill(q, vals);
  const status = ok ? 'ok' : 'no';
  s.answers[q.id] = {v: vals, ok, status, score: ok ? q.score : 0, submitted: true, parts};
  if (s.mode === 'practice') record(q, status, ok ? q.score : 0);
  emit('render');
  if (s.mode === 'practice') emit('feedback');
}

/* 解答题：先看参考答案与评分标准，再三档自评。 */
function revealCalc() {
  const s = state.session;
  const q = curQ();
  if (!s || !q || q.type !== 'calc') return;
  const a = s.answers[q.id] || {};
  if (a.revealed) return;
  a.revealed = true;
  s.answers[q.id] = a;
  emit('render');
}

function selfAssess(v) {
  const s = state.session;
  const q = curQ();
  if (!s || !q || q.type !== 'calc') return;
  if (s.mode === 'exam' && !s.revealed) return;
  const a = s.answers[q.id] || {};
  const status = normStatus(v);
  const full = scoreFor(q, s);
  a.revealed = true;
  a.submitted = true;
  a.status = status;
  a.ok = status === 'ok';
  a.score = scoreOf(q, status, full);
  s.answers[q.id] = a;
  record(q, status, a.score);
  if (s.mode === 'exam' && s.finished) {
    state.lastResult = {session: s, elapsed: Math.round(sessionElapsed(s)), ...sessionStats(s)};
  }
  emit('render');
  emit('toast', status === 'ok' ? '已记为完全正确' : status === 'partial' ? '已记为部分正确，已放入错题本' : '已记为没答对，已放入错题本');
}

function overrideCorrect() {
  const s = state.session;
  const q = curQ();
  if (!s || !q || q.type === 'calc') return;
  const a = s.answers[q.id];
  if (!a) return;
  a.ok = true;
  a.status = 'ok';
  a.score = scoreFor(q, s);
  if (q.type === 'fill' && q.blanks && q.blanks.length) a.parts = q.blanks.map(() => true);
  record(q, 'ok', a.score);
  emit('render');
  emit('toast', '已记为答对');
}

function go(delta) {
  const s = state.session;
  if (!s) return;
  const n = s.idx + delta;
  if (n < 0) return;
  if (n >= s.ids.length) {
    if (s.finished) {
      if (state.lastResult) {
        state.lastResult = {session: s, elapsed: state.lastResult.elapsed != null ? state.lastResult.elapsed : Math.round(sessionElapsed(s)), ...sessionStats(s)};
      }
      emit('result');
      return;
    }
    if (s.mode === 'exam' && !s.revealed) {
      finishExam();
      return;
    }
    finishPractice();
    return;
  }
  s.idx = n;
  emit('render');
  window.scrollTo({top: 0, behavior: 'smooth'});
}

function jump(i) {
  const s = state.session;
  if (!s) return;
  s.idx = Math.max(0, Math.min(s.ids.length - 1, i));
  emit('render');
  window.scrollTo({top: 0, behavior: 'smooth'});
}

function sessionStats(s) {
  let ok = 0, partial = 0, no = 0, answered = 0, score = 0, maxScore = 0, totalScore = 0, pendingCalc = 0;
  s.ids.forEach(id => {
    const a = s.answers[id];
    const q = QMAP[id];
    if (!q) return;
    const full = scoreFor(q, s);
    totalScore += full;
    if (!a) {
      if (q.type === 'calc') pendingCalc++;
      return;
    }
    const counted = q.type === 'calc' ? !!a.submitted : (a.submitted || (s.mode === 'exam' && a.v != null));
    if (!counted) {
      if (q.type === 'calc') pendingCalc++;
      return;
    }
    answered++;
    const st = a.status || (a.ok === true ? 'ok' : 'no');
    if (st === 'ok') ok++;
    else if (st === 'partial') partial++;
    else no++;
    score += a.score != null ? Number(a.score) : (st === 'ok' ? full : 0);
    maxScore += full;
  });
  return {ok, partial, no, answered, score, maxScore, totalScore, pendingCalc, total: s.ids.length};
}

function finishPractice() {
  const s = state.session;
  if (!s) return;
  if (s.finished && state.lastResult) {
    state.lastResult = {session: s, elapsed: state.lastResult.elapsed != null ? state.lastResult.elapsed : Math.round(sessionElapsed(s)), ...sessionStats(s)};
    stopTimer();
    emit('result');
    return;
  }
  s.revealed = true;
  s.finished = true;
  state.lastResult = {session: s, elapsed: Math.round(sessionElapsed(s)), ...sessionStats(s)};
  clearSession();
  stopTimer();
  emit('result');
}

function finishExam(auto) {
  const s = state.session;
  if (!s || s.revealed) return;
  s.revealed = true;
  s.ids.forEach(id => {
    const a = s.answers[id];
    const q = QMAP[id];
    if (!a || !q || q.type === 'calc') return;
    if (a.submitted || a.v != null) {
      if (q.type === 'fill' && q.blanks && q.blanks.length) {
        const res = judgeFill(q, a.v);
        a.ok = res.ok;
        a.parts = res.parts;
      } else {
        a.ok = isRight(q, a.v);
      }
      a.status = a.ok ? 'ok' : 'no';
      a.submitted = true;
      a.score = a.ok ? scoreFor(q, s) : 0;
      record(q, a.status, a.score, true);
    }
  });
  persist();
  s.finished = true;
  state.lastResult = {session: s, elapsed: Math.round(sessionElapsed(s)), ...sessionStats(s)};
  clearSession();
  stopTimer();
  emit('result', auto ? '时间到，已自动交卷' : '');
}

export {selectAnswer, toggleMulti, confirmAnswer, submitText, submitFill,
        revealCalc, selfAssess, overrideCorrect, go, jump, sessionStats,
        finishPractice, finishExam};
