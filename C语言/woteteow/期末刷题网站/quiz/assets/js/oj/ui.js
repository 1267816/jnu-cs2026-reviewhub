/* 上机模拟OJ：并入原刷题站路由与事件，独立双首页，洛谷/牛客风格评测。 */
import { state } from '../core/state.js';
import { app, toast } from '../core/dom.js';
import { esc } from '../core/utils.js';
import { rich } from './format.js';
import { stopTimer } from '../domain/session.js';
import { markNav } from '../ui/nav.js';
import * as oj from './store.js';
import { apiAvailable, browserJudge } from './browser-judge.js';

const LABEL = {AC:'通过', WA:'答案错误', CE:'编译错误', RE:'运行错误', TLE:'超时', MLE:'内存超限', OLE:'输出超限'};
const DIFF = ['入门','基础','进阶'];
const EXP_NAME = ['C语言程序初步','数据类型、运算符和表达式','简单的C程序设计','循环控制','数组','函数','指针','结构体和共用体','位运算和文件'];
let problems = [];
let loaded = false;
let filter = {q:'', exp:'0', diff:'', status:''};
let busy = false;
let lastResult = null;   // {kind:'sample'|'submit'|'history', data}
let sampleTab = 0;
let cm = null;
let errLines = [];
let errIdx = -1;
const FONT_KEY = 'cquiz.oj.font';
let fontSize = 13;
try{ fontSize = Math.min(18, Math.max(11, +(localStorage.getItem(FONT_KEY) || 13))); }catch(e){}

