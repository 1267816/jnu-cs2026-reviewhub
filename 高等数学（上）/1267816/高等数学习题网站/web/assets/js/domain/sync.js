/* 同步域：把进度压成短码/链接，也负责反向解码与合并。
   v3 按题目 id 自描述编码，只写有状态的题，增删或调序旧码不错位：
   条目 id:1（ok）、id:2w3（错3次）、id:3w2s6（部分正确、得分×2的大写36进制）、id:f（仅收藏），小写f后缀可叠加。
   旧版 2.<...> 与旧 3.<顺序指纹> 位图按 syncOrder() 解码兼容，JSON/b64 旧长链接仍可导入。 */
import { SITE } from '../config.js';
import { store } from '../core/store.js';
import { QMAP, QUESTIONS } from '../data/index.js';

function rank(st) {
  return st === 'ok' ? 3 : st === 'partial' ? 2 : st === 'no' ? 1 : 0;
}

function fullOf(q) {
  return Number(q && q.score) || 0;
}

function clampScore(q, sc) {
  const v = Number(sc);
  return Math.max(0, Math.min(fullOf(q), isFinite(v) ? v : 0));
}

function exportCode() {
  return JSON.stringify({
    app: SITE.id, v: 1, ts: Date.now(),
    progress: store.progress, wrong: store.wrong, fav: store.fav, scores: store.scores
  });
}

function mergeProgress(data) {
  if (!data || typeof data !== 'object') return 0;
  const prog = data.progress || data.p || {};
  const wrong = data.wrong || data.w || {};
  const fav = data.fav || data.f || {};
  const scores = data.scores || data.s || {};
  const changed = new Set();
  /* 只升不降：ok > partial > no；同为 partial 时取较高的得分 */
  Object.keys(prog).forEach(k => {
    const q = QMAP[k];
    if (!q) return;
    const raw = prog[k];
    const v = raw === 'ok' ? 'ok' : raw === 'partial' ? 'partial' : 'no';
    const full = fullOf(q);
    const sc = scores[k] != null ? clampScore(q, scores[k]) : (v === 'ok' ? full : 0);
    const cur = store.progress[k];
    if (!cur || rank(v) > rank(cur)) {
      store.progress[k] = v;
      store.scores[k] = sc;
      changed.add(k);
    } else if (v === 'partial' && cur === 'partial' && sc > (Number(store.scores[k]) || 0)) {
      store.scores[k] = sc;
      changed.add(k);
    }
  });
  Object.keys(wrong).forEach(k => {
    if (!QMAP[k] || store.progress[k] === 'ok') return;
    const v = Math.max(1, wrong[k] || 1);
    if ((store.wrong[k] || 0) < v) {
      store.wrong[k] = v;
      changed.add(k);
    }
  });
  Object.keys(fav).forEach(k => {
    if (QMAP[k] && !store.fav[k]) {
      store.fav[k] = 1;
      changed.add(k);
    }
  });
  return changed.size;
}

function b64dec(str) {
  str = str.replace(/-/g, '+').replace(/_/g, '/');
  while (str.length % 4) str += '=';
  return decodeURIComponent(escape(atob(str)));
}

function syncOrder() {
  return QUESTIONS.map(q => q.id);
}

function orderSig(ids) {
  const str = ids.join('|');
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = (((h * 33) ^ str.charCodeAt(i)) >>> 0);
  return h.toString(36);
}

