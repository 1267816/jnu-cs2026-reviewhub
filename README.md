# 暨南大学 2026 级计科复习笔记与经验共享库

> 仓库：`jnu-cs2026-reviewhub`，公开仓库，当前为初始化阶段。

[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-blue.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)
[![Contributions welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)](#贡献方式)

本仓库面向暨南大学 2026 级计算机科学与技术专业学生，用于集中分享**原创课程笔记、复习提纲、课程经验、选课经验与备考经验**。目标是让资料可检索、可协作、可长期维护，避免散落在 QQ 群和网盘中过期失效。

## 收录边界

本项目只收录原创笔记、个人整理、复习提纲与经验总结。

**欢迎收录：**

- 原创课程笔记
- 个人整理的复习提纲
- 作业 / 实验报告
- 课程学习经验
- 选课经验
- 备考经验
- 对已有内容的改进、补充与勘误

**不收录、不接受、不传播：**

- 试卷原件、历年试卷、考试真题、题库 / dumps
- 课程考试内容及答案
- 老师课件原件、Slides、解答手册
- 教材电子版、教材扫描件
- 付费课件、商业教辅扫描件
- 任何违反学校规定或侵犯版权的材料

如发现不符合上述范围的内容，请通过 Issue 反馈，维护者将尽快处理。

## 内容组织

仓库采用「内容 → 贡献者」两级组织方式：先按课程或主题归类，再按贡献者的 GitHub 用户名建立子目录。这样既能按课程查找，也能避免不同贡献者的同名笔记互相覆盖，同时保留贡献归属。

示例（仅示意，不是固定目录）：

```text
courses/data-structures/<github-username>/
courses/operating-systems/<github-username>/
experience/exam-preparation/<github-username>/
```

组织原则：

- 用户名使用你的 GitHub 登录名，保持与 GitHub 一致；若已有你的目录，沿用原目录，不要另建。
- 同一用户名目录下，可自行组织笔记、复习提纲、经验总结等文件，不强制固定层级。
- 不同贡献者可各自保留自己的数据结构笔记或 `notes.md`，路径不同不会冲突。
- 多人共同完善同一主题时，由主要贡献者目录维护，其他人通过 Pull Request 补充，并在 Pull Request 中说明合作者。
- 无法归入具体课程的内容，可放在 `experience/` 或 `misc/` 下，再按用户名组织。
- 文件名应体现内容类型和主题，避免“新建文档”“最终版”等模糊名称。
- Markdown（`.md`）优先；PDF 仅用于不便转换为文本的材料，单个文件尽量不超过 10 MB。

## 使用方式

- 在仓库首页按课程或主题浏览，再进入对应贡献者目录查看内容。
- 使用 GitHub 仓库内搜索，按课程名、用户名或关键词查找内容。
- 发现问题或有疑问：通过 Issue 反馈。
- 想补充内容：通过 Pull Request 提交。

## 贡献方式

贡献者不需要会写代码，也不需要本地部署。推荐用网页端或 GitHub Desktop 完成；需要批量整理或本地工具处理时，可用本地 Git。

### 贡献前确认

- 内容属于原创笔记、个人整理或经验总结。
- 不包含试卷原件、老师课件、教材扫描件、考试内容及答案。
- 引用外部资料时标明来源；如有公开链接，一并附上。
- 文件路径包含你的 GitHub 用户名目录；同一课程或主题下若已有你的目录，直接沿用，不另建。
- 文件命名清晰，放入合适的课程或主题位置。
- 你提交的内容将按 CC BY-NC-SA 4.0 许可发布。

### 方式一：网页端提交（推荐）

适合新增文件、修改文字、上传笔记。无需 Git 基础。

1. 打开仓库页面，点击右上角 **Fork**，创建你自己的副本。
2. 在你的 Fork 中进入目标目录，点击 **Add file** → **Create new file** 或 **Upload files**。
3. 按“内容组织”原则命名文件，填写内容或上传文件。
4. 在页面底部填写提交信息，例如：`新增：数据结构复习提纲`、`修正：操作系统笔记第 2 节`。
5. 点击 **Commit changes**。
6. 回到你的 Fork 页面，点击 **Contribute** → **Open pull request**。
7. 在 Pull Request 中填写变更说明（模板见下节），确认无误后提交。
8. 等待维护者审核。如需修改，继续在你的 Fork 中编辑并推送，Pull Request 会自动更新。

### 方式二：GitHub Desktop 提交（图形界面）

适合不熟悉命令行、但想在本地编辑 Markdown 文件的贡献者。

1. 安装并登录 GitHub Desktop。
2. 添加仓库：
   - 已克隆：`File` → `Add Local Repository`，选择仓库目录（例如 `D:\github_repo\jnu-cs2026-reviewhub`）。
   - 未克隆：`File` → `Clone repository`，选择 `1267816/jnu-cs2026-reviewhub`，或粘贴仓库地址。
3. 在本地编辑文件，GitHub Desktop 左侧会列出变更。
4. 在左下角 `Summary` 填写提交说明，例如 `新增：数据结构复习提纲`；`Description` 可补充变更细节。
5. 点击 `Commit to main`。
6. 点击右上角 `Push origin` 推送到 GitHub。
7. 若你是仓库所有者，改动会直接进入 `main`；若你是其他贡献者，请先 Fork 再克隆你的 Fork，推送后点击 `Create Pull Request`，按“Pull Request 填写说明”提交审核。

> 建议一次提交只做一件事，方便审核和回退。

### 方式三：本地 Git 提交（可选）

适合批量整理、调整目录或使用本地工具处理文件。

```bash
git clone https://github.com/1267816/jnu-cs2026-reviewhub.git
cd jnu-cs2026-reviewhub
git checkout -b add-your-topic
# 添加或修改文件
git add <文件>
git commit -m "新增：数据结构复习提纲"
git push origin add-your-topic
```

推送后，在 GitHub 网页打开 Pull Request。

### Pull Request 填写说明

提交时请写清：

- 课程或主题
- 你的 GitHub 用户名 / 所在目录
- 内容类型：笔记 / 复习提纲 / 经验总结 / 勘误
- 是否为原创或个人整理
- 是否确认不含试卷、课件原件、教材扫描件、考试内容及答案
- 如引用外部资料，列出来源
- 变更摘要

示例标题：

- `新增：数据结构复习提纲`
- `补充：操作系统进程管理笔记`
- `修正：计算机网络笔记第 3 节错误`

### 反馈与纠错

- 发现内容错误、过期信息或违规材料：提 Issue，写明文件位置和问题。
- 需要补充内容：走 Pull Request，不建议在 Issue 中直接粘贴大段资料。
- 对收录边界有疑问：先提 Issue 讨论，再决定是否提交。

Issue 标题示例：

- `[内容问题] 数据结构笔记第 3 节公式错误`
- `[收录边界] 某份材料是否可以提交`

### 审核流程

1. 维护者检查内容范围、目录路径（是否按课程/主题 → 用户名组织）、文件命名、来源标注和 Pull Request 说明。
2. 符合要求则合并；不符合则留言说明原因。
3. 合并后的内容按 CC BY-NC-SA 4.0 许可发布。

## 贡献者

感谢所有参与贡献的同学。下方列表由 GitHub Action 自动生成，随新提交更新。

<!-- readme: contributors -start -->
<!-- readme: contributors -end -->

完整统计见 [GitHub 贡献者页](https://github.com/1267816/jnu-cs2026-reviewhub/graphs/contributors)。

## 许可证

本仓库中的笔记、复习提纲、经验总结等文字内容采用 **CC BY-NC-SA 4.0** 许可。

- SPDX 标识符：`CC-BY-NC-SA-4.0`
- 权威许可证正文：[LICENSE](LICENSE)
- 简体中文参考文本：[LICENSE.zh-CN.md](LICENSE.zh-CN.md)
- 许可证网址：https://creativecommons.org/licenses/by-nc-sa/4.0/

`LICENSE` 中的英文文本为权威版本；简体中文文件仅供参考。若后续加入脚本或工具代码，其许可方式将在仓库中另行明确标注。

## 相关项目

本项目并非替代以下项目，而是在已有课程资源实践基础上，面向暨南大学 2026 级计算机科学与技术专业复习场景的补充型共享库，并采用更明确的内容边界。

- [H3Art-q/JNU-IS-CST-Courses](https://github.com/H3Art-q/JNU-IS-CST-Courses)
- [peanutzhen/JnuCS](https://github.com/peanutzhen/JnuCS)
- [LUOYILUOYILUO/JNU_EIST](https://github.com/LUOYILUOYILUO/JNU_EIST)
- [Eajack/JNU_EIST](https://github.com/Eajack/JNU_EIST)
- [Blossom0913/JNU_AI_Project](https://github.com/Blossom0913/JNU_AI_Project)
- [Charles-Ziang/JNU-CPP-Review](https://github.com/Charles-Ziang/JNU-CPP-Review)
- [zhanjuex/JNU_848](https://github.com/zhanjuex/JNU_848)
- [yuanduobin/university-sources](https://github.com/yuanduobin/university-sources)
