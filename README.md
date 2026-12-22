# 暨南大学2026级计科/软工复习笔记与经验共享库

[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-blue.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)
[![Contributions welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)](#贡献方式)

本仓库是学生自发维护的非官方仓库，不代表暨南大学或相关课程教师立场。本仓库面向暨南大学2026级计科/软工学生，集中分享原创课程笔记、复习提纲、课程经验、选课经验与备考经验。

## 目录

- [暨南大学2026级计科/软工复习笔记与经验共享库](#暨南大学2026级计科软工复习笔记与经验共享库)
  - [目录](#目录)
  - [收录边界](#收录边界)
  - [模拟题库](#模拟题库)
  - [内容组织](#内容组织)
  - [使用方式](#使用方式)
  - [贡献方式](#贡献方式)
    - [零基础最短路径](#零基础最短路径)
    - [贡献前确认](#贡献前确认)
    - [方式一：网页端提交详细步骤](#方式一网页端提交详细步骤)
    - [方式二：GitHub Desktop提交（图形界面）](#方式二github-desktop提交图形界面)
    - [方式三：本地Git提交（可选）](#方式三本地git提交可选)
    - [Pull Request填写说明](#pull-request填写说明)
    - [反馈与纠错](#反馈与纠错)
    - [审核流程](#审核流程)
  - [想成为维护者？](#想成为维护者)
    - [维护者职责](#维护者职责)
    - [申请方式](#申请方式)
    - [权限说明](#权限说明)
  - [贡献者](#贡献者)
  - [免责声明](#免责声明)
  - [许可证](#许可证)
  - [相关项目](#相关项目)

## 收录边界

本项目收录原创笔记、个人整理、复习提纲、经验总结与模拟题库。

**欢迎收录：**

- 原创课程笔记
- 个人整理的复习提纲
- 老师明确允许公开分享的练习题、自测题
- 同学自编模拟题、自测题
- 作业/实验报告
- 课程学习经验
- 选课经验
- 备考经验
- 对已有内容的改进、补充与勘误

**不收录、不接受、不传播：**

- 试卷原件、历年试卷、考试真题、未授权试题库/泄题资料
- 课程考试内容及答案
- 老师课件原件、幻灯片、解答手册
- 教材电子版、教材扫描件
- 付费课件、商业教辅扫描件
- 任何违反学校规定或侵犯版权的材料

发现违规内容请通过Issue反馈。

## 模拟题库

模拟题库是本仓库的正式组成部分，用于自测和查漏补缺。

收录范围：

- 老师公开发布且未禁止分享的练习题、自测题
- 同学自行编写的模拟题
- 对公开材料改写后形成的模拟题
- 自己整理的答案和解析

要求：

1. 注明题目来源
2. 注明答案来源：老师公开答案或个人整理答案
3. 不收录考试真题、试卷、未授权试题库
4. 不收录含姓名、学号、头像等个人信息的截图
5. 模拟题仅供学习自测，不代表官方考试范围

建议目录：`question-banks/<课程名>/<GitHub用户名>/`

## 内容组织

仓库采用「内容→贡献者」组织：先按课程或主题归类，再按贡献者GitHub用户名建子目录。便于按课程查找，避免同名笔记冲突，并保留贡献归属。

示例：

```text
courses/data-structures/<github-username>/
courses/operating-systems/<github-username>/
experience/exam-preparation/<github-username>/
question-banks/<course>/<github-username>/
```

组织原则：

1. 用户名使用GitHub登录名。已有目录则沿用，不另建。
2. 用户名目录内可自行组织文件，不强制层级。
3. 不同贡献者的同名文件因路径不同不会冲突。
4. 多人共同完善同一主题时，由主要贡献者目录维护，其他人通过Pull Request补充并注明合作者。
5. 无课程归属的内容放在`experience/`或`misc/`，再按用户名组织。
6. 文件名体现内容类型和主题，避免“新建文档”“最终版”。
7. Markdown（`.md`）优先。PDF仅用于不便转换为文本的材料，单个文件尽量不超过10 MB。

## 使用方式

1. 按课程或主题浏览，进入贡献者目录查看内容
2. 到模拟题库按课程自测
3. 用仓库内搜索按课程名、用户名或关键词查找
4. 问题通过Issue反馈
5. 补充内容通过Pull Request提交

## 贡献方式

贡献者无需会写代码或本地部署。推荐网页端或GitHub Desktop，批量整理可用本地Git。

### 零基础最短路径

适合只会用浏览器的同学。不用安装Git，也不用命令行。

1. 点[Fork仓库](https://github.com/1267816/jnu-cs2026-reviewhub/fork)创建你的副本
2. 在副本里进入课程目录，点击**Add file**→**Upload files**上传文件
3. 填一句提交说明，例如`新增：数据结构笔记`
4. 点**Commit changes**
5. 点**Contribute**→**Open pull request**
6. 按模板填写课程、文件名和内容类型，提交

卡住时提Issue，写“我想上传什么，卡在哪一步”，维护者会帮你。

### 贡献前确认

- [ ] 内容属于原创笔记、个人整理或经验总结
- [ ] 不包含试卷原件、老师课件、教材扫描件、考试内容及答案
- [ ] 引用外部资料时标明来源；如有公开链接，一并附上
- [ ] 文件路径包含你的GitHub用户名目录；同一课程或主题下已有目录则沿用
- [ ] 文件命名清晰，放入合适位置
- [ ] 已隐去姓名、学号、头像等个人信息
- [ ] 作业/实验报告仅作学习参考，不直接提交
- [ ] 模拟题已注明题目来源和答案来源
- [ ] 提交内容按CC BY-NC-SA 4.0许可发布

### 方式一：网页端提交详细步骤

适合新增、修改、上传文件，无需Git基础。

1. 打开仓库页面，点击**Fork**创建副本。
2. 在你的Fork中进入目标目录，点击**Add file**→**Create new file**或**Upload files**。
3. 按“内容组织”原则命名文件，填写内容或上传文件。
4. 填写提交信息，例如`新增：数据结构复习提纲`。
5. 点击**Commit changes**。
6. 回到Fork页面，点击**Contribute**→**Open pull request**。
7. 按“Pull Request填写说明”提交审核。
8. 如需修改，继续在Fork中编辑并推送，Pull Request会自动更新。

### 方式二：GitHub Desktop提交（图形界面）

适合不熟悉命令行，但需在本地编辑Markdown的贡献者。

1. 安装并登录GitHub Desktop。
2. 添加仓库：
   - 已克隆：`File`→`Add Local Repository`，选择仓库目录。
   - 未克隆：`File`→`Clone repository`，选择`1267816/jnu-cs2026-reviewhub`或粘贴仓库地址。
3. 在本地编辑文件，GitHub Desktop左侧会列出变更。
4. 在`Summary`填写提交说明，`Description`可补充细节。
5. 点击`Commit to main`。
6. 点击右上角`Push origin`推送。
7. 仓库所有者改动直接进入`main`。其他贡献者先Fork再克隆自己的Fork，推送后点击`Create Pull Request`提交审核。

### 方式三：本地Git提交（可选）

适合批量整理或用本地工具处理文件。

```bash
git clone https://github.com/1267816/jnu-cs2026-reviewhub.git
cd jnu-cs2026-reviewhub
git checkout -b add-your-topic
# 添加或修改文件
git add <文件>
git commit -m "新增：数据结构复习提纲"
git push origin add-your-topic
```

推送后，在网页打开Pull Request。

### Pull Request填写说明

提交时写清楚：

1. 课程或主题
2. 你的GitHub用户名/所在目录
3. 内容类型：笔记/复习提纲/经验总结/模拟题/自测题/勘误或其他
4. 是否为原创或个人整理
5. 是否确认不含试卷、课件原件、教材扫描件、考试内容及答案
6. 引用外部资料时列出来源；模拟题需注明题目来源和答案来源
7. 变更摘要

示例标题：

- `新增：数据结构复习提纲`
- `补充：操作系统进程管理笔记`
- `修正：计算机网络笔记第3节错误`

### 反馈与纠错

- 发现错误、过期或违规内容，请提Issue，写明位置和问题。
- 补充内容请走Pull Request，不要在Issue粘贴大段资料。
- 对收录边界有疑问，请先提Issue讨论。

Issue标题示例：

- `[内容问题] 数据结构笔记第3节公式错误`
- `[收录边界] 某份材料是否可以提交`

### 审核流程

1. 维护者检查内容范围、目录路径、文件命名、来源标注和PR说明。
2. 符合要求则合并，否则留言说明原因。
3. 合并后按CC BY-NC-SA 4.0发布。

## 想成为维护者？

项目规模扩大后，仓库所有者难以承担所有维护工作。
欢迎持续贡献、熟悉内容边界并愿意参与审核的同学成为维护者。

### 维护者职责

- 审核Pull Request，确认内容范围、文件命名和来源标注
- 回复Issue，处理错误、过期或违规内容
- 维护README与贡献规则
- 协助新贡献者熟悉流程
- 参与内容规划和目录调整

### 申请方式

1. 先以贡献者身份提交高质量内容，熟悉项目规则
2. 在Issue中发起申请，标题格式：`[维护者申请] 你的GitHub用户名`
3. 说明你熟悉的内容方向、可投入的时间和过往贡献链接
4. 现有维护者讨论后决定，并在Issue中回复结果
5. 同意后由仓库所有者添加为协作者

### 权限说明

- 维护者负责日常审核和维护，不自动拥有仓库所有权
- 长期不参与维护者可转为荣誉贡献者
- 维护者可自行申请退出
- 重大权限调整通过Issue公开讨论

## 贡献者

感谢所有贡献者。头像来自提交记录，随新贡献自动更新。

[![贡献者](https://contrib.rocks/image?repo=1267816/jnu-cs2026-reviewhub)](https://github.com/1267816/jnu-cs2026-reviewhub/graphs/contributors)

## 免责声明

本项目为学生自发维护的非官方仓库，不使用校徽或官方标识，不代表暨南大学或相关课程教师立场。

贡献者应确保提交内容符合学校规定、平台条款和版权要求。提交内容应隐去姓名、学号、头像等个人信息。作业/实验报告仅供学习参考，不直接提交或用于学术不诚信行为。模拟题仅供自测，不代表官方考试范围。

若任何内容涉嫌侵权、泄露考试内容或违反学校规定，请通过Issue联系我们，维护者核实后将尽快删除。

## 许可证

本仓库文字内容采用CC BY-NC-SA 4.0许可。

| 项目 | 内容 |
|---|---|
| SPDX标识符 | `CC-BY-NC-SA-4.0` |
| 权威许可证正文 | [LICENSE](LICENSE) |
| 简体中文参考文本 | [LICENSE.zh-CN.md](LICENSE.zh-CN.md) |
| 许可证网址 | https://creativecommons.org/licenses/by-nc-sa/4.0/ |

`LICENSE`英文文本为权威版本，简体中文仅供参考。后续脚本或工具代码的许可方式另行标注。

## 相关项目

本项目不替代以下项目，而是在已有实践基础上，面向2026级计科/软工复习场景的补充型共享库，内容边界更明确。

- [H3Art-q/JNU-IS-CST-Courses](https://github.com/H3Art-q/JNU-IS-CST-Courses)
- [peanutzhen/JnuCS](https://github.com/peanutzhen/JnuCS)
- [LUOYILUOYILUO/JNU_EIST](https://github.com/LUOYILUOYILUO/JNU_EIST)
- [Eajack/JNU_EIST](https://github.com/Eajack/JNU_EIST)
- [Blossom0913/JNU_AI_Project](https://github.com/Blossom0913/JNU_AI_Project)
- [Charles-Ziang/JNU-CPP-Review](https://github.com/Charles-Ziang/JNU-CPP-Review)
- [zhanjuex/JNU_848](https://github.com/zhanjuex/JNU_848)
- [yuanduobin/university-sources](https://github.com/yuanduobin/university-sources)