function packBits(arr, per) {
  const bytes = [];
  let cur = 0, bits = 0;
  arr.forEach(v => {
    cur |= (v & ((1 << per) - 1)) << bits;
    bits += per;
    while (bits >= 8) {
      bytes.push(cur & 255);
      cur >>= 8;
      bits -= 8;
    }
  });
  if (bits > 0) bytes.push(cur & 255);
  let bin = '';
  bytes.forEach(b => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function unpackBits(str, per, count) {
  let t = (str || '').replace(/-/g, '+').replace(/_/g, '/');
  while (t.length % 4) t += '=';
  const bin = atob(t);
  const bytes = [];
  for (let i = 0; i < bin.length; i++) bytes.push(bin.charCodeAt(i));
  const out = [];
  let cur = 0, bits = 0, bi = 0;
  const mask = (1 << per) - 1;
  for (let i = 0; i < count; i++) {
    while (bits < per) {
      cur |= (bytes[bi++] || 0) << bits;
      bits += 8;
    }
    out.push(cur & mask);
    cur >>= per;
    bits -= per;
  }
  return out;
}

function encodeSyncCode() {
  const parts = [];
  const put = (id, tag) => { if (QMAP[id]) parts.push(id + ':' + tag); };
  Object.keys(store.progress).sort().forEach(id => {
    const p = store.progress[id];
    const w = Math.max(0, Number(store.wrong[id]) || 0);
    const wTag = w > 1 ? 'w' + w.toString(36).toUpperCase() : '';
    let tag;
    if (p === 'ok') tag = '1';
    else if (p === 'no') tag = '2' + wTag;
    else if (p === 'partial') tag = '3' + wTag + 's' + Math.round((Number(store.scores[id]) || 0) * 2).toString(36).toUpperCase();
    else return;
    if (store.fav[id]) tag += 'f';
    put(id, tag);
  });
  Object.keys(store.wrong).sort().forEach(id => {
    if (store.progress[id]) return;
    put(id, '2w' + Math.max(1, Number(store.wrong[id]) || 1).toString(36).toUpperCase() + (store.fav[id] ? 'f' : ''));
  });
  Object.keys(store.fav).sort().forEach(id => {
    if (store.progress[id] || store.wrong[id]) return;
    put(id, 'f');
  });
  return '3.' + parts.join(',');
}

function decodeById(code) {
  const p = {}, w = {}, f = {}, s = {};
  (code.slice(2) || '').split(',').filter(Boolean).forEach(item => {
    const i = item.indexOf(':');
    if (i < 0) return;
    const id = item.slice(0, i), tag = item.slice(i + 1);
    const q = QMAP[id];
    if (!q) return;
    if (tag === 'f') { f[id] = 1; return; }
    const m = /^([123])(?:w([0-9A-Z]+))?(?:s([0-9A-Z]+))?(f?)$/.exec(tag);
    if (!m) return;
    const [, st, wv, sv, fav] = m;
    if (st === '1') { p[id] = 'ok'; s[id] = fullOf(q); }
    else if (st === '2' || st === '3') {
      p[id] = st === '2' ? 'no' : 'partial';
      w[id] = Math.max(1, wv ? parseInt(wv, 36) || 1 : 1);
      s[id] = st === '2' ? 0 : clampScore(q, (sv ? parseInt(sv, 36) || 0 : 0) / 2);
    }
    if (fav) f[id] = 1;
  });
  return {p, w, f, s};
}

function decodeSyncCode(code) {
  code = (code || '').trim();
  try { code = decodeURIComponent(code); } catch (e) {}
  if (code.indexOf('3.') === 0 && code.split('.').length === 2) return decodeById(code);
  if (code.indexOf('3.') === 0 || code.indexOf('2.') === 0) {
    const legacy = code.indexOf('2.') === 0;
    const parts = code.split('.');
    const order = syncOrder();
    if (parts.length < 5 || parts[1] !== orderSig(order)) {
      throw new Error('同步码与当前题库顺序不一致，请在原设备重新生成');
    }
    const state = unpackBits(parts[2], 2, order.length);
    const fav = unpackBits(parts[3], 1, order.length);
    const counts = (parts[4] || '').split(',').filter(Boolean);
    const pscores = legacy ? [] : (parts[5] || '').split(',').filter(Boolean);
    const p = {}, w = {}, f = {}, s = {};
    let ci = 0, pi = 0;
    order.forEach((id, i) => {
      const q = QMAP[id];
      if (state[i] === 1) {
        p[id] = 'ok';
        s[id] = fullOf(q);
      } else if (state[i] === 2) {
        p[id] = 'no';
        w[id] = Math.max(1, parseInt(counts[ci++] || '1', 36) || 1);
        s[id] = 0;
      } else if (state[i] === 3) {
        p[id] = 'partial';
        w[id] = Math.max(1, parseInt(counts[ci++] || '1', 36) || 1);
        s[id] = legacy
          ? clampScore(q, Math.round(fullOf(q) * 0.5))
          : clampScore(q, (parseInt(pscores[pi++] || '0', 36) || 0) / 2);
      }
      if (fav[i]) f[id] = 1;
    });
    return {p, w, f, s};
  }
  if (code.charAt(0) === '{') return JSON.parse(code);
  return JSON.parse(b64dec(code));
}

function buildSyncLink() {
  return location.origin + location.pathname + '#sync=' + encodeSyncCode();
}

/* 记录指纹：用来判断上次复制之后有没有新作答 */
function syncSignature() {
  const keys = Object.keys(store.progress).sort();
  const str = keys.map(k => k + store.progress[k] + ':' + (Number(store.scores[k]) || 0)).join('|')
    + '#' + Object.keys(store.fav).sort().join('|')
    + '#' + Object.keys(store.wrong).sort().map(k => k + (store.wrong[k] || 0)).join('|');
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = (((h * 33) ^ str.charCodeAt(i)) >>> 0);
  return keys.length + '.' + h.toString(36);
}

export {exportCode, mergeProgress, encodeSyncCode, decodeSyncCode,
        buildSyncLink, syncSignature};
