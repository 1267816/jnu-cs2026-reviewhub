/* 四站通用的新手教程入口与抽屉，仅用户主动点击时打开 */
(function () {
  'use strict';
  var script = document.currentScript;
  var site = (script && script.getAttribute('data-site')) || '';
  var DATA = {
    quiz: {
      name: 'C语言期末冲刺',
      steps: [
        ['选择练习卷', '首页提供三套练习卷，可按整卷开始，也可以从专项入口针对薄弱题型训练。'],
        ['专项训练', '按题型与知识点单独抽题，提交后立即显示对错与答案解析。'],
        ['错题本与收藏', '答错的题会自动收入错题本；右上角可收藏想反复看的题目，随时集中重练。'],
        ['模拟考试与进度', '模拟考试限时组卷、交卷评分并给出解析；练习进度保存在当前浏览器，刷新不丢失。'],
        ['上机OJ', '点击页面右侧「上机OJ」入口或顶部导航进入独立分页，包含实验1至9共60道编程题；自测只跑样例，提交评测全部隐藏测试点，草稿与提交记录保存在当前浏览器。']
      ]
    },
    gaoshu: {
      name: '高等数学（上）习题集',
      steps: [
        ['按节练习', '在章节列表选择小节进入练习，保留同济第七版上册课后习题原题形式。'],
        ['对照评分标准自评', '作答后对照步骤评分标准逐项打分，系统汇总本题得分与整体进度。'],
        ['错题本与收藏', '把未掌握或想复看的题目收入错题本与收藏，随时回来重练。'],
        ['模拟考试', '模拟考试按客观题限时组卷、交卷自动评分并给出解析；进度保存在当前浏览器。']
      ]
    },
    xiandai: {
      name: '线性代数习题集',
      steps: [
        ['按节练习', '在章节列表选择小节进入练习，覆盖同济第六版第1至第6章课后习题。'],
        ['对照评分标准自评', '作答后对照步骤评分标准逐项打分，系统汇总本题得分与整体进度。'],
        ['错题本与收藏', '把未掌握或想复看的题目收入错题本与收藏，随时回来重练。'],
        ['模拟考试', '模拟考试按客观题限时组卷、交卷自动评分并给出解析；进度保存在当前浏览器。']
      ]
    },
    guobie: {
      name: '区域国别与跨文化沟通',
      steps: [
        ['章节与题型练习', '按Unit练习选择、判断、阅读理解与案例分析，题目标注必背、重点、冲高分与了解。'],
        ['学习必背', 'Unit1至Unit9包含单元框架、学习通必背、中英对照课文原文、课文精要、案例理论必背、自测卡片与专有名词附表；单元页左侧目录可随时展开跳转，学习通必背条目可直达对应题目。'],
        ['自测卡片与记录', '自测卡片分开显示问题与答案，可标记“记住了”或“没记住”，并在“没记住”中集中复习；进度保存在当前浏览器。'],
        ['错题本、收藏、搜索与模拟考试', '答错自动进入错题本，可收藏题目、按关键词搜索题库，或用模拟考试按期末题型限时组卷。']
      ]
    },
    jidao: {
      name: '计算机导论期末冲刺',
      steps: [
        ['章节与题型练习', '按12章或按题型练习，题目标注章节、考点、重点程度与来源；答错自动进入错题本，连续两次全对移出。'],
        ['重点考点与练习卷', '重点考点逐条附一句话解释并直达题目；练习卷自测按原卷题序，限时110分钟。'],
        ['SQL上机专项', '写SQL对照参考SQL与易错点自评，另有读SQL选结果、语法选择、语法判断、语法填空。'],
        ['模拟考试与自评', '按整卷7大题组卷，可勾选章节；客观题自动判分，主观题交卷后按要点自评。'],
        ['进度与同步码', '进度、错题、收藏保存在当前浏览器；首页“我的题库”点“同步到其它设备”生成同步码，在另一台设备点“导入记录”粘贴合并。']
      ]
    }
  };
  var cfg = DATA[site];
  if (!cfg) return;

  function ensureBtn() {
    var nav = document.getElementById('nav');
    if (!nav || nav.querySelector('[data-tutorial-open]')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '新手教程';
    btn.setAttribute('data-tutorial-open', '');
    btn.setAttribute('aria-haspopup', 'dialog');
    var themeBtn = nav.querySelector('[data-act="theme"]');
    if (themeBtn && themeBtn.parentNode === nav) nav.insertBefore(btn, themeBtn);
    else nav.appendChild(btn);
    btn.addEventListener('click', open);
  }

  function build() {
    ensureBtn();
    var nav = document.getElementById('nav');
    if (nav && window.MutationObserver) {
      var scheduled = false;
      new MutationObserver(function () {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(function () { scheduled = false; ensureBtn(); });
      }).observe(nav, { childList: true });
    }
  }

  var overlay = null, lastFocus = null;

  function open() {
    if (overlay) return;
    lastFocus = document.activeElement;
    overlay = document.createElement('div');
    overlay.className = 'tut-overlay';
    overlay.id = 'tut-overlay';
    var steps = cfg.steps.map(function (s, i) {
      return '<li class="tut-step"><span class="tut-num">' + (i + 1) + '</span><div><h3>' + s[0] + '</h3><p>' + s[1] + '</p></div></li>';
    }).join('');
    overlay.innerHTML =
      '<div class="tut-mask" data-tut-close></div>' +
      '<aside class="tut-panel" role="dialog" aria-modal="true" aria-labelledby="tut-title" tabindex="-1">' +
        '<div class="tut-head"><div><span class="tut-kicker">新手教程</span><h2 id="tut-title">' + cfg.name + '</h2></div>' +
        '<button class="tut-x" type="button" data-tut-close aria-label="关闭教程">×</button></div>' +
        '<ol class="tut-steps">' + steps + '</ol>' +
        '<div class="tut-foot"><button class="tut-ok" type="button" data-tut-close>知道了，开始使用</button></div>' +
      '</aside>';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) {
      if (e.target.closest('[data-tut-close]')) close();
    });
    document.addEventListener('keydown', onKey);
    var panel = overlay.querySelector('.tut-panel');
    requestAnimationFrame(function () {
      if (!overlay) return;
      overlay.classList.add('is-open');
      if (panel) panel.focus();
    });
    var opener = document.querySelector('[data-tutorial-open]');
    if (opener) opener.setAttribute('aria-expanded', 'true');
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
  }

  function close() {
    if (!overlay) return;
    var el = overlay;
    overlay = null;
    el.classList.remove('is-open');
    document.removeEventListener('keydown', onKey);
    var opener = document.querySelector('[data-tutorial-open]');
    if (opener) opener.setAttribute('aria-expanded', 'false');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320);
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
