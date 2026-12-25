/* ============================================================
 * 子站主题运行时（四站共用）
 * - 在每个站点的顶栏注入「主题」按钮，点开与主导航同款的主题中心面板
 * - 皮肤：仅保留 ghostfibers「光丝」，且为默认皮肤
 * - 面板内的预览图直接嵌入当前站点的实时渲染（?preview=1 轻量档），
 *   打开面板时暂停首屏 WebGL 动画，避免两套 WebGL 同时运行
 * - 偏好：reviewhub.site.skin（四站共用，和主导航的 reviewhub.nav.skin 互不影响）
 * - 深浅：沿用各站原有的 reviewhub.nav.theme 与主题按钮
 * ============================================================ */
(function () {
  'use strict';

  var script = document.currentScript;
  var SKIN_KEY = 'reviewhub.site.skin';
  var THEME_KEY = 'reviewhub.nav.theme';
  var DEFAULT_SKIN = 'ghostfibers';
  var KEYS = ['ghostfibers'];
  var SKIN_NAME = { ghostfibers: '光丝' };
  var root = document.documentElement;
  /* site-theme.js 所在目录：按需加载同目录的 ghost-fibers.js（WebGL 动态光丝） */
  var SCRIPT_BASE = (function () {
    try { return new URL('.', script.src).href; } catch (e) { return '../../../../skins/site-theme/'; }
  })();

  var params = new URLSearchParams(window.location.search);
  var qSkin = params.get('skin') === 'ghostfibers' ? 'ghostfibers' : null;
  var IS_PREVIEW = params.get('preview') === '1';

  /* ---------- 初始皮肤（阻塞解析前即设置，避免闪烁） ---------- */
  var savedSkin = null;
  try { savedSkin = localStorage.getItem(SKIN_KEY); } catch (e) {}
  var active = qSkin || (savedSkin === 'ghostfibers' ? savedSkin : DEFAULT_SKIN);
  /* 旧版本保存过「原版」的浏览器自动迁移到「光丝」 */
  if (savedSkin && savedSkin !== 'ghostfibers') {
    try { localStorage.setItem(SKIN_KEY, active); } catch (e) {}
  }
  root.dataset.siteSkin = active;
  /* 标记主题模块已就绪：窄屏顶栏按「品牌一行 + 导航一行」排布 */
  root.setAttribute('data-site-theme', 'on');
  if (IS_PREVIEW) {
    var qTheme = params.get('theme');
    if (qTheme === 'dark' || qTheme === 'light') root.dataset.theme = qTheme;
    root.setAttribute('data-site-preview', 'on');
  }

  /* ---------- 工具 ---------- */
  function valid(k) { return k === 'ghostfibers'; }
  function skinName(k) { return SKIN_NAME[k] || k; }

  /* ---------- 图标 ---------- */
  var ICONS = {
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.2a2.3 2.3 0 0 0 1.6-3.9 2.3 2.3 0 0 1 1.6-3.9H18a3 3 0 0 0 3-3A8 8 0 0 0 12 3Z"/><circle cx="7.6" cy="11.2" r=".9" fill="currentColor" stroke="none"/><circle cx="10" cy="7.6" r=".9" fill="currentColor" stroke="none"/><circle cx="14.4" cy="7.6" r=".9" fill="currentColor" stroke="none"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3.5l1.7 5 5 1.7-5 1.7-1.7 5-1.7-5-5-1.7 5-1.7 1.7-5Z"/><path d="M18.6 15.4l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };

  /* ---------- 顶栏「主题」按钮 ---------- */
  var btnScheduled = false;

  function createButton() {
    var b = document.createElement('button');
    b.id = 'rh-site-theme-btn';
    b.type = 'button';
    b.textContent = '主题';
    b.title = '选择网站主题';
    b.setAttribute('aria-haspopup', 'dialog');
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      togglePanel();
    });
    return b;
  }

  function ensureButton() {
    var nav = document.querySelector('.topbar .nav') || document.querySelector('.topbar-in');
    if (!nav) return null;
    var btn = document.getElementById('rh-site-theme-btn');
    if (!btn) btn = createButton();
    var themeBtn = nav.querySelector('[data-act="theme"]');
    var needMove = btn.parentNode !== nav ||
      (themeBtn ? btn.nextElementSibling !== themeBtn : nav.lastElementChild !== btn);
    if (needMove) nav.insertBefore(btn, themeBtn || null);
    return btn;
  }

  function scheduleEnsure() {
    if (btnScheduled) return;
    btnScheduled = true;
    requestAnimationFrame(function () {
      btnScheduled = false;
      ensureButton();
    });
  }

  /* ---------- 面板状态 ---------- */
  var overlay = null;
  var liveObserver = null;
  var LIVE_W = 1440;
  var LIVE_H = 810;

  function currentMode() {
    return root.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function previewSrc() {
    return location.pathname + '?preview=1&theme=' + currentMode();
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
      f.title = '光丝主题实时预览';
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

  function buildPanel() {
    var cards = KEYS.map(function (key) {
      var checked = key === active;
      return '<button type="button" class="rh-card' + (checked ? ' is-active' : '') + '" data-skin="' + key + '"' +
        ' role="radio" aria-checked="' + (checked ? 'true' : 'false') + '">' +
        '<div class="rh-thumb"><div class="rh-live"></div>' +
        '<span class="rh-tick" aria-hidden="true">' + ICONS.check + '</span></div>' +
        '<div class="rh-meta"><span class="rh-name">' + skinName(key) + '</span>' +
        (key === DEFAULT_SKIN ? '<span class="rh-def">默认</span>' : '') + '</div>' +
        '</button>';
    }).join('');

    var skinNav = KEYS.map(function (key) {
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
        applySkin(card.getAttribute('data-skin'), true);
      });
    });
    modal.querySelectorAll('.rh-skin').forEach(function (item) {
      item.addEventListener('click', function () {
        applySkin(item.getAttribute('data-skin'), true);
      });
    });
    modal.querySelectorAll('.rh-mode').forEach(function (item) {
      item.addEventListener('click', function () {
        setMode(item.getAttribute('data-mode'));
      });
    });
    return modal;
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
      var on = card.getAttribute('data-skin') === active;
      card.classList.toggle('is-active', on);
      card.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    overlay.querySelectorAll('.rh-skin').forEach(function (item) {
      var on = item.getAttribute('data-skin') === active;
      item.classList.toggle('is-active', on);
      if (on) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });
    overlay.querySelectorAll('.rh-mode').forEach(function (item) {
      var on = item.getAttribute('data-mode') === mode;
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

  function togglePanel() {
    if (overlay) closePanel();
    else openPanel();
  }

  function openPanel() {
    if (overlay) return;
    /* 面板打开时暂停首屏光丝，避免与实时预览同时渲染 */
    if (fibers) fibers.pause();
    var btn = document.getElementById('rh-site-theme-btn');
    overlay = document.createElement('div');
    overlay.id = 'rh-skin-overlay';
    overlay.appendChild(buildPanel());
    overlay.addEventListener('mousedown', function (e) {
      if (e.target === overlay) closePanel();
    });
    document.body.appendChild(overlay);
    overlay._prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    refreshPanel();
    mountLivePreviews();
    if (btn) btn.setAttribute('aria-expanded', 'true');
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
    if (fibers) fibers.resume();
    var btn = document.getElementById('rh-site-theme-btn');
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
    document.removeEventListener('keydown', onKeyDown);
  }

  /* ---------- 外观模式：交给各站原有的主题按钮，保持原逻辑 ---------- */
  function setMode(mode) {
    if (mode !== 'dark' && mode !== 'light') return;
    if (currentMode() === mode) return;
    var btn = document.querySelector('[data-act="theme"]');
    if (btn) {
      btn.click();
      if (currentMode() !== mode) {
        root.dataset.theme = mode;
        try { localStorage.setItem(THEME_KEY, mode); } catch (e) {}
      }
    } else {
      root.dataset.theme = mode;
      try { localStorage.setItem(THEME_KEY, mode); } catch (e) {}
    }
    refreshPanel();
    syncFibers();
  }

  /* ---------- 皮肤切换 ---------- */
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

  function applySkin(skin, persist) {
    if (!valid(skin)) return;
    active = skin;
    root.dataset.siteSkin = skin;
    if (persist) {
      if (qSkin) clearSkinParam();
      else { try { localStorage.setItem(SKIN_KEY, skin); } catch (e) {} }
    }
    fibersFailed = false;
    refreshPanel();
    syncFibers();
  }

  /* ---------- 动态光丝背景（WebGL2，与主导航同一套 GhostFibers 渲染） ---------- */
  var fibers = null;
  var fibersLoading = false;
  var fibersFailed = false;

  function mountFibers() {
    if (fibers || active !== 'ghostfibers') return;
    var mod = window.ReviewHubGhostFibers;
    if (!mod || !mod.mount) { fibersFailed = true; return; }
    try {
      fibers = mod.mount(document.body, { mode: currentMode(), preview: IS_PREVIEW });
    } catch (e) {
      fibers = null;
    }
    if (fibers) root.setAttribute('data-site-fibers', 'on');
    else fibersFailed = true;
  }

  function teardownFibers() {
    if (fibers) {
      try { fibers.destroy(); } catch (e) {}
      fibers = null;
    }
    root.removeAttribute('data-site-fibers');
  }

  function loadFibers() {
    if (fibersLoading || window.ReviewHubGhostFibers) return;
    fibersLoading = true;
    var s = document.createElement('script');
    s.src = SCRIPT_BASE + 'ghost-fibers.js';
    s.async = true;
    s.onload = function () {
      fibersLoading = false;
      if (active === 'ghostfibers') {
        if (window.ReviewHubGhostFibers) mountFibers();
        else fibersFailed = true;
      }
    };
    s.onerror = function () {
      fibersLoading = false;
      fibersFailed = true;
    };
    document.head.appendChild(s);
  }

  function syncFibers() {
    if (active !== 'ghostfibers') {
      teardownFibers();
      return;
    }
    if (fibers) {
      fibers.setMode(currentMode());
      return;
    }
    if (fibersFailed || fibersLoading) return;
    if (window.ReviewHubGhostFibers) mountFibers();
    else loadFibers();
  }

  /* 延迟到首屏渲染后空闲时再启动光丝背景，避免阻塞打开速度 */
  function queueFibers() {
    var run = function () { syncFibers(); };
    var idle = function () {
      if (window.requestIdleCallback) window.requestIdleCallback(run, { timeout: 1000 });
      else setTimeout(run, 60);
    };
    if (document.readyState === 'complete') setTimeout(idle, 30);
    else window.addEventListener('load', function () { setTimeout(idle, 30); }, { once: true });
  }

  /* ---------- 启动 ---------- */
  function start() {
    /* 实时预览 iframe 只渲染主题，不注入按钮/面板，也不回写任何偏好 */
    if (IS_PREVIEW) {
      queueFibers();
      return;
    }

    ensureButton();

    /* 站点 DOM 动态渲染时（如区域国别导航）保证按钮仍在 */
    if (window.MutationObserver) {
      new MutationObserver(scheduleEnsure).observe(document.body, { childList: true, subtree: true });
      new MutationObserver(function () {
        refreshPanel();
        syncFibers();
      }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    }

    /* 其他标签页改了皮肤/深浅时跟随 */
    window.addEventListener('storage', function (e) {
      if (e.key === SKIN_KEY) {
        var v = e.newValue;
        if (valid(v) && v !== active) {
          active = v;
          root.dataset.siteSkin = v;
          refreshPanel();
          syncFibers();
        }
      } else if (e.key === THEME_KEY) {
        if ((e.newValue === 'dark' || e.newValue === 'light') && root.dataset.theme !== e.newValue) {
          root.dataset.theme = e.newValue;
          refreshPanel();
          syncFibers();
        }
      }
    });

    queueFibers();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
