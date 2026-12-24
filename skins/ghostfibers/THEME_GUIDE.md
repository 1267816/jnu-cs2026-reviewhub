# 换肤教程（深浅双模式）

这套导航站已经把「内容结构」和「主题外观」拆开，并支持顶栏一键切换浅色 / 深色。换肤不需要改页面布局、组件代码或链接，只需替换两个文件，且两套模式各自可独立配色。

## 一、文件分工

| 文件 | 管什么 | 换肤时 |
| --- | --- | --- |
| `src/theme.js` | 深浅两套光丝背景参数、鼠标光标参数、页脚署名、默认模式 | **替换** |
| `src/theme.css` | 深浅两套配色、玻璃质感、圆角、字号、暗罩强度 | **替换** |
| `src/styles.css` | 布局、尺寸、响应式断点 | 不动 |
| `src/App.jsx` | 页面结构、切换按钮、站点链接 | 不动 |
| `src/GhostFibers.*`、`src/TargetCursor.*` | 官方特效引擎 | 不动 |
| `THIRD_PARTY_NOTICES.md` | 第三方许可声明 | **必须保留** |

`src/main.jsx` 同时引入 `styles.css` 与 `theme.css`，`src/App.jsx` 通过 `import theme from './theme.js'` 读取参数。这就是全部接线，没有隐藏配置。

## 二、深浅切换怎么工作

- 顶栏右上角的太阳 / 月亮图标按钮切换 `mode`（`dark` / `light`）。
- 切换时设置 `<html data-theme="dark|light">`，并把选择写入 `localStorage['reviewhub-theme']`；刷新后保持，默认深色。
- `index.html` 里有一行防闪烁脚本，在页面绘制前先按 localStorage 设置 `data-theme`，不用改。
- 也可在网址后加 `?theme=light` 或 `?theme=dark` 临时预览某一模式（不会写入 localStorage）。
- `src/App.jsx` 按当前模式从 `theme.modes[mode]` 取参数传给 `<GhostFibers>` 和 `<TargetCursor>`；其中 `fibers.lightMode` 为 `true` 时，GhostFibers 会切到浅色渲染算法（关闭深色的泛光叠加）。

## 三、快速换肤（三步）

1. 备份当前的 `src/theme.js` 和 `src/theme.css`（方便切回）。
2. 把新皮肤的 `theme.js`、`theme.css` 复制到 `src/` 覆盖同名文件。
3. 本地开发会自动热更新；发布前执行 `npm run build`。

```bash
# 例：试用内置的「极光青绿」皮肤（含深浅双模式）
cp skins/aurora/theme.js src/theme.js
cp skins/aurora/theme.css src/theme.css
npm run build
```

切回原始蓝紫皮肤：把备份的两个文件拷回 `src/`。也可把任意皮肤目录拷成 `skins/<名字>/` 留档，随时互换。

## 四、改配色：src/theme.css 变量速查

文件里有两段变量块：`:root, html[data-theme='dark']` 管深色，`html[data-theme='light']` 管浅色。变量名完全一致，照着改即可。

| 变量 | 含义 |
| --- | --- |
| `--bg` | 页面底色 |
| `--text` | 主文字、主按钮底色 |
| `--muted` / `--faint` | 次级文字 / 更淡的元信息与署名 |
| `--meta-color` | 卡片「贡献者」一行文字色 |
| `--line` / `--line-h` | 细边框 / 悬停边框 |
| `--hover-bg` | 按钮悬停高亮底色 |
| `--c1` / `--c2` / `--c3` | 三张卡片各自的分色（符号、标签、主按钮、顶部色线） |
| `--shade-radial` | 中央径向遮罩，让光丝不干扰文字 |
| `--shade-top` / `--shade-mid` / `--shade-bottom` | 上/中/下线性遮罩 |
| `--topbar-bg` / `--topbar-line` / `--navbtn-bg` | 顶栏底色、分隔线、按钮底色 |
| `--hero-title` / `--hero-lead` | Hero 标题与副标颜色 |
| `--hero-title-size` / `--hero-title-weight` / `--hero-lead-size` | Hero 标题字号与字重、副标字号 |
| `--hero-shadow` / `--lead-shadow` | Hero 文字阴影（浅色用白色柔光，深色用黑色） |
| `--btn-radius` | 所有按钮圆角 |
| `--on-solid` / `--solid-hover-bg` / `--on-accent` | 实心按钮上的文字色 / 悬停底色 / 卡片强调按钮文字色 |
| `--btn-outline-bg` / `--btn-outline-line` / `--btn-outline-hover-line` | 描边按钮底色与边框 |
| `--btn-ghost-bg` | 幽灵按钮底色 |
| `--card-radius` / `--card-blur` | 卡片圆角与毛玻璃模糊度 |
| `--card-bg-top` / `--card-bg-bottom` | 卡片上下渐变底色（半透明才能透出光丝） |
| `--card-bg-hover-top` / `--card-bg-hover-bottom` | 卡片悬停底色 |
| `--card-shadow` / `--card-top-line` | 卡片投影 / 悬停顶部色线高度 |
| `--footer-bg` / `--credit-opacity` / `--credit-size` | 页脚底色、署名透明度与字号 |

