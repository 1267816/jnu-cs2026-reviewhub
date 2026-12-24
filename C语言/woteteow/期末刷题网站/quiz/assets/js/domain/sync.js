/* 同步域：把进度压成短码/链接，也负责反向解码与合并。
   编码格式版本号写在字符串开头（当前 "2."），改动格式时必须升级版本号并保留旧版解码分支。 */
import { store } from '../core/store.js';
import { QMAP, QUESTIONS } from '../data/index.js';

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
/* 紧凑编码：每题 2 bit（未答/对/错）+ 每题 1 bit（收藏），150 题只有 ~80 个字符 */
function syncOrder(){ return QUESTIONS.map(q=>q.id); }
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
function encodeSyncCode(){
  const order = syncOrder();
  const state = order.map(id=>{
    const p = store.progress[id];
    return p === 'ok' ? 1 : p === 'no' ? 2 : 0;
  });
  const fav = order.map(id=>store.fav[id] ? 1 : 0);
  const counts = [];
  order.forEach((id,i)=>{ if(state[i] === 2) counts.push((store.wrong[id]||1).toString(36)); });
  return '2.' + packBits(state, 2) + '.' + packBits(fav, 1) + '.' + counts.join(',');
}
function decodeSyncCode(code){
  code = (code || '').trim();
  if(code.indexOf('2.') === 0){
    const parts = code.split('.');
    const order = syncOrder();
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
