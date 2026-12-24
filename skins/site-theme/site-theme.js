/* ============================================================
 * 子站主题运行时（四站共用）
 * - 在每个站点的顶栏注入「主题」按钮，点开与主导航同款的主题中心面板
 * - 皮肤：ghostfibers「光丝」 / classic「原版」（默认）
 *   原版 = 各站现有主题（样式一行不改）；光丝 = site-theme.css 里的覆盖层
 * - 偏好：reviewhub.site.skin（四站共用，和主导航的 reviewhub.nav.skin 互不影响）
 * - 深浅：沿用各站原有的 reviewhub.nav.theme 与主题按钮
 * - 支持 ?skin=ghostfibers | ?skin=classic 临时预览（不写入偏好）
 * ============================================================ */
(function () {
  'use strict';

  var script = document.currentScript;
  var SITE = (script && script.getAttribute('data-site')) || 'quiz';
  var SKIN_KEY = 'reviewhub.site.skin';
  var THEME_KEY = 'reviewhub.nav.theme';
  var DEFAULT_SKIN = 'classic';
  var KEYS = ['ghostfibers', 'classic'];
  var SKIN_NAME = { ghostfibers: '光丝', classic: '原版' };
  var root = document.documentElement;
  /* site-theme.js 所在目录：按需加载同目录的 ghost-fibers.js（WebGL 动态光丝） */
  var SCRIPT_BASE = (function () {
    try { return new URL('.', script.src).href; } catch (e) { return '../../../../skins/site-theme/'; }
  })();

  /* ---------- 站点缩略图文案 ---------- */
  var MINI = {
    quiz: {
      kind: 'quiz', name: 'C语言期末冲刺', brand: 'C 语言期末冲刺',
      nav: ['题库', '错题本', '收藏'],
      h1: ['把 150 道题，', '练成你的肌肉记忆。'],
      sub: '三套练习卷 · 专项突破 · 错题本',
      btns: ['开始第一套卷', '随机 20 题', '搜索题目'],
      section: '三套练习卷',
      cards: [
        { t: '练习一', s: '50 道题 · 含答案解析', m1: '已练 0/50', m2: '正确率 0%', p: 0.16 },
        { t: '练习二', s: '50 道题 · 含答案解析', m1: '已练 0/50', m2: '正确率 0%', p: 0.38 },
        { t: '练习三', s: '50 道题 · 含答案解析', m1: '已练 0/50', m2: '正确率 0%', p: 0.06 }
      ]
    },
    gaoshu: {
      kind: 'quiz', name: '高等数学（上）', brand: '高等数学（上）',
      nav: ['题库', '错题本', '收藏', '模拟考试'],
      h1: ['566 道课后题，', '按步骤自评。'],
      sub: '按节练习 · 对照评分标准逐项自评 · 模拟卷',
      btns: ['开始第一章', '随机 10 题', '模拟考试'],
      section: '章节练习',
      cards: [
        { t: '习题 1-1', s: '映射与函数', m1: '已练 0/18', m2: '得分 0/111', p: 0.22 },
        { t: '习题 1-2', s: '数列的极限', m1: '已练 0/8', m2: '得分 0/46', p: 0.12 },
        { t: '习题 1-3', s: '函数的极限', m1: '已练 0/12', m2: '得分 0/63', p: 0.3 },
        { t: '习题 1-4', s: '无穷小与无穷大', m1: '已练 0/8', m2: '得分 0/36', p: 0.05 }
      ]
    },
    xiandai: {
      kind: 'quiz', name: '线性代数', brand: '线性代数',
      nav: ['题库', '错题本', '收藏', '模拟考试'],
      h1: ['148 道课后题，', '按步骤自评。'],
      sub: '按节练习 · 对照评分标准逐项自评 · 模拟卷',
      btns: ['开始第一章', '随机 10 题', '模拟考试'],
      section: '章节练习',
      cards: [
        { t: '习题 1-1', s: '二阶与三阶行列式', m1: '已练 0/6', m2: '得分 0/38', p: 0.18 },
        { t: '习题 1-2', s: '全排列与对换', m1: '已练 0/4', m2: '得分 0/24', p: 0.08 },
        { t: '习题 1-3', s: 'n 阶行列式', m1: '已练 0/9', m2: '得分 0/52', p: 0.26 },
        { t: '习题 1-4', s: '行列式的性质', m1: '已练 0/7', m2: '得分 0/41', p: 0.04 }
      ]
    },
    guobie: {
      kind: 'reading', name: '区域国别与跨文化沟通', brand: '区域国别与跨文化沟通',
      nav: ['首页', '章节', '题型', '模拟考试', '错题本', '收藏', '搜索'],
      chips: ['必背：学习通选择判断', '重点：阅读模拟题与案例', '冲高分：原创选择判断', '了解：阅读课文'],
      stats: [['200', '选择题'], ['98', '判断题'], ['144', '阅读理解'], ['27', '案例分析']],
      units: ['Western Europe & Southern Europe', 'Northern Europe & Eastern Europe', 'North America']
    }
  };
  var META = MINI[SITE] || MINI.quiz;

  /* ---------- 初始皮肤（阻塞解析前即设置，避免闪烁） ---------- */
  var qSkin = null;
  try {
    var rawQ = new URLSearchParams(window.location.search).get('skin');
    if (rawQ === 'ghostfibers' || rawQ === 'classic') qSkin = rawQ;
  } catch (e) {}
  var savedSkin = null;
  try { savedSkin = localStorage.getItem(SKIN_KEY); } catch (e) {}
  var active = qSkin || (savedSkin === 'ghostfibers' || savedSkin === 'classic' ? savedSkin : DEFAULT_SKIN);
  root.dataset.siteSkin = active;
  /* 标记主题模块已就绪：窄屏顶栏按「品牌一行 + 导航一行」排布，避免多一个按钮挤坏原版导航 */
  root.setAttribute('data-site-theme', 'on');

  /* ---------- 工具 ---------- */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function n(v) { return Math.round(v * 10) / 10; }
  function tw(s, fs) {
    var w = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      w += c > 255 ? fs : (c === 32 ? fs * 0.32 : fs * 0.56);
    }
    return w;
  }
  function valid(k) { return k === 'ghostfibers' || k === 'classic'; }
  function skinName(k) { return SKIN_NAME[k] || k; }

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

  /* ---------- 缩略图（纯 SVG，随面板深浅/皮肤自动换色） ---------- */
  function deco() {
    var silk =
      '<g class="silk-only">' +
        '<ellipse class="gl" cx="86" cy="16" rx="150" ry="70" opacity=".2"/>' +
        '<ellipse class="gl2" cx="420" cy="6" rx="140" ry="62" opacity=".18"/>' +
        '<g>' +
          '<path class="fb fb1" d="M-10 196 C 80 130 160 236 250 176 S 410 96 492 150"/>' +
          '<path class="fb fb2" d="M-10 122 C 96 56 196 186 310 122 S 448 38 492 76"/>' +
          '<path class="fb fb3" d="M-10 236 C 92 190 180 128 280 196 S 430 236 492 186"/>' +
          '<path class="fb fb4" d="M60 -10 C 118 78 62 176 138 268"/>' +
          '<path class="fb fb1" d="M368 -10 C 306 92 424 170 354 268" opacity=".5"/>' +
          '<path class="fb fb5" d="M224 -10 C 262 80 184 188 242 268"/>' +
        '</g>' +
        '<circle class="dot" cx="118" cy="128" r="1"/><circle class="dot" cx="292" cy="164" r=".9"/>' +
        '<circle class="dot" cx="404" cy="96" r=".9"/><circle class="dot" cx="172" cy="214" r=".8"/>' +
      '</g>';
    var classic =
      '<g class="classic-only">' +
        '<ellipse class="gl" cx="64" cy="8" rx="170" ry="78" opacity=".3"/>' +
        '<ellipse class="gl2" cx="430" cy="2" rx="150" ry="68" opacity=".3"/>' +
        '<path class="gr" d="M40 27V260M80 27V260M120 27V260M160 27V260M200 27V260M240 27V260M280 27V260M320 27V260M360 27V260M400 27V260M440 27V260M0 60H480M0 100H480M0 140H480M0 180H480M0 220H480"/>' +
      '</g>';
    return silk + classic;
  }

  function topbar(m) {
    var out =
      '<rect class="top" width="480" height="26"/>' +
      '<rect class="ln" x="0" y="25.6" width="480" height=".9"/>' +
      '<text class="tx" x="16" y="16.4" font-size="7.8" font-weight="600">' + esc(m.brand) + '</text>' +
      '<rect class="pl" x="428" y="7.5" width="28" height="11" rx="5.5"/>' +
      '<text class="plt" x="442" y="15.1" font-size="4.8" font-weight="600" text-anchor="middle">主题</text>' +
      '<circle class="bb" cx="467" cy="13" r="4.6"/>' +
      '<circle class="bt" cx="467" cy="13" r="1.15"/>';
    var x = 420;
    for (var i = m.nav.length - 1; i >= 0; i--) {
      var t = m.nav[i];
      var w = tw(t, 5.2);
      x -= w;
      out += '<text class="' + (i === 0 ? 'ac' : 'mu') + '" x="' + n(x) + '" y="15.3" font-size="5.2" font-weight="' + (i === 0 ? 600 : 400) + '">' + esc(t) + '</text>';
      x -= 8;
    }
    return out;
  }

  function ringArc(cx, cy, r, pct) {
    var a = -Math.PI / 2;
    var b = a + pct * 2 * Math.PI;
    return 'M' + n(cx + r * Math.cos(a)) + ' ' + n(cy + r * Math.sin(a)) +
      ' A' + r + ' ' + r + ' 0 ' + (pct > 0.5 ? 1 : 0) + ' 1 ' +
      n(cx + r * Math.cos(b)) + ' ' + n(cy + r * Math.sin(b));
  }

  function quizScene(m) {
    var out = topbar(m);
    out +=
      '<text class="tx" x="20" y="64" font-size="16.5" font-weight="700" letter-spacing="-.3">' + esc(m.h1[0]) + '</text>' +
      '<text class="ac" x="20" y="84" font-size="16.5" font-weight="700" letter-spacing="-.3">' + esc(m.h1[1]) + '</text>' +
      '<text class="tx2" x="20" y="98.5" font-size="5.8">' + esc(m.sub) + '</text>';

    var bx = 20, by = 107, bh = 15;
    var b0w = tw(m.btns[0], 5.4) + 18;
    out +=
      '<rect class="pb" x="' + bx + '" y="' + by + '" width="' + n(b0w) + '" height="' + bh + '" rx="4.5"/>' +
      '<text class="pt" x="' + n(bx + b0w / 2) + '" y="' + (by + 9.8) + '" font-size="5.4" font-weight="600" text-anchor="middle">' + esc(m.btns[0]) + '</text>';
    bx += b0w + 8;
    for (var i = 1; i < m.btns.length; i++) {
      var bw = tw(m.btns[i], 5.2) + 16;
      out +=
        '<rect class="bb" x="' + n(bx) + '" y="' + by + '" width="' + n(bw) + '" height="' + bh + '" rx="4.5"/>' +
        '<text class="bt" x="' + n(bx + bw / 2) + '" y="' + (by + 9.7) + '" font-size="5.2" font-weight="500" text-anchor="middle">' + esc(m.btns[i]) + '</text>';
      bx += bw + 7;
    }

    /* 右侧统计卡 */
    out +=
      '<g transform="translate(336,42)">' +
        '<rect class="cd" width="124" height="90" rx="9"/>' +
        '<circle class="ringt" cx="33" cy="35" r="16"/>' +
        '<path class="ringf" d="' + ringArc(33, 35, 16, 0.26) + '"/>' +
        '<text class="tx" x="33" y="38.2" font-size="8.4" font-weight="700" text-anchor="middle">26%</text>' +
        '<text class="mu" x="33" y="48" font-size="4.6" text-anchor="middle">掌握度</text>' +
        '<text class="tx" x="62" y="23" font-size="5.6" font-weight="600">从第一章开始</text>' +
        '<rect class="bar" x="62" y="29" width="48" height="2.6" rx="1.3"/>' +
        '<rect class="barf" x="62" y="29" width="14" height="2.6" rx="1.3"/>' +
        '<rect class="bar" x="62" y="35" width="34" height="2.6" rx="1.3"/>' +
        '<rect class="bb" x="60" y="47" width="18" height="30" rx="4"/>' +
        '<rect class="bb" x="82" y="47" width="18" height="30" rx="4"/>' +
        '<rect class="bb" x="104" y="47" width="18" height="30" rx="4"/>' +
        '<text class="tx" x="69" y="60" font-size="6" font-weight="700" text-anchor="middle">12</text>' +
        '<text class="tx" x="91" y="60" font-size="6" font-weight="700" text-anchor="middle">30%</text>' +
        '<text class="tx" x="113" y="60" font-size="6" font-weight="700" text-anchor="middle">4</text>' +
        '<rect class="barf" x="64" y="66" width="10" height="1.8" rx=".9"/>' +
        '<rect class="barf" x="86" y="66" width="10" height="1.8" rx=".9"/>' +
        '<rect class="barf" x="108" y="66" width="10" height="1.8" rx=".9"/>' +
      '</g>';

    /* 下方套卷 / 章节卡片 */
    out +=
      '<text class="tx" x="20" y="156" font-size="7" font-weight="600">' + esc(m.section) + '</text>' +
      '<rect class="cp" x="420" y="147" width="40" height="10" rx="5"/>' +
      '<circle class="a1" cx="428" cy="152" r="1.6"/>' +
      '<text class="cpt" x="443" y="154.3" font-size="4.4" text-anchor="middle">含参考答案</text>';

    var cols = m.cards.length;
    var gap = cols === 4 ? 8 : 10;
    var w = (440 - gap * (cols - 1)) / cols;
    for (var j = 0; j < cols; j++) {
      var c = m.cards[j];
      var x = 20 + j * (w + gap);
      var inner = w - 20;
      out +=
        '<g transform="translate(' + n(x) + ',164)">' +
          '<rect class="cd" width="' + n(w) + '" height="88" rx="8"/>' +
          '<text class="cdn" x="' + n(w - 8) + '" y="30" font-size="24" font-weight="700" text-anchor="end">0' + (j + 1) + '</text>' +
          '<text class="tx" x="10" y="19" font-size="' + (cols === 4 ? 6.2 : 6.8) + '" font-weight="600">' + esc(c.t) + '</text>' +
          '<text class="mu" x="10" y="28" font-size="4.6">' + esc(c.s) + '</text>' +
          '<rect class="bar" x="10" y="44" width="' + n(inner) + '" height="3" rx="1.5"/>' +
          '<rect class="barf" x="10" y="44" width="' + n(inner * c.p) + '" height="3" rx="1.5"/>' +
          '<text class="mu" x="10" y="56" font-size="4.2">' + esc(c.m1) + '</text>' +
          '<text class="mu" x="' + n(w - 10) + '" y="56" font-size="4.2" text-anchor="end">' + esc(c.m2) + '</text>' +
          '<rect class="pb" x="10" y="64" width="' + n(inner) + '" height="14" rx="4.5"/>' +
          '<text class="pt" x="' + n(w / 2) + '" y="73.3" font-size="5.2" font-weight="600" text-anchor="middle">开始练习</text>' +
        '</g>';
    }
    return out;
  }

  function readingScene(m) {
    var out = topbar(m);
    out +=
      '<rect class="cd" x="16" y="38" width="448" height="110" rx="10"/>' +
      '<text class="tx" x="30" y="61" font-size="14.5" font-weight="700">' + esc(m.name) + '</text>' +
      '<text class="ac" x="30" y="79" font-size="14.5" font-weight="700">期末题库与模拟考试</text>';

    var cx = 30;
    for (var i = 0; i < m.chips.length; i++) {
      var cw = tw(m.chips[i], 4.4) + 11;
      out +=
        '<rect class="cp" x="' + n(cx) + '" y="85" width="' + n(cw) + '" height="11" rx="5.5"/>' +
        '<circle class="a' + ((i % 3) + 1) + '" cx="' + n(cx + 6.5) + '" cy="90.5" r="1.4"/>' +
        '<text class="cpt" x="' + n(cx + 6 + cw / 2) + '" y="92.6" font-size="4.4" text-anchor="middle">' + esc(m.chips[i]) + '</text>';
      cx += cw + 5;
    }

    var sw = (448 - 28 - 24) / 4;
    for (var k = 0; k < m.stats.length; k++) {
      var sx = 30 + k * (sw + 8);
      out +=
        '<rect class="bb" x="' + n(sx) + '" y="102" width="' + n(sw) + '" height="36" rx="6"/>' +
        '<text class="tx" x="' + n(sx + 10) + '" y="118" font-size="10" font-weight="700">' + esc(m.stats[k][0]) + '</text>' +
        '<text class="mu" x="' + n(sx + 10) + '" y="129" font-size="4.6">' + esc(m.stats[k][1]) + '</text>';
    }

    out += '<text class="tx" x="20" y="165" font-size="7.2" font-weight="600">按单元入口</text>';

    var uw = 144, ugap = 8;
    var tags = [['选择 37', '判断 19', '阅读 16'], ['选择 37', '判断 18', '阅读 16'], ['选择 36', '判断 18', '阅读 16']];
    var ps = [0.22, 0.34, 0.1];
    for (var u = 0; u < 3; u++) {
      var ux = 16 + u * (uw + ugap);
      var tx = 11;
      var tagSvg = '';
      for (var g = 0; g < tags[u].length; g++) {
        var tg = tags[u][g];
        var gw = tw(tg, 4.2) + 9;
        tagSvg +=
          '<rect class="cp" x="' + n(tx) + '" y="39" width="' + n(gw) + '" height="11" rx="5.5"/>' +
          '<text class="cpt" x="' + n(tx + gw / 2) + '" y="46.4" font-size="4.2" text-anchor="middle">' + esc(tg) + '</text>';
        tx += gw + 4;
      }
      out +=
        '<g transform="translate(' + ux + ',172)">' +
          '<rect class="cd" width="' + uw + '" height="80" rx="8"/>' +
          '<text class="tx" x="11" y="19" font-size="7" font-weight="600">Unit ' + (u + 1) + '</text>' +
          '<text class="mu" x="11" y="30" font-size="4.4">' + esc(m.units[u]) + '</text>' +
          tagSvg +
          '<rect class="bar" x="11" y="60" width="122" height="3" rx="1.5"/>' +
          '<rect class="barf" x="11" y="60" width="' + n(122 * ps[u]) + '" height="3" rx="1.5"/>' +
          '<rect class="pb" x="11" y="68" width="46" height="10" rx="3.5" opacity="0"/>' +
        '</g>';
    }
    return out;
  }

  function miniSvg(skinKey) {
    var body = META.kind === 'reading' ? readingScene(META) : quizScene(META);
    var variant = skinKey === 'ghostfibers' ? 'silk' : 'classic';
    return '<svg class="rh-mini rh-sm rh-sm--' + variant + '" viewBox="0 0 480 260" role="img" aria-label="' +
      esc(META.name + (skinKey === 'ghostfibers' ? '光丝' : '原版') + '主题预览') + '">' +
      '<rect class="bg" width="480" height="260"/>' + deco() + body + '</svg>';
  }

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

  function currentMode() {
    return root.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function buildPanel() {
    var cards = KEYS.map(function (key) {
      var checked = key === active;
      return '<button type="button" class="rh-card' + (checked ? ' is-active' : '') + '" data-skin="' + key + '"' +
        ' role="radio" aria-checked="' + (checked ? 'true' : 'false') + '">' +
        '<div class="rh-thumb">' + miniSvg(key) + '<span class="rh-tick" aria-hidden="true">' + ICONS.check + '</span></div>' +
        '<div class="rh-meta"><span class="rh-name">' + skinName(key) + '</span>' +
        (key === DEFAULT_SKIN ? '<span class="rh-def">默认</span>' : '') + '</div>' +
        '</button>';
    }).join('');

    var skinNav = KEYS.map(function (key) {
      var on = key === active;
      var icon = key === 'classic' ? ICONS.classic : ICONS.sparkle;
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
            '<div class="rh-winbody">' + miniSvg('ghostfibers') + miniSvg('classic') + '</div>' +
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
    root.style.overflow = overlay._prevOverflow || '';
    overlay.remove();
    overlay = null;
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
      if (qSkin) {
        clearSkinParam();
      } else {
        try { localStorage.setItem(SKIN_KEY, skin); } catch (e) {}
      }
    }
    if (skin === 'ghostfibers') fibersFailed = false;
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
      fibers = mod.mount(document.body, { mode: currentMode() });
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

  /* ---------- 启动 ---------- */
  function start() {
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

    syncFibers();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
