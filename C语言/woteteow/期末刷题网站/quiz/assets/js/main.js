/* 应用入口：装配依赖、接事件、启动。这里是唯一把 domain 和 ui 接起来的地方。 */
import { store, persist } from './core/store.js';
import { on } from './core/bus.js';
import { toast, setTimerText, scrollToFeedback, syncThemeBtn } from './core/dom.js';
import { viewHome } from './ui/home.js';
import { viewResult } from './ui/result.js';
import { rerender } from './ui/router.js';
import { finishExam } from './domain/quiz-flow.js';
import { mergeProgress, decodeSyncCode, syncSignature } from './domain/sync.js';
import { bindEvents } from './actions.js';

/* 领域事件 -> 视图动作。domain 只广播，DOM 细节全部在这里收口。 */
on('render', rerender);
on('result', note => viewResult(note));
on('exam:timeout', () => finishExam(true));
on('toast', msg => toast(msg));
on('tick', p => setTimerText(p.text, p.warn));
on('feedback', scrollToFeedback);

/* 主题与导航页共用 reviewhub.nav.theme；没有设置时跟随系统 */
const THEME_KEY = 'reviewhub.nav.theme';
function savedTheme(){
  try{
    const t = localStorage.getItem(THEME_KEY);
    if(t === 'light' || t === 'dark') return t;
  }catch(e){}
  return null;
}
function resolveTheme(){
  const saved = savedTheme();
  if(saved) return saved;
  if(store.theme === 'light') return 'light';
  return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
}
function applyTheme(){
  document.documentElement.dataset.theme = resolveTheme();
  syncThemeBtn();
}
applyTheme();
window.addEventListener('storage', e=>{
  if(e.key === THEME_KEY){ applyTheme(); }
});
if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').addEventListener){
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ()=>{
    if(!savedTheme()) applyTheme();
  });
}

function applySyncFromHash(){
  const m = (location.hash || '').match(/sync=([^&]+)/);
  if(!m) return 0;
  let n = 0;
  try{
    n = mergeProgress(decodeSyncCode(m[1]));
    store.lastSyncSig = syncSignature();
    persist();
  }catch(e){
    history.replaceState(null, '', location.pathname + location.search);
    setTimeout(()=>toast('同步链接无效或已过期'), 600);
    return 0;
  }
  history.replaceState(null, '', location.pathname + location.search);
  if(n) viewHome();
  setTimeout(()=>toast(n ? ('已同步 ' + n + ' 题记录') : '记录已是最新'), 600);
  return n;
}

bindEvents();
applySyncFromHash();
viewHome();
