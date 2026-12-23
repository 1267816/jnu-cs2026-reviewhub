/* 顶栏高亮，纯 DOM。 */
function markNav(key){
  document.querySelectorAll('#nav button').forEach(b=>{
    const act = b.dataset.act;
    b.classList.toggle('on', (key==='home' && act==='home') || (key!=='home' && act==='view:'+key));
  });
}

export { markNav };
