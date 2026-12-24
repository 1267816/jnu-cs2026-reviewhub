/* 结果视图：结算页与错题回看。 */
import { state } from '../core/state.js';
import { QMAP } from '../data/index.js';
import { TYPES, CIRCLED } from '../config.js';
import { esc, mmss } from '../core/utils.js';
import { rich } from '../core/format.js';
import { fmtAns } from '../core/judge.js';
import { sessionElapsed } from '../domain/session.js';
import { markNav } from './nav.js';
import { viewHome } from './home.js';
import { app } from '../core/dom.js';

function answerText(q) {
  if (q.type === 'fill' && q.blanks && q.blanks.length) {
    return q.blanks.map((b, i) => '空' + (CIRCLED[i] || (i + 1)) + ' ' + ((b.a || [])[0] || '')).join(' / ');
  }
  return fmtAns(q);
}

function viewResult(note) {
  state.view = 'result';
  const r = state.lastResult;
  if (!r) return viewHome();
  const s = r.session;
  const pct = r.maxScore ? Math.round(r.score / r.maxScore * 100) : (r.total ? Math.round(r.ok / r.total * 100) : 0);
  const circ = 2 * Math.PI * 72;
  const dash = circ * (1 - pct / 100);
  const used = r.elapsed != null ? r.elapsed : Math.round(sessionElapsed(s));
  const wrongItems = s.ids.map(id => QMAP[id]).filter(q => {
    const a = s.answers[q.id];
    return a && a.submitted && !a.ok;
  });
  const unanswered = s.ids.filter(id => {
    const a = s.answers[id];
    return !a || !a.submitted;
  });
  const word = pct >= 85 ? '稳了，这个分数可以上考场' : pct >= 60 ? '基础不错，把错题吃透再冲一波' : '别急，错题就是你提分的地方';

  app.innerHTML = `
  <div class="view">
    <div class="wrap">
      <div class="card result-head">
        <div class="result-ring">
          <svg width="170" height="170" viewBox="0 0 170 170">
            <defs>
              <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#3EE9FF"/><stop offset="55%" stop-color="#8FB4FF"/><stop offset="100%" stop-color="#A08CFF"/>
              </linearGradient>
            </defs>
            <circle cx="85" cy="85" r="72" fill="none" stroke="var(--line)" stroke-width="11"/>
            <circle cx="85" cy="85" r="72" fill="none" stroke="url(#g2)" stroke-width="11" stroke-linecap="round"
              stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dash.toFixed(1)}"
              transform="rotate(-90 85 85)"/>
          </svg>
          <div class="txt"><b>${pct}<span>%</span></b><small>得分率</small></div>
        </div>
        <div class="result-info">
          <h2>${word}</h2>
          <p>${esc(s.title)} · ${note ? esc(note) + ' · ' : ''}用时${mmss(used)}</p>
          <div class="result-kpis">
            <div class="kpi"><b>${r.score}/${r.maxScore}</b><span>已答得分</span></div>
            <div class="kpi"><b style="color:var(--green)">${r.ok}</b><span>完全正确</span></div>
            <div class="kpi"><b style="color:var(--amber)">${r.partial}</b><span>部分正确</span></div>
            <div class="kpi"><b style="color:var(--red)">${r.no}</b><span>没答对</span></div>
            <div class="kpi"><b>${unanswered.length}</b><span>未作答</span></div>
            <div class="kpi"><b>${r.answered}/${r.total}</b><span>完成度</span></div>
          </div>
          <div class="hero-actions" style="margin-top:22px">
            <button class="btn primary" data-act="result:review">逐题看解析</button>
            ${wrongItems.length ? `<button class="btn" data-act="result:retrywrong">只重练错题（${wrongItems.length}）</button>` : ''}
            <button class="btn ghost" data-act="copySyncLink">复制同步链接</button>
            <button class="btn ghost" data-act="home">返回题库</button>
          </div>
          <p style="font-size:12px;color:var(--dim);margin-top:10px">想换设备接着看？点「复制同步链接」，在另一台设备打开即可并入这次的对错记录。</p>
        </div>
      </div>

      ${wrongItems.length ? `
      <section class="block">
        <div class="sec-head"><div><h2>需要回看的题（${wrongItems.length}）</h2><p>没答对和部分正确会自动收进错题本，完全正确后自动移出</p></div></div>
        <div class="review-list">
          ${wrongItems.map(q => `
            <div class="review-item">
              <div class="rh">
                <span class="badge ${q.type}">${TYPES[q.type].name}</span>
                <span style="font-size:12px;color:var(--dim);font-family:var(--mono)">${esc(q.setLabel)} 第${q.num}题</span>
              </div>
              <div class="q">${rich(q.q)}</div>
              <div class="ans"><b>参考答案</b><div class="ans-body">${rich(String(answerText(q)))}</div></div>
              ${q.exp ? `<div class="exp">思路提示：${rich(q.exp)}</div>` : ''}
            </div>`).join('')}
        </div>
      </section>` : `
      <section class="block"><div class="card" style="padding:40px;text-align:center">
        <div style="font-size:34px;margin-bottom:10px">🎯</div>
        <h3 style="font-size:17px">全部答对，这套题你已经吃透了</h3>
        <p style="color:var(--dim);font-size:13px;margin-top:6px">可以换一套卷，或者去错题本清一下历史遗留</p>
      </div></section>`}
    </div>
  </div>`;
  markNav('');
}

export {viewResult};
