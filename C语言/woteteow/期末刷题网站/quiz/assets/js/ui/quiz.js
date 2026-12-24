/* 答题视图：只负责把 state 渲染成 HTML，所有动作交给 actions.js。 */
import { state } from '../core/state.js';
import { store } from '../core/store.js';
import { TYPES, CIRCLED } from '../config.js';
import { esc } from '../core/utils.js';
import { codeBlock } from '../core/highlight.js';
import { fmtAns } from '../core/judge.js';
import { curQ, persistSession } from '../domain/session.js';
import { app } from '../core/dom.js';
import { viewHome } from './home.js';

function renderQuiz(){
  const s = state.session;
  if(!s) return viewHome();
  state.view = 'quiz';
  const q = curQ();
  const total = s.ids.length;
  const ans = s.answers[q.id] || {};
  const submitted = !!ans.submitted;
  const showFb = submitted && (s.mode==='practice' || s.revealed);
  const hideJudge = s.mode==='exam' && !s.revealed;

  const sheet = s.ids.map((id,i)=>{
    const a = s.answers[id];
    let cls = '';
    if(a && a.submitted) cls = hideJudge ? 'done' : (a.ok ? 'ok' : 'no');
    else if(a && a.v != null) cls = 'done';
    if(i===s.idx) cls += ' cur';
    return `<button class="${cls}" data-act="jump" data-i="${i}" aria-label="第${i+1}题"${i===s.idx?' aria-current="true"':''}>${i+1}</button>`;
  }).join('');

  app.innerHTML = `
  <div class="view">
    <div class="wrap">
      <div class="quiz-wrap">
        <main class="quiz-main">
          <div class="quiz-top">
            <button class="btn sm ghost" data-act="exit">← 退出</button>
            <span class="title">${esc(s.title)}</span>
            <span class="timer" id="timer">00:00</span>
          </div>
          <div class="progress-line"><i style="width:${((s.idx+1)/total*100).toFixed(1)}%"></i></div>
          <div class="card qcard">
            ${questionHead(q, s)}
            <div class="qstem">${esc(q.q)}</div>
            ${q.code ? codeBlock(q.code, q.type==='codefill') : ''}
            ${questionBody(q, ans, showFb, s)}
            ${showFb ? feedback(q, ans, s) : (submitted ? '<div class="pending">● 已作答，'+(s.mode==='exam'?'交卷后查看解析':'')+'</div>' : '')}
          </div>
          <div class="quiz-nav">
            <button class="btn" data-act="prev" ${s.idx===0?'disabled':''}>← 上一题</button>
            <div class="spacer"></div>
            <button class="btn primary" data-act="next">
              ${s.idx===total-1 ? (s.mode==='exam'?'交卷 →':'查看成绩 →') : '下一题 →'}
            </button>
          </div>
        </main>
        <aside class="quiz-side">
          <div class="card sheet">
            <h4><span>答题卡</span><span style="font-family:var(--mono)">${s.idx+1}/${total}</span></h4>
            <div class="sheet-grid">${sheet}</div>
            <div class="legend">
              ${hideJudge
                ? '<span><i style="background:rgba(62,233,255,.5)"></i>已答</span><span><i style="background:var(--panel-2);border:1px solid var(--line)"></i>未答</span>'
                : '<span><i style="background:rgba(63,224,160,.6)"></i>答对</span><span><i style="background:rgba(255,107,133,.6)"></i>答错</span><span><i style="background:rgba(62,233,255,.5)"></i>已答</span><span><i style="background:var(--panel-2);border:1px solid var(--line)"></i>未答</span>'}
            </div>
          </div>
          <div class="card sheet">
            <h4>本卷信息</h4>
            <div style="font-size:12.5px;color:var(--txt-2);line-height:2">
              <div>模式：${s.mode==='exam'?'限时考试':'练习模式'}</div>
              <div>题量：${total} 题</div>
              <div>已答：${Object.keys(s.answers).filter(k=>s.answers[k].submitted||s.answers[k].v!=null).length} 题</div>
            </div>
            ${s.mode==='exam' ? '<button class="btn sm" style="width:100%;margin-top:12px" data-act="finish">提前交卷</button>' : '<button class="btn sm ghost" style="width:100%;margin-top:12px" data-act="resetrun">↺ 从头再做一遍</button>'}
          </div>
          <div class="card sheet" style="font-size:12px;color:var(--dim);display:flex;align-items:center;gap:7px">
            <span style="color:var(--green)">●</span> 进度已自动保存，随时退出都能接着做
          </div>
          ${s.mode==='practice' ? `<div class="card sheet" style="font-size:12.5px;color:var(--dim);line-height:1.9">
            小提示：单选与判断题先选中、再点「确认作答」才判分；填空与程序题提交后给出参考答案与解析。
          </div>`:''}
        </aside>
      </div>
    </div>
    <button type="button" class="sheet-fab" data-act="sheet:jump">答题卡 <b>${s.idx+1}/${total}</b></button>
  </div>`;
  persistSession();
}