**可读性要点**：`--card-bg-*` 与 `--shade-*` 请保持半透明，光丝才能穿过卡片；浅色模式下 `--c1/--c2/--c3` 要比深色模式更深一些，白字按钮才清晰。

## 五、改动效：src/theme.js 参数速查

结构为 `theme.modes.dark` 与 `theme.modes.light`，每套各有 `fibers` 和 `cursor`；`theme.defaultMode` 决定首次访问的模式，`theme.credit` 是页脚署名。

### `modes.<模式>.fibers`（GhostFibers 动态光丝）

| 参数 | 含义 | 建议范围 |
| --- | --- | --- |
| `lightMode` | 浅色渲染开关 | 深色 `false`，**浅色必须 `true`** |
| `glowColor` | 主光晕颜色 | 与当前模式 `--c1` 呼应 |
| `secondaryColor` | 副光晕颜色 | 与 `--c2` 或 `--c3` 呼应 |
| `lineColor` | 光丝本体颜色 | 深色偏白，浅色偏柔和蓝灰 |
| `layers` | 光丝层数 | `2`–`4` |
| `threads` | 光丝数量 | `48`–`100`，越多越密 |
| `twist` | 扭转强度 | `0.8`–`2.0` |
| `fiberStyle` | 光丝样式 | `'dots'` 点阵 / `'line'` 连续线 |
| `depthOfField` | 景深虚化 | `0.6`–`1` |
| `glow` / `brightness` | 发光强度 / 整体亮度 | 深色 `0.7`–`0.9`；浅色 `0.3`–`0.6` |
| `vignette` | 边缘压暗 | 深色 `0.3`–`0.5`；浅色 `0.05`–`0.15` |
| `grain` / `particles` | 颗粒感 / 漂浮粒子 | `0`–`0.6` |
| `speed` / `flow` | 运动速度 / 流动感 | `0.2`–`0.6` |
| `hoverEffect` | 悬停聚焦 | `'focus'` / `'none'` |
| `mouseInteraction` / `intro` | 鼠标交互 / 入场动画 | `true` / `false` |

### `modes.<模式>.cursor`（TargetCursor 鼠标追踪）

| 参数 | 含义 |
| --- | --- |
| `cursorColor` | 准星常驻颜色：深色 `#ffffff`，浅色为红色 `#e5342b`（不依赖悬停，`theme.css` 末尾另有浅色常驻红 CSS 兜底） |
| `cursorColorOnTarget` | 悬停到 `.cursor-target` 元素时的颜色，建议与当前模式 `--c1` 一致 |
| `blendMode` | 组件默认 `difference`；浅色白底会把红色反相成青色，因此浅色必须设为 `normal`（CSS 兜底同步锁定 `mix-blend-mode:normal`） |
| `spinDuration` | 准星自转周期（秒） |
| `parallaxOn` | 是否带视差 |
| `hideDefaultCursor` | 是否隐藏系统光标 |

## 六、做新皮肤的检查清单

- [ ] 复制 `src/theme.js` + `src/theme.css` 到 `skins/<你的皮肤名>/` 留档
- [ ] 两套模式都改 `--c1/--c2/--c3`，三张卡片保持颜色区分
- [ ] 两套模式的 `fibers.glowColor` / `secondaryColor` 与各自 `--c1` 呼应
- [ ] 浅色模式 `fibers.lightMode: true`，`cursor.cursorColor` 为红色（当前 `#e5342b`），深色模式保持白色 / 蓝色不变
- [ ] 点顶栏按钮来回切换，确认标题、副标、卡片正文在两套模式下都清晰可读
- [ ] 确认署名文案与 `THIRD_PARTY_NOTICES.md` 仍在
- [ ] `npm run build` 通过，并在浏览器里滚动检查光丝是否贯穿全页

## 七、许可与署名

`GhostFibers` 和 `TargetCursor` 来自 React Bits，采用 **MIT + Commons Clause License Condition v1.0**：可以作为网站的一部分免费使用、修改、分发（包括非盈利共享），但必须保留版权与许可声明，且不得将这两个组件单独出售、再许可，或作为独立组件包 / 模板 / ported version 单独分发。

因此分发皮肤时，请连同 `THIRD_PARTY_NOTICES.md` 和 `src/GhostFibers.*`、`src/TargetCursor.*` 文件头的原声明一并保留，不要删掉页脚署名。
