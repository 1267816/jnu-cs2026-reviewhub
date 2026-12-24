/* 题目检索面板：Ctrl/Cmd+K 唤起，按题干、考点、思路提示匹配，支持按考点、题型与掌握状态筛选。 */
import { QMAP } from '../data/index.js';
import { TYPES } from '../config.js';
import { store } from '../core/store.js';
import { esc } from '../core/utils.js';
import { rich } from '../core/format.js';
import { openModal } from '../core/dom.js';

const FILTERS = [
  {v:'all', n:'全部'}, {v:'untested', n:'未练'}, {v:'ok', n:'已掌握'},
  {v:'partial', n:'部分正确'}, {v:'no', n:'没答对'}, {v:'wrong', n:'错题'}, {v:'fav', n:'收藏'}
];
const LIMIT = 80;
let filter = 'all';
let keyword = '';
let pointFilter = '';
let shown = LIMIT;
let INDEX = null;

function allPoints() {
  const set = new Set();
  Object.values(QMAP).forEach(q => {
    if (q.point && q.point[1]) set.add(q.point[1]);
  });
  return [...set].sort();
}
function hitFilter(item) {
  const id = item.id;
  if (filter === 'all') return true;
  if (filter === 'untested') return !store.progress[id];
  if (filter === 'wrong') return !!store.wrong[id];
  if (filter === 'fav') return !!store.fav[id];
  return store.progress[id] === filter;
}
function hitPoint(item) {
  if (!pointFilter) return true;
  const q = QMAP[item.id];
  return !!(q && q.point && q.point.includes(pointFilter));
}
function hitKeyword(item) {
  if (!keyword) return true;
  const hay = (item.id + ' ' + item.t + ' ' + item.p + ' ' + item.e + ' ' + (item.o || '') + ' ' + (item.a || '')).toLowerCase();
  return keyword.toLowerCase().split(/\s+/).every(k => hay.indexOf(k) >= 0);
}
function matched() {
  return (INDEX || []).filter(item => QMAP[item.id] && hitFilter(item) && hitPoint(item) && hitKeyword(item));
}
function statusTag(id) {
  const st = store.progress[id];
  if (st === 'ok') return '<span class="s-tag ok">已掌握</span>';
  if (st === 'partial') return '<span class="s-tag partial">部分正确</span>';
  if (st === 'no') return '<span class="s-tag no">没答对</span>';
  return '<span class="s-tag">未练</span>';
}
function stemHtml(q) {
  const s = String(q && q.q || '');
  const MAX = 180;
  if (s.length <= MAX) return rich(s);
  /* 按完整公式块截断，避免把$...$或$$...$$切断导致公式渲染失败 */
  const re = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$([^$]+?)\$/g;
  let out = '', len = 0, i = 0, m;
  while ((m = re.exec(s))) {
    const plain = s.slice(i, m.index);
    if (len + plain.length > MAX) return rich((out + plain).slice(0, MAX)) + '…';
    out += plain; len += plain.length;
    if (len + m[0].length > MAX) return rich(out || m[0]) + '…';
    out += m[0]; len += m[0].length;
    i = re.lastIndex;
  }
  const tail = s.slice(i);
  if (len + tail.length > MAX) return rich(out + tail.slice(0, MAX - len)) + '…';
  return rich(s);
}
function resultHtml(list) {
  if (!list.length) return '<div class="search-empty">没有匹配的题目，换个关键词或筛选条件试试</div>';
  const rows = list.slice(0, shown).map(item => {
    const t = TYPES[item.y] || {short: item.y};
    const q = QMAP[item.id];
    const pts = (q && q.point || []).map((p, i) => i === 0
      ? `<span class="si-pt">${esc(p)}</span>`
      : `<button type="button" class="si-pt" data-act="search:point" data-point="${esc(p)}">${esc(p)}</button>`).join('');
    return `<div class="search-item" role="button" tabindex="0" data-act="search:open" data-id="${esc(item.id)}">
      <div class="si-top"><span class="si-id">${esc(item.id)}</span><span class="si-type">${esc(t.short)}</span>${statusTag(item.id)}${store.fav[item.id] ? '<span class="s-tag fav">★</span>' : ''}</div>
      <div class="si-stem">${stemHtml(q)}</div>
      <div class="si-pts">${pts}</div>
    </div>`;
  }).join('');
  return rows + (list.length > shown
    ? `<button type="button" class="btn sm ghost search-more" data-act="search:more">加载更多（还有${list.length - shown}题）</button>`
    : '');
}
function renderResults() {
  const list = matched();
  const cnt = document.getElementById('searchCount');
  const box = document.getElementById('searchResults');
  const sel = document.getElementById('searchPoint');
  if (cnt) cnt.textContent = '匹配' + list.length + '题' + (list.length > shown ? '，已显示' + shown + '题' : '');
  if (box) box.innerHTML = resultHtml(list);
  if (sel) sel.value = pointFilter;
  document.querySelectorAll('[data-act="search:filter"]').forEach(b => {
    b.classList.toggle('on', b.dataset.v === filter);
  });
}
async function openSearch() {
  if (!INDEX) {
    try {
      INDEX = (await import('../data/search-index.js')).default;
    } catch (e) {
      INDEX = [];
    }
  }
  filter = 'all';
  keyword = '';
  pointFilter = '';
  shown = LIMIT;
  openModal(`<div class="search-panel">
    <div class="sp-head"><h3>搜索题目</h3><button class="btn sm ghost" data-act="closeModal">关闭</button></div>
    <input id="searchInput" class="sp-input" type="search" placeholder="输入题干、考点或知识点关键词，支持空格多词" autocomplete="off">
    <div class="sp-bar">
      <label class="sp-label" for="searchPoint">考点</label>
      <select id="searchPoint" class="sp-select"><option value="">全部考点</option>${allPoints().map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join('')}</select>
    </div>
    <div class="sp-filters">${FILTERS.map(f => `<button type="button" class="btn sm ghost sp-filter" data-act="search:filter" data-v="${f.v}">${f.n}</button>`).join('')}</div>
    <div class="sp-count" id="searchCount"></div>
    <div class="sp-list" id="searchResults"></div>
    <p class="sp-tip">快捷键：<span class="kbd">Ctrl/Cmd+K</span> 打开，<span class="kbd">Esc</span> 关闭；点击结果直接进入单题练习</p>
  </div>`);
  const mod = document.querySelector('#modal .modal');
  if (mod) mod.classList.add('modal-wide');
  const input = document.getElementById('searchInput');
  const sel = document.getElementById('searchPoint');
  if (input) {
    input.focus();
    input.addEventListener('input', () => { keyword = input.value.trim(); shown = LIMIT; renderResults(); });
  }
  if (sel) sel.addEventListener('change', () => { pointFilter = sel.value; shown = LIMIT; renderResults(); });
  renderResults();
}
function setFilter(v) {
  filter = v;
  shown = LIMIT;
  renderResults();
}
function setPoint(p) {
  pointFilter = p === pointFilter ? '' : (p || '');
  shown = LIMIT;
  renderResults();
}
function moreResults() {
  shown += LIMIT;
  renderResults();
}
export { openSearch, setFilter, setPoint, moreResults, renderResults };
