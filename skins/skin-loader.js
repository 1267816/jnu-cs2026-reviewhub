/* ============================================================
 * 皮肤加载器：原站代码一字不改，本脚本只追加「主题」按钮与皮肤面板
 * 原理：带 entry 的皮肤在独立目录中自包含，用同源 iframe 隔离加载；
 *       entry 为空的皮肤视为原站主题（直接显示原 DOM）。
 *       切换只改 data-skin、iframe 显隐与 localStorage，不覆盖文件。
 * ============================================================ */
(function () {
  var cfg = window.REVIEWHUB_SKINS || {
    defaultSkin: 'ghostfibers',
    storageKey: 'reviewhub.nav.skin',
    buttonLabel: '主题',
    list: {
      ghostfibers: { name: '光丝', entry: './skins/ghostfibers/index.html' },
      classic: { name: '原版', entry: '' }
    }
  };

  var keys = Object.keys(cfg.list || {});
  var root = document.documentElement;
  var q = new URLSearchParams(window.location.search);
  var qSkin = q.get('skin');
  var savedSkin = null;
  try { savedSkin = localStorage.getItem(cfg.storageKey); } catch (e) {}

  function valid(s) { return keys.indexOf(s) !== -1; }
  function isNative(skin) { return !(cfg.list[skin] && cfg.list[skin].entry); }
  function skinName(key) { return (cfg.list[key] && cfg.list[key].name) || key; }

  var active = valid(qSkin)
    ? qSkin
    : (valid(savedSkin) ? savedSkin : cfg.defaultSkin);
  if (!valid(active)) active = keys[0];

  var frame = null;
  var skinBtn = null;
  var overlay = null;

  /* ---------- 图标 ---------- */
  var ICONS = {
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.2a2.3 2.3 0 0 0 1.6-3.9 2.3 2.3 0 0 1 1.6-3.9H18a3 3 0 0 0 3-3A8 8 0 0 0 12 3Z"/><circle cx="7.6" cy="11.2" r=".9" fill="currentColor" stroke="none"/><circle cx="10" cy="7.6" r=".9" fill="currentColor" stroke="none"/><circle cx="14.4" cy="7.6" r=".9" fill="currentColor" stroke="none"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3.5l1.7 5 5 1.7-5 1.7-1.7 5-1.7-5-5-1.7 5-1.7 1.7-5Z"/><path d="M18.6 15.4l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z"/></svg>',
    classic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M7 13h5M7 16h8"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };

  /* ---------- 迷你站点预览（纯 SVG，随面板深浅模式自动换色） ---------- */
  function silkSvg() {
    function card(x, title, ac) {
      return '<g transform="translate(' + x + ',148)">' +
        '<rect class="sf-card" width="140" height="92" rx="9"/>' +
        '<rect class="sf-accent ' + ac + '" x="11" y="0" width="24" height="2" rx="1"/>' +
        '<text class="sf-ct" x="11" y="21">' + title + '</text>' +
        '<rect class="sf-tag ' + ac + '" x="11" y="28" width="36" height="10" rx="5"/>' +
        '<text class="sf-tagt ' + ac + '" x="29" y="35.3" text-anchor="middle">在线刷题</text>' +
        '<rect class="sf-tag ' + ac + '" x="51" y="28" width="27" height="10" rx="5"/>' +
        '<text class="sf-tagt ' + ac + '" x="64.5" y="35.3" text-anchor="middle">自测</text>' +
        '<rect class="sf-bar" x="11" y="46" width="116" height="3" rx="1.5"/>' +
        '<rect class="sf-bar" x="11" y="53" width="82" height="3" rx="1.5"/>' +
        '<rect class="sf-meta" x="11" y="61" width="44" height="2.6" rx="1.3"/>' +
        '<rect class="sf-btn ' + ac + '" x="11" y="72" width="42" height="14" rx="4"/>' +
        '<text class="sf-btnt" x="32" y="81.3" text-anchor="middle">进入网站</text>' +
        '<rect class="sf-btn2" x="58" y="72" width="54" height="14" rx="4"/>' +
        '<text class="sf-btnt2" x="85" y="81.3" text-anchor="middle">GitHub目录</text>' +
        '</g>';
    }
    return '<svg class="rh-mini rh-mini--silk" viewBox="0 0 480 260" role="img" aria-label="光丝主题预览">' +
      '<rect class="sf-bg" width="480" height="260"/>' +
      '<g class="sf-fibers">' +
        '<path class="sf-fiber f1" d="M-20 192 C 80 120 150 242 250 170 S 400 78 500 140"/>' +
        '<path class="sf-fiber f2" d="M-20 122 C 100 40 200 202 320 120 S 452 28 500 72"/>' +
        '<path class="sf-fiber f3" d="M-20 232 C 90 182 180 120 280 192 S 430 232 500 180"/>' +
        '<path class="sf-fiber f4" d="M-20 60 C 120 130 220 28 340 90 S 462 160 500 118"/>' +
        '<path class="sf-fiber f5" d="M60 -10 C 120 80 60 180 140 270"/>' +
        '<path class="sf-fiber f6" d="M362 -10 C 300 90 420 170 350 270"/>' +
        '<path class="sf-fiber f7" d="M220 -10 C 260 80 180 190 240 270"/>' +
      '</g>' +
      '<rect class="sf-top" width="480" height="26"/>' +
      '<text class="sf-brand" x="18" y="17">复习资料导航</text>' +
      '<rect class="sf-pill" x="404" y="7" width="32" height="12" rx="6"/>' +
      '<text class="sf-pillt" x="420" y="15.4" text-anchor="middle">主题</text>' +
      '<rect class="sf-pill" x="442" y="7" width="22" height="12" rx="6"/>' +
      '<circle class="sf-pilldot" cx="453" cy="13" r="2"/>' +
      '<text class="sf-h1" x="240" y="86" text-anchor="middle">复习资料导航</text>' +
      '<text class="sf-lead" x="240" y="105" text-anchor="middle">学生自发维护的复习网站入口</text>' +
      '<g class="sf-btns">' +
        '<rect class="sf-b1" x="160" y="116" width="44" height="15" rx="4"/>' +
        '<text class="sf-b1t" x="182" y="126" text-anchor="middle">进入网站</text>' +
        '<rect class="sf-b2" x="212" y="116" width="38" height="15" rx="4"/>' +
        '<text class="sf-b2t" x="231" y="126" text-anchor="middle">联系</text>' +
        '<rect class="sf-b3" x="258" y="116" width="62" height="15" rx="4"/>' +
        '<text class="sf-b3t" x="289" y="126" text-anchor="middle">投稿与收录规则</text>' +
      '</g>' +
      card(20, 'C语言期末刷题网站', 'ca') +
      card(170, '高等数学（上）习题集', 'cb') +
      card(320, '线性代数习题集', 'cc') +
      '</svg>';
  }

  function classicSvg() {
    function card(x, title) {
      return '<g transform="translate(' + x + ',136)">' +
        '<rect class="cl-card" width="128" height="98" rx="10"/>' +
        '<rect class="cl-tag" x="10" y="10" width="34" height="10" rx="5"/>' +
        '<text class="cl-tagt" x="27" y="17.2" text-anchor="middle">在线刷题</text>' +
        '<text class="cl-ct" x="10" y="34">' + title + '</text>' +
        '<rect class="cl-bar" x="10" y="42" width="106" height="3" rx="1.5"/>' +
        '<rect class="cl-bar" x="10" y="49" width="74" height="3" rx="1.5"/>' +
        '<rect class="cl-meta" x="10" y="58" width="40" height="2.6" rx="1.3"/>' +
        '<rect class="cl-btn" x="10" y="72" width="38" height="14" rx="4.5"/>' +
        '<text class="cl-btnt" x="29" y="81.3" text-anchor="middle">进入网站</text>' +
        '<rect class="cl-btn2" x="53" y="72" width="54" height="14" rx="4.5"/>' +
        '<text class="cl-btnt2" x="80" y="81.3" text-anchor="middle">GitHub目录</text>' +
        '</g>';
    }
    return '<svg class="rh-mini rh-mini--classic" viewBox="0 0 480 260" role="img" aria-label="原版主题预览">' +
      '<rect class="cl-bg" width="480" height="260"/>' +
      '<rect class="cl-top" width="480" height="26"/>' +
      '<line class="cl-line" x1="0" y1="26" x2="480" y2="26"/>' +
      '<text class="cl-brand" x="18" y="17">复习资料导航</text>' +
      '<rect class="cl-tbtn" x="412" y="7" width="50" height="12" rx="5"/>' +
      '<text class="cl-tbtnt" x="437" y="15.4" text-anchor="middle">切换主题</text>' +
      '<text class="cl-h1" x="40" y="76">复习资料导航</text>' +
      '<text class="cl-lead" x="40" y="93">学生自发维护的复习网站入口，非官方页面，不代表相关课程教师立场。</text>' +
      '<text class="cl-gh" x="40" y="121">课程</text>' +
      '<text class="cl-ghs" x="70" y="121">3个站点</text>' +
      card(40, 'C语言期末刷题网站') +
      card(178, '高等数学（上）习题集') +
      card(316, '线性代数习题集') +
      '</svg>';
  }

  function cardMini(key) {
    return (key === 'classic' || key === 'aurora') ? classicSvg() : silkSvg();
  }

  /* ---------- 样式 ---------- */
  function injectStyle() {
    if (document.getElementById('reviewhub-skin-style')) return;
    var style = document.createElement('style');
    style.id = 'reviewhub-skin-style';
    style.textContent = [
      'body.reviewhub-skin-frame-on>header,',
      'body.reviewhub-skin-frame-on>main,',
      'body.reviewhub-skin-frame-on>footer{display:none!important}',
      'html.reviewhub-skin-frame-root,html.reviewhub-skin-frame-root body{margin:0;overflow:hidden}',
      '#reviewhub-skin-btn{border:1px solid var(--line);background:var(--panel);color:var(--text);',
      'border-radius:8px;padding:6px 12px;font-size:13px;cursor:pointer;font-family:inherit;',
      'white-space:nowrap;margin-left:auto}',
      '#reviewhub-skin-btn:hover{border-color:var(--accent);color:var(--accent)}',
      '@media(max-width:600px){#reviewhub-skin-btn{padding:6px 10px}}',

      /* ---------- 主题面板 ---------- */
      '#rh-skin-overlay{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;',
      'padding:24px;background:rgba(5,7,12,.58);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);',
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif;',
      'opacity:0;transition:opacity .18s ease}',
      '#rh-skin-overlay.is-open{opacity:1}',
      '#rh-skin-overlay *{box-sizing:border-box}',
      '.rh-modal{width:min(1080px,100%);height:min(720px,100%);display:grid;grid-template-columns:236px minmax(0,1fr);',
      'background:var(--rh-bg);border:1px solid var(--rh-line2);border-radius:20px;overflow:hidden;color:var(--rh-text);',
      'box-shadow:0 40px 120px -24px rgba(0,0,0,.65);transform:translateY(8px) scale(.985);',
      'transition:transform .2s cubic-bezier(.2,.7,.2,1),background .25s,border-color .25s;',
      '--rh-bg:#161618;--rh-side:#111113;--rh-line:rgba(255,255,255,.08);--rh-line2:rgba(255,255,255,.13);',
      '--rh-text:#f4f4f5;--rh-muted:#8e8e96;--rh-hover:rgba(255,255,255,.06);--rh-active:rgba(255,255,255,.10);',
      '--rh-strong:#ffffff;--rh-card:#1a1a1d;--rh-badge-bg:rgba(20,20,24,.55);--rh-badge-t:#f2f2f4;',
      '--rh-badge-line:rgba(255,255,255,.14);--rh-close-bg:rgba(255,255,255,.07);',
      '--win-bar:#14161d;--win-line:rgba(255,255,255,.08);--win-dot:rgba(255,255,255,.2);--win-url:rgba(255,255,255,.07);',
      '--stage-ghost:radial-gradient(120% 140% at 50% 0%,#1b2338 0%,#0c0f17 55%,#08090e 100%);',
      '--stage-classic:linear-gradient(160deg,#2a303d 0%,#171a22 100%);',
      '--win-shadow:0 28px 60px -18px rgba(0,0,0,.75),0 0 0 1px rgba(255,255,255,.04);',
      '--rh-tick-shadow:0 4px 12px rgba(0,0,0,.35)}',
      '#rh-skin-overlay.is-open .rh-modal{transform:none}',
      '#rh-skin-overlay[data-mode="light"] .rh-modal{',
      '--rh-bg:#ffffff;--rh-side:#f5f6f8;--rh-line:rgba(15,23,42,.08);--rh-line2:rgba(15,23,42,.13);',
      '--rh-text:#15171c;--rh-muted:#6b7280;--rh-hover:rgba(15,23,42,.045);--rh-active:rgba(15,23,42,.07);',
      '--rh-strong:#15171c;--rh-card:#f7f8fa;--rh-badge-bg:rgba(255,255,255,.78);--rh-badge-t:#1b2230;',
      '--rh-badge-line:rgba(15,23,42,.1);--rh-close-bg:rgba(15,23,42,.06);',
      '--win-bar:#f3f4f7;--win-line:rgba(15,23,42,.09);--win-dot:rgba(15,23,42,.18);--win-url:rgba(15,23,42,.06);',
      '--stage-ghost:radial-gradient(120% 140% at 50% 0%,#e9eeff 0%,#eef1f8 55%,#e2e6ef 100%);',
      '--stage-classic:linear-gradient(160deg,#edf0f6 0%,#dde2ec 100%);',
      '--win-shadow:0 24px 50px -18px rgba(15,23,42,.32),0 0 0 1px rgba(15,23,42,.06);',
      '--rh-tick-shadow:0 4px 12px rgba(15,23,42,.2)}',

      /* 左侧栏 */
      '.rh-side{display:flex;flex-direction:column;gap:2px;padding:20px 12px 16px;background:var(--rh-side);',
      'border-right:1px solid var(--rh-line);transition:background .25s}',
      '.rh-brand{display:flex;align-items:center;gap:10px;padding:0 8px 16px;font-size:17px;font-weight:700;letter-spacing:-.01em}',
      '.rh-logo{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:var(--rh-hover);',
      'border:1px solid var(--rh-line);color:var(--rh-text)}',
      '.rh-logo svg{width:16px;height:16px}',
      '.rh-group-label{padding:14px 10px 6px;font-size:12.5px;font-weight:500;color:var(--rh-muted)}',
      '.rh-nav{display:flex;align-items:center;gap:10px;width:100%;padding:9px 10px;border:0;border-radius:9px;',
      'background:transparent;color:var(--rh-text);font:inherit;font-size:14px;font-weight:500;line-height:1.4;',
      'text-align:left;cursor:pointer;transition:background .15s,color .15s}',
      '.rh-nav:hover{background:var(--rh-hover)}',
      '.rh-nav svg{width:16px;height:16px;flex:0 0 auto;opacity:.8}',
      '.rh-nav.is-active{background:var(--rh-active);font-weight:600}',
      '.rh-nav .rh-dot{width:7px;height:7px;border-radius:50%;margin-left:auto;background:var(--rh-strong);opacity:0;transition:opacity .15s}',
      '.rh-nav.is-on .rh-dot{opacity:1}',
      '.rh-side-foot{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:8px;',
      'padding:12px 10px 2px;border-top:1px solid var(--rh-line);font-size:13px;color:var(--rh-muted)}',
      '.rh-side-foot strong{color:var(--rh-text);font-weight:600}',

      /* 右侧内容 */
      '.rh-main{position:relative;min-width:0;overflow-y:auto;padding:18px 24px 24px;background:var(--rh-bg);',
      'transition:background .25s;scrollbar-width:thin}',
      '.rh-close{position:absolute;top:14px;right:16px;z-index:3;width:34px;height:34px;border-radius:50%;',
      'border:1px solid transparent;background:var(--rh-close-bg);color:var(--rh-text);display:grid;place-items:center;',
      'cursor:pointer;transition:background .15s,transform .15s}',
      '.rh-close:hover{background:var(--rh-active);transform:scale(1.06)}',
      '.rh-close svg{width:16px;height:16px}',
      '.rh-stage{margin-top:28px;position:relative;height:284px;border-radius:14px;border:1px solid var(--rh-line);',
      'overflow:hidden;display:flex;align-items:center;justify-content:center;background:var(--stage-classic);',
      'transition:background .35s,border-color .25s}',
      '#rh-skin-overlay[data-skin="ghostfibers"] .rh-stage{background:var(--stage-ghost)}',
      '.rh-badge{position:absolute;top:14px;right:14px;z-index:2;display:inline-flex;align-items:center;gap:6px;',
      'padding:5px 11px;border-radius:999px;border:1px solid var(--rh-badge-line);background:var(--rh-badge-bg);',
      'color:var(--rh-badge-t);font-size:12.5px;font-weight:500;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}',
      '.rh-badge::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.75}',
      '.rh-win{width:min(56%,440px);border-radius:11px;overflow:hidden;border:1px solid var(--win-line);',
      'box-shadow:var(--win-shadow);background:var(--win-bar);transition:border-color .25s,box-shadow .25s}',
      '.rh-winbar{position:relative;height:25px;display:flex;align-items:center;padding:0 10px;background:var(--win-bar);',
      'border-bottom:1px solid var(--win-line);transition:background .25s,border-color .25s}',
      '.rh-wdots{display:inline-flex;gap:5px}',
      '.rh-wdots i{width:7px;height:7px;border-radius:50%;background:var(--win-dot)}',
      '.rh-wurl{position:absolute;left:50%;transform:translateX(-50%);width:38%;height:11px;border-radius:6px;background:var(--win-url)}',
      '.rh-winbody{background:var(--win-bar);transition:background .25s}',
      '.rh-winbody .rh-mini{display:none;width:100%;height:auto}',
      '#rh-skin-overlay[data-skin="ghostfibers"] .rh-winbody .rh-mini--silk{display:block}',
      '#rh-skin-overlay[data-skin="classic"] .rh-winbody .rh-mini--classic{display:block}',

      /* 主题网格 */
      '.rh-sec{margin:20px 2px 12px;font-size:18px;font-weight:700;letter-spacing:-.01em}',
      '.rh-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}',
      '.rh-card{display:flex;flex-direction:column;gap:9px;padding:0;border:0;background:transparent;color:var(--rh-text);',
      'font:inherit;text-align:center;cursor:pointer}',
      '.rh-thumb{position:relative;border-radius:12px;overflow:hidden;border:1px solid var(--rh-line2);',
      'background:var(--rh-card);transition:border-color .18s,transform .18s}',
      '.rh-thumb::after{content:"";position:absolute;inset:0;border-radius:12px;pointer-events:none;',
      'border:2px solid transparent;transition:border-color .18s}',
      '.rh-thumb .rh-mini{display:block;width:100%;height:auto;transition:transform .35s cubic-bezier(.2,.7,.2,1)}',
      '.rh-card:hover .rh-thumb{transform:translateY(-2px)}',
      '.rh-card:hover .rh-thumb::after{border-color:var(--rh-line2)}',
      '.rh-card:hover .rh-thumb .rh-mini{transform:scale(1.035)}',
      '.rh-card.is-active .rh-thumb::after{border-color:var(--rh-strong)}',
      '.rh-tick{position:absolute;right:9px;bottom:9px;z-index:2;width:24px;height:24px;border-radius:50%;',
      'display:grid;place-items:center;background:var(--rh-strong);color:var(--rh-bg);box-shadow:var(--rh-tick-shadow);',
      'opacity:0;transform:scale(.6);transition:opacity .18s,transform .18s}',
      '.rh-tick svg{width:13px;height:13px}',
      '.rh-card.is-active .rh-tick{opacity:1;transform:none}',
      '.rh-meta{display:flex;align-items:center;justify-content:center;gap:7px;padding-bottom:2px;font-size:14px;',
      'font-weight:500;color:var(--rh-muted);transition:color .15s}',
      '.rh-card:hover .rh-meta,.rh-card.is-active .rh-meta{color:var(--rh-text);font-weight:600}',
      '.rh-def{font-size:11.5px;font-weight:500;padding:2px 7px;border-radius:999px;border:1px solid var(--rh-line2);',
      'color:var(--rh-muted)}',

      /* 迷你预览基础 */
      '.rh-mini text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif;user-select:none}',

      /* 光丝（深色） */
      '.rh-mini--silk .sf-bg{fill:#05070c}',
      '.rh-mini--silk .sf-top{fill:rgba(0,0,0,.34)}',
      '.rh-mini--silk .sf-brand{fill:#d9dde5;font-size:8px;font-weight:600}',
      '.rh-mini--silk .sf-pill{fill:rgba(255,255,255,.06);stroke:rgba(255,255,255,.16);stroke-width:.7}',
      '.rh-mini--silk .sf-pillt{fill:#c3c9d4;font-size:6px;font-weight:500}',
      '.rh-mini--silk .sf-pilldot{fill:#9aa3b2}',
      '.rh-mini--silk .sf-h1{fill:#ffffff;font-size:23px;font-weight:700;letter-spacing:-.6px}',
      '.rh-mini--silk .sf-lead{fill:#8f96a3;font-size:6.8px}',
      '.rh-mini--silk .sf-fiber{fill:none;stroke-linecap:round}',
      '.rh-mini--silk .sf-fiber.f1{stroke:#3b82f6;stroke-width:1.7;opacity:.85;filter:drop-shadow(0 0 3px rgba(59,130,246,.9))}',
      '.rh-mini--silk .sf-fiber.f2{stroke:#8b5cf6;stroke-width:1.4;opacity:.7;filter:drop-shadow(0 0 3px rgba(139,92,246,.85))}',
      '.rh-mini--silk .sf-fiber.f3{stroke:#22d3ee;stroke-width:1.1;opacity:.5}',
      '.rh-mini--silk .sf-fiber.f4{stroke:#60a5fa;stroke-width:1;opacity:.45}',
      '.rh-mini--silk .sf-fiber.f5{stroke:#a78bfa;stroke-width:.9;opacity:.42}',
      '.rh-mini--silk .sf-fiber.f6{stroke:#38bdf8;stroke-width:.8;opacity:.35}',
      '.rh-mini--silk .sf-fiber.f7{stroke:#818cf8;stroke-width:.8;opacity:.3}',
      '.rh-mini--silk .sf-b1{fill:#eef1f6}',
      '.rh-mini--silk .sf-b1t{fill:#0b0d12;font-size:6.2px;font-weight:600}',
      '.rh-mini--silk .sf-b2{fill:rgba(0,0,0,.28);stroke:rgba(255,255,255,.34);stroke-width:.7}',
      '.rh-mini--silk .sf-b2t{fill:#e8ebf1;font-size:6.2px;font-weight:500}',
      '.rh-mini--silk .sf-b3{fill:rgba(0,0,0,.2);stroke:rgba(255,255,255,.14);stroke-width:.7}',
      '.rh-mini--silk .sf-b3t{fill:#9aa1ad;font-size:6.2px;font-weight:500}',
      '.rh-mini--silk .sf-card{fill:rgba(17,19,27,.66);stroke:rgba(255,255,255,.12);stroke-width:.8}',
      '.rh-mini--silk .sf-ct{fill:#eef1f6;font-size:8.4px;font-weight:600}',
      '.rh-mini--silk .sf-accent.ca{fill:#3b82f6}',
      '.rh-mini--silk .sf-accent.cb{fill:#e879f9}',
      '.rh-mini--silk .sf-accent.cc{fill:#fb8a72}',
      '.rh-mini--silk .sf-tag.ca{fill:rgba(59,130,246,.18)}',
      '.rh-mini--silk .sf-tag.cb{fill:rgba(232,121,249,.16)}',
      '.rh-mini--silk .sf-tag.cc{fill:rgba(251,138,114,.16)}',
      '.rh-mini--silk .sf-tagt.ca{fill:#7fb0ff}',
      '.rh-mini--silk .sf-tagt.cb{fill:#f0a8ff}',
      '.rh-mini--silk .sf-tagt.cc{fill:#ffb3a1}',
      '.rh-mini--silk .sf-tagt{font-size:5px;font-weight:500}',
      '.rh-mini--silk .sf-bar{fill:rgba(255,255,255,.13)}',
      '.rh-mini--silk .sf-meta{fill:rgba(255,255,255,.09)}',
      '.rh-mini--silk .sf-btn.ca{fill:#3b82f6}',
      '.rh-mini--silk .sf-btn.cb{fill:#d946ef}',
      '.rh-mini--silk .sf-btn.cc{fill:#f0644a}',
      '.rh-mini--silk .sf-btnt{fill:#ffffff;font-size:5.8px;font-weight:600}',
      '.rh-mini--silk .sf-btn2{fill:rgba(255,255,255,.05);stroke:rgba(255,255,255,.14);stroke-width:.7}',
      '.rh-mini--silk .sf-btnt2{fill:#aeb5c2;font-size:5.6px;font-weight:500}',

      /* 光丝（浅色） */
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-bg{fill:#eef2fa}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-top{fill:rgba(255,255,255,.6)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-brand{fill:#1b2330}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-pill{fill:rgba(255,255,255,.55);stroke:rgba(15,23,42,.16)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-pillt{fill:#333d4f}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-pilldot{fill:#5b6677}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-h1{fill:#0e1320}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-lead{fill:#5f6a7c}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-fiber.f1{stroke:#2563eb;opacity:.75}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-fiber.f2{stroke:#7c3aed;opacity:.6}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-fiber.f3{stroke:#0891b2;opacity:.42}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-b1{fill:#141a24}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-b1t{fill:#ffffff}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-b2{fill:rgba(255,255,255,.55);stroke:rgba(15,23,42,.28)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-b2t{fill:#1b2330}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-b3{fill:rgba(255,255,255,.35);stroke:rgba(15,23,42,.12)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-b3t{fill:#4c5668}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-card{fill:rgba(255,255,255,.74);stroke:rgba(15,23,42,.12)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-ct{fill:#10151f}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-bar{fill:rgba(15,23,42,.11)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-meta{fill:rgba(15,23,42,.08)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-tag.ca{fill:rgba(37,99,235,.13)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-tagt.ca{fill:#1d4ed8}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-tag.cb{fill:rgba(192,38,211,.12)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-tagt.cb{fill:#a21caf}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-tag.cc{fill:rgba(234,88,12,.12)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-tagt.cc{fill:#c2410c}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-btn2{fill:rgba(15,23,42,.04);stroke:rgba(15,23,42,.14)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--silk .sf-btnt2{fill:#475569}',

      /* 原版（深色） */
      '.rh-mini--classic .cl-bg{fill:#0b1016}',
      '.rh-mini--classic .cl-top{fill:#111821}',
      '.rh-mini--classic .cl-line{stroke:#22303f;stroke-width:1}',
      '.rh-mini--classic .cl-brand{fill:#e7eef7;font-size:7.6px;font-weight:600}',
      '.rh-mini--classic .cl-tbtn{fill:#111821;stroke:#2a3a4c;stroke-width:.7}',
      '.rh-mini--classic .cl-tbtnt{fill:#c4d2e2;font-size:5.8px}',
      '.rh-mini--classic .cl-h1{fill:#e7eef7;font-size:20px;font-weight:700;letter-spacing:-.3px}',
      '.rh-mini--classic .cl-lead{fill:#93a3b5;font-size:6.6px}',
      '.rh-mini--classic .cl-gh{fill:#e7eef7;font-size:8.6px;font-weight:700}',
      '.rh-mini--classic .cl-ghs{fill:#93a3b5;font-size:6px}',
      '.rh-mini--classic .cl-card{fill:#111821;stroke:#22303f;stroke-width:.9}',
      '.rh-mini--classic .cl-tag{fill:rgba(90,169,255,.14)}',
      '.rh-mini--classic .cl-tagt{fill:#7bb9ff;font-size:5px;font-weight:500}',
      '.rh-mini--classic .cl-ct{fill:#e7eef7;font-size:8px;font-weight:600}',
      '.rh-mini--classic .cl-bar{fill:rgba(147,163,181,.22)}',
      '.rh-mini--classic .cl-meta{fill:rgba(147,163,181,.16)}',
      '.rh-mini--classic .cl-btn{fill:#5aa9ff}',
      '.rh-mini--classic .cl-btnt{fill:#08111b;font-size:5.8px;font-weight:600}',
      '.rh-mini--classic .cl-btn2{fill:#0e151d;stroke:#2a3a4c;stroke-width:.7}',
      '.rh-mini--classic .cl-btnt2{fill:#c4d2e2;font-size:5.6px}',

      /* 原版（浅色） */
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-bg{fill:#f5f7fa}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-top{fill:#ffffff}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-line{stroke:#dfe6ee}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-brand{fill:#17212f}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-tbtn{fill:#ffffff;stroke:#dfe6ee}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-tbtnt{fill:#3d4d61}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-h1{fill:#17212f}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-lead{fill:#5b6b7f}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-gh{fill:#17212f}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-ghs{fill:#5b6b7f}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-card{fill:#ffffff;stroke:#dfe6ee}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-tag{fill:rgba(31,111,235,.1)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-tagt{fill:#1f6feb}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-ct{fill:#17212f}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-bar{fill:rgba(91,107,127,.22)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-meta{fill:rgba(91,107,127,.16)}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-btn{fill:#1f6feb}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-btnt{fill:#ffffff}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-btn2{fill:#f8fafc;stroke:#dfe6ee}',
      '#rh-skin-overlay[data-mode="light"] .rh-mini--classic .cl-btnt2{fill:#3d4d61}',

      /* 窄屏 */
      '@media(max-width:760px){',
      '#rh-skin-overlay{padding:12px}',
      '.rh-modal{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr);height:min(760px,100%)}',
      '.rh-side{flex-direction:row;flex-wrap:wrap;align-items:center;gap:4px;padding:12px 14px;border-right:0;',
      'border-bottom:1px solid var(--rh-line)}',
      '.rh-brand{padding:0 10px 0 0;font-size:15px}',
      '.rh-group-label{display:none}',
      '.rh-nav{width:auto;padding:7px 10px;font-size:13px}',
      '.rh-side-foot{margin:0 0 0 auto;padding:0;border-top:0;font-size:12.5px}',
      '.rh-main{padding:14px 16px 18px}',
      '.rh-stage{height:220px;margin-top:24px}',
      '.rh-win{width:min(74%,420px)}',
      '.rh-sec{font-size:16px;margin:16px 2px 10px}',
      '}'
    ].join('');
    document.head.appendChild(style);
  }

  function ensureFrame() {
    if (frame) return frame;
    frame = document.createElement('iframe');
    frame.id = 'reviewhub-skin-frame';
    frame.setAttribute('allow', 'fullscreen');
    frame.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483000;display:none;background:#000';
    document.body.appendChild(frame);
    return frame;
  }

  function ensureButton() {
    if (skinBtn) return skinBtn;
    var bar = document.querySelector('.topbar-in');
    if (!bar) return null;
    skinBtn = document.createElement('button');
    skinBtn.id = 'reviewhub-skin-btn';
    skinBtn.type = 'button';
    skinBtn.textContent = cfg.buttonLabel || '主题';
    skinBtn.title = '选择网站主题';
    skinBtn.setAttribute('aria-haspopup', 'dialog');
    skinBtn.setAttribute('aria-expanded', 'false');
    skinBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      openPanel();
    });
    var themeBtn = document.getElementById('themeBtn');
    if (themeBtn) bar.insertBefore(skinBtn, themeBtn);
    else bar.appendChild(skinBtn);
    return skinBtn;
  }

  /* ---------- 主题面板 ---------- */
  function buildPanel() {
    var cards = keys.map(function (key) {
      var checked = key === active;
      return '<button type="button" class="rh-card' + (checked ? ' is-active' : '') + '" data-skin="' + key + '"' +
        ' role="radio" aria-checked="' + (checked ? 'true' : 'false') + '">' +
        '<div class="rh-thumb">' + cardMini(key) + '<span class="rh-tick" aria-hidden="true">' + ICONS.check + '</span></div>' +
        '<div class="rh-meta"><span class="rh-name">' + skinName(key) + '</span>' +
        (key === cfg.defaultSkin ? '<span class="rh-def">默认</span>' : '') + '</div>' +
        '</button>';
    }).join('');

    var skinNav = keys.map(function (key) {
      var on = key === active;
      var icon = (key === 'classic' || key === 'aurora') ? ICONS.classic : ICONS.sparkle;
      return '<button type="button" class="rh-nav rh-skin' + (on ? ' is-active' : '') + '" data-skin="' + key + '"' +
        (on ? ' aria-current="true"' : '') + '>' + icon + '<span>' + skinName(key) + '</span></button>';
    }).join('');

    var modal = document.createElement('div');
    modal.className = 'rh-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', '主题');
    modal.innerHTML =
      '<aside class="rh-side">' +
        '<div class="rh-brand"><span class="rh-logo">' + ICONS.palette + '</span>主题</div>' +
        '<div class="rh-group-label">外观模式</div>' +
        '<button type="button" class="rh-nav rh-mode" data-mode="dark">' + ICONS.moon + '<span>深色</span><i class="rh-dot"></i></button>' +
        '<button type="button" class="rh-nav rh-mode" data-mode="light">' + ICONS.sun + '<span>浅色</span><i class="rh-dot"></i></button>' +
        '<div class="rh-group-label">主题皮肤</div>' + skinNav +
        '<div class="rh-side-foot"><span>当前主题</span><strong id="rh-cur-name"></strong></div>' +
      '</aside>' +
      '<section class="rh-main">' +
        '<button type="button" class="rh-close" aria-label="关闭主题面板" title="关闭">' + ICONS.close + '</button>' +
        '<div class="rh-stage">' +
          '<span class="rh-badge">当前使用</span>' +
          '<div class="rh-win">' +
            '<div class="rh-winbar"><span class="rh-wdots"><i></i><i></i><i></i></span><span class="rh-wurl"></span></div>' +
            '<div class="rh-winbody">' + silkSvg() + classicSvg() + '</div>' +
          '</div>' +
        '</div>' +
        '<h2 class="rh-sec">全部主题</h2>' +
        '<div class="rh-grid" role="radiogroup" aria-label="主题列表">' + cards + '</div>' +
      '</section>';

    modal.querySelector('.rh-close').addEventListener('click', closePanel);
    modal.querySelectorAll('.rh-card').forEach(function (card) {
      card.addEventListener('click', function () {
        apply(card.dataset.skin, true);
      });
    });
    modal.querySelectorAll('.rh-skin').forEach(function (item) {
      item.addEventListener('click', function () {
        apply(item.dataset.skin, true);
      });
    });
    modal.querySelectorAll('.rh-mode').forEach(function (item) {
      item.addEventListener('click', function () {
        setMode(item.dataset.mode);
      });
    });
    return modal;
  }

  function currentMode() {
    return root.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function refreshPanel() {
    if (!overlay) return;
    var mode = currentMode();
    overlay.dataset.mode = mode;
    overlay.dataset.skin = active;
    var curName = overlay.querySelector('#rh-cur-name');
    if (curName) curName.textContent = skinName(active);
    overlay.querySelectorAll('.rh-card').forEach(function (card) {
      var on = card.dataset.skin === active;
      card.classList.toggle('is-active', on);
      card.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    overlay.querySelectorAll('.rh-skin').forEach(function (item) {
      var on = item.dataset.skin === active;
      item.classList.toggle('is-active', on);
      if (on) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });
    overlay.querySelectorAll('.rh-mode').forEach(function (item) {
      var on = item.dataset.mode === mode;
      item.classList.toggle('is-on', on);
      item.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closePanel();
    }
  }

  function openPanel() {
    if (overlay) return;
    injectStyle();
    overlay = document.createElement('div');
    overlay.id = 'rh-skin-overlay';
    overlay.appendChild(buildPanel());
    overlay.addEventListener('mousedown', function (e) {
      if (e.target === overlay) closePanel();
    });
    document.body.appendChild(overlay);
    var prevOverflow = root.style.overflow;
    overlay._prevOverflow = prevOverflow;
    root.style.overflow = 'hidden';
    refreshPanel();
    if (skinBtn) skinBtn.setAttribute('aria-expanded', 'true');
    document.addEventListener('keydown', onKeyDown);
    requestAnimationFrame(function () {
      if (overlay) overlay.classList.add('is-open');
      var closeBtn = overlay && overlay.querySelector('.rh-close');
      if (closeBtn) closeBtn.focus();
    });
  }

  function closePanel() {
    if (!overlay) return;
    root.style.overflow = overlay._prevOverflow || '';
    overlay.remove();
    overlay = null;
    if (skinBtn) {
      skinBtn.setAttribute('aria-expanded', 'false');
      skinBtn.focus();
    }
    document.removeEventListener('keydown', onKeyDown);
  }

  function setMode(mode) {
    if (mode !== 'dark' && mode !== 'light') return;
    if (currentMode() === mode) return;
    var btn = document.getElementById('themeBtn');
    if (btn) {
      btn.click();
    } else {
      root.dataset.theme = mode;
      try { localStorage.setItem('reviewhub.nav.theme', mode); } catch (e) {}
      if (frame && frame.contentWindow) {
        frame.contentWindow.postMessage({ type: 'reviewhub:theme-sync', theme: mode }, '*');
      }
    }
    refreshPanel();
  }

  function frameSrc() {
    var theme = root.dataset.theme === 'dark' ? 'dark' : 'light';
    return cfg.list[active].entry + '?theme=' + theme;
  }

  function syncThemeLabel() {
    var btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = root.dataset.theme === 'dark' ? '切换到浅色' : '切换到深色';
  }

  function clearSkinParam() {
    if (!qSkin) return;
    qSkin = null;
    try {
      var clean = window.location.search
        .replace(/([?&])skin=[^&]*&?/g, '$1')
        .replace(/[?&]$/, '');
      history.replaceState(null, '', window.location.pathname + clean + window.location.hash);
    } catch (e) {}
  }

  function apply(skin, persist) {
    if (!valid(skin)) return;
    active = skin;
    root.dataset.skin = skin;
    injectStyle();
    ensureButton();

    if (isNative(skin)) {
      if (frame) frame.style.display = 'none';
      document.body.classList.remove('reviewhub-skin-frame-on');
      root.classList.remove('reviewhub-skin-frame-root');
    } else {
      var f = ensureFrame();
      f.title = skinName(skin);
      var want = frameSrc();
      if (f.getAttribute('src') !== want) f.setAttribute('src', want);
      f.style.display = 'block';
      document.body.classList.add('reviewhub-skin-frame-on');
      root.classList.add('reviewhub-skin-frame-root');
    }

    if (persist) {
      if (qSkin) {
        clearSkinParam();
      } else {
        try { localStorage.setItem(cfg.storageKey, skin); } catch (e) {}
      }
    }
    refreshPanel();
  }

  /* 原主题深浅切换后，同步给新主题 iframe */
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      setTimeout(function () {
        if (frame && frame.style.display !== 'none' && frame.contentWindow) {
          frame.contentWindow.postMessage(
            { type: 'reviewhub:theme-sync', theme: root.dataset.theme },
            '*'
          );
        }
        refreshPanel();
      }, 0);
    });
  }

  /* 接收新主题 iframe 的皮肤切换、主题面板与深浅同步消息 */
  window.addEventListener('message', function (event) {
    var data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'reviewhub:skin' && valid(data.skin)) {
      apply(data.skin, true);
    } else if (data.type === 'reviewhub:open-skins') {
      if (overlay) closePanel();
      else openPanel();
    } else if (data.type === 'reviewhub:theme' && (data.theme === 'dark' || data.theme === 'light')) {
      root.dataset.theme = data.theme;
      try { localStorage.setItem('reviewhub.nav.theme', data.theme); } catch (e) {}
      syncThemeLabel();
      refreshPanel();
    }
  });

  apply(active, false);
})();
