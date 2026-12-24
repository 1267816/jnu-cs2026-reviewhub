# 习题集网站框架

从C语言期末刷题站抽出的通用前端框架，纯静态、无构建、无外部依赖。复制一份到新科目的贡献者目录，改配置和题库即可得到该科的习题集网站。本目录自带示例题库，可直接运行查看效果。

## 目录结构

```text
习题集网站框架/
├─ index.html                 # 站点入口页，链接到 ./quiz/，可按科目改写
├─ README.md
└─ quiz/
   ├─ index.html              # 题库页面壳（顶栏、挂载点、主题初始化）
   └─ assets/
      ├─ css/                 # tokens → base → layout → 各视图 → overlays → responsive
      └─ js/
         ├─ main.js           # 入口：装配domain与ui、主题、同步链接
         ├─ config.js         # 站点信息、题型、考试参数
         ├─ actions.js        # 事件委托（data-act）
         ├─ core/             # 状态、存储、事件总线、判分、显示钩子、DOM工具
         ├─ data/             # sets.js题库与index.js装配
         ├─ domain/           # 会话、答题流程、进度、同步
         └─ ui/               # 路由与首页、答题、结果、列表、弹窗视图
```

## 复制后要改什么

1. 复制整个`习题集网站框架/`目录到`<课程>/<github-username>/<站点名>/`。
2. 改`quiz/assets/js/config.js`：
   - `SITE.id`：站点唯一标识，决定localStorage key，不同站点不能重复
   - `SITE.title`、`brand`、`heroTitle`、`heroLead`、`setsTitle`、`setsSub`、`footerCredit`、`downloadName`
   - `SITE.themeKey`：默认与仓库导航页共用`reviewhub.nav.theme`，独立站点可改为`null`
   - `TYPES`、`TYPE_ORDER`：保留用到的题型即可，首页会自动隐藏0题的题型
   - `EXAM`、`RANDOM_COUNT`：模拟考试时长、各题型抽题数、随机题量
3. 改`quiz/assets/js/data/sets.js`：按章节或套卷放题，替换示例题。
4. 改`quiz/index.html`：`<title>`与顶栏品牌文字（顶栏只放文字，不放logo徽标）；如果改了`SITE.id`或`SITE.themeKey`，同步改文件开头内联脚本里的localStorage key。
5. 改`index.html`：入口页标题、说明、链接。
6. 在站点目录写一份README，按仓库`templates/course-readme-template.md`注明资料来源、AI使用情况、版权与边界。

## 题库格式

`data/sets.js`导出数组，每个元素是一套或一章：

```js
export default [
  {
    id: 'ch1',                 // 套id，用于自动生成题目id
    name: '第一章 函数与极限',  // 显示名
    questions: [
      {id: 'ch1-choice-1', type: 'choice', q: '题干', opts: ['A项', 'B项', 'C项', 'D项'], ans: 'A', exp: '解析'},
      {id: 'ch1-fill-1', type: 'fill', q: '题干', ans: ['答案', '可接受的另一种写法'], exp: '解析'},
      {id: 'ch1-fill-2', type: 'fill', q: '题干', blanks: [{a: ['第一空']}, {a: ['第二空']}], exp: '解析'}
    ]
  }
];
```

字段说明：

| 字段 | 说明 |
|---|---|
| `id` | 可选。建议固定且不重复；不写时按“套id-题型-序号”生成 |
| `type` | `choice`、`multi`、`tf`、`fill`、`text`、`calc` |
| `q` | 题干，支持换行 |
| `opts` | 选项数组，`choice`、`multi`使用 |
| `ans` | `choice`为字母；`multi`为字母数组；`tf`为`true`/`false`；`fill`为可接受答案数组；`text`为可接受答案数组；`calc`为参考答案 |
| `blanks` | 多空填空题用，按空顺序给`{a:[可接受答案...]}` |
| `exp` | 解析或参考步骤，可留空 |
| `code` | 可选，按等宽代码块展示，不做语法高亮 |

题型行为：

| 题型 | 判分方式 |
|---|---|
| `choice` | 单选，确认后自动判分 |
| `multi` | 多选，确认后按选项集合判分 |
| `tf` | 判断，确认后自动判分 |
| `fill` | 单空或多空，按归一化后的字符串比较 |
| `text` | 多行文本，保留换行、忽略多余空白与大小写 |
| `calc` | 查看参考答案后自评“答对了/没答对”，不参与模拟考试抽题 |

需要新题型时改三处：`config.js`的`TYPES`与`TYPE_ORDER`、`core/judge.js`的`isRight`/`fmtAns`、`ui/quiz.js`的`questionBody`/`feedback`，再在`views-quiz.css`补对应`.badge.<type>`样式。

## 公式与富文本

题干、选项、参考答案、解析统一走`core/format.js`的`rich()`，默认转义为纯文本。需要渲染数学公式时，在`rich()`里接入本地KaTeX等库，并保留对普通文本的转义；不要直接输出未处理的用户文本。题库属于仓库内容，修改`rich()`后抽查含公式与含尖括号的题目显示是否正常。

## 存储与同步

- 进度、错题、收藏、当前会话保存在浏览器localStorage，key为`<SITE.id>.v1`；同一域名下不同站点共享存储空间，`SITE.id`必须唯一。
- 同步码格式为`2.<题库顺序指纹>.<进度位>.<收藏位>.<错题次数>`。题库顺序变化后，旧同步链接会被拒绝并提示重新生成，不会错位合并。
- 题目增删改时保留已有题目的`id`；新增题目使用新`id`，已有进度才能继续对应。
- 导出记录为JSON文本，可复制或下载；导入只合并、不删除本机已有记录。

## 本地运行与部署

在站点根目录执行：

```bash
python3 -m http.server 8000
```

打开`http://localhost:8000/quiz/`。页面使用ES Module，直接双击`quiz/index.html`（`file://`）会被浏览器拦截。

提交到仓库并推送后，GitHub Pages会自动更新为：

```text
https://<用户名>.github.io/<仓库名>/<课程>/<用户名>/<站点名>/quiz/
```

站点内全部使用相对路径，换目录或换仓库名不需要改代码。上线后在仓库根导航页`index.html`的`SITES`数组增加一条站点记录，并在根README顶部导航链接中确认入口。

## 与C语言刷题站的差异

- 去掉C代码高亮与程序填空，改为通用题型：新增多选、多空填空、简答、计算与证明自评。
- 新增`SITE`配置与`core/format.js`显示钩子，站点标题、文案、占位提示、存储key、主题key都可配置。
- 模拟考试只从`auto:true`的题型抽题，主观题不会进入自动判分。
- 同步码增加题库顺序指纹，避免调整题目顺序后旧链接错位。
- C语言刷题站保留原有专用实现（C代码高亮、程序填空），不迁移到本框架；本框架供后续新科目使用。

## AI使用情况

本框架由AI辅助从C语言刷题站抽取并改写。使用或修改本框架制作新站点时，按仓库规则在站点说明Markdown中注明AI使用情况。