async function ensureLoaded(){
  if(loaded) return;
  try{
    const r = await fetch('./oj/problems.json', {cache:'no-store'});
    if(!r.ok) throw new Error('load');
    problems = await r.json();
    loaded = true;
  }catch(e){
    problems = [];
    app.innerHTML = '<div class="wrap"><div class="card oj-empty">题库加载失败，请通过本地HTTP服务打开站点。</div></div>';
    return;
  }
  const m = (location.hash || '').match(/^#oj\/(OJ-\d+)$/);
  state.ojDetail = (m && problems.some(p=>p.id===m[1])) ? m[1] : null;
  render();
  return;
}

function viewOJ(clearHash = true){
  stopTimer();
  state.session = null;
  state.view = 'oj';
  state.ojDetail = null;
  lastResult = null;
  if(clearHash && (location.hash || '').startsWith('#oj')) history.replaceState(null, '', location.pathname + location.search);
  markNav('oj');
  if(loaded) render();
  else ensureLoaded();
}

function statsHTML(){
  const st = oj.stats(problems.length);
  return `<span>已通过 <b>${st.solved}</b> / ${st.total}</span>
    <span>提交 <b>${st.subs}</b> 次</span>
    <span>通过率 <b>${st.rate}%</b></span>`;
}

function filtered(){
  const q = filter.q.trim().toLowerCase();
  return problems.filter(p=>{
    if(filter.exp !== '0' && String(p.exp) !== filter.exp) return false;
    if(filter.diff && p.difficulty !== filter.diff) return false;
    if(filter.status === 'passed' && !oj.data.solved[p.id]) return false;
    if(filter.status === 'todo' && oj.data.solved[p.id]) return false;
    if(filter.status === 'fav' && !oj.data.fav[p.id]) return false;
    if(filter.status === 'mark' && !oj.data.marks[p.id]) return false;
    if(q){
      const hay = [p.id, p.title, p.source, (p.points||[]).join(' '), (p.tags||[]).join(' ')]
        .join(' ').toLowerCase();
      if(!hay.includes(q)) return false;
    }
    return true;
  });
}

function listHTML(){
  const list = filtered();
  return `<div class="oj-list-head">
      <span>题号</span><span>标题与标签</span><span>难度</span><span>测试点</span><span>最高分</span><span>状态</span><span>操作</span>
    </div>
    <div class="oj-list">${list.length ? list.map(p=>{
      const done = !!oj.data.solved[p.id];
      const fav = !!oj.data.fav[p.id];
      const mark = !!oj.data.marks[p.id];
      const best = oj.data.best[p.id] || 0;
      return `<div class="oj-row" data-act="oj:open" data-id="${p.id}">
        <span class="oj-no">${p.id.slice(3)}</span>
        <div class="oj-row-main">
          <span class="oj-title">${esc(p.title)}</span>
          <div class="oj-tags">${(p.tags||[]).slice(0,3).map(t=>'<span class="oj-tag">'+esc(t)+'</span>').join('')}</div>
        </div>
        <span class="oj-diff d${DIFF.indexOf(p.difficulty)+1}">${esc(p.difficulty)}</span>
        <span class="oj-num">${p.tests.length}</span>
        <span class="oj-num">${best ? best + '分' : '—'}</span>
        <span class="oj-state ${done?'ok':''}">${done?'已通过':'未通过'}</span>
        <div class="oj-row-act">
          <button class="oj-ico ${fav?'on':''}" data-act="oj:fav" data-id="${p.id}" title="收藏" aria-label="收藏">★</button>
          <button class="oj-ico ${mark?'on':''}" data-act="oj:mark" data-id="${p.id}" title="标记" aria-label="标记">⚑</button>
        </div>
      </div>`;
    }).join('') : '<div class="oj-empty">没有符合条件的题目</div>'}</div>`;
}

function homeHTML(){
  const expCards = Array.from({length:9},(_,i)=>{
    const no = i+1;
    const group = problems.filter(p=>p.exp===no);
    const done = group.filter(p=>oj.data.solved[p.id]).length;
    return `<button class="oj-exp-card" data-act="oj:exp" data-v="${no}">
      <b>实验${no}</b><span>${esc(EXP_NAME[i])}</span>
      <em>${done} / ${group.length}</em>
    </button>`;
  }).join('');
  return `<div class="oj-view"><div class="wrap">
    <section class="oj-head">
      <h1>上机模拟OJ</h1>
      <div class="oj-head-r">${statsHTML()}</div>
    </section>
    <section class="oj-exps">${expCards}</section>
    <div class="oj-toolbar">
      <input id="ojSearch" type="search" placeholder="搜索题号、标题、考点" value="${esc(filter.q)}" aria-label="搜索题目">
      <select id="ojExp" aria-label="按实验筛选">
        <option value="0">全部实验</option>
        ${Array.from({length:9},(_,i)=>`<option value="${i+1}" ${filter.exp===String(i+1)?'selected':''}>实验${i+1}</option>`).join('')}
      </select>
      <select id="ojDiff" aria-label="按难度筛选">
        <option value="">全部难度</option>
        ${DIFF.map(d=>`<option value="${d}" ${filter.diff===d?'selected':''}>${d}</option>`).join('')}
      </select>
      <select id="ojStatus" aria-label="按状态筛选">
        <option value="">全部状态</option>
        <option value="passed" ${filter.status==='passed'?'selected':''}>已通过</option>
        <option value="todo" ${filter.status==='todo'?'selected':''}>未通过</option>
        <option value="fav" ${filter.status==='fav'?'selected':''}>已收藏</option>
        <option value="mark" ${filter.status==='mark'?'selected':''}>已标记</option>
      </select>
    </div>
    <div id="ojListWrap">${listHTML()}</div>
  </div></div>`;
}

function diffLine(a, b){
  const x = String(a==null?'':a).replace(/\r\n/g,'\n').split('\n');
  const y = String(b==null?'':b).replace(/\r\n/g,'\n').split('\n');
  for(let i=0;i<Math.max(x.length,y.length);i++) if(x[i]!==y[i]) return i+1;
  return 0;
}

function judgeResultHTML(r){
  if(!r) return '<div class="oj-empty">暂无评测记录</div>';
  let h = `<div class="oj-verdict ${r.status}">
      <b>${r.status} ${LABEL[r.status]||''}</b>
      <span>${r.score} 分</span>
      <span>通过 ${r.passed} / ${r.total} 个测试点</span>
      <span>${r.timeMs} ms</span>
      ${r.maxMemoryKb ? '<span>'+r.maxMemoryKb+' KB</span>' : ''}
    </div>`;
  if(r.compileError) h += compileInfoHTML(r.compileError);
  if(r.tests && r.tests.length){
    h += '<div class="oj-points">' + r.tests.map(t=>
      `<div class="oj-point ${t.status}" title="${esc(t.name)}：${LABEL[t.status]||t.status} ${t.timeMs}ms ${t.memoryKb||0}KB">` +
        `<b>#${t.index}</b><span>${t.status}</span><span>${t.timeMs}ms</span><span>${t.memoryKb||0}KB</span></div>`
    ).join('') + '</div>';
    const firstBad = r.tests.find(t=>t.status !== 'AC');
    if(firstBad){
      h += `<div class="oj-bad-point"><span>首个未通过测试点 #${firstBad.index}：${LABEL[firstBad.status]||firstBad.status}</span>`;
      if(firstBad.input != null && firstBad.input !== '') h += `<div class="oj-io"><span>输入</span><pre>${esc(firstBad.input)}</pre></div>`;
      if(firstBad.setupFiles && Object.keys(firstBad.setupFiles).length){
        h += Object.keys(firstBad.setupFiles).map(fn=>`<div class="oj-io"><span>输入文件${esc(fn)}</span><pre>${esc(firstBad.setupFiles[fn])}</pre></div>`).join('');
      }
      if(firstBad.expected != null) h += `<div class="oj-io"><span>预期输出</span><pre>${esc(firstBad.expected)}</pre></div>`;
      if(firstBad.actual != null){
        const ln = diffLine(firstBad.expected, firstBad.actual);
        if(ln) h += `<div class="oj-msg">首个不同行：第${ln}行</div>`;
        h += `<div class="oj-io"><span>实际输出</span><pre>${esc(firstBad.actual)}</pre></div>`;
      }
      if(firstBad.message) h += `<div class="oj-msg">${esc(firstBad.message)}</div>`;
      h += '</div>';
    }
  }
  return h;
}

function sampleResultHTML(){
  if(!lastResult) return '<div class="oj-empty">运行样例或提交评测后查看结果</div>';
  if(lastResult.offline){
    return `<div class="oj-offline"><b>评测引擎不可用</b>
      <p>当前浏览器无法启动在线评测（需要支持 WebAssembly 与模块 Worker）。请更换现代浏览器，或在本地启动 <code>python quiz/oj/server.py</code> 后使用 gcc 评测。</p></div>`;
  }
  if(lastResult.loading) return '<div class="oj-empty">评测中…</div>';
  if(lastResult.error) return '<div class="oj-offline"><b>评测失败</b><p>'+esc(lastResult.error)+'</p></div>';
  if(lastResult.kind === 'sample'){
    const r = lastResult.data;
    if(r.status === 'CE'){
      return `<div class="oj-verdict CE"><b>CE 编译错误</b><span>样例未运行</span></div>${compileInfoHTML(r.compileError)}`;
    }
    const t = r.tests[0] || {};
    const ok = t.status === 'AC';
    let h = `<div class="oj-verdict ${ok?'AC':'WA'}"><b>${ok?'AC 样例通过':'WA 样例未通过'}</b><span>${t.timeMs} ms</span></div>`;
    if(!ok){
      const ln = diffLine(t.expected, t.actual);
      if(ln) h += `<div class="oj-msg">首个不同行：第${ln}行</div>`;
      h += `<div class="oj-io"><span>预期输出</span><pre>${esc(t.expected==null?'':t.expected)}</pre></div>
        <div class="oj-io"><span>实际输出</span><pre>${esc(t.actual==null?'':t.actual)}</pre></div>`;
      if(t.stderr) h += `<div class="oj-io"><span>运行信息</span><pre>${esc(t.stderr)}</pre></div>`;
    }
    return h;
  }
  return judgeResultHTML(lastResult.data);
}

function historyHTML(pid){
  const list = oj.submissionsOf(pid);
  if(!list.length) return '<div class="oj-empty">暂无提交记录</div>';
  return '<div class="oj-hist">' + list.map(x=>{
    const d = new Date(x.ts);
    const time = `${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}:${String(d.getSeconds()).padStart(2,'0')}`;
    return `<div class="oj-hist-row" data-act="oj:history" data-id="${x.id}">
      <span class="oj-hist-st ${x.status}">${x.status}</span>
      <span>${x.score}分</span><span>${x.passed}/${x.total}</span>
      <span>${x.timeMs} ms</span><span>${time}</span></div>`;
  }).join('') + '</div>';
}

function detailHTML(p){
  const idx = problems.findIndex(x=>x.id===p.id);
  const prev = idx > 0 ? problems[idx-1] : null;
  const next = idx < problems.length-1 ? problems[idx+1] : null;
  const fav = !!oj.data.fav[p.id];
  const mark = !!oj.data.marks[p.id];
  const samples = p.samples || [];
  const st = sampleTab < samples.length ? sampleTab : 0;
  const cur = samples[st] || {input:'', output:''};
  const subs = oj.submissionsOf(p.id);
  const passCount = subs.filter(x=>x.status==='AC').length;
  return `<div class="oj-view"><div class="wrap">
    <div class="oj-detail-top">
      <div class="oj-detail-nav">
        <button class="btn sm" data-act="oj:back">题目列表</button>
        <button class="btn sm" data-act="oj:open" data-id="${prev?prev.id:''}" ${prev?'':'disabled'}>上一题</button>
        <button class="btn sm" data-act="oj:open" data-id="${next?next.id:''}" ${next?'':'disabled'}>下一题</button>
      </div>
      <div class="oj-detail-nav">
        <button class="btn sm ${fav?'primary':''}" data-act="oj:fav" data-id="${p.id}">${fav?'★ 已收藏':'☆ 收藏'}</button>
        <button class="btn sm ${mark?'primary':''}" data-act="oj:mark" data-id="${p.id}">${mark?'⚑ 已标记':'⚑ 标记'}</button>
      </div>
    </div>
    <div class="oj-layout">
      <article class="card oj-problem">
        <div class="oj-phead">
          <h2>${p.id} ${esc(p.title)}</h2>
          <div class="oj-pmeta">
            <span class="oj-diff d${DIFF.indexOf(p.difficulty)+1}">${esc(p.difficulty)}</span>
            ${p.supplemented ? '<span class="oj-sup">整理补充</span>' : ''}
          </div>
        </div>
        <div class="oj-info">
          <div><span>时间限制</span><b>${p.timeLimit||2}.00s</b></div>
          <div><span>内存限制</span><b>${p.memoryLimit||128}.00MB</b></div>
          <div><span>测试点</span><b>${p.tests.length}个</b></div>
          <div><span>提交 / 通过</span><b>${subs.length} / ${passCount}</b></div>
          <div><span>来源</span><b>${esc(p.source)}</b></div>
        </div>
        <div class="oj-sec"><h3>题目描述</h3><p>${rich(p.description)}</p></div>
        <div class="oj-sec"><h3>输入格式</h3><p>${rich(p.input)}</p></div>
        <div class="oj-sec"><h3>输出格式</h3><p>${rich(p.output)}</p></div>
        ${samples.length ? `<div class="oj-sec"><h3>输入输出样例</h3>
          ${samples.length > 1 ? '<div class="oj-sample-tabs">' + samples.map((_,i)=>`<button class="${i===st?'on':''}" data-act="oj:sample" data-v="${i}">样例 #${i+1}</button>`).join('') + '</div>' : ''}
          <div class="oj-sample-pair">
            <div><span>输入 #${st+1}</span><pre class="oj-sample">${esc(cur.input || '（无输入）')}</pre></div>
            ${cur.setupFiles ? Object.keys(cur.setupFiles).map(fn=>`<div><span>输入文件${esc(fn)}</span><pre class="oj-sample">${esc(cur.setupFiles[fn])}</pre></div>`).join('') : ''}
            <div><span>输出 #${st+1}</span><pre class="oj-sample">${esc(cur.output || '（无输出，评测文件）')}</pre></div>
          </div>
        </div>` : ''}
        <div class="oj-sec"><h3>说明/提示</h3>
          ${p.range ? '<p>'+rich('对于所有测试数据，'+p.range)+'</p>' : ''}
          ${p.hint ? '<p>'+rich(p.hint)+'</p>' : ''}
        </div>
        <div class="oj-sec"><h3>考点</h3><div class="oj-tags">${(p.points||[]).map(t=>'<span class="oj-tag">'+esc(t)+'</span>').join('')}</div></div>
      </article>
      <section class="oj-work">
        <div class="card oj-editor">
          <div class="oj-editor-bar">
            <span>C代码</span>
            <div class="oj-editor-act">
              <button class="btn sm" data-act="oj:test" title="Ctrl+Enter" ${busy?'disabled':''}>自测运行</button>
              <button class="btn sm primary" data-act="oj:submit" title="Ctrl+Shift+Enter" ${busy?'disabled':''}>提交评测</button>
              <button class="btn sm ghost" data-act="oj:reset" title="Ctrl+S 保存草稿" ${busy?'disabled':''}>重置代码</button>
            </div>
          </div>
          <div class="oj-code-wrap">
            <textarea id="ojCode" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off">${esc(oj.draft(p.id))}</textarea>
          </div>
        </div>
        <div class="card oj-result" id="ojResult">${sampleResultHTML()}</div>
        <div class="card oj-history"><div class="oj-hist-title">提交记录</div>${historyHTML(p.id)}</div>
      </section>
    </div>
  </div></div>`;
}

const C_HINTS = [
  'auto','break','case','char','const','continue','default','do','double','else','enum','extern',
  'float','for','goto','if','int','long','return','short','signed','sizeof','static','struct',
  'switch','typedef','union','unsigned','void','while','include','define','printf','scanf',
  'putchar','getchar','puts','gets','strlen','strcpy','strcmp','strcat','pow','sqrt','fabs',
  'ceil','floor','abs','malloc','free','sizeof','stdin','stdout','EOF','NULL','main'
];

const C_SNIPPETS = {
  main: {label:'main  → 程序模板', text:'#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}', at:36},
  fori: {label:'fori  → 计数循环', text:'for (int i = 0; i < n; i++) {\n    \n}', at:29},
  ifel: {label:'ifel  → 条件分支', text:'if () {\n    \n} else {\n    \n}', at:4},
  whil: {label:'whil  → while循环', text:'while () {\n    \n}', at:7}
};

function cHint(cm){
  const cur = cm.getCursor();
  const line = cm.getLine(cur.line).slice(0, cur.ch);
  const m = line.match(/[A-Za-z_]\w*$/);
  if(!m || m[0].length < 3) return null;
  const word = m[0], from = CodeMirror.Pos(cur.line, cur.ch - word.length);
  const lw = word.toLowerCase();
  const list = C_HINTS.filter(k => k !== word && k.toLowerCase().startsWith(lw));
  for(const key in C_SNIPPETS){
    if(key.startsWith(lw)){
      const snip = C_SNIPPETS[key];
      list.push({
        displayText:snip.label, text:snip.text, from, to:cur,
        hint: (c, data) => {
          const a = data.from, b = data.to;
          c.replaceRange(snip.text, a, b);
          const seg = snip.text.slice(0, snip.at).split('\n');
          c.setCursor(CodeMirror.Pos(a.line + seg.length - 1, seg.length > 1 ? seg[seg.length - 1].length : a.ch + snip.at));
        }
      });
    }
  }
  return list.length ? {list, from, to:cur} : null;
}

function compileInfoHTML(text){
  errLines = []; errIdx = -1;
  if(!text) return '';
  const body = text.split('\n').map(line=>{
    const m = line.match(/main\.c:(\d+)(?::(\d+))?/);
    if(m){
      const ln = +m[1], col = +(m[2] || 1);
      if(!errLines.some(x=>x.line===ln)) errLines.push({line:ln, col});
      return `<div class="oj-err-line" data-act="oj:goto" data-line="${ln}" data-col="${col}" title="跳转到第${ln}行">${esc(line)}</div>`;
    }
    return `<div>${esc(line)}</div>`;
  }).join('');
  return `<div class="oj-io"><span>编译信息</span><pre class="oj-err-pre">${body}</pre></div>`;
}

function gotoErrLine(ln, col){
  if(!cm) return;
  if(errIdx >= 0) cm.removeLineClass(errIdx, 'background', 'oj-err-hl');
  const line = Math.max(0, Math.min(cm.lineCount() - 1, ln - 1));
  cm.setCursor({line, ch:Math.max(0, (col || 1) - 1)});
  cm.scrollIntoView({line, ch:0}, 80);
  cm.addLineClass(line, 'background', 'oj-err-hl');
  errIdx = line;
  cm.focus();
}

function cycleErr(dir){
  if(!errLines.length) return;
  const cur = cm ? cm.getCursor().line : -1;
  let i = dir > 0 ? errLines.findIndex(x => x.line > cur) : -1;
  if(dir < 0){ for(let k = errLines.length - 1; k >= 0; k--){ if(errLines[k].line < cur){ i = k; break; } } }
  if(i < 0) i = dir > 0 ? 0 : errLines.length - 1;
  gotoErrLine(errLines[i].line, errLines[i].col);
}

function initEditor(){
  if(cm){ cm.toTextArea(); cm = null; }
  const ta = document.getElementById('ojCode');
  if(!ta || !window.CodeMirror) return;
  cm = CodeMirror.fromTextArea(ta, {
    mode:'text/x-csrc',
    lineNumbers:true,
    indentUnit:4,
    tabSize:4,
    indentWithTabs:false,
    smartIndent:true,
    autoCloseBrackets:true,
    matchBrackets:true,
    styleActiveLine:true,
    lineWrapping:true,
    hintOptions:{hint:cHint, completeSingle:false},
    extraKeys:{
      'Tab': c => { if(c.state.completionActive) return CodeMirror.Pass; if(c.somethingSelected()) c.indentSelection('add'); else c.replaceSelection('    ', 'end'); },
      'Shift-Tab': c => c.indentSelection('subtract'),
      'Ctrl-/': c => c.toggleComment({indent:true}),
      'Ctrl-Space': c => c.execCommand('autocomplete'),
      'Ctrl-Enter': () => runJudge('test'),
      'Ctrl-Shift-Enter': () => runJudge('submit'),
      'Ctrl-S': c => { oj.setDraft(state.ojDetail, c.getValue()); toast('已保存草稿'); },
      'F8': () => cycleErr(1),
      'Shift-F8': () => cycleErr(-1)
    }
  });
  cm.getWrapperElement().style.fontSize = fontSize + 'px';
  cm.on('change', c => {
    ta.value = c.getValue();
    oj.setDraft(state.ojDetail, ta.value);
  });
  const wrap = cm.getWrapperElement();
  wrap.addEventListener('wheel', e => {
    if(!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    fontSize = Math.min(18, Math.max(11, fontSize + (e.deltaY > 0 ? -1 : 1)));
    wrap.style.fontSize = fontSize + 'px';
    try{ localStorage.setItem(FONT_KEY, String(fontSize)); }catch(err){}
  }, {passive:false});
  cm.on('keyup', (c, e) => {
    if(c.state.completionActive || e.ctrlKey || e.altKey || e.metaKey) return;
    if(/^[A-Za-z_]$/.test(e.key) || (e.key === 'Backspace' && c.getCursor().ch > 0)){
      c.execCommand('autocomplete');
    }
  });
  cm.setSize('100%', '100%');
}

function render(){
  if(!loaded) return;
  app.innerHTML = state.ojDetail ? detailHTML(problems.find(p=>p.id===state.ojDetail)) : homeHTML();
  const tab = document.querySelector('.page-turn-tab');
  if(tab) tab.style.display = state.ojDetail ? 'none' : '';
  if(state.ojDetail) initEditor();
  else if(cm){ cm.toTextArea(); cm = null; }
}

function renderListOnly(){
  const wrap = document.getElementById('ojListWrap');
  if(wrap) wrap.innerHTML = listHTML();
}

function syncLines(){
  if(cm) return;
  const ta = document.getElementById('ojCode');
  const lines = document.getElementById('ojLines');
  if(!ta || !lines) return;
  let s = '';
  for(let i=1,n=ta.value.split('\n').length;i<=n;i++) s += i + '\n';
  lines.textContent = s;
  lines.style.height = ta.scrollHeight + 'px';
  lines.scrollTop = ta.scrollTop;
}

async function runJudge(mode){
  if(!state.ojDetail || busy) return;
  const p = problems.find(x=>x.id===state.ojDetail);
  const ta = document.getElementById('ojCode');
  if(!p || !ta) return;
  const code = cm ? cm.getValue() : ta.value;
  ta.value = code;
  oj.setDraft(p.id, code);
  busy = true;
  lastResult = {loading:true};
  document.getElementById('ojResult').innerHTML = sampleResultHTML();
  document.querySelectorAll('[data-act="oj:test"],[data-act="oj:submit"],[data-act="oj:reset"]').forEach(b=>b.disabled = true);
  try{
    const judgeMode = mode==='test' ? 'sample' : 'submit';
    let j;
    if(await apiAvailable()){
      const r = await fetch('/api/judge', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({problemId:p.id, code, mode: judgeMode})
      });
      if(!r.ok) throw new Error('评测服务请求失败');
      j = await r.json();
      if(!j.ok) throw new Error(j.error || '评测服务异常');
    }else{
      j = await browserJudge({problemId:p.id, code, mode: judgeMode,
        tests: judgeMode==='sample' ? p.samples : p.tests});
      if(!j.ok) throw new Error(j.error || '浏览器评测失败');
    }
    lastResult = {kind: mode==='test' ? 'sample' : 'submit', data:j};
    if(mode === 'submit'){
      oj.addSubmission({id:'R' + Date.now() + Math.floor(Math.random()*1000), pid:p.id,
        status:j.status, score:j.score, passed:j.passed, total:j.total,
        timeMs:j.timeMs, maxMemoryKb:j.maxMemoryKb, ts:Date.now(), detail:j});
      render();
    }
  }catch(e){
    lastResult = (e.message === 'offline' || e instanceof TypeError) ? {offline:true} : {error:e.message || '请求失败'};
  }
  busy = false;
  const res = document.getElementById('ojResult');
  if(res) res.innerHTML = sampleResultHTML();
  document.querySelectorAll('[data-act="oj:test"],[data-act="oj:submit"],[data-act="oj:reset"]').forEach(b=>b.disabled = false);
}

function openProblem(id){
  if(!loaded || !id || !problems.some(p=>p.id===id)) return false;
  state.ojDetail = id; lastResult = null; sampleTab = 0; errLines = []; errIdx = -1;
  history.replaceState(null, '', location.pathname + location.search + '#oj/' + id);
  render(); window.scrollTo({top:0});
  return true;
}

function handleOJClick(act, el){
  if(!loaded) return;
  const id = el.dataset.id;
  if(act === 'oj:exp'){
    filter.exp = el.dataset.v;
    render(); window.scrollTo({top:0});
    return;
  }
  if(act === 'oj:open'){
    openProblem(id);
    return;
  }
  if(act === 'oj:back'){
    state.ojDetail = null; lastResult = null; errLines = []; errIdx = -1;
    history.replaceState(null, '', location.pathname + location.search);
    render(); window.scrollTo({top:0});
    return;
  }
  if(act === 'oj:goto'){ gotoErrLine(+el.dataset.line, +el.dataset.col); return; }
  if(act === 'oj:sample'){ sampleTab = +el.dataset.v; render(); return; }
  if(act === 'oj:history'){
    const rec = oj.submissionById(id);
    if(rec && rec.detail){ lastResult = {kind:'history', data:rec.detail}; const res = document.getElementById('ojResult'); if(res) res.innerHTML = sampleResultHTML(); }
    return;
  }
  if(act === 'oj:fav'){
    const on = oj.toggleFav(id);
    toast(on ? '已收藏' : '已取消收藏');
    if(state.ojDetail) render(); else renderListOnly();
    return;
  }
  if(act === 'oj:mark'){
    const on = oj.toggleMark(id);
    toast(on ? '已标记' : '已取消标记');
    if(state.ojDetail) render(); else renderListOnly();
    return;
  }
  if(act === 'oj:test' || act === 'oj:submit'){ runJudge(act === 'oj:test' ? 'test' : 'submit'); return; }
  if(act === 'oj:reset'){
    const ta = document.getElementById('ojCode');
    if(ta){
      const code = oj.resetDraft(state.ojDetail);
      ta.value = code;
      if(cm) cm.setValue(code);
      else syncLines();
      toast('已重置为初始模板');
    }
    return;
  }
}

function bindOJEvents(){
  document.addEventListener('input', e=>{
    if(e.target.id === 'ojSearch'){ filter.q = e.target.value; renderListOnly(); return; }
    if(e.target.id === 'ojCode' && !cm){ oj.setDraft(state.ojDetail, e.target.value); syncLines(); }
  });
  document.addEventListener('change', e=>{
    if(e.target.id === 'ojExp'){ filter.exp = e.target.value; renderListOnly(); }
    else if(e.target.id === 'ojDiff'){ filter.diff = e.target.value; renderListOnly(); }
    else if(e.target.id === 'ojStatus'){ filter.status = e.target.value; renderListOnly(); }
  });
  document.addEventListener('scroll', e=>{ if(e.target.id === 'ojCode') syncLines(); }, true);
  document.addEventListener('keydown', e=>{
    if(cm || e.target.id !== 'ojCode' || e.key !== 'Tab') return;
    e.preventDefault();
    const ta = e.target, a = ta.selectionStart, b = ta.selectionEnd;
    ta.value = ta.value.slice(0,a) + '    ' + ta.value.slice(b);
    ta.selectionStart = ta.selectionEnd = a + 4;
    oj.setDraft(state.ojDetail, ta.value);
    syncLines();
  });
}

function initOJHash(){
  const h = location.hash || '';
  if(!h.startsWith('#oj')) return;
  stopTimer();
  state.session = null;
  state.view = 'oj';
  lastResult = null;
  markNav('oj');
  return ensureLoaded().then(()=>{
    if((location.hash || '').startsWith('#oj')) history.replaceState(null, '', location.pathname + location.search);
  });
}

export { viewOJ, handleOJClick, bindOJEvents, openProblem, render };
