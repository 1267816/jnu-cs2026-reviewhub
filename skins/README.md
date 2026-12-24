# 双皮肤套用说明（内置「主题」按钮）

主导航内置一个「主题」按钮，点开是皮肤列表。默认皮肤为 **「光丝」**（新 UI），第二个是 **「原版」**（原站主题）。原站主题完整保留，切换只在运行时进行，不覆盖、不删改任何原有主题代码。

## 目录结构

```
仓库根目录/
├── index.html                    原站 index.html，只在末尾多了 3 行加载器引用
└── skins/
    ├── README.md                 本说明
    ├── skins.config.js           皮肤清单与默认皮肤（按钮文案也在这里）
    ├── skin-loader.js            「主题」按钮、皮肤菜单、记忆与深浅同步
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
3. 仓库原有的 `C语言/`、`高等数学（上）/`、`线性代数/`、`scripts/`、`templates/`、`README.md`、`LICENSE` 等全部保持原样。
4. 提交并推送即可，GitHub Pages 无需任何构建步骤。

## 切换方式

1. **「主题」按钮**：
   - 光丝皮肤（默认）：光丝顶栏有一个「主题」按钮，点开菜单选「光丝 / 原版」。
   - 原版皮肤：原顶栏「切换浅色/深色」左侧出现「主题」按钮，点开同一个菜单。
   - 菜单显示当前选中项（✓），点外部或按 Esc 关闭。选择记入 `localStorage['reviewhub.nav.skin']`，刷新保持。
2. **URL 临时预览**：`?skin=classic` 打开原版，`?skin=ghostfibers` 打开光丝，不改变已保存的选择。

## 改默认皮肤或按钮文案

编辑 `skins/skins.config.js`：

```js
window.REVIEWHUB_SKINS = {
  defaultSkin: 'ghostfibers', // 默认「光丝」，改 'classic' 即默认原版
  buttonLabel: '主题',        // 顶栏按钮文字
  list: {
    ghostfibers: { name: '光丝', entry: './skins/ghostfibers/index.html' },
    classic:     { name: '原版', entry: '' }
  }
};
```

`list` 的书写顺序就是菜单显示顺序；`entry` 为空表示直接显示原站页面，非空则用隔离 iframe 加载对应皮肤目录。

## 深浅模式

两套皮肤共享同一个明暗记忆键 `localStorage['reviewhub.nav.theme']`。在原主题切明暗、或在光丝主题点太阳/月亮图标，两边都会保持一致的明暗。

## 光丝内部换肤

替换 `skins/ghostfibers/theme.js` + `skins/ghostfibers/theme.css` 两个文件即可换光丝外观，详见 `skins/ghostfibers/THEME_GUIDE.md`。

## 再增加一套皮肤

1. 在 `skins/` 下新建自包含目录（含 `index.html` 与资源）。
2. 在 `skins/skins.config.js` 的 `list` 中按想要的位置追加一项，例如 `aurora: { name: '极光', entry: './skins/aurora/index.html' }`，「主题」菜单会自动多出一项。
3. 若新皮肤也要用「主题」菜单，在按钮点击时执行 `window.parent.postMessage({ type: 'reviewhub:open-skins' }, '*')`。

## 许可

光丝背景与鼠标准星来自 React Bits，许可为 MIT + Commons Clause，已作为网站的一部分使用并保留声明，见 `skins/ghostfibers/THIRD_PARTY_NOTICES.md`。不得将皮肤作为独立组件库或模板单独出售。
