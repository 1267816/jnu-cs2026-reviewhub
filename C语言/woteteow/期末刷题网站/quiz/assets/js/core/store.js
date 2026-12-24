/* 持久化层：全部用户数据只落在这一个 localStorage key 里。 */
/* ==================== 本地存储 ==================== */
const LSKEY = 'cquiz.v1';
let store = {progress:{}, wrong:{}, fav:{}, streak:{}, theme:'dark'};
try{
  const raw = localStorage.getItem(LSKEY);
  if(raw) store = Object.assign(store, JSON.parse(raw));
}catch(e){}
if(!store.streak || typeof store.streak !== 'object') store.streak = {};
function persist(){
  try{ localStorage.setItem(LSKEY, JSON.stringify(store)); }catch(e){}
}

export { LSKEY, store, persist };
