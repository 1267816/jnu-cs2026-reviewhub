/* 独立OJ分页入口：不参与理论题库路由。 */
import { toast } from '../core/dom.js';
import { handleOJClick, bindOJEvents, viewOJ, openProblem } from './ui.js';

document.addEventListener('click', function(e){
  const el = e.target.closest('[data-act]');
  if(!el) return;
  if(el.classList.contains('modal-mask') && e.target.closest('.modal')) return;
  const act = el.dataset.act;
  if(act && act.startsWith('oj:')){ handleOJClick(act, el); return; }
  if(act === 'theme'){
    const html = document.documentElement;
    const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next;
    try{ localStorage.setItem('reviewhub.nav.theme', next); }catch(err){}
    toast(next === 'dark' ? '已切换深色' : '已切换浅色');
    return;
  }
});

bindOJEvents();
viewOJ(false);

function openDirect(){
  const m = (location.hash || '').match(/^#oj\/(OJ-\d+)$/);
  if(m) openProblem(m[1]);
}
setTimeout(openDirect, 120);
setTimeout(openDirect, 600);
window.addEventListener('hashchange', openDirect);
