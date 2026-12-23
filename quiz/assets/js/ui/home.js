/* 首页视图：题库总览、套卷卡片、专项入口、我的数据。 */
import { state } from '../core/state.js';
import { store } from '../core/store.js';
import { SETS, QMAP, QUESTIONS } from '../data/index.js';
import { TYPES, TYPE_ORDER } from '../config.js';
import { esc, timeAgo } from '../core/utils.js';
import { stats, setStats, typeStats } from '../domain/progress.js';
import { savedForSet, stopTimer } from '../domain/session.js';
import { syncSignature } from '../domain/sync.js';
import { markNav } from './nav.js';
import { app } from '../core/dom.js';

function viewHome(){
  stopTimer();
  state.session = null;
  state.view = 'home';
  const st = stats();
  const sv = store.session;
  const svIds = (sv && Array.isArray(sv.ids)) ? sv.ids.filter(id=>QMAP[id]) : [];
  const resumeCard = svIds.length ? `
      <div class="card resume-bar">
        <div class="rb-ic">▶</div>
        <div class="rb-txt">
          <h4>上次没做完：${esc(sv.title || '练习')}</h4>
          <p>停在第 ${Math.min((sv.idx||0)+1, svIds.length)} / ${svIds.length} 题 · 已答 ${sv.answered||0} 题 · ${timeAgo(sv.savedAt)} · 选中项与对错都在</p>
        </div>
        <div class="rb-act">
          <button class="btn primary" data-act="resume:saved">继续答题 →</button>
          <button class="btn sm ghost" data-act="discard:saved">放弃</button>
        </div>
      </div>` : '';
  const needSync = !!st.done && store.lastSyncSig !== syncSignature();
  const pct = Math.round(st.mastery*100);
  const circ = 2*Math.PI*56;
  const dash = circ*(1-st.mastery);

  const setCards = SETS.map(s=>{
    const ss = setStats(s);
    const svs = savedForSet(s.no, s.ids);
    const resumeIdx = svs ? Math.min((svs.idx||0)+1, svs.ids.length) : 0;
    return `
    <article class="card set-card" data-act="start:set" data-set="${s.no}">
      <div class="no">0${s.no}</div>
      <h3>${s.name}</h3>
      <div class="sub">${s.total} 道题 · 含参考答案与解析</div>
      <div class="bar"><i style="width:${Math.round(ss.pct*100)}%"></i></div>
      <div class="set-foot"><span>已练 ${ss.done} / ${s.total}</span><span>正确率 ${Math.round(ss.acc*100)}%</span></div>
      <button class="btn ${(ss.done||resumeIdx)?'':'primary'}">${resumeIdx? '继续练习 · 第 '+resumeIdx+' 题' : (ss.done? '继续练习':'开始练习')}</button>
    </article>`;
  }).join('');

  const typeCards = TYPE_ORDER.map(t=>{
    const ts = typeStats(t);
    return `
    <article class="type-card" data-act="start:type" data-type="${t}">
      <span class="acc">${ts.done? Math.round(ts.acc*100)+'%' : '—'}</span>
      <div class="ic" style="background:${TYPES[t].bg};color:${TYPES[t].color}">${TYPES[t].short}</div>
      <h4>${TYPES[t].name}</h4>
      <div class="n">${ts.total} 题 · 已练 ${ts.done}</div>
    </article>`;
  }).join('');

  app.innerHTML = `
  <div class="view">
    <div class="wrap">
      <section class="hero">
        <div>
          <div class="eyebrow"><span class="dot"></span>高级语言程序设计 · 期末冲刺</div>
          <h1>把 ${QUESTIONS.length} 道真题，<br>练成你的<span>肌肉记忆</span>。</h1>
          <p class="lead">三套真题卷全部收录，覆盖单选、判断、填空、程序结果与程序填空五大题型。边练边看解析，错题自动归仓，考试模式限时模拟。</p>
          <div class="hero-actions">
            <button class="btn primary" data-act="resume">${st.done? '继续上次进度':'开始第一套卷'} →</button>
            <button class="btn" data-act="start:random">🎲 随机 20 题</button>
            <button class="btn" data-act="start:exam">⏱ 模拟考试</button>
          </div>
          <div class="hero-meta">
            <span>题库 <b>${QUESTIONS.length}</b> 题</span>
            <span>已练 <b>${st.done}</b> 题</span>
            <span>错题 <b>${st.wrong}</b> 题</span>
            <span>正确率 <b>${Math.round(st.acc*100)}%</b></span>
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
              <h3>${pct>=80?'状态很好，稳住 🚀': pct>=40? '进度过半，继续推进':'从第一题开始吧'}</h3>
              <p>已掌握 ${st.ok} / ${QUESTIONS.length} 题<br>答对后错题会自动移出错题本</p>
            </div>
          </div>
          <div class="mini-stats">
            <div class="mini"><b>${st.done}</b><span>已练题数</span></div>
            <div class="mini"><b>${Math.round(st.acc*100)}%</b><span>正确率</span></div>
            <div class="mini"><b>${st.wrong}</b><span>错题</span></div>
          </div>
        </div>
      </section>
      ${resumeCard}

      <section class="block">
        <div class="sec-head">
          <div><h2>三套真题卷</h2><p>按卷完整练习，题型顺序与原卷一致</p></div>
          <span class="chip"><span class="dot"></span>含参考答案</span>
        </div>
        <div class="set-grid">${setCards}</div>
      </section>

      <section class="block">
        <div class="sec-head">
          <div><h2>专项突破</h2><p>只练一种题型，短时间高效补短板</p></div>
        </div>
        <div class="type-grid">${typeCards}</div>
      </section>

      <section class="block">
        <div class="sec-head">
          <div><h2>我的题库</h2><p>记录保存在本机浏览器；换设备点「同步到其它设备」复制链接，另一台打开即并入</p></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn sm ${needSync?'primary':''}" data-act="copySyncLink">${needSync?'同步到其它设备 · 有更新':'同步到其它设备'}</button>
            <button class="btn sm ghost" data-act="transfer:export">导出记录</button>
            <button class="btn sm ghost" data-act="transfer:import">导入记录</button>
          </div>
        </div>
        <p class="sync-note"><span class="i">i</span>同步仅单次复制当前进度，如切换回本设备，需再复制同步链接并在此设备使用</p>
        ${needSync?'<p class="sync-dirty"><span class="dot"></span>链接里的进度还没包含最新的作答，点「同步到其它设备」复制一次即可更新</p>':''}
        <div class="mine-grid">
          <article class="card mine" data-act="view:wrong">
            <div class="big-ic" style="background:rgba(255,107,133,.12);color:var(--red)">✗</div>
            <div><h4>错题本</h4><p>答错的题自动收集，重练答对后自动移出</p></div>
            <div class="count">${st.wrong}</div>
          </article>
          <article class="card mine" data-act="view:fav">
            <div class="big-ic" style="background:rgba(255,196,107,.12);color:var(--amber)">★</div>
            <div><h4>收藏夹</h4><p>标记重点题，考前快速过一遍</p></div>
            <div class="count">${st.fav}</div>
          </article>
        </div>
      </section>

      <footer>
        <p>快捷键：<span class="kbd">1-4</span> / <span class="kbd">A-D</span> 选择选项 · <span class="kbd">←</span> <span class="kbd">→</span> 切题 · <span class="kbd">Enter</span> 下一题 · <span class="kbd">F</span> 收藏</p>
        <p style="margin-top:8px">题目来源：你上传的《高级语言程序设计》考试练习题 1 / 2 / 3 · 共 ${QUESTIONS.length} 题</p>
      </footer>
    </div>
  </div>`;
  markNav('home');
}

export { viewHome };
