/* 同步域：把进度压成短码/链接，也负责反向解码与合并。
   编码格式版本号写在字符串开头（当前 "3."，按题目id编码）；保留 "2." 与早期长链接解码分支。
   旧版 "2." 位图按题目顺序编码，调序会错位，因此解码时按 legacyOrder() 固化的历史顺序还原。 */
import { store } from '../core/store.js';
import { QMAP } from '../data/index.js';

function exportCode(){
  return JSON.stringify({app:'cquiz', v:1, ts:Date.now(),
    progress:store.progress, wrong:store.wrong, fav:store.fav});
}

function mergeProgress(data){
  if(!data || typeof data !== 'object') return 0;
  const prog = data.progress || data.p || {};
  const wrong = data.wrong || data.w || {};
  const fav = data.fav || data.f || {};
  const changed = new Set();
  /* 只升不降：旧链接不会把已经答对的题改回错，避免打开过期链接回退进度 */
  Object.keys(prog).forEach(k=>{
    if(!QMAP[k]) return;
    const v = prog[k] === 'ok' ? 'ok' : 'no';
    const cur = store.progress[k];
    if(!cur){ store.progress[k] = v; changed.add(k); return; }
    if(cur === 'no' && v === 'ok'){ store.progress[k] = 'ok'; changed.add(k); }
  });
  Object.keys(wrong).forEach(k=>{
    if(!QMAP[k] || store.progress[k] === 'ok') return;
    const v = Math.max(1, wrong[k] || 1);
    if((store.wrong[k] || 0) < v){ store.wrong[k] = v; changed.add(k); }
  });
  Object.keys(fav).forEach(k=>{
    if(QMAP[k] && !store.fav[k]){ store.fav[k] = 1; changed.add(k); }
  });
  return changed.size;
}

function b64dec(str){
  str = str.replace(/-/g,'+').replace(/_/g,'/');
  while(str.length % 4) str += '=';
  return decodeURIComponent(escape(atob(str)));
}
/* 固化 v2 链接的题目顺序，确保后续调整题库顺序时旧同步链接不会错位。 */
function legacyOrder(){
  const counts = {choice:15, tf:10, fill:10, output:8, codefill:7};
  const ids = [];
  for(let s=1;s<=3;s++){
    for(const type of Object.keys(counts)){
      for(let i=1;i<=counts[type];i++) ids.push('s'+s+'-'+type+'-'+i);
    }
  }
  return ids;
}
/* v2 紧凑编码：每题 2 bit（未答/对/错）+ 每题 1 bit（收藏），150 题只有 ~80 个字符 */
function packBits(arr, per){
  const bytes = []; let cur = 0, bits = 0;
  arr.forEach(v=>{
    cur |= (v & ((1<<per)-1)) << bits; bits += per;
    while(bits >= 8){ bytes.push(cur & 255); cur >>= 8; bits -= 8; }
  });
  if(bits > 0) bytes.push(cur & 255);
  let bin = ''; bytes.forEach(b=>bin += String.fromCharCode(b));
  return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function unpackBits(str, per, count){
  let t = (str||'').replace(/-/g,'+').replace(/_/g,'/');
  while(t.length % 4) t += '=';
  const bin = atob(t);
  const bytes = []; for(let i=0;i<bin.length;i++) bytes.push(bin.charCodeAt(i));
  const out = []; let cur = 0, bits = 0, bi = 0;
  const mask = (1<<per)-1;
  for(let i=0;i<count;i++){
    while(bits < per){ cur |= (bytes[bi++]||0) << bits; bits += 8; }
    out.push(cur & mask); cur >>= per; bits -= per;
  }
  return out;
}
/* v3：按题目id自描述编码，只写有状态的题，增删或调整题目顺序都不会错位。
   条目格式 id:状态[w错次数36进制][f]，状态 1=ok、2=no；单独收藏题写 id:f。 */
function encodeSyncCode(){
  const parts = [];
  const put = (id, tag) => { if(QMAP[id]) parts.push(id + ':' + tag); };
  Object.keys(store.progress).sort().forEach(id=>{
    const p = store.progress[id];
    if(p !== 'ok' && p !== 'no') return;
    let tag = p === 'ok' ? '1' : '2';
    if(p === 'no' && (store.wrong[id] || 0) > 1) tag += 'w' + (store.wrong[id]).toString(36);
    if(store.fav[id]) tag += 'f';
    put(id, tag);
  });
  Object.keys(store.wrong).sort().forEach(id=>{
    if(store.progress[id]) return;
    put(id, '2w' + Math.max(1, store.wrong[id] || 1).toString(36) + (store.fav[id] ? 'f' : ''));
  });
  Object.keys(store.fav).sort().forEach(id=>{
    if(store.progress[id] || store.wrong[id]) return;
    put(id, 'f');
  });
  return '3.' + parts.join(',');
}
function decodeSyncCode(code){
  code = (code || '').trim();
  try{ code = decodeURIComponent(code); }catch(e){}
  if(code.indexOf('3.') === 0){
    const p = {}, w = {}, f = {};
    (code.slice(2) || '').split(',').filter(Boolean).forEach(item=>{
      const i = item.indexOf(':');
      if(i < 0) return;
      const id = item.slice(0, i), tag = item.slice(i + 1);
      if(!QMAP[id]) return;
      const st = tag.charAt(0);
      if(st === '1') p[id] = 'ok';
      else if(st === '2'){
        p[id] = 'no';
        const m = /w([0-9a-z]+)/.exec(tag);
        w[id] = m ? Math.max(1, parseInt(m[1], 36) || 1) : 1;
      }
      if(tag.indexOf('f') >= 0) f[id] = 1;
    });
    return {p, w, f};
  }
  if(code.indexOf('2.') === 0){
    const parts = code.split('.');
    const order = legacyOrder();
    const state = unpackBits(parts[1], 2, order.length);
    const fav = unpackBits(parts[2], 1, order.length);
    const counts = (parts[3] || '').split(',').filter(Boolean);
    const p = {}, w = {}, f = {};
    let ci = 0;
    order.forEach((id,i)=>{
      if(state[i] === 1) p[id] = 'ok';
      else if(state[i] === 2){ p[id] = 'no'; w[id] = Math.max(1, parseInt(counts[ci++] || '1', 36) || 1); }
      if(fav[i]) f[id] = 1;
    });
    return {p, w, f};
  }
  if(code.charAt(0) === '{') return JSON.parse(code);
  return JSON.parse(b64dec(code));   /* 兼容早期的长链接 */
}
function buildSyncCode(){
  return encodeSyncCode();
}
function buildSyncLink(){
  return location.origin + location.pathname + '#sync=' + encodeSyncCode();
}
/* 记录指纹：用来判断“上次复制之后有没有新作答” */
function syncSignature(){
  const keys = Object.keys(store.progress).sort();
  const str = keys.map(k=>k + store.progress[k]).join('|')
    + '#' + Object.keys(store.fav).sort().join('|')
    + '#' + Object.keys(store.wrong).sort().map(k=>k + (store.wrong[k]||0)).join('|');
  let h = 5381;
  for(let i=0;i<str.length;i++) h = (((h*33) ^ str.charCodeAt(i)) >>> 0);
  return keys.length + '.' + h.toString(36);
}

export { exportCode, mergeProgress, encodeSyncCode, decodeSyncCode,
         buildSyncCode, buildSyncLink, syncSignature };
