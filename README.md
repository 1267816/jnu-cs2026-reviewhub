# 暨南大学 2026 级计科复习笔记与经验共享库

> 仓库：`jnu-cs2026-reviewhub` · 公开仓库 · 初始化阶段

本仓库面向暨南大学 2026 级计算机科学与技术专业学生，用于集中分享**原创课程笔记、复习提纲、课程经验、选课经验与备考经验**。目标是让资料可检索、可协作、可长期维护，避免散落在 QQ 群和网盘中过期失效。

## 重要声明

本项目只收录原创笔记、个人整理、复习提纲与经验总结。

**不收录、不接受、不传播：**

- 试卷原件、历年试卷、考试真题、题库 / dumps
- 课程考试内容及答案
- 老师课件原件、Slides、解答手册
- 教材电子版、教材扫描件
- 付费课件、商业教辅扫描件
- 任何违反学校规定或侵犯版权的材料

如发现不符合上述范围的内容，请通过 Issue 反馈，维护者将尽快处理。

## 项目目标

- 为 2026 级计科学生提供一个集中、可检索的复习资料共享空间。
- 用 GitHub 的目录结构、Issue 和 Pull Request 机制进行协作与审核。
- 降低资料检索和保存成本，支持多届学生接力维护。
- 在明确内容边界的前提下，建立合规、可持续的共享库。

## 为什么使用 GitHub

- 目录结构清晰，适合按课程组织文件。
- Issue 可用于提问、纠错和反馈。
- Pull Request 可用于提交和审核内容。
- 网页端即可完成贡献，不需要会写代码或本地部署。
- 仓库可长期留存，避免群文件过期。

## 内容范围

### 欢迎收录

- 原创课程笔记
- 个人整理的复习提纲
- 作业 / 实验报告
- 课程学习经验
- 选课经验
- 备考经验
- 对已有内容的改进、补充与勘误

### 不欢迎收录

- 试卷原件、历年试卷、考试真题
- 题库 / dumps
- 课程考试内容及答案
- 老师课件原件、Slides
- 解答手册、教材扫描件、教材电子版
- 付费课件、商业教辅扫描件
- 其他可能侵犯版权或违反学校规定的材料

## 目录结构（规划）

```text
jnu-cs2026-reviewhub/
├── README.md
├── LICENSE
├── LICENSE.zh-CN.md
├── CONTRIBUTING.md
├── courses/
│   ├── data-structures/
│   │   ├── notes/
│   │   ├── review-outline/
│   │   └── experience/
│   ├── operating-systems/
│   │   ├── notes/
│   │   ├── review-outline/
│   │   └── experience/
│   ├── computer-networks/
│   │   ├── notes/
│   │   ├── review-outline/
│   │   └── experience/
│   └── programming-languages/
│       ├── notes/
│       ├── review-outline/
│       └── experience/
├── experience/
│   ├── course-selection/
│   └── exam-preparation/
├── templates/
│   ├── course-note-template.md
│   └── review-outline-template.md
└── .github/
    ├── ISSUE_TEMPLATE/
    └── PULL_REQUEST_TEMPLATE.md
```

当前目录结构仍在完善中，文件名和分类可能调整。

## 使用方式

1. 阅读本 README，确认项目定位和收录边界。
2. 浏览 `courses/` 目录，按课程查找笔记和复习提纲。
3. 浏览 `experience/` 目录，查看选课和备考经验。
4. 发现问题可通过 Issue 反馈。
5. 想补充内容可通过 Pull Request 提交。

如需本地参与：

```bash
git clone git@github.com:1267816/jnu-cs2026-reviewhub.git
cd jnu-cs2026-reviewhub
git add .
git commit -m "你的提交说明"
git push
```

## 贡献方式

贡献者不需要会写代码，也不需要本地部署。可以通过网页端完成：

1. Fork 本仓库
2. Upload files
3. 提交 Pull Request

提交前请确认：

- 内容属于原创笔记、个人整理或经验总结。
- 不包含试卷原件、老师课件、教材扫描件、考试内容及答案。
- 文件和目录命名清晰，按课程归入对应目录。
- 引用外部资料时标明来源。
- Pull Request 中说明课程、内容类型、是否原创 / 个人整理，以及是否已确认不含高风险材料。

## 当前重点

项目处于初始化阶段，建议先做 1–2 门核心课程的高质量内容，再逐步扩展。

优先方向：

- 数据结构
- 操作系统
- 复习提纲模板
- 选课 / 备考经验

## 维护与长期规划

- 初期以少量同学共建为主，先验证内容质量和协作流程。
- 后续可迁移到 GitHub Organization，便于多届学生接力维护。
- 若项目停止更新，可归档为只读资料库。
- 长期维护的关键不是技术，而是坚持“不碰什么”和“靠什么吸引人”。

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
