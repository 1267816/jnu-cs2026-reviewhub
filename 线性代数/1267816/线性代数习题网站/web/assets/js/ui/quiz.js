/* 答题视图：只负责把state渲染成HTML，所有动作交给actions.js。 */
import { state } from '../core/state.js';
import { store } from '../core/store.js';
import { SITE, TYPES, CIRCLED } from '../config.js';
import { esc } from '../core/utils.js';
import { rich } from '../core/format.js';
import { fmtAns, isSelfAssess } from '../core/judge.js';
import { curQ, persistSession, answeredCount, scoreFor } from '../domain/session.js';
import { rubricScores } from '../domain/progress.js';
import { app } from '../core/dom.js';
import { viewHome } from './home.js';

const SYM_KEYS = ['π', '∞', '√', '≤', '≥', '≠', '±', '×', '÷', '→', '^', '_', '(', ')', '|', ';', '/'];
function symBar() {
  return `<div class="symbar" aria-label="常用数学符号">
    ${SYM_KEYS.map(k => `<button type="button" class="sym-key" data-sym="${esc(k)}" title="插入 ${esc(k)}">${esc(k)}</button>`).join('')}
    <span class="sym-tip">支持 3/4、√2、π/2、e^x；行列式或矩阵用 |1,2;3,4|</span>
  </div>`;
}

