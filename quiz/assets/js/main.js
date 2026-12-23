/* 应用入口：装配依赖、接事件、启动。这里是唯一把 domain 和 ui 接起来的地方。 */
import { store, persist } from './core/store.js';
import { on } from './core/bus.js';
import { toast, setTimerText, scrollToFeedback } from './core/dom.js';
import { viewHome } from './ui/home.js';
import { viewResult } from './ui/result.js';
import { rerender } from './ui/router.js';
import { finishExam } from './domain/quiz-flow.js';
import { mergeProgress, decodeSyncCode } from './domain/sync.js';
import { bindEvents } from './actions.js';

/* 领域事件 -> 视图动作。domain 只广播，DOM 细节全部在这里收口。 */
on('render', rerender);
on('result', note => viewResult(note));
on('exam:timeout', () => finishExam(true));
on('toast', msg => toast(msg));
on('tick', p => setTimerText(p.text, p.warn));
on('feedback', scrollToFeedback);

document.documentElement.dataset.theme = store.theme || 'dark';

function applySyncFromHash(){
  const m = (location.hash || '').match(/sync=([^&]+)/);
  if(!m) return 0;
  let n = 0;
  try{
    n = mergeProgress(decodeSyncCode(m[1]));
    persist();
  }catch(e){ n = 0; }
  history.replaceState(null, '', location.pathname + location.search);
  if(n) viewHome();
  setTimeout(()=>toast(n ? ('已同步 ' + n + ' 题记录') : '记录已是最新'), 600);
  return n;
}

bindEvents();
applySyncFromHash();
viewHome();
