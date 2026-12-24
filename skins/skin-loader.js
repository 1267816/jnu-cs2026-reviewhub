/* ============================================================
 * 皮肤加载器：原站代码一字不改，本脚本只追加「主题」按钮与皮肤菜单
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

  var active = valid(qSkin)
    ? qSkin
    : (valid(savedSkin) ? savedSkin : cfg.defaultSkin);
  if (!valid(active)) active = keys[0];

  var frame = null;
  var skinBtn = null;
  var menu = null;
  var backdrop = null;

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
      '#reviewhub-skin-backdrop{position:fixed;inset:0;z-index:2147483644;background:transparent}',
      '#reviewhub-skin-menu{position:fixed;z-index:2147483645;min-width:152px;padding:6px;',
      'border-radius:10px;border:1px solid var(--line,#dfe6ee);background:var(--panel,#fff);',
      'color:var(--text,#17212f);box-shadow:0 14px 36px -12px rgba(15,23,42,.42);',
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei","PingFang SC",sans-serif}',
      '#reviewhub-skin-menu .item{display:flex;align-items:center;justify-content:space-between;',
      'gap:12px;width:100%;padding:8px 10px;border:0;border-radius:6px;background:transparent;',
      'color:inherit;font:inherit;font-size:14px;text-align:left;cursor:pointer}',
      '#reviewhub-skin-menu .item:hover{background:rgba(127,127,127,.14)}',
      '#reviewhub-skin-menu .item[aria-checked="true"]{color:var(--accent,#1f6feb);font-weight:600}'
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
    skinBtn.setAttribute('aria-haspopup', 'menu');
    skinBtn.setAttribute('aria-expanded', 'false');
    skinBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleMenu();
    });
    var themeBtn = document.getElementById('themeBtn');
    if (themeBtn) bar.insertBefore(skinBtn, themeBtn);
    else bar.appendChild(skinBtn);
    return skinBtn;
  }

  function positionMenu() {
    if (!menu) return;
    if (skinBtn && isNative(active)) {
      var r = skinBtn.getBoundingClientRect();
      menu.style.top = (r.bottom + 8) + 'px';
      menu.style.right = Math.max(8, window.innerWidth - r.right) + 'px';
    } else {
      menu.style.top = '62px';
      menu.style.right = '20px';
    }
  }

  function closeMenu() {
    if (menu) { menu.remove(); menu = null; }
    if (backdrop) { backdrop.remove(); backdrop = null; }
    if (skinBtn) skinBtn.setAttribute('aria-expanded', 'false');
    document.removeEventListener('keydown', onKeyDown);
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') closeMenu();
  }

  function openMenu() {
    closeMenu();
    injectStyle();
    backdrop = document.createElement('div');
    backdrop.id = 'reviewhub-skin-backdrop';
    backdrop.addEventListener('click', closeMenu);
    document.body.appendChild(backdrop);

    menu = document.createElement('div');
    menu.id = 'reviewhub-skin-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', '主题选择');

    keys.forEach(function (key) {
      var item = document.createElement('button');
      item.type = 'button';
      item.className = 'item';
      item.setAttribute('role', 'menuitemradio');
      item.setAttribute('aria-checked', key === active ? 'true' : 'false');
      var name = document.createElement('span');
      name.textContent = cfg.list[key].name || key;
      var mark = document.createElement('span');
      mark.textContent = key === active ? '✓' : '';
      item.appendChild(name);
      item.appendChild(mark);
      item.addEventListener('click', function () {
        apply(key, true);
        closeMenu();
      });
      menu.appendChild(item);
    });

    document.body.appendChild(menu);
    positionMenu();
    if (skinBtn) skinBtn.setAttribute('aria-expanded', 'true');
    document.addEventListener('keydown', onKeyDown);
  }

  function toggleMenu() {
    if (menu) closeMenu();
    else openMenu();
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
    if (menu) closeMenu();

    if (isNative(skin)) {
      if (frame) frame.style.display = 'none';
      document.body.classList.remove('reviewhub-skin-frame-on');
      root.classList.remove('reviewhub-skin-frame-root');
    } else {
      var f = ensureFrame();
      f.title = cfg.list[skin].name || skin;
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
      }, 0);
    });
  }

  /* 接收新主题 iframe 的皮肤切换、主题菜单与深浅同步消息 */
  window.addEventListener('message', function (event) {
    var data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'reviewhub:skin' && valid(data.skin)) {
      apply(data.skin, true);
    } else if (data.type === 'reviewhub:open-skins') {
      toggleMenu();
    } else if (data.type === 'reviewhub:theme' && (data.theme === 'dark' || data.theme === 'light')) {
      root.dataset.theme = data.theme;
      try { localStorage.setItem('reviewhub.nav.theme', data.theme); } catch (e) {}
      syncThemeLabel();
    }
  });

  apply(active, false);
})();
