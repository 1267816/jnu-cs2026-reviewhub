/* 列表视图：错题本 / 收藏夹。 */
import { state } from '../core/state.js';
import { store } from '../core/store.js';
import { QMAP } from '../data/index.js';
import { TYPES, CIRCLED } from '../config.js';
import { esc } from '../core/utils.js';
import { rich } from '../core/format.js';
import { fmtAns } from '../core/judge.js';
import { stopTimer } from '../domain/session.js';
import { markNav } from './nav.js';
import { app } from '../core/dom.js';

function answerText(q) {
  if (q.type === 'fill' && q.blanks && q.blanks.length) {
    return q.blanks.map((b, i) => '空' + (CIRCLED[i] || (i + 1)) + ' ' + ((b.a || [])[0] || '')).join('　|　');
  }
  return fmtAns(q);
}

function viewList(kind) {
  stopTimer();
  state.view = kind;
  const ids = Object.keys(kind === 'wrong' ? store.wrong : store.fav).filter(id => QMAP[id]);
  const title = kind === 'wrong' ? '错题本' : '收藏夹';
  const sub = kind === 'wrong' ? '答错的题会自动归入，连续2次答对后自动移出' : '你在答题时点星标收藏的题目';

  const items = ids.map(id => {
    const q = QMAP[id];
    const wrongCount = store.wrong[id] || 0;
    return `
    <div class="card book-item">
      <div class="qhead" style="margin-bottom:10px">
        <span class="badge ${q.type}">${TYPES[q.type].name}</span>
        <span class="idx">${esc(q.setLabel)} · 第${q.num}题</span>
        ${(q.point || []).map((p, i) => `<span class="point-tag${i === 0 ? ' ch' : ''}">${esc(p)}</span>`).join('')}
        ${kind === 'wrong' && wrongCount ? `<span class="chip">错${wrongCount}次</span>` : ''}
      </div>
      <div class="qstem" style="font-size:15px">${rich(q.q)}</div>
      ${q.code ? '<pre class="code plain">' + esc(q.code) + '</pre>' : ''}
      <div class="fb-line" style="margin-top:14px;font-size:13px;color:var(--txt-2)">
        参考答案：<b style="color:var(--green);font-family:var(--mono);white-space:pre-wrap">${rich(answerText(q))}</b>
      </div>
      ${q.exp ? `<div class="exp" style="font-size:12.5px;color:var(--dim);margin-top:8px;line-height:1.85">解析：${rich(q.exp)}</div>` : ''}
      <div class="ft">
        <button class="btn sm" data-act="practice:one" data-id="${q.id}">单题重练</button>
        <button class="btn sm ghost" data-act="${kind === 'wrong' ? 'unwrong' : 'unfav'}" data-id="${q.id}">移出${title}</button>
        ${kind === 'wrong' ? `<button class="btn sm ghost" data-act="fav" data-id="${q.id}" aria-pressed="${!!store.fav[q.id]}">${store.fav[q.id] ? '★ 已收藏' : '☆ 收藏'}</button>` : ''}
      </div>
    </div>`;
  }).join('');

  app.innerHTML = `
  <div class="view">
    <div class="wrap">
      <div class="list-head">
        <h1>${title}</h1>
        <span class="chip">${ids.length}题</span>
        <div class="spacer"></div>
        ${ids.length ? `<button class="btn primary" data-act="practice:list" data-kind="${kind}">重练全部 →</button>` : ''}
        <button class="btn ghost" data-act="home">返回</button>
      </div>
      <p style="color:var(--dim);font-size:13px;margin-top:8px">${sub}</p>
      <div class="book-list">
        ${ids.length ? items : `
        <div class="empty">
          <div class="ico">${kind === 'wrong' ? '✓' : '☆'}</div>
          <h3>${kind === 'wrong' ? '错题本是空的' : '还没有收藏题目'}</h3>
          <p>${kind === 'wrong' ? '去练几套题，答错的会自动出现在这里' : '答题时点右上角的☆就能收藏'}</p>
          <button class="btn primary" style="margin-top:18px" data-act="home">去题库练题</button>
        </div>`}
      </div>
    </div>
  </div>`;
  markNav(kind);
}

export {viewList, answerText};
