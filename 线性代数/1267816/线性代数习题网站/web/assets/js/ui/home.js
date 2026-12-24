/* 首页视图：题库总览、章节/套卷卡片、题型专项、我的数据。 */
import { state } from '../core/state.js';
import { store } from '../core/store.js';
import { SETS, QMAP, QUESTIONS } from '../data/index.js';
import { SITE, TYPES, TYPE_ORDER, RANDOM_COUNT, CHAPTERS, EXAM } from '../config.js';
import { esc, timeAgo } from '../core/utils.js';
import { catalog, chapterOf, pointsOf } from '../domain/points.js';
import { stats, setStats, typeStats } from '../domain/progress.js';
import { savedForSet, stopTimer } from '../domain/session.js';
import { syncSignature } from '../domain/sync.js';
import { markNav } from './nav.js';
import { app } from '../core/dom.js';

function viewHome() {
  stopTimer();
  state.session = null;
  state.view = 'home';
  const st = stats();
  const sv = store.session;
  const svIds = (sv && Array.isArray(sv.ids)) ? sv.ids.filter(id => QMAP[id]) : [];
  const resumeCard = svIds.length ? `
      <div class="card resume-bar">
        <div class="rb-ic">▶</div>
        <div class="rb-txt">
          <h4>上次没做完：${esc(sv.title || '练习')}</h4>
          <p>停在第${Math.min((sv.idx || 0) + 1, svIds.length)}/${svIds.length}题，已答${sv.answered || 0}题，${timeAgo(sv.savedAt)}</p>
        </div>
        <div class="rb-act">
          <button class="btn primary" data-act="resume:saved">继续答题 →</button>
          <button class="btn sm ghost" data-act="discard:saved">放弃</button>
        </div>
      </div>` : '';
  const needSync = !!st.done && store.lastSyncSig !== syncSignature();
  const pct = Math.round(st.mastery * 100);
  const circ = 2 * Math.PI * 56;
  const dash = circ * (1 - st.mastery);

  const setCards = SETS.map(s => {
    const ss = setStats(s);
    const svs = savedForSet(s.no, s.ids);
    const resumeIdx = svs ? Math.min((svs.idx || 0) + 1, svs.ids.length) : 0;
    return `
    <article class="card set-card" data-act="start:set" data-set="${s.no}">
      <div class="no">${String(s.no).padStart(2, '0')}</div>
      <h3>${esc(s.name)}</h3>
      <div class="sub">${s.total}道题，${esc(SITE.setsSub)}</div>
      <div class="bar"><i style="width:${Math.round(ss.pct * 100)}%"></i></div>
      <div class="set-foot"><span>已练${ss.done}/${s.total}</span><span>得分${ss.score}/${ss.maxScore}</span></div>
      <button class="btn ${(ss.done || resumeIdx) ? '' : 'primary'}">${resumeIdx ? '继续练习（第' + resumeIdx + '题）' : (ss.done ? '继续练习' : '开始练习')}</button>
    </article>`;
  }).join('');

  const cat = catalog();
  const chapterList = cat.filter(c => c.points.length);
  if (!chapterList.some(c => c.chapter === state.pointChapter)) {
    const first = CHAPTERS.find(c => EXAM.defaultChapters.includes(c.no) && cat.some(x => x.chapter === c.name));
    state.pointChapter = first ? first.name : (chapterList[0] ? chapterList[0].chapter : '');
  }
  const curChapter = cat.find(c => c.chapter === state.pointChapter);
  const chapterTabs = chapterList.map(c => `<button type="button" class="btn sm ${c.chapter === state.pointChapter ? 'primary' : 'ghost'}" data-act="point:chapter" data-ch="${esc(c.chapter)}">${esc(c.chapter.split(' ')[0])}（${c.points.length}考点）</button>`).join('');
  const pointCards = (curChapter ? curChapter.points : []).map(name => {
    const ids = QUESTIONS.filter(q => chapterOf(q) === state.pointChapter && pointsOf(q).includes(name)).map(q => q.id);
    const done = ids.filter(id => store.progress[id]).length;
    const ok = ids.filter(id => store.progress[id] === 'ok').length;
    return `
    <button type="button" class="type-card" data-act="start:point" data-ch="${esc(state.pointChapter)}" data-point="${esc(name)}">
      <span class="acc">${done ? Math.round(ok / done * 100) + '%' : '—'}</span>
      <div class="ic" style="background:${TYPES.calc.bg};color:${TYPES.calc.color}">${ids.length}</div>
      <h4>${esc(name)}</h4>
      <div class="n">${ids.length}题，已练${done}</div>
    </button>`;
  }).join('');

  const heroTitle = esc(SITE.heroTitle.replace('{total}', QUESTIONS.length));

  app.innerHTML = `
  <div class="view">
    <div class="wrap">
      <section class="hero">
        <div>
          <h1>${heroTitle}</h1>
          <p class="lead">${esc(SITE.heroLead)}</p>
          <div class="hero-actions">
            <button class="btn primary" data-act="resume">${st.done ? '继续上次进度' : '开始第一章'} →</button>
            <button class="btn" data-act="start:random">随机${RANDOM_COUNT}题</button>
            <button class="btn" data-act="openSearch">搜索题目</button>
            <button class="btn" data-act="view:exam">模拟考试</button>
          </div>
          <div class="hero-meta">
            <span>题库<b>${QUESTIONS.length}</b>题</span>
            <span>已练<b>${st.done}</b>题</span>
            <span>错题<b>${st.wrong}</b>题</span>
            <span>得分<b>${st.score}/${st.maxScore}</b></span>
          </div>
        </div>
        <div class="card hero-stats">
          <div class="ring-wrap">
            <div class="ring">
              <svg width="132" height="132" viewBox="0 0 132 132">
                <defs>
                  <linearGradient id="gradRing" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#3EE9FF"/><stop offset="60%" stop-color="#8FB4FF"/><stop offset="100%" stop-color="#A08CFF"/>
                  </linearGradient>
                </defs>
                <circle class="track" cx="66" cy="66" r="56" stroke-width="9"/>
                <circle class="bar" cx="66" cy="66" r="56" stroke-width="9"
                  stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dash.toFixed(1)}"/>
              </svg>
              <div class="ring-txt"><b>${pct}<span style="font-size:13px">%</span></b><small>掌握度</small></div>
            </div>
            <div class="ring-info">
              <h3>${pct >= 80 ? '状态很好，稳住' : pct >= 40 ? '进度过半，继续推进' : '从第一题开始吧'}</h3>
              <p>已掌握${st.ok}/${QUESTIONS.length}题<br>部分正确和没答对会留在错题本</p>
            </div>
          </div>
          <div class="mini-stats">
            <div class="mini"><b>${st.done}</b><span>已练题数</span></div>
            <div class="mini"><b>${st.score}/${st.maxScore}</b><span>已得分数</span></div>
            <div class="mini"><b>${st.wrong}</b><span>错题</span></div>
          </div>
        </div>
      </section>
      ${resumeCard}

      <section class="block">
        <div class="card exam-entry">
          <div>
            <h3>模拟考试</h3>
            <p>按章节考点、薄弱点或试卷结构模板组卷，限时答题，交卷后看总分、各考点正确率与错题回看。</p>
          </div>
          <button class="btn primary" data-act="view:exam">组一份模拟卷 →</button>
        </div>
      </section>

      <section class="block">
        <div class="sec-head">
          <div><h2>${esc(SITE.setsTitle)}</h2></div>
          <span class="chip"><span class="dot"></span>含参考答案</span>
        </div>
        <div class="set-grid">${setCards}</div>
      </section>

      ${pointCards ? `<section class="block">
        <div class="sec-head">
          <div><h2>专项突破</h2></div>
        </div>
        <p class="exam-lead">按章节下的具体考点定向练习，卡片数字为该考点题量，右上角为已练正确率。</p>
        <div class="hero-actions" style="margin-bottom:14px">${chapterTabs}</div>
        <div class="type-grid">${pointCards}</div>
      </section>` : ''}

      <section class="block">
        <div class="sec-head">
          <div><h2>我的题库</h2></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn sm ${needSync ? 'primary' : ''}" data-act="copySyncLink">${needSync ? '同步到其它设备（有更新）' : '同步到其它设备'}</button>
            <button class="btn sm ghost" data-act="transfer:export">导出记录</button>
            <button class="btn sm ghost" data-act="transfer:import">导入记录</button>
          </div>
        </div>
        <p class="sync-note"><span class="i">i</span>同步只带当前进度，换到另一台设备后再点一次即可更新</p>
        ${needSync ? '<p class="sync-dirty"><span class="dot"></span>有新的作答，点「同步到其它设备」更新链接</p>' : ''}
        <div class="mine-grid">
          <button type="button" class="card mine" data-act="view:wrong">
            <div class="big-ic" style="background:rgba(255,107,133,.12);color:var(--red)">✗</div>
            <div><h4>错题本</h4><p>没答对和部分正确的题自动收集，连续2次完全正确后自动移出</p></div>
            <div class="count">${st.wrong}</div>
          </button>
          <button type="button" class="card mine" data-act="view:fav">
            <div class="big-ic" style="background:rgba(255,196,107,.12);color:var(--amber)">★</div>
            <div><h4>收藏夹</h4><p>标记重点题，考前快速过一遍</p></div>
            <div class="count">${st.fav}</div>
          </button>
        </div>
      </section>

      <footer>
        <p>快捷键：<span class="kbd">Ctrl/Cmd+K</span> 搜索，<span class="kbd">1-4</span> / <span class="kbd">A-D</span> 选择，<span class="kbd">←</span> <span class="kbd">→</span> 切题，<span class="kbd">Enter</span> 下一题，<span class="kbd">F</span> 收藏</p>
        <p class="credit">${esc(SITE.footerCredit)}</p>
      </footer>
    </div>
  </div>`;
  markNav('home');
}

export {viewHome};