function renderQuiz() {
  const s = state.session;
  if (!s) return viewHome();
  state.view = 'quiz';
  const q = curQ();
  if (!q) return viewHome();
  const total = s.ids.length;
  const ans = s.answers[q.id] || {};
  const submitted = !!ans.submitted;
  const selfAssess = isSelfAssess(q);
  const showFb = submitted && (s.mode === 'practice' || s.revealed);
  const showCalc = selfAssess && (!!ans.revealed || s.revealed);
  const hideJudge = s.mode === 'exam' && !s.revealed;

  const sheet = s.ids.map((id, i) => {
    const a = s.answers[id];
    let cls = '';
    if (a && a.submitted) cls = hideJudge ? 'done' : (a.status === 'partial' ? 'partial' : (a.ok ? 'ok' : 'no'));
    else if (a && (a.v != null || a.revealed)) cls = 'done';
    if (i === s.idx) cls += ' cur';
    return `<button class="${cls}" data-act="jump" data-i="${i}" aria-label="第${i + 1}题"${i === s.idx ? ' aria-current="true"' : ''}>${i + 1}</button>`;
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
          <div class="progress-line"><i style="width:${((s.idx + 1) / total * 100).toFixed(1)}%"></i></div>
          <div class="card qcard">
            ${questionHead(q, s)}
            <div class="qstem">${rich(q.q)}</div>
            ${q.fig ? `<figure class="qfig"><img src="${esc(q.fig)}" alt="题目配图" loading="lazy"></figure>` : ''}
            ${q.code ? '<pre class="code plain">' + esc(q.code) + '</pre>' : ''}
            ${questionBody(q, ans, showFb, s)}
            ${selfAssess
              ? (showCalc ? feedbackCalc(q, ans, s) : '')
              : (showFb ? feedback(q, ans, s) : (submitted ? '<div class="pending">● 已作答，交卷后查看解析</div>' : ''))}
          </div>
          <div class="quiz-nav">
            <button class="btn" data-act="prev" ${s.idx === 0 ? 'disabled' : ''}>← 上一题</button>
            <div class="spacer"></div>
            <button class="btn primary" data-act="next">
              ${s.idx === total - 1 ? (s.mode === 'exam' && !s.finished ? '交卷 →' : '查看成绩 →') : '下一题 →'}
            </button>
          </div>
        </main>
        <aside class="quiz-side">
          <div class="card sheet">
            <h4><span>答题卡</span><span style="font-family:var(--mono)">${s.idx + 1}/${total}</span></h4>
            <div class="sheet-grid">${sheet}</div>
            <div class="legend">
              ${hideJudge
                ? '<span><i style="background:rgba(62,233,255,.5)"></i>已答</span><span><i style="background:var(--panel-2);border:1px solid var(--line)"></i>未答</span>'
                : '<span><i style="background:rgba(63,224,160,.6)"></i>完全正确</span><span><i style="background:rgba(255,196,107,.7)"></i>部分正确</span><span><i style="background:rgba(255,107,133,.6)"></i>没答对</span><span><i style="background:rgba(62,233,255,.5)"></i>已答</span><span><i style="background:var(--panel-2);border:1px solid var(--line)"></i>未答</span>'}
            </div>
          </div>
          <div class="card sheet">
            <h4>本卷信息</h4>
            <div style="font-size:12.5px;color:var(--txt-2);line-height:2">
              <div>模式：${s.mode === 'exam' ? '限时考试' : '练习模式'}</div>
              <div>题量：${total}题</div>
              <div>已答：${answeredCount(s)}题</div>
            </div>
            ${s.finished
              ? '<button class="btn sm primary" style="width:100%;margin-top:12px" data-act="result:back">查看成绩与考点统计</button>'
              : (s.mode === 'exam' ? '<button class="btn sm" style="width:100%;margin-top:12px" data-act="finish">提前交卷</button>' : '<button class="btn sm ghost" style="width:100%;margin-top:12px" data-act="resetrun">↺ 从头再做一遍</button>')}
          </div>
          <div class="card sheet" style="font-size:12px;color:var(--dim);display:flex;align-items:center;gap:7px">
            <span style="color:var(--green)">●</span> 进度已自动保存，随时退出都能接着做
          </div>
          ${s.mode === 'practice' ? `<div class="card sheet" style="font-size:12.5px;color:var(--dim);line-height:1.9">
            小提示：解答题与长答案填空题先写草稿，点「查看参考答案」后对照评分标准或参考答案自评，得分自动累计。
          </div>` : ''}
        </aside>
      </div>
    </div>
    <button type="button" class="sheet-fab" data-act="sheet:jump">答题卡 <b>${s.idx + 1}/${total}</b></button>
  </div>`;
  persistSession();
}

function questionHead(q, s) {
  const fav = !!store.fav[q.id];
  const full = scoreFor(q, s);
  return `
  <div class="qhead">
    <span class="badge ${q.type}">${TYPES[q.type].name}</span>
    <span class="idx">${esc(q.setLabel)} · 第${q.num}题</span>
    ${(q.point || []).map((p, i) => `<span class="point-tag${i === 0 ? ' ch' : ''}">${esc(p)}</span>`).join('')}
    ${full ? `<span class="chip score-chip">满分${full}分</span>` : ''}
    ${s.mode === 'exam' && s.revealed ? '<span class="chip">解析已开放</span>' : ''}
    <button class="fav ${fav ? 'on' : ''}" data-act="fav" title="收藏（F）" aria-label="${fav ? '取消收藏' : '收藏本题'}" aria-pressed="${fav}">${fav ? '★' : '☆'}</button>
  </div>`;
}

function questionBody(q, ans, showFb, s) {
  if (q.type === 'choice') {
    return '<div class="opts">' + q.opts.map((o, i) => {
      const key = 'ABCD'[i];
      let cls = '';
      let mark = '';
      const chosen = ans.v === key;
      if (showFb) {
        if (key === q.ans) {
          cls = 'correct';
          mark = '<span class="mark ok" aria-hidden="true">✓</span>';
        } else if (chosen) {
          cls = 'wrong';
          mark = '<span class="mark no" aria-hidden="true">✗</span>';
        } else cls = 'dimmed';
      } else if (chosen) cls = 'sel';
      return `<button class="opt ${cls}" data-act="opt" data-v="${key}" aria-pressed="${chosen}">
        <span class="key">${key}</span><span class="txt">${rich(o)}</span>${mark}</button>`;
    }).join('') + '</div>' + confirmRow(ans, !!ans.submitted, '选错了可以直接改选，确认后才判分');
  }
  if (q.type === 'multi') {
    const picked = Array.isArray(ans.v) ? ans.v : [];
    const right = Array.isArray(q.ans) ? q.ans : [q.ans];
    return '<div class="opts">' + q.opts.map((o, i) => {
      const key = 'ABCD'[i];
      let cls = '';
      let mark = '';
      const chosen = picked.indexOf(key) >= 0;
      if (showFb) {
        if (right.indexOf(key) >= 0) {
          cls = 'correct';
          mark = '<span class="mark ok" aria-hidden="true">✓</span>';
        } else if (chosen) {
          cls = 'wrong';
          mark = '<span class="mark no" aria-hidden="true">✗</span>';
        } else cls = 'dimmed';
      } else if (chosen) cls = 'sel';
      return `<button class="opt ${cls}" data-act="multi" data-v="${key}" aria-pressed="${chosen}">
        <span class="key">${key}</span><span class="txt">${rich(o)}</span>${mark}</button>`;
    }).join('') + '</div>' + confirmRow(ans, !!ans.submitted, '可多选，确认后判分');
  }
  if (q.type === 'tf') {
    const opts = [{v: '1', label: '✓　正确（对）'}, {v: '0', label: '✗　错误（错）'}];
    return '<div class="tf-row">' + opts.map(o => {
      const chosen = String(ans.v) === o.v;
      let cls = '';
      let mark = '';
      if (showFb) {
        const isAns = (q.ans ? '1' : '0') === o.v;
        if (isAns) {
          cls = 'correct';
          mark = '<span class="mark ok" aria-hidden="true">✓</span>';
        } else if (chosen) {
          cls = 'wrong';
          mark = '<span class="mark no" aria-hidden="true">✗</span>';
        } else cls = 'dimmed';
      } else if (chosen) cls = 'sel';
      return `<button class="opt ${cls}" data-act="tf" data-v="${o.v}" aria-pressed="${chosen}"><span class="txt">${o.label}</span>${mark}</button>`;
    }).join('') + '</div>' + confirmRow(ans, !!ans.submitted, '选错了可以直接改选，确认后才判分');
  }
  if (q.type === 'fill' && q.auto === false) {
    const revealed = !!ans.revealed || s.revealed;
    return `<div style="margin-top:18px">
      <textarea class="mono-input" id="calcDraft" rows="4" placeholder="${esc(SITE.placeholders.calc)}" ${revealed ? 'disabled' : ''} spellcheck="false">${esc(ans.v || '')}</textarea>
      ${revealed ? '' : '<div class="answer-row"><button class="btn primary" data-act="revealCalc">查看参考答案</button><span class="hint">答案较长，对照参考答案后自评对/错</span></div>'}
    </div>`;
  }
  if (q.type === 'fill') {
    const sym = showFb ? '' : symBar();
    if (q.blanks && q.blanks.length) {
      const parts = ans.parts || [];
      return `<div class="blanks">
        ${q.blanks.map((b, i) => `
          <div class="blank-item">
            <span class="bk">空${CIRCLED[i] || (i + 1)}</span>
            <input class="mono-input" data-blank="${i}" placeholder="第${i + 1}处答案" value="${esc((ans.v && ans.v[i]) || '')}" ${showFb ? 'disabled' : ''} autocomplete="off" spellcheck="false">
            ${showFb ? `<span class="mark ${parts[i] ? 'ok' : 'no'}">${parts[i] ? '✓' : '✗'}</span>` : ''}
          </div>`).join('')}
      </div>
      ${sym}
      ${showFb ? '' : '<div class="answer-row"><button class="btn primary" data-act="submit">提交答案</button><span class="hint">回车跳到下一个空 · Ctrl+Enter提交</span></div>'}`;
    }
    return `<div class="answer-row">
      <input class="mono-input" id="ansInput" placeholder="${esc(SITE.placeholders.fill)}" value="${esc(ans.v || '')}" ${showFb ? 'disabled' : ''} autocomplete="off" spellcheck="false">
      ${showFb ? '' : '<button class="btn primary" data-act="submit">提交答案</button>'}
    </div>${sym}`;
  }
  if (q.type === 'text') {
    return `<div style="margin-top:18px">
      <textarea class="mono-input" id="ansInput" rows="4" placeholder="${esc(SITE.placeholders.text)}" ${showFb ? 'disabled' : ''} spellcheck="false">${esc(ans.v || '')}</textarea>
      ${showFb ? '' : '<div class="answer-row"><button class="btn primary" data-act="submit">提交答案</button><span class="hint">回车换行 · Ctrl+Enter提交 · 忽略多余空格与大小写</span></div>'}
    </div>`;
  }
  if (q.type === 'calc') {
    const revealed = !!ans.revealed || s.revealed;
    return `<div style="margin-top:18px">
      <textarea class="mono-input" id="calcDraft" rows="4" placeholder="${esc(SITE.placeholders.calc)}" ${revealed ? 'disabled' : ''} spellcheck="false">${esc(ans.v || '')}</textarea>
      ${revealed ? '' : '<div class="answer-row"><button class="btn primary" data-act="revealCalc">查看参考答案</button><span class="hint">先自己作答，再对照评分标准逐项自评</span></div>'}
    </div>`;
  }
  return '';
}

function feedback(q, ans, s) {
  const ok = ans.ok;
  let ansHtml = '';
  if (q.type === 'choice' || q.type === 'tf' || q.type === 'multi') {
    ansHtml = '<div class="fb-line">正确答案：<b>' + esc(fmtAns(q)) + '</b></div>';
    if (q.type === 'choice') {
      const idx = 'ABCD'.indexOf(q.ans);
      if (idx >= 0) ansHtml += '<div class="fb-line" style="font-size:13px;color:var(--dim)">选项内容：' + rich(q.opts[idx]) + '</div>';
    }
  } else if (q.type === 'fill') {
    if (q.blanks && q.blanks.length) {
      ansHtml = '<div class="fb-line">参考答案：</div><pre>' + esc(q.blanks.map((b, i) =>
        '空' + (CIRCLED[i] || (i + 1)) + '  ' + ((b.a || [])[0] || '')
      ).join('\n')) + '</pre>';
    } else {
      ansHtml = '<div class="fb-line">正确答案：<b>' + rich(fmtAns(q)) + '</b></div>';
    }
  } else if (q.type === 'text') {
    ansHtml = '<div class="fb-line">参考答案：</div><pre>' + rich(fmtAns(q)) + '</pre>';
  }
  const canOverride = !ok && (q.type === 'fill' || q.type === 'text');
  const prevNote = ans.prev
    ? '<div class="fb-line" style="color:var(--dim)">这是你上次练习留下的对错记录，可点「重做本题」再做一遍。</div>'
    : '';
  return `<div class="fb ${ok ? 'ok' : 'no'}">
    <div class="fb-head">${ok ? '✓ 回答正确' : '✗ 回答错误'}${ans.prev ? '<span class="fb-tag">历史上已判过</span>' : ''}</div>
    ${prevNote}
    ${ansHtml}
    ${q.exp ? '<div class="fb-exp"><b style="color:var(--txt)">解析　</b>' + rich(q.exp) + '</div>' : ''}
    <div class="fb-actions">
      ${canOverride ? '<button class="btn sm ghost" data-act="override">我的写法也正确，记为答对</button>' : ''}
      ${ans.prev ? '<button class="btn sm ghost" data-act="redo">↺ 重做本题</button>' : ''}
    </div>
  </div>`;
}

function feedbackCalc(q, ans, s) {
  const full = scoreFor(q, s);
  const list = Array.isArray(q.rubric) ? q.rubric : [];
  const pts = rubricScores(q, full);
  const status = ans.status || '';
  const assessed = !!ans.submitted && !!status;
  const items = list.map((_, i) => !!(ans.items && ans.items[i]));
  const got = assessed ? (Number(ans.score) || 0)
    : list.reduce((sum, r, i) => sum + (items[i] ? (pts[i] || 0) : 0), 0);
  const cls = assessed ? (status === 'ok' ? 'ok' : status === 'partial' ? 'partial' : 'no') : '';
  const head = assessed
    ? (status === 'ok' ? '✓ 已记为完全正确' : status === 'partial' ? '◐ 部分正确' : '✗ 没答对')
    : (list.length ? '参考答案与评分标准' : '参考答案与自评');
  const statusText = status === 'ok' ? '完全正确' : status === 'partial' ? '部分正确' : '没答对';
  const ansText = fmtAns(q);
  const rubricRows = list.map((r, i) => `
        <li class="rubric-row${items[i] ? ' on' : ''}">
          <button type="button" class="rubric-dot${items[i] ? ' on' : ''}" data-act="calc:item" data-i="${i}" aria-pressed="${items[i]}" aria-label="第${i + 1}条评分标准${items[i] ? '已得分' : '未得分'}">${items[i] ? '✓' : ''}</button>
          <span class="rubric-text">${rich(r && r.text || '')}</span>
          <span class="rubric-score">${esc(String(pts[i] || 0))}分</span>
        </li>`).join('');
  const body = list.length
    ? `<div class="rubric">
        <div class="rubric-title">评分标准（本题满分${full}分）<span class="rubric-tip">对照步骤勾选得分项，自动累计</span></div>
        <ul class="rubric-list">${rubricRows}</ul>
      </div>
      <div class="calc-score">本题得分：<b>${got}</b> / ${full} 分${assessed ? `（${statusText}）` : ''}</div>
      <div class="fb-actions calc-assess">
        <button class="btn sm ${status === 'ok' ? 'primary' : ''}" data-act="calc:all" data-v="ok">全部得分（${full}分）</button>
        <button class="btn sm ${status === 'no' ? 'primary' : ''}" data-act="calc:all" data-v="no">都没做到（0分）</button>
      </div>`
    : `<div class="fb-actions calc-assess">
        <button class="btn sm ${status === 'ok' ? 'primary' : ''}" data-act="calc:all" data-v="ok">完全正确（${full}分）</button>
        <button class="btn sm ${status === 'no' ? 'primary' : ''}" data-act="calc:all" data-v="no">没答对（0分）</button>
      </div>`;
  return `<div class="fb calc-fb ${cls}">
    <div class="fb-head">${head}</div>
    ${ansText ? `<div class="fb-line">参考答案：</div><div class="calc-ans">${rich(ansText)}</div>` : ''}
    ${q.exp ? '<div class="fb-exp"><b style="color:var(--txt)">思路提示　</b>' + rich(q.exp) + '</div>' : ''}
    ${body}
  </div>`;
}

function confirmRow(ans, submitted, hint) {
  if (submitted || ans.v == null) return '';
  if (Array.isArray(ans.v) && !ans.v.length) return '';
  return `<div class="answer-row">
    <button class="btn primary" data-act="confirm">确认作答 <span style="opacity:.55;font-size:11.5px">Enter</span></button>
    <span class="hint">${esc(hint || '确认后才判分')}</span>
  </div>`;
}

export {renderQuiz, questionHead, questionBody, feedback, confirmRow};