function questionHead(q, s){
  const fav = !!store.fav[q.id];
  return `
  <div class="qhead">
    <span class="badge ${q.type}">${TYPES[q.type].name}</span>
    <span class="idx">${q.setLabel} · 第 ${q.num} 题</span>
    ${(q.point||[]).map((p,i)=>`<span class="point-tag${i===0?' ch':''}">${esc(p)}</span>`).join('')}
    ${s.mode==='exam' && s.revealed ? '<span class="chip">解析已开放</span>':''}
    <button class="fav ${fav?'on':''}" data-act="fav" title="收藏（F）" aria-label="${fav?'取消收藏':'收藏本题'}" aria-pressed="${fav}">${fav?'★':'☆'}</button>
  </div>`;
}

function questionBody(q, ans, showFb, s){
  if(q.type==='choice'){
    return '<div class="opts">' + q.opts.map((o,i)=>{
      const key = 'ABCD'[i];
      let cls = '';
      let mark = '';
      const chosen = ans.v === key;
      if(showFb){
        if(key === q.ans){ cls = 'correct'; mark = '<span class="mark ok" aria-hidden="true">✓</span>'; }
        else if(chosen){ cls = 'wrong'; mark = '<span class="mark no" aria-hidden="true">✗</span>'; }
        else cls = 'dimmed';
      }else if(chosen) cls = 'sel';
      return `<button class="opt ${cls}" data-act="opt" data-v="${key}" aria-pressed="${chosen}">
        <span class="key">${key}</span><span class="txt">${esc(o)}</span>${mark}</button>`;
    }).join('') + '</div>' + confirmRow(ans, !!ans.submitted);
  }
  if(q.type==='tf'){
    const opts = [{v:'1',label:'✓　正确（对）'},{v:'0',label:'✗　错误（错）'}];
    return '<div class="tf-row">' + opts.map(o=>{
      const chosen = String(ans.v) === o.v;
      let cls = '';
      let mark = '';
      if(showFb){
        const isAns = (q.ans ? '1' : '0') === o.v;
        if(isAns){ cls='correct'; mark = '<span class="mark ok" aria-hidden="true">✓</span>'; }
        else if(chosen){ cls='wrong'; mark = '<span class="mark no" aria-hidden="true">✗</span>'; }
        else cls='dimmed';
      }else if(chosen) cls='sel';
      return `<button class="opt ${cls}" data-act="tf" data-v="${o.v}" aria-pressed="${chosen}"><span class="txt">${o.label}</span>${mark}</button>`;
    }).join('') + '</div>' + confirmRow(ans, !!ans.submitted);
  }
  if(q.type==='fill'){
    return `<div class="answer-row">
      <input class="mono-input" id="ansInput" placeholder="输入答案（支持 y%2==1 这样写）" value="${esc(ans.v||'')}" ${showFb?'disabled':''} autocomplete="off" spellcheck="false">
      ${showFb?'':'<button class="btn primary" data-act="submit">提交答案</button>'}
    </div>`;
  }
  if(q.type==='output'){
    return `<div style="margin-top:18px">
      <textarea class="mono-input" id="ansInput" rows="4" placeholder="在这里写出程序的运行结果，多行结果请分行输入" ${showFb?'disabled':''} spellcheck="false">${esc(ans.v||'')}</textarea>
      ${showFb?'':'<div class="answer-row"><button class="btn primary" data-act="submit">提交答案</button><span style="font-size:12px;color:var(--dim);align-self:center">回车换行 · Ctrl+Enter 提交 · 忽略多余空格与大小写</span></div>'}
    </div>`;
  }
  if(q.type==='codefill'){
    const parts = ans.parts || [];
    return `<div class="blanks">
      ${q.blanks.map((b,i)=>`
        <div class="blank-item">
          <span class="bk">空${CIRCLED[i]||(i+1)}</span>
          <input class="mono-input" data-blank="${i}" placeholder="第 ${i+1} 处应填的代码" value="${esc((ans.v&&ans.v[i])||'')}" ${showFb?'disabled':''} autocomplete="off" spellcheck="false">
          ${showFb?`<span class="mark ${parts[i]?'ok':'no'}">${parts[i]?'✓':'✗'}</span>`:''}
        </div>`).join('')}
    </div>
    ${showFb?'':'<div class="answer-row"><button class="btn primary" data-act="submit">提交答案</button><span style="font-size:12px;color:var(--dim);align-self:center">回车跳到下一个空 · Ctrl+Enter 提交</span></div>'}`;
  }
  return '';
}

