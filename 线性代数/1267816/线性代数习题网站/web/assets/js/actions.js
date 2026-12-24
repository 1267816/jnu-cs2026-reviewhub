/* 控制器：把DOM事件翻译成领域动作。整个应用只有这一处做事件分发。 */
import { state } from './core/state.js';
import { store, persist } from './core/store.js';
import { SETS, QMAP, QUESTIONS } from './data/index.js';
import { SITE, TYPES, TYPE_ORDER, EXAM, RANDOM_COUNT } from './config.js';
import { shuffle } from './core/utils.js';
import { toast, closeModal, copyText, inputValue, blankValues, syncThemeBtn } from './core/dom.js';
import { emit } from './core/bus.js';
import { fixSymbols, isSelfAssess } from './core/judge.js';
import { curQ, resumeSaved, savedForSet, clearSession, persistSession,
         answeredCount, stopTimer, startTimer, startSession } from './domain/session.js';
import { selectAnswer, toggleMulti, confirmAnswer, submitText, submitFill,
         revealCalc, toggleCalcItem, setCalcAll, overrideCorrect, go, jump, finishExam, sessionStats } from './domain/quiz-flow.js';
import { buildSyncLink, syncSignature } from './domain/sync.js';
import { planExam, examSessionOpts } from './domain/exam.js';
import { chapterOf, pointsOf } from './domain/points.js';
import { viewHome } from './ui/home.js';
import { viewList } from './ui/list.js';
import { viewExam, examDraft, ensureDraft, pointsOfChapters, selectedPool } from './ui/exam.js';
import { showExport, showImport, doImport, copyCode, downloadCode } from './ui/modal.js';
import { openSearch, setFilter, moreResults } from './ui/search.js';

