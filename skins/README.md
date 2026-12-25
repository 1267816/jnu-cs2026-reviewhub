# 单皮肤套用说明（内置「主题」按钮）

主导航内置一个「主题」按钮，点开是主题面板：左侧切换外观模式与皮肤，右侧展示当前主题大预览和「全部主题」卡片。当前**只保留「光丝」主题并设为默认**，原版皮肤已从主题面板中移除；旧浏览器保存过「原版」会自动迁移到「光丝」。面板内的大预览与主题卡片都是**主题页面的实时渲染**（`?preview=1` 轻量档），不是自绘示意图；打开面板时首屏光丝动画暂停，关闭后恢复，避免两套 WebGL 同时运行。

主导航下的**四个站点**也都接入了同款主题面板并默认使用「光丝」（四站共享选择，同一套 GhostFibers WebGL2 动态光丝背景），详见 `skins/site-theme/README.md`。

## 目录结构

```
仓库根目录/
├── index.html                    原站 index.html，只在末尾多了 3 行加载器引用
└── skins/
    ├── README.md                 本说明
    ├── skins.config.js           皮肤清单与默认皮肤（按钮文案也在这里）
    ├── skin-loader.js            「主题」按钮、主题面板、记忆与深浅同步
    ├── site-theme/               四站共用主题模块（仅光丝）
    │   ├── README.md             四站主题接入与说明
    │   ├── THIRD_PARTY_NOTICES.md  GhostFibers 移植的许可声明
    │   ├── site-theme.css        四站主题按钮 / 面板 / 光丝皮肤覆写
    │   ├── site-theme.js         四站主题面板、实时预览、按需加载光丝
    │   ├── ghost-fibers.js       WebGL2 动态光丝渲染器（与主导航同套着色器）
    │   ├── silk-lines-dark.svg   加载中 / 无 WebGL2 时的静态兜底（深色）
    │   └── silk-lines-light.svg  加载中 / 无 WebGL2 时的静态兜底（浅色）
    └── ghostfibers/              「光丝」皮肤（自包含）
        ├── index.html            光丝入口
        ├── assets/               构建后的 JS / CSS
        ├── theme.js              光丝参数（光丝 / 光标 / 深浅）
        ├── theme.css             光丝视觉变量（深浅两套）
        ├── THEME_GUIDE.md        光丝内部换肤教材
        └── THIRD_PARTY_NOTICES.md 第三方许可声明
```

## 套用方式（复制到仓库根目录）

1. 把本目录的 `index.html` 复制到仓库根目录（相对原文件只多了末尾 3 行）。
2. 把 `skins/` 整个目录复制到仓库根目录。
3. 四个站点入口页（`C语言/woteteow/期末刷题网站/quiz/index.html`、`高等数学（上）/1267816/高等数学习题网站/web/index.html`、`线性代数/1267816/线性代数习题网站/web/index.html`、`区域国别与跨文化沟通/1267816/区域国别与跨文化沟通习题网站/web/index.html`）的 `</head>` 前各多了两行引用 `skins/site-theme/`；站点其它文件一律原样。
4. 提交并推送即可，GitHub Pages 无需任何构建步骤。

## 切换方式

1. **「主题」按钮**：光丝顶栏有一个「主题」按钮，点开主题面板。左侧「外观模式」可切换深色 / 浅色，主题皮肤仅「光丝」一项且标记为默认；点右上角 ×、面板外遮罩或按 Esc 关闭。深浅选择记入 `localStorage['reviewhub.nav.theme']`，刷新保持。
2. **URL 参数**：`?skin=ghostfibers` 为默认光丝；旧的 `?skin=classic` 已失效，会自动回落到光丝。

## 皮肤配置与按钮文案

编辑 `skins/skins.config.js`：

```js
window.REVIEWHUB_SKINS = {
  defaultSkin: 'ghostfibers',
  storageKey: 'reviewhub.nav.skin',
  buttonLabel: '主题',        // 顶栏按钮文字
  list: {
    ghostfibers: { name: '光丝', entry: './skins/ghostfibers/index.html' }
  }
};
```

`list` 的书写顺序就是面板中「全部主题」的排列顺序；`entry` 指向皮肤目录的入口页面，由隔离 iframe 加载。`skin-loader.js` 会在旧偏好不在 `list` 中时自动迁移为 `defaultSkin`。

## 深浅模式

主导航与四个子站共享同一个明暗记忆键 `localStorage['reviewhub.nav.theme']`，在任一页切换深 / 浅色，其余页面都会保持一致。

## 四个子站的主题（skins/site-theme/）

- 四个站点顶栏原主题切换按钮的左侧都有一个「主题」按钮，点开是和主导航同款的主题面板：**光丝**（默认且唯一主题皮肤）；旧选项「原版」已移除。
- 光丝皮肤使用与主导航同一套 **GhostFibers WebGL2 动态光丝**（同着色器、同深浅参数），固定全屏 canvas 位于内容下方，带暗罩、视差、鼠标聚焦与点击脉冲；`prefers-reduced-motion` 下只画一帧静止画面，无 WebGL2 / 加载中时退回静态 SVG 兜底。
- 选择记入 `localStorage['reviewhub.site.skin']`（四站共用，和主导航的 `reviewhub.nav.skin` 互相独立）；深浅仍用 `reviewhub.nav.theme`。
- 面板中的大预览与「光丝」卡片都是当前站点在 `?preview=1&theme=...` 下的**真实实时渲染**，随深浅模式同步刷新；打开面板时暂停首屏光丝动画，关闭后恢复。
- 窄屏下顶栏改为品牌一行、导航一行。接入方式与光丝参数都在 `skins/site-theme/README.md`。

## 性能说明

- **图片 / 视频**：仓库无视频；四个在用站点共 26 张 PNG（约 0.79 MB），题目配图已 `loading="lazy"` 按需加载。
- **WebGL 动态背景**：主导航与四站共用 GhostFibers WebGL2，DPR 上限 1.25、长边上限 1600px、帧率上限 60fps；`?preview=1` 的面板预览使用 DPR 1、长边 960px、2 级泛光、30fps、48 条点丝、关闭鼠标交互；标签页隐藏或不可见时自动停帧。
- **滚动监听 / GSAP / 锁屏加载**：无 GSAP、无锁屏加载；唯一滚动监听为主导航 TargetCursor 的 passive 滚动回调，预览模式不挂载 TargetCursor，四站无滚动监听。

## 光丝内部换肤

替换 `skins/ghostfibers/theme.js` + `skins/ghostfibers/theme.css` 两个文件即可换光丝外观，详见 `skins/ghostfibers/THEME_GUIDE.md`。

## 再增加一套皮肤

1. 在 `skins/` 下新建自包含目录（含 `index.html` 与资源）。
2. 在 `skins/skins.config.js` 的 `list` 中按想要的位置追加一项，例如 `aurora: { name: '极光', entry: './skins/aurora/index.html' }`，「主题」面板会自动多出一张卡片和一个侧栏项。
3. 若新皮肤也要用「主题」面板，在按钮点击时执行 `window.parent.postMessage({ type: 'reviewhub:open-skins' }, '*')`。

## 许可

光丝背景与鼠标准星来自 React Bits，许可为 MIT + Commons Clause，已作为网站的一部分使用并保留声明：主导航见 `skins/ghostfibers/THIRD_PARTY_NOTICES.md`，四站移植版见 `skins/site-theme/THIRD_PARTY_NOTICES.md`。不得将皮肤作为独立组件库或模板单独出售。
