/* 控制器：把 DOM 事件翻译成领域动作。整个应用只有这一处做事件分发，
   所以"按钮点了干什么"永远只需要看这个文件。 */
import { state } from './core/state.js';
import { store, persist } from './core/store.js';
import { SETS, QMAP, QUESTIONS } from './data/index.js';
import { TYPES, TYPE_ORDER, SET_NAMES, EXAM, RANDOM_COUNT } from './config.js';
import { shuffle } from './core/utils.js';
import { toast, closeModal, copyText, inputValue, blankValues, syncThemeBtn } from './core/dom.js';
import { emit } from './core/bus.js';
import { fixSymbols } from './core/judge.js';
import { curQ, resumeSaved, savedForSet, clearSession, persistSession,
         answeredCount, stopTimer, startTimer, startSession } from './domain/session.js';
import { selectAnswer, confirmAnswer, submitText, submitCodefill,
         overrideCorrect, go, jump, finishExam } from './domain/quiz-flow.js';
import { buildSyncLink, syncSignature } from './domain/sync.js';
import { viewHome } from './ui/home.js';
import { viewList } from './ui/list.js';
import { showExport, showImport, doImport, copyCode, downloadCode } from './ui/modal.js';
import { openSearch, setFilter } from './ui/search.js';

export function bindEvents(){
document.addEventListener('click', function(e){
  const el = e.target.closest('[data-act]');
  if(!el) return;
  if(el.classList.contains('modal-mask') && e.target.closest('.modal')) return;
  const act = el.dataset.act;
  const s = state.session;

  if(act === 'openSearch'){ openSearch(); return; }
  if(act === 'search:filter'){ setFilter(el.dataset.v); return; }
  if(act === 'search:open'){
    closeModal();
    startSession({ids:[el.dataset.id], mode:'practice', title:'搜题练习', fresh:true});
    return;
  }
  if(act === 'transfer:export'){ showExport(); return; }
  if(act === 'transfer:import'){ showImport(); return; }
  if(act === 'closeModal'){ closeModal(); return; }
  if(act === 'copyCode'){ copyCode(); return; }
  if(act === 'downloadCode'){ downloadCode(); return; }
  if(act === 'doImport'){ doImport(); return; }
  if(act === 'copySyncLink'){
    const link = buildSyncLink();
    store.lastSyncSig = syncSignature();
    persist();
    copyText(link, '同步链接已复制（' + link.length + ' 字符），在另一台设备打开即可');
    setTimeout(()=>{ if(state.view==='home') viewHome(); }, 50);
    return;
  }
  if(act === 'home'){ if(state.session) persistSession(); viewHome(); window.scrollTo({top:0,behavior:'smooth'}); return; }
  if(act === 'theme'){
    const html = document.documentElement;
    const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next; store.theme = next;
    try{ localStorage.setItem('reviewhub.nav.theme', next); }catch(e){}
    persist();
    syncThemeBtn();
    emit('render');
    return;
  }
  if(act === 'resume'){
    if(store.session && resumeSaved()){ window.scrollTo({top:0,behavior:'smooth'}); return; }
    const nextQ = QUESTIONS.find(q=>!store.progress[q.id]);
    const q = nextQ || QUESTIONS[0];
    const setIds = QUESTIONS.filter(x=>x.set===q.set).map(x=>x.id);
    startSession({ids: setIds, mode:'practice', title: SET_NAMES[q.set]+' · 练习模式'});
    const idx = setIds.indexOf(q.id);
    if(idx>0){ state.session.idx = idx; emit('render'); }
    return;
  }
  if(act === 'start:set'){
    const no = +el.dataset.set;
    const set = SETS.find(x=>x.no===no);
    if(!set) return;
    if(savedForSet(no, set.ids) && resumeSaved()){ window.scrollTo({top:0, behavior:'smooth'}); return; }
    startSession({ids: set.ids, mode:'practice', title: set.name+' · 练习模式', set: no});
    return;
  }
  if(act === 'start:type'){
    const t = el.dataset.type;
    const ids = QUESTIONS.filter(q=>q.type===t).map(q=>q.id);
    const title = TYPES[t].name+' · 专项练习';
    const sv = store.session;
    if(sv && sv.mode==='practice' && sv.title === title && resumeSaved()){ window.scrollTo({top:0,behavior:'smooth'}); return; }
    startSession({ids, mode:'practice', title});
    return;
  }
  if(act === 'start:random'){
    const ids = shuffle(QUESTIONS.map(q=>q.id)).slice(0, RANDOM_COUNT);
    startSession({ids, mode:'practice', title:'随机 ' + RANDOM_COUNT + ' 题 · 快刷', fresh:true});
    return;
  }
  if(act === 'start:exam'){
    const counts = EXAM.counts || {};
    let ids = [];
    TYPE_ORDER.forEach(t=>{
      const pool = shuffle(QUESTIONS.filter(q=>q.type===t).map(q=>q.id));
      ids = ids.concat(pool.slice(0, counts[t] || 0));
    });
    ids = shuffle(ids);
    const examTotal = ids.length;
    startSession({ids, mode:'exam', title:'模拟考试 · ' + examTotal + ' 题 / ' + EXAM.minutes + ' 分钟', duration: EXAM.minutes*60});
    toast(EXAM.minutes + ' 分钟内完成 ' + examTotal + ' 道题');
    return;
  }
  if(act === 'view:wrong'){ if(state.session) persistSession(); viewList('wrong'); window.scrollTo({top:0,behavior:'smooth'}); return; }
  if(act === 'view:fav'){ if(state.session) persistSession(); viewList('fav'); window.scrollTo({top:0,behavior:'smooth'}); return; }
  if(act === 'exit'){
    if(state.session && state.session.finished){
      stopTimer(); viewHome(); window.scrollTo({top:0,behavior:'smooth'}); return;
    }
    const a = state.session ? answeredCount(state.session) : 0;
    if(a > 0){ persistSession(); toast('进度已保存，下次进来可以继续'); }
    else { clearSession(); }
    stopTimer(); viewHome(); window.scrollTo({top:0,behavior:'smooth'}); return;
  }
  if(act === 'resume:saved'){
    if(resumeSaved()) window.scrollTo({top:0, behavior:'smooth'});
    return;
  }
  if(act === 'discard:saved'){
    if(confirm('放弃上次未完成的答题进度？（我已在题上判过的对错记录仍保留在题库统计里）')){
      clearSession(); viewHome();
    }
    return;
  }
  if(act === 'opt'){
    if(!s) return;
    selectAnswer(el.dataset.v); return;
  }
  if(act === 'tf'){
    if(!s) return;
    selectAnswer(el.dataset.v); return;
  }
  if(act === 'confirm'){ confirmAnswer(); return; }
  if(act === 'submit'){
    if(!s) return;
    if(curQ().type==='codefill') submitCodefill(blankValues());
    else submitText(inputValue('ansInput'));
    return;
  }
  if(act === 'override'){ overrideCorrect(); return; }
  if(act === 'redo'){
    const q = curQ();
    if(q && state.session){
      delete state.session.answers[q.id];
      persistSession(); emit('render'); toast('可以重新作答，作答后会自动更新这条记录');
    }
    return;
  }
  if(act === 'resetrun'){
    if(!confirm('把这一卷的作答全部清空，从第 1 题重新做？错题本与其它卷的记录不受影响。')) return;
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
    emit('render'); window.scrollTo({top:0, behavior:'smooth'});
    toast('已重置，从第 1 题开始');
    return;
  }
  if(act === 'next'){ go(1); return; }
  if(act === 'prev'){ go(-1); return; }
  if(act === 'jump'){ jump(+el.dataset.i); return; }
  if(act === 'finish'){
    if(confirm('确定提前交卷？未作答的题不计分，也不会进入错题本。')) finishExam();
    return;
  }
  if(act === 'fav'){
    const id = el.dataset.id || (s && curQ() ? curQ().id : null);
    if(!id) return;
    if(store.fav[id]){ delete store.fav[id]; toast('已取消收藏'); }
    else { store.fav[id] = 1; toast('已收藏 ★'); }
    persist();
    if(state.view==='quiz') emit('render'); else if(state.view==='fav'||state.view==='wrong') viewList(state.view);
    return;
  }
  if(act === 'unwrong'){ delete store.wrong[el.dataset.id]; delete store.streak[el.dataset.id]; persist(); viewList('wrong'); return; }
  if(act === 'unfav'){ delete store.fav[el.dataset.id]; persist(); viewList('fav'); return; }
  if(act === 'practice:one'){
    startSession({ids:[el.dataset.id], mode:'practice', title:'单题重练', fresh:true});
    return;
  }
  if(act === 'practice:list'){
    const kind = el.dataset.kind;
    const ids = Object.keys(kind==='wrong'? store.wrong : store.fav).filter(id=>QMAP[id]);
    if(!ids.length) return;
    startSession({ids, mode:'practice', title:(kind==='wrong'?'错题重练':'收藏重练')+' · '+ids.length+' 题', fresh:true});
    return;
  }
  if(act === 'result:review'){
    if(!s) return;
    s.idx = 0; s.revealed = true; state.view='quiz'; stopTimer(); emit('render');
    return;
  }
  if(act === 'result:retrywrong'){
    if(!s) return;
    const ids = s.ids.filter(id=>{
      const a = s.answers[id];
      return a && a.submitted && !a.ok;
    });
    if(!ids.length) return;
    startSession({ids, mode:'practice', title:'错题重练 · '+ids.length+' 题', fresh:true});
    return;
  }
  if(act === 'sheet:jump'){
    const side = document.querySelector('.quiz-side');
    if(side) side.scrollIntoView({behavior:'smooth', block:'start'});
    return;
  }
});

document.addEventListener('input', function(e){
  const s = state.session;
  if(!s) return;
  const q = curQ();
  if(!q) return;
  if(e.target.id === 'ansInput'){
    const a = s.answers[q.id] || {};
    if(a.submitted && s.mode !== 'exam') return;
    if(s.mode === 'exam' && s.revealed) return;
    const fixed = fixSymbols(e.target.value);
    if(fixed !== e.target.value){
      const pos = e.target.selectionStart;
      e.target.value = fixed;
      try{ e.target.setSelectionRange(pos, pos); }catch(err){}
    }
    a.v = fixed;
    s.answers[q.id] = a;
  }
  if(e.target.dataset && e.target.dataset.blank != null){
    const a = s.answers[q.id] || {};
    if(a.submitted && s.mode !== 'exam') return;
    if(s.mode === 'exam' && s.revealed) return;
    const fixed = fixSymbols(e.target.value);
    if(fixed !== e.target.value){
      const pos = e.target.selectionStart;
      e.target.value = fixed;
      try{ e.target.setSelectionRange(pos, pos); }catch(err){}
    }
    const parts = Array.isArray(a.v) ? a.v.slice() : q.blanks.map(()=>'');
    parts[+e.target.dataset.blank] = fixed;
    a.v = parts;
    s.answers[q.id] = a;
  }
});

document.addEventListener('keydown', function(e){
  if((e.ctrlKey || e.metaKey) && (e.key||'').toLowerCase() === 'k'){
    e.preventDefault();
    openSearch();
    return;
  }
  if(e.key === 'Escape' && document.getElementById('searchInput')){
    closeModal();
    return;
  }
  if(state.view !== 'quiz') return;
  const tag = (e.target.tagName||'').toLowerCase();
  const typing = tag==='input' || tag==='textarea';
  const s = state.session;
  if(!s) return;
  const q = curQ();

  // Ctrl / Cmd + Enter：任何时候都当作“提交答案”
  if(e.key === 'Enter' && (e.ctrlKey || e.metaKey)){
    e.preventDefault();
    if(typing){
      const a0 = s.answers[q.id];
      if(a0 && a0.submitted){ go(1); return; }
    }
    if(q.type==='codefill') submitCodefill(blankValues());
    else if(q.type==='output' || q.type==='fill') submitText(inputValue('ansInput'));
    return;
  }

  if(e.key === 'Enter'){
    if(typing){
      // 程序结果题是多行文本：回车就是换行，不提交
      if(tag === 'textarea') return;
      // 程序填空：回车跳到下一个空，不提交
      if(e.target.dataset && e.target.dataset.blank != null){
        e.preventDefault();
        const list = Array.from(document.querySelectorAll('[data-blank]'));
        const i = list.indexOf(e.target);
        if(i >= 0 && i < list.length-1){
          list[i+1].focus(); list[i+1].select();
        }else{
          toast('这是最后一个空，确认后点「提交答案」');
        }
        return;
      }
      // 单空填空题：回车即提交，已提交则进入下一题
      e.preventDefault();
      const a1 = s.answers[q.id];
      if(!a1 || !a1.submitted) submitText(inputValue('ansInput')); else go(1);
      return;
    }
    e.preventDefault();
    const pend = s.answers[q.id];
    if(pend && pend.v != null && !pend.submitted){ confirmAnswer(); return; }
    go(1);
    return;
  }
  if(typing) return;

  if(e.key === 'ArrowRight'){ e.preventDefault(); go(1); }
  else if(e.key === 'ArrowLeft'){ e.preventDefault(); go(-1); }
  else if(e.key.toLowerCase() === 'f'){
    const on = !store.fav[q.id];
    if(on){ store.fav[q.id]=1; toast('已收藏 ★'); } else { delete store.fav[q.id]; toast('已取消收藏'); }
    persist(); emit('render');
  }
  else if(q.type==='choice'){
    const map = {a:0,b:1,c:2,d:3,'1':0,'2':1,'3':2,'4':3};
    const k = e.key.toLowerCase();
    if(k in map && map[k] < q.opts.length){
      e.preventDefault(); selectAnswer('ABCD'[map[k]]);
    }
  }
  else if(q.type==='tf'){
    if(e.key==='1'){ e.preventDefault(); selectAnswer('1'); }
    if(e.key==='2'){ e.preventDefault(); selectAnswer('0'); }
  }
});
}