export function bindEvents() {
  /* 记住最后聚焦的填空输入框与光标位置：Tab 到符号键按 Enter 时也能插回原输入框 */
  let lastInput = null;
  let lastSel = null;
  const remember = el => {
    if (!el || !el.matches || !el.matches('#ansInput,[data-blank]')) return;
    lastInput = el;
    const start = el.selectionStart == null ? el.value.length : el.selectionStart;
    lastSel = {start, end: el.selectionEnd == null ? start : el.selectionEnd};
  };
  document.addEventListener('focusin', e => remember(e.target));
  document.addEventListener('focusout', e => { if (e.target === lastInput) remember(e.target); });
  document.addEventListener('keyup', e => { if (e.target === lastInput) remember(e.target); });
  document.addEventListener('mouseup', e => { if (e.target === lastInput) remember(e.target); });

  /* 点符号键时保持输入框焦点与光标位置 */
  document.addEventListener('mousedown', function (e) {
    if (e.target.closest('[data-sym]')) e.preventDefault();
  });
  document.addEventListener('click', function (e) {
    const key = e.target.closest('[data-sym]');
    if (key) {
      const s = state.session;
      const q = curQ();
      if (!s || !q || q.type !== 'fill' || q.auto === false) return;
      const a = s.answers[q.id] || {};
      if (a.submitted || (s.mode === 'exam' && s.revealed)) return;
      const active = document.activeElement;
      let input = active && active.matches && active.matches('#ansInput,[data-blank]') ? active : null;
      let start, end;
      if (input) {
        start = input.selectionStart == null ? input.value.length : input.selectionStart;
        end = input.selectionEnd == null ? start : input.selectionEnd;
      } else if (lastInput && document.contains(lastInput) && lastInput.matches('#ansInput,[data-blank]')) {
        input = lastInput;
        start = Math.min(lastSel ? lastSel.start : input.value.length, input.value.length);
        end = Math.min(lastSel ? lastSel.end : start, input.value.length);
      } else {
        input = document.querySelector('#ansInput,[data-blank]');
        if (!input) return;
        start = input.selectionStart == null ? input.value.length : input.selectionStart;
        end = input.selectionEnd == null ? start : input.selectionEnd;
      }
      const sym = key.dataset.sym;
      input.value = input.value.slice(0, start) + sym + input.value.slice(end);
      input.focus();
      try { input.setSelectionRange(start + sym.length, start + sym.length); } catch (err) {}
      remember(input);
      input.dispatchEvent(new Event('input', {bubbles: true}));
      return;
    }
    const el = e.target.closest('[data-act]');
    if (!el) return;
    if (el.classList.contains('modal-mask') && e.target.closest('.modal')) return;
    const act = el.dataset.act;
    const s = state.session;

    if (act === 'openSearch') {
      openSearch();
      return;
    }
    if (act === 'search:filter') {
      setFilter(el.dataset.v);
      return;
    }
    if (act === 'search:more') {
      moreResults();
      return;
    }
    if (act === 'search:open') {
      closeModal();
      startSession({ids: [el.dataset.id], mode: 'practice', title: '搜题练习', fresh: true});
      return;
    }
    if (act === 'transfer:export') {
      showExport();
      return;
    }
    if (act === 'transfer:import') {
      showImport();
      return;
    }
    if (act === 'closeModal') {
      closeModal();
      return;
    }
    if (act === 'copyCode') {
      copyCode();
      return;
    }
    if (act === 'downloadCode') {
      downloadCode();
      return;
    }
    if (act === 'doImport') {
      doImport();
      return;
    }
    if (act === 'copySyncLink') {
      const link = buildSyncLink();
      store.lastSyncSig = syncSignature();
      persist();
      copyText(link, '同步链接已复制（' + link.length + '字符），在另一台设备打开即可');
      setTimeout(() => {
        if (state.view === 'home') viewHome();
      }, 50);
      return;
    }
    if (act === 'home') {
      if (state.session) persistSession();
      viewHome();
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    if (act === 'theme') {
      const html = document.documentElement;
      const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
      html.dataset.theme = next;
      store.theme = next;
      if (SITE.themeKey) {
        try {
          localStorage.setItem(SITE.themeKey, next);
        } catch (e) {}
      }
      persist();
      syncThemeBtn();
      emit('render');
      return;
    }
    if (act === 'resume') {
      if (store.session && resumeSaved()) {
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      const nextQ = QUESTIONS.find(q => !store.progress[q.id]);
      const q = nextQ || QUESTIONS[0];
      if (!q) return;
      const set = SETS.find(x => x.no === q.set);
      if (!set) return;
      startSession({ids: set.ids, mode: 'practice', title: set.name + ' · 练习模式'});
      const idx = set.ids.indexOf(q.id);
      if (idx > 0) {
        state.session.idx = idx;
        emit('render');
      }
      return;
    }
    if (act === 'start:set') {
      const no = +el.dataset.set;
      const set = SETS.find(x => x.no === no);
      if (!set || !set.ids.length) return;
      if (savedForSet(no, set.ids) && resumeSaved()) {
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      startSession({ids: set.ids, mode: 'practice', title: set.name + ' · 练习模式', set: no});
      return;
    }
    if (act === 'point:chapter') {
      state.pointChapter = el.dataset.ch || '';
      viewHome();
      return;
    }
    if (act === 'start:point') {
      const ch = el.dataset.ch || '';
      const name = el.dataset.point || '';
      const ids = QUESTIONS.filter(q => chapterOf(q) === ch && pointsOf(q).includes(name)).map(q => q.id);
      if (!ids.length) return;
      const title = name + '，专项练习';
      const sv = store.session;
      if (sv && sv.mode === 'practice' && sv.title === title && resumeSaved()) {
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      startSession({ids, mode: 'practice', title});
      return;
    }
    if (act === 'start:type') {
      const t = el.dataset.type;
      if (!TYPES[t]) return;
      const ids = QUESTIONS.filter(q => q.type === t).map(q => q.id);
      if (!ids.length) return;
      const title = TYPES[t].name + ' · 专项练习';
      const sv = store.session;
      if (sv && sv.mode === 'practice' && sv.title === title && resumeSaved()) {
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      startSession({ids, mode: 'practice', title});
      return;
    }
    if (act === 'start:random') {
      const ids = shuffle(QUESTIONS.map(q => q.id)).slice(0, RANDOM_COUNT);
      if (!ids.length) return;
      startSession({ids, mode: 'practice', title: '随机' + ids.length + '题 · 快刷', fresh: true});
      return;
    }
    if (act === 'start:exam' || act === 'view:exam') {
      if (s) persistSession();
      viewExam();
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    if (act === 'exam:start') {
      ensureDraft();
      const plan = planExam(examDraft);
      if (!plan.ok) {
        toast(plan.error || '组卷失败，请调整条件');
        return;
      }
      startSession(examSessionOpts(plan, examDraft.minutes));
      return;
    }
    if (act === 'exam:allpoints') {
      ensureDraft();
      const ch = el.dataset.ch;
      const pts = pointsOfChapters([ch]);
      if (el.dataset.on === '1') {
        pts.forEach(p => { if (!examDraft.points.includes(p)) examDraft.points.push(p); });
      } else {
        examDraft.points = examDraft.points.filter(p => !pts.includes(p));
      }
      viewExam();
      return;
    }
    if (act === 'view:wrong') {
      if (state.session) persistSession();
      viewList('wrong');
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    if (act === 'view:fav') {
      if (state.session) persistSession();
      viewList('fav');
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    if (act === 'exit') {
      if (state.session && state.session.finished) {
        stopTimer();
        viewHome();
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      const a = state.session ? answeredCount(state.session) : 0;
      const progressed = s && (a > 0 || s.idx > 0);
      if (progressed) {
        persistSession();
        toast('进度已保存，下次进来可以继续');
      } else {
        clearSession();
      }
      stopTimer();
      viewHome();
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    if (act === 'resume:saved') {
      if (resumeSaved()) window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    if (act === 'discard:saved') {
      if (confirm('放弃上次未完成的答题进度？（已在题上判过的对错记录仍保留在题库统计里）')) {
        clearSession();
        viewHome();
      }
      return;
    }
    if (act === 'opt' || act === 'tf') {
      if (!s) return;
      selectAnswer(el.dataset.v);
      return;
    }
    if (act === 'multi') {
      if (!s) return;
      toggleMulti(el.dataset.v);
      return;
    }
    if (act === 'confirm') {
      confirmAnswer();
      return;
    }
    if (act === 'submit') {
      if (!s) return;
      const q = curQ();
      if (!q) return;
      if (q.type === 'fill' && q.auto === false) return;
      if (q.type === 'fill' && q.blanks && q.blanks.length) submitFill(blankValues());
      else submitText(inputValue('ansInput'));
      return;
    }
    if (act === 'revealCalc') {
      revealCalc();
      return;
    }
    if (act === 'calc:item') {
      toggleCalcItem(Number(el.dataset.i));
      return;
    }
    if (act === 'calc:all') {
      setCalcAll(el.dataset.v);
      return;
    }
    if (act === 'override') {
      overrideCorrect();
      return;
    }
    if (act === 'redo') {
      const q = curQ();
      if (q && state.session) {
        delete state.session.answers[q.id];
        persistSession();
        emit('render');
        toast('可以重新作答，作答后会自动更新这条记录');
      }
      return;
    }
    if (act === 'resetrun') {
      if (!confirm('把这一卷的作答全部清空，从第1题重新做？错题本与其它卷的记录不受影响。')) return;
      clearSession();
      state.session.answers = {};
      state.session.fresh = true;
      state.session.idx = 0;
      state.session.baseElapsed = 0;
      state.session.startAt = Date.now();
      state.session.revealed = false;
      state.session.finished = false;
      state.session._lastSave = 0;
      startTimer();
      emit('render');
      window.scrollTo({top: 0, behavior: 'smooth'});
      toast('已重置，从第1题开始');
      return;
    }
    if (act === 'next') {
      go(1);
      return;
    }
    if (act === 'prev') {
      go(-1);
      return;
    }
    if (act === 'jump') {
      jump(+el.dataset.i);
      return;
    }
    if (act === 'finish') {
      if (confirm('确定提前交卷？未作答的题不计分，也不会进入错题本。')) finishExam();
      return;
    }
    if (act === 'fav') {
      const id = el.dataset.id || (s && curQ() ? curQ().id : null);
      if (!id) return;
      if (store.fav[id]) {
        delete store.fav[id];
        toast('已取消收藏');
      } else {
        store.fav[id] = 1;
        toast('已收藏');
      }
      persist();
      if (state.view === 'quiz') emit('render');
      else if (state.view === 'fav' || state.view === 'wrong') viewList(state.view);
      return;
    }
    if (act === 'unwrong') {
      delete store.wrong[el.dataset.id];
      delete store.streak[el.dataset.id];
      persist();
      viewList('wrong');
      return;
    }
    if (act === 'unfav') {
      delete store.fav[el.dataset.id];
      persist();
      viewList('fav');
      return;
    }
    if (act === 'practice:one') {
      startSession({ids: [el.dataset.id], mode: 'practice', title: '单题重练', fresh: true});
      return;
    }
    if (act === 'practice:list') {
      const kind = el.dataset.kind;
      const ids = Object.keys(kind === 'wrong' ? store.wrong : store.fav).filter(id => QMAP[id]);
      if (!ids.length) return;
      startSession({ids, mode: 'practice', title: (kind === 'wrong' ? '错题重练' : '收藏重练') + ' · ' + ids.length + '题', fresh: true});
      return;
    }
    if (act === 'result:review') {
      if (!s) return;
      s.idx = 0;
      s.revealed = true;
      state.view = 'quiz';
      stopTimer();
      emit('render');
      return;
    }
    if (act === 'result:back') {
      if (!state.lastResult) return;
      stopTimer();
      state.lastResult = {session: state.lastResult.session, elapsed: Math.round(state.lastResult.elapsed || 0), ...sessionStats(state.lastResult.session)};
      emit('result');
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    if (act === 'result:retrywrong') {
      if (!s) return;
      const ids = s.ids.filter(id => {
        const a = s.answers[id];
        return a && a.submitted && !a.ok;
      });
      if (!ids.length) return;
      startSession({ids, mode: 'practice', title: '错题重练 · ' + ids.length + '题', fresh: true});
      return;
    }
    if (act === 'sheet:jump') {
      const side = document.querySelector('.quiz-side');
      if (side) side.scrollIntoView({behavior: 'smooth', block: 'start'});
      return;
    }
  });

  document.addEventListener('change', function (e) {
    const el = e.target.closest('[data-exam-field]');
    if (!el) return;
    ensureDraft();
    const f = el.dataset.examField;
    if (f === 'mode') { examDraft.mode = el.value; viewExam(); return; }
    if (f === 'chapter') {
      const pts = pointsOfChapters([el.value]);
      if (el.checked) {
        if (!examDraft.chapters.includes(el.value)) examDraft.chapters.push(el.value);
        pts.forEach(p => { if (!examDraft.points.includes(p)) examDraft.points.push(p); });
      } else {
        examDraft.chapters = examDraft.chapters.filter(x => x !== el.value);
        examDraft.points = examDraft.points.filter(p => !pts.includes(p));
      }
      viewExam();
      return;
    }
    if (f === 'point') {
      if (el.checked) {
        if (!examDraft.points.includes(el.value)) examDraft.points.push(el.value);
      } else {
        examDraft.points = examDraft.points.filter(x => x !== el.value);
      }
      viewExam();
      return;
    }
    if (f === 'template') { examDraft.templateId = el.value; viewExam(); return; }
    if (f === 'countMode') { examDraft.countMode = el.value; viewExam(); return; }
    if (f === 'onlyWeak') { examDraft.onlyWeak = el.checked; viewExam(); return; }
    if (f === 'weightByWeak') { examDraft.weightByWeak = el.checked; viewExam(); return; }
    if (f === 'count') {
      const v = Math.max(1, Math.min(selectedPool().length || 99, Math.round(Number(el.value) || 20)));
      examDraft.count = v;
      viewExam();
      return;
    }
    if (f === 'totalScore') {
      examDraft.totalScore = Math.max(5, Math.min(150, Math.round(Number(el.value) || 100)));
      viewExam();
      return;
    }
    if (f === 'minutes') {
      examDraft.minutes = Math.max(5, Math.min(240, Math.round(Number(el.value) || 120)));
      viewExam();
      return;
    }
  });

  document.addEventListener('input', function (e) {
    const s = state.session;
    if (!s) return;
    const q = curQ();
    if (!q) return;
    if (e.target.id === 'ansInput' || e.target.id === 'calcDraft') {
      const a = s.answers[q.id] || {};
      if (isSelfAssess(q)) {
        if (a.revealed) return;
      } else {
        if (a.submitted && s.mode !== 'exam') return;
        if (s.mode === 'exam' && s.revealed) return;
      }
      const fixed = fixSymbols(e.target.value);
      if (fixed !== e.target.value) {
        const pos = e.target.selectionStart;
        e.target.value = fixed;
        try {
          e.target.setSelectionRange(pos, pos);
        } catch (err) {}
      }
      a.v = fixed;
      s.answers[q.id] = a;
      remember(e.target);
    }
    if (e.target.dataset && e.target.dataset.blank != null) {
      const a = s.answers[q.id] || {};
      if (a.submitted && s.mode !== 'exam') return;
      if (s.mode === 'exam' && s.revealed) return;
      const fixed = fixSymbols(e.target.value);
      if (fixed !== e.target.value) {
        const pos = e.target.selectionStart;
        e.target.value = fixed;
        try {
          e.target.setSelectionRange(pos, pos);
        } catch (err) {}
      }
      const parts = Array.isArray(a.v) ? a.v.slice() : q.blanks.map(() => '');
      parts[+e.target.dataset.blank] = fixed;
      a.v = parts;
      s.answers[q.id] = a;
    }
  });

  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key || '').toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
      return;
    }
    if (e.key === 'Escape' && document.getElementById('searchInput')) {
      closeModal();
      return;
    }
    if (state.view !== 'quiz') return;
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea';
    const s = state.session;
    if (!s) return;
    const q = curQ();
    if (!q) return;

    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      if (isSelfAssess(q)) {
        const a = s.answers[q.id];
        if (!a || !a.revealed) revealCalc();
        return;
      }
      if (typing) {
        const a0 = s.answers[q.id];
        if (a0 && a0.submitted) {
          go(1);
          return;
        }
      }
      if (q.type === 'fill' && q.blanks && q.blanks.length) submitFill(blankValues());
      else if (q.type === 'fill' || q.type === 'text') submitText(inputValue('ansInput'));
      return;
    }

    if (e.key === 'Enter') {
      if (typing) {
        if (tag === 'textarea') return;
        if (e.target.dataset && e.target.dataset.blank != null) {
          e.preventDefault();
          const list = Array.from(document.querySelectorAll('[data-blank]'));
          const i = list.indexOf(e.target);
          if (i >= 0 && i < list.length - 1) {
            list[i + 1].focus();
            list[i + 1].select();
          } else {
            toast('这是最后一个空，确认后点「提交答案」');
          }
          return;
        }
        e.preventDefault();
        const a1 = s.answers[q.id];
        if (!a1 || !a1.submitted) submitText(inputValue('ansInput'));
        else go(1);
        return;
      }
      e.preventDefault();
      const pend = s.answers[q.id];
      if (pend && pend.v != null && !pend.submitted && !isSelfAssess(q)) {
        confirmAnswer();
        return;
      }
      go(1);
      return;
    }
    if (typing) return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    } else if (e.key.toLowerCase() === 'f') {
      const on = !store.fav[q.id];
      if (on) {
        store.fav[q.id] = 1;
        toast('已收藏');
      } else {
        delete store.fav[q.id];
        toast('已取消收藏');
      }
      persist();
      emit('render');
    } else if (q.type === 'choice' || q.type === 'multi') {
      const map = {a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3};
      const k = e.key.toLowerCase();
      if (k in map && map[k] < q.opts.length) {
        e.preventDefault();
        if (q.type === 'multi') toggleMulti('ABCD'[map[k]]);
        else selectAnswer('ABCD'[map[k]]);
      }
    } else if (q.type === 'tf') {
      if (e.key === '1') {
        e.preventDefault();
        selectAnswer('1');
      }
      if (e.key === '2') {
        e.preventDefault();
        selectAnswer('0');
      }
    }
  });
}
