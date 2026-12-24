# 四站主题模块（skins/site-theme/）

主导航下的四个站点（C语言、高等数学（上）、线性代数、区域国别与跨文化沟通）共用这一套「主题」功能：

- 每个站点顶栏原主题切换按钮的左侧多了「**主题**」按钮，点开是和主导航同款的**主题面板**（外观模式、主题皮肤、当前主题预览、「全部主题」卡片、Esc / 遮罩关闭）。
- **原版**（`classic`）是四站默认皮肤，四个站各自现有的原版主题 / 原版深色 / 原版浅色**一行样式都没改**，原版就是原样。
- **光丝**（`ghostfibers`）是新增的可选皮肤：与主导航「光丝」同一套 **GhostFibers WebGL2 动态光丝**（同着色器、同 `modes.dark` / `modes.light` 参数）——固定全屏 canvas 铺在内容下方，蓝 / 紫发光点丝缓慢流动、随鼠标视差与聚焦、点击空白处脉冲扩散；再叠加主站同款暗罩、磨砂玻璃卡片、高对比黑白主按钮与蓝紫强调色。
- 深浅模式继续使用各站原有的 `reviewhub.nav.theme` 与原来的 ◐ 主题按钮；面板里的「外观模式」本质上是替你点那个原按钮，所以与原逻辑完全兼容。

## 文件

```
skins/site-theme/
├── site-theme.css        主题按钮 + 主题面板样式 + 缩略图配色 + 「光丝」皮肤覆写（四站共用）
├── site-theme.js         运行时：皮肤解析、按钮注入、主题面板、缩略图生成、存储同步、按需加载动态光丝
├── ghost-fibers.js       WebGL2 动态光丝渲染器（移植自 React Bits GhostFibers，仅光丝皮肤生效时加载）
├── silk-lines-dark.svg   加载中 / 无 WebGL2 时的静态兜底（深色）
├── silk-lines-light.svg  加载中 / 无 WebGL2 时的静态兜底（浅色）
├── THIRD_PARTY_NOTICES.md  GhostFibers 的第三方许可声明
└── README.md             本说明
```

## 站点接入（已接入四个站）

四个站点入口页 `<head>` 末尾各多两行（路径是相对站点页面的 `skins/site-theme/`）：

```html
<link rel="stylesheet" href="../../../../skins/site-theme/site-theme.css">
<script src="../../../../skins/site-theme/site-theme.js" data-site="quiz"></script>
```

| 站点 | 入口页 | `data-site` |
| --- | --- | --- |
| C 语言 | `C语言/woteteow/期末刷题网站/quiz/index.html` | `quiz` |
| 高等数学（上） | `高等数学（上）/1267816/高等数学习题网站/web/index.html` | `gaoshu` |
| 线性代数 | `线性代数/1267816/线性代数习题网站/web/index.html` | `xiandai` |
| 区域国别与跨文化沟通 | `区域国别与跨文化沟通/1267816/区域国别与跨文化沟通习题网站/web/index.html` | `guobie` |

`data-site` 只决定面板缩略图里展示的站点文案（品牌名、导航项、章节卡片等），不参与皮肤逻辑。新增第五个站点时，在 `site-theme.js` 的 `MINI` 里按 `quiz`（题库型）或 `guobie`（`kind: 'reading'`）补一份配置，再在页面里加同样两行即可。

`ghost-fibers.js` 不需要额外 `<script>`：`site-theme.js` 会根据自身地址按需加载同目录的 `ghost-fibers.js`，只在选中「光丝」皮肤时才请求；一直用原版不会加载它。

## 存储与切换

| 键 / 参数 | 作用 |
| --- | --- |
| `localStorage['reviewhub.site.skin']` | 四站共享的皮肤选择：`ghostfibers`（光丝）/ `classic`（原版）；未设置时为原版 |
| `localStorage['reviewhub.nav.theme']` | 四站与主导航共享的深浅模式（沿用各站原有逻辑） |
| `?skin=ghostfibers` / `?skin=classic` | 临时预览某个皮肤，不写入偏好；点选皮肤后会清掉参数并回到正常记忆逻辑 |

