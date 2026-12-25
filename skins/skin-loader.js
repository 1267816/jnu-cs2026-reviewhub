/* ============================================================
 * 皮肤加载器：追加「主题」按钮与皮肤面板，默认且仅提供「光丝」皮肤
 * 原理：皮肤在独立目录中自包含，用同源 iframe 隔离加载；
 *       面板内的预览图直接嵌入真实皮肤页面的实时渲染（?preview=1 轻量档），
 *       打开面板时暂停首屏背景动画，避免两套 WebGL 同时运行。
 *       只改 data-skin、iframe 与 localStorage，不改动原有页面文件。
 * ============================================================ */
(function () {
  var cfg = window.REVIEWHUB_SKINS || {
    defaultSkin: 'ghostfibers',
    storageKey: 'reviewhub.nav.skin',
    buttonLabel: '主题',
    list: {
      ghostfibers: { name: '光丝', entry: './skins/ghostfibers/index.html' }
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
  /* 旧版本保存过「原版」的浏览器自动迁移到「光丝」 */
  if (savedSkin && !valid(savedSkin)) {
    try { localStorage.setItem(cfg.storageKey, active); } catch (e) {}
  }

  var frame = null;
  var skinBtn = null;
  var overlay = null;
  var liveObserver = null;

  /* ---------- 图标 ---------- */
  var ICONS = {
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.2a2.3 2.3 0 0 0 1.6-3.9 2.3 2.3 0 0 1 1.6-3.9H18a3 3 0 0 0 3-3A8 8 0 0 0 12 3Z"/><circle cx="7.6" cy="11.2" r=".9" fill="currentColor" stroke="none"/><circle cx="10" cy="7.6" r=".9" fill="currentColor" stroke="none"/><circle cx="14.4" cy="7.6" r=".9" fill="currentColor" stroke="none"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3.5l1.7 5 5 1.7-5 1.7-1.7 5-1.7-5-5-1.7 5-1.7 1.7-5Z"/><path d="M18.6 15.4l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };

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
      'overflow:hidden;display:flex;align-items:center;justify-content:center;background:var(--stage-ghost);',
      'transition:background .35s,border-color .25s}',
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
      '.rh-winbody{background:var(--stage-ghost);overflow:hidden}',

      /* 真实渲染预览窗口 */
      '.rh-live{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;background:var(--stage-ghost)}',
      '.rh-live::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:1;',
      'background:linear-gradient(110deg,transparent 20%,rgba(255,255,255,.08) 50%,transparent 80%);',
      'background-size:220% 100%;animation:rhShimmer 1.2s linear infinite;transition:opacity .25s}',
      '.rh-live.is-ready::after{opacity:0;animation:none}',
      '@keyframes rhShimmer{from{background-position:120% 0}to{background-position:-120% 0}}',
      '.rh-live iframe{position:absolute;top:0;left:0;width:1440px;height:810px;border:0;display:block;',
      'transform-origin:0 0;pointer-events:none;opacity:0;transition:opacity .25s}',
      '.rh-live.is-ready iframe{opacity:1}',

      /* 主题网格 */
      '.rh-sec{margin:20px 2px 12px;font-size:18px;font-weight:700;letter-spacing:-.01em}',
      '.rh-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,260px));justify-content:start;gap:16px}',
      '.rh-card{display:flex;flex-direction:column;gap:9px;padding:0;border:0;background:transparent;color:var(--rh-text);',
      'font:inherit;text-align:center;cursor:pointer}',
      '.rh-thumb{position:relative;border-radius:12px;overflow:hidden;border:1px solid var(--rh-line2);',
      'background:var(--rh-card);transition:border-color .18s,transform .18s}',
      '.rh-thumb::after{content:"";position:absolute;inset:0;border-radius:12px;pointer-events:none;',
      'border:2px solid transparent;transition:border-color .18s}',
      '.rh-card:hover .rh-thumb{transform:translateY(-2px)}',
      '.rh-card:hover .rh-thumb::after{border-color:var(--rh-line2)}',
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

  /* ---------- 真实渲染预览 ---------- */
  var LIVE_W = 1440;
  var LIVE_H = 810;

  function previewSrc() {
    return cfg.list[active].entry + '?theme=' + currentMode() + '&preview=1';
  }

  function sendFrame(type) {
    if (frame && frame.contentWindow && frame.style.display !== 'none') {
      try { frame.contentWindow.postMessage({ type: type }, '*'); } catch (e) {}
    }
  }

  function sizeLive(box) {
    var scale = Math.min(box.clientWidth / LIVE_W, box.clientHeight / LIVE_H);
    var f = box.querySelector('iframe');
    if (f && scale > 0) f.style.transform = 'scale(' + scale + ')';
  }

  function mountLivePreviews() {
    if (!overlay) return;
    if (liveObserver) { liveObserver.disconnect(); liveObserver = null; }
    var src = previewSrc();
    overlay.querySelectorAll('.rh-live').forEach(function (box) {
      box.classList.remove('is-ready');
      var old = box.querySelector('iframe');
      if (old) old.remove();
      var f = document.createElement('iframe');
      f.title = skinName(active) + '主题实时预览';
      f.setAttribute('aria-hidden', 'true');
      f.tabIndex = -1;
      f.loading = 'eager';
      f.src = src;
      f.addEventListener('load', function () {
        if (f.parentNode === box) box.classList.add('is-ready');
      });
      box.appendChild(f);
      sizeLive(box);
    });
    if (window.ResizeObserver) {
      liveObserver = new ResizeObserver(function () {
        overlay && overlay.querySelectorAll('.rh-live').forEach(sizeLive);
      });
      overlay.querySelectorAll('.rh-live').forEach(function (box) { liveObserver.observe(box); });
    }
  }

  /* ---------- 主题面板 ---------- */
  function buildPanel() {
    var cards = keys.map(function (key) {
      var checked = key === active;
      return '<button type="button" class="rh-card' + (checked ? ' is-active' : '') + '" data-skin="' + key + '"' +
        ' role="radio" aria-checked="' + (checked ? 'true' : 'false') + '">' +
        '<div class="rh-thumb"><div class="rh-live"></div>' +
        '<span class="rh-tick" aria-hidden="true">' + ICONS.check + '</span></div>' +
        '<div class="rh-meta"><span class="rh-name">' + skinName(key) + '</span>' +
        (key === cfg.defaultSkin ? '<span class="rh-def">默认</span>' : '') + '</div>' +
        '</button>';
    }).join('');

    var skinNav = keys.map(function (key) {
      var on = key === active;
      return '<button type="button" class="rh-nav rh-skin' + (on ? ' is-active' : '') + '" data-skin="' + key + '"' +
        (on ? ' aria-current="true"' : '') + '>' + ICONS.sparkle + '<span>' + skinName(key) + '</span></button>';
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
            '<div class="rh-winbody"><div class="rh-live"></div></div>' +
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
    var changedMode = overlay.dataset.mode !== mode;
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
    if (changedMode && overlay.querySelector('.rh-live iframe')) mountLivePreviews();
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
    /* 面板打开时暂停首屏光丝，避免与实时预览同时渲染 */
    sendFrame('reviewhub:fibers-pause');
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
    mountLivePreviews();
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
    if (liveObserver) { liveObserver.disconnect(); liveObserver = null; }
    root.style.overflow = overlay._prevOverflow || '';
    overlay.remove();
    overlay = null;
    sendFrame('reviewhub:fibers-resume');
    if (skinBtn) {
      skinBtn.setAttribute('aria-expanded', 'false');
      /* 光丝皮肤覆盖原 DOM 时，父页按钮不可见，改把焦点还给皮肤内的主题按钮 */
      if (skinBtn.offsetParent === null && frame && frame.contentDocument) {
        var inner = frame.contentDocument.querySelector('[aria-label="打开主题选择"]');
        if (inner) { try { inner.focus(); } catch (e) {} }
      } else {
        skinBtn.focus();
      }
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
    if (overlay) mountLivePreviews();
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
    /* 实时预览 iframe 只负责渲染，不回传任何状态 */
    if (overlay && event.source) {
      var isPreview = Array.prototype.some.call(overlay.querySelectorAll('.rh-live iframe'), function (f) {
        return f.contentWindow === event.source;
      });
      if (isPreview) return;
    }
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