function feedback(q, ans, s){
  const ok = ans.ok;
  let ansHtml = '';
  if(q.type==='codefill'){
    ansHtml = '<div class="fb-line">参考答案：</div><pre>' + esc(q.blanks.map((b,i)=>
      '空'+(CIRCLED[i]||(i+1))+'  '+b.a[0]
    ).join('\n')) + '</pre>';
  }else if(q.type==='output'){
    ansHtml = '<div class="fb-line">参考答案：</div><pre>'+esc(q.ans[0])+'</pre>';
  }else{
    ansHtml = '<div class="fb-line">正确答案：<b>'+esc(fmtAns(q))+'</b></div>';
    if(q.type==='choice'){
      const idx = 'ABCD'.indexOf(q.ans);
      if(idx>=0) ansHtml += '<div class="fb-line" style="font-size:13px;color:var(--dim)">选项内容：'+esc(q.opts[idx])+'</div>';
    }
  }
  const canOverride = !ok && (q.type==='output'||q.type==='codefill'||q.type==='fill');
  const prevNote = ans.prev
    ? '<div class="fb-line" style="color:var(--dim)">这是你上次练习留下的对错记录（当时选的选项不再保留），可点「重做本题」再做一遍。</div>'
    : '';
  return `<div class="fb ${ok?'ok':'no'}">
    <div class="fb-head">${ok?'✓ 回答正确':'✗ 回答错误'}${ans.prev?'<span class="fb-tag">历史上已判过</span>':''}</div>
    ${pointLine(q)}
    ${prevNote}
    ${ansHtml}
    ${q.exp?'<div class="fb-exp"><b style="color:var(--txt)">解析　</b>'+esc(q.exp)+'</div>':''}
    <div class="fb-actions">
      ${canOverride?`<button class="btn sm ghost" data-act="override">我的写法也正确，记为答对</button>`:''}
      ${ans.prev?`<button class="btn sm ghost" data-act="redo">↺ 重做本题</button>`:''}
    </div>
  </div>`;
}

function confirmRow(ans, submitted){
  if(submitted || ans.v == null) return '';
  return `<div class="answer-row">
    <button class="btn primary" data-act="confirm">确认作答 <span style="opacity:.55;font-size:11.5px">Enter</span></button>
    <span class="hint">选错了可以直接改选，确认后才判分</span>
  </div>`;
}


function pointLine(q){
  const pts = q.point || [];
  if(!pts.length) return '';
  return `<div class="fb-point">考点：${esc(pts.join(' / '))}</div>`;
}

export { renderQuiz, questionHead, questionBody, feedback, confirmRow, pointLine };