- 与主导航的 `reviewhub.nav.skin` **互相独立**：在子站切换光丝/原版不会改变主导航的默认「光丝」；在主导航切换也不会改子站的皮肤选择。
- 头一次打开任意一个子站都是「原版」；一旦在某个子站选了「光丝」，四个子站一起变光丝（同一浏览器），深浅照旧各站同步。
- 面板打开时背景滚动锁定；`Esc`、点遮罩、右上角 × 关闭，焦点回到「主题」按钮；`aria-*` 属性与主导航面板一致。

## 「光丝」皮肤怎么工作

1. **动态光丝背景（WebGL2）**：`site-theme.js` 在选中「光丝」时挂载 `.rh-fibers-bg`（内含 `<canvas class="rh-fibers-canvas">` 和 `.rh-fibers-shade` 暗罩），并按需加载 `ghost-fibers.js`。渲染器与主导航 `skins/ghostfibers/` 使用同一套 GhostFibers 着色器与同一组参数：
   - 深色：`glowColor #3b82f6`、`lineColor #dbe8ff`、`secondaryColor #8b5cf6`、`threads 72`、`speed 0.35`、`flow 0.25`、`glow 0.75`、`brightness 0.85`、`vignette 0.42`、`grain 0.04`、`particles 0.4`。
   - 浅色：同一组色相，`lineColor #93aee0`、`glow 0.35`、`brightness 0.62`、`vignette 0.08`、`grain 0.02`、`particles 0.25`、`lightMode true`。
   - 背景底色深色 `#000000`、浅色 `#f4f6f9`，暗罩与主导航 `.page-shade` 同款；`prefers-reduced-motion` 下只渲染一帧静止画面。
   - 鼠标移动会带动镜头视差并对焦最近的光丝，点击非交互空白处会沿光丝发出一次脉冲（与主导航一致）。
   - WebGL2 不可用或脚本尚未加载完成时，`body::after` 会显示 `silk-lines-*.svg` 静态兜底；挂载成功后 `html[data-site-fibers="on"]` 自动隐藏兜底。
2. **变量重定义**（深色 / 浅色两套）：`--bg --bg-soft --panel --panel-2 --line --line-strong --txt --txt-2 --dim --cyan --violet --green --red --amber --pink --shadow --r-lg --r --r-sm`。四站组件的颜色基本都走这些 token（`tokens.css` / `site.css` 开头就写着「换皮肤/换主题只改这里」），所以列表、选项、输入框、弹窗、答题卡、进度条、状态色会整体跟着变。
3. **少量组件覆写**：顶栏毛玻璃、卡片磨砂玻璃、主按钮改黑白高对比、标题渐变、进度条渐变、悬停光边等。
4. **切回原版**：`ghost-fibers.js` 的渲染器会被销毁（取消 RAF、解绑事件、删除 GL 资源与容器），`html[data-site-fibers]` 移除，原背景与原有组件样式完全恢复。

想微调光丝参数就改 `ghost-fibers.js` 里的 `MODES.dark` / `MODES.light`（对应主导航 `skins/ghostfibers/theme.js` 的 `modes`）；想改颜色变量直接改 `site-theme.css` 里 `html[data-site-skin="ghostfibers"]` 变量块。

## 窄屏

≤760px 时，为了让新增的「主题」按钮不把原版顶栏挤成竖排文字，顶栏改为两行排布：品牌一行、导航（含原有 ◐ 与新的「主题」按钮）一行；按钮的配色、圆角、字体仍用各站原版变量（光丝下则随光丝变量）。这是唯一一处对原版布局的响应式调整，桌面端布局不变。面板在窄屏下切为上下结构，可内部滚动。

## 许可

`ghost-fibers.js` 移植自 React Bits 的 GhostFibers（作者 David Haz），许可为 **MIT + Commons Clause**，仅作为本网站的一部分使用并保留声明，详见 `THIRD_PARTY_NOTICES.md`；不得将其作为独立组件库或模板单独出售。主题面板、皮肤切换与静态兜底 SVG 为本仓库自写。
