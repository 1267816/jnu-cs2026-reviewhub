# 上机模拟OJ

独立分页`quiz/oj.html`，与理论题库`quiz/index.html`物理分离，不嵌入理论题库UI；站点首页与题库页右侧均设「上机OJ」入口，切换无过渡特效。题面公式用本地KaTeX渲染（`vendor/katex/`），不加载外部资源。

## 题源与依据

- 实验1至实验9的题目纸、实验报告PDF与参考源码（`school-learning/C-language/experiment-report/`），共60题
- 逐题整理题干、输入输出格式、样例、提示、考点与数据范围；原题缺输入输出描述的按参考代码补齐并标注「整理补充」
- 每题的前1组为可见样例，其余为隐藏测试点；按难度分层：入门5个、基础8个、进阶12个（无输入题2个），共317个隐藏测试点
- 所有期望输出由实验参考代码实跑生成，60道参考代码均已验证通过；时间限制2.00s，内存限制128.00MB，数据规模较小，O(n²)与O(n³)算法均可通过
- 输出比较忽略行末空格与文尾回车

## 评测机制

- 自测运行：只运行题面样例，给出样例通过与首个不同行提示，不计入提交记录
- 提交评测：编译后运行全部隐藏测试点，按洛谷形式逐点显示`#编号`、状态（AC/WA/CE/RE/TLE/MLE/OLE）、耗时与内存，给出得分与首个未通过测试点的输入和输出；提交记录可点开查看当时逐点结果
- 评测状态：`AC`通过、`WA`答案错误、`CE`编译错误、`RE`运行错误、`TLE`超时、`MLE`内存超限、`OLE`输出超限

## 代码编辑器

基于本地CodeMirror 5（`vendor/codemirror/`，MIT许可），主题配色全部取自站点设计令牌，代码用Consolas，非代码数字用系统无衬线字体：

- 输入`{`、`(`、`[`、`"`、`'`自动补全配对符号，在空`{}`内回车自动换行并缩进；`Tab`/`Shift+Tab`缩进与反缩进，`Ctrl+/`行注释
- 语法高亮、行号、当前行高亮、括号匹配、自动换行、常用关键字与代码片段补全（`Tab`接受）
- `Ctrl+Enter`自测样例，`Ctrl+Shift+Enter`提交评测，`Ctrl+S`保存草稿，`Ctrl+滚轮`调节字号（11–18px，本地保存）
- 编译错误中的`main.c:行号`可点击跳转到源码对应行，`F8`/`Shift+F8`在错误行间切换

## 评测引擎（在线即可用，无需本机启动服务）

页面提交时先探测同源`/api/status`：

1. **浏览器端评测（默认，GitHub Pages 等静态站点直接可用）**：探测不到 gcc 服务时，在 Web Worker 中用本地`vendor/tinyc/`的 TinyCC WebAssembly 引擎编译并运行 C 代码，一次编译、逐点运行，超时通过终止 Worker 实现。60 道题、377 个测试点（含 2 道文件题，以虚拟文件系统模拟）参考代码全部通过，无外部 CDN。浏览器端无法测真实内存上限，`MLE` 不会触发；编译错误行号与 F8 跳转照常可用。
2. **本机 gcc 评测（可选，优先）**：若本机运行了 `server.py` 且同源可访问，则改用真 gcc 编译运行，具备 2 秒 / 128 MB 资源限制。

可选启动本机 gcc 服务（需 MinGW-w64 或 PATH 中的 gcc）：

```bash
python quiz/oj/server.py
```

打开`http://127.0.0.1:8787/quiz/oj.html`；端口可用`PORT`或`OJ_PORT`修改，监听地址可用`OJ_HOST`修改（设置`PORT`时默认绑定`0.0.0.0`）。

## 文件

| 文件 | 作用 |
| --- | --- |
| `problems.json` | 60道题、样例、隐藏测试点与参考代码（公式用LaTeX标记） |
| `vendor/katex/` | 本地KaTeX与字体 |
| `vendor/codemirror/` | 本地CodeMirror 5、C语言模式与编辑插件（MIT） |
| `vendor/tinyc/` | 本地TinyCC WebAssembly 编译器、WASI libc 垫片、C标准头文件（LGPL-2.1-or-later） |
| `server.py` | 本地HTTP服务与gcc评测 |
| `../assets/css/views-oj.css` | OJ视图样式 |
| `../assets/js/oj/` | OJ视图、本地状态、`browser-judge.js` 与 `judge-worker.mjs` |
| `../../README.md` | 站点本地运行与评测服务启动说明 |

## 本地数据

草稿、提交记录、通过统计、收藏与标记保存在`localStorage`的`cquiz.oj.v1`，不影响原题库`cquiz.v1`进度。

## 贡献者

woteteow（主创），1267816，配合室友与AI共建。AI用于辅助整理上机题库与编写OJ模块代码。
