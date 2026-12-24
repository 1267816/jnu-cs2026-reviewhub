# 暨南大学计科/软工复习笔记与经验共享库

> 在线导航站：[暨南大学计科/软工复习资料导航](https://jnu-cs2026-reviewhub-team.github.io/jnu-cs2026-reviewhub/)（校内非官方，由贡献者维护；导航页由AI辅助编写）


[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-blue.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)
[![Contributions welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)](#贡献方式)

> **许可**：本仓库原创文字内容采用[CC BY-NC-SA 4.0](LICENSE)许可。转载、改编和再发布请遵守署名、非商业性使用和相同方式共享。

本仓库是学生自发维护的非官方仓库，不代表暨南大学或相关课程教师立场。本仓库由2026级计科/软工学生发起，面向暨南大学计科/软工学生，集中分享原创课程笔记、复习提纲、经验总结和模拟题。

## 写在前面

2026年12月22日，上午。

在某一节被放生的课上，我，这个仓库的发起者，正在百无聊赖地摆弄着手机。突然，我刷到了一个公众号关于期末复习资料的广告。

作为一个惧怕挂科的新生，我兴致冲冲地点进去，本想着获取一些复习资料，却发现，这玩意居然要转发或者跟它交换真题才能获得。

不不不我无疑是愤怒的，因为我又中了这些狗屁广告的引流套路。

紧随其后，我的一位舍友告知我，他使用AI制作了一个C语言练习题的复习网站。下午我便使用了一下，确实挺好用的。我就像原始人见到三体人的水滴一样，眩晕瘫坐了。

不过话又说回来，在下午，有一个疯狂的想法冒了出来，那就是搭建一个共享期末复习资料的GitHub仓库。

但是，这条路已经有无数前辈走过了，为什么还要搞呢？

又是那个C语言刷题网站启发了我——正是因为在前辈们的时代，AI技术还没有那么发达，甚至于在比较远古的时代，AI都还没出现，共享资料的仓库太多太多，用AI来Vibe Coding出的刷题网站也在不断如雨后春笋般出现，但是，如果把这两个结合起来……这创新点不就出来了？~~可能已经有人做过了orz不过不管了~~

因此，我搭建了这个仓库，期望它不但包含古法的静态复习资料作为基础，还能够结合新型的动态交互复习形式，让每一位使用的同学都能获得更好的复习体验。

仓库欢迎使用AI进行复习资料的收集、处理与编写，但请在用于说明的Markdown文件中注明AI的使用情况。

感谢你能够看到这里。

愿开源精神长存。如果你有心想要为仓库添砖加瓦，可以查看下文哦。

本仓库的大部分初期资料参考了信科院前辈们总结的复习资料文档，感谢前辈们的开源！链接见下：

[信科院前辈复习资料文档](https://tralis2671.feishu.cn/wiki/ZkVTwvg7kio8vhkyuKZcthHvnWd)

## 目录

- [暨南大学计科/软工复习笔记与经验共享库](#暨南大学计科软工复习笔记与经验共享库)
  - [写在前面](#写在前面)
  - [目录](#目录)
  - [收录边界](#收录边界)
  - [内容组织](#内容组织)
    - [文件命名规范](#文件命名规范)
    - [大文件规则](#大文件规则)
  - [使用方式](#使用方式)
  - [贡献方式](#贡献方式)
    - [零基础最短路径](#零基础最短路径)
    - [贡献前确认](#贡献前确认)
    - [方式一：网页端提交详细步骤](#方式一网页端提交详细步骤)
    - [方式二：GitHub Desktop提交（图形界面）](#方式二github-desktop提交图形界面)
    - [方式三：本地Git提交（可选）](#方式三本地git提交可选)
    - [方式四：Issue代传](#方式四issue代传)
    - [Fork同步说明](#fork同步说明)
    - [Pull Request填写说明](#pull-request填写说明)
    - [提交标题规范](#提交标题规范)
    - [反馈与纠错](#反馈与纠错)
    - [审核流程](#审核流程)
  - [想成为维护者？](#想成为维护者)
    - [维护者职责](#维护者职责)
    - [申请方式](#申请方式)
    - [权限说明](#权限说明)
  - [贡献者](#贡献者)
  - [课程级README模板](#课程级readme模板)
  - [免责声明](#免责声明)
  - [学术诚信](#学术诚信)
  - [侵权处理](#侵权处理)
  - [许可证](#许可证)
  - [相关项目](#相关项目)

## 收录边界

本项目收录原创笔记、个人整理、复习提纲、经验总结与模拟题。

**欢迎收录：**

- 原创课程笔记
- 个人整理的复习提纲和考点清单
- 练习题、自测题和模拟题（注明来源）
- 个人经验总结
- 对已有内容的改进、补充与勘误

**不收录、不接受、不传播：**

- 试卷原件、历年试卷、考试真题、未授权试题库/泄题资料
- 课程考试内容及答案
- 老师课件原件、幻灯片、解答手册
- 可直接照抄提交的作业/实验报告原件
- 教材电子版、教材扫描件
- 付费课件、商业教辅扫描件
- 公众号关注、转发、付费入群等引流材料
- 付费资料包、倒卖资料和打包售卖资料
- 任何违反学校规定或侵犯版权的材料

发现违规内容请通过Issue反馈。模拟题需注明题目来源和答案来源。

## 内容组织

仓库采用「内容→贡献者」组织：先按课程或主题归类，再按贡献者GitHub用户名建子目录。便于按课程查找，避免同名笔记冲突，并保留贡献归属。

示例：

```text
课程/数据结构/<github-username>/
课程/操作系统/<github-username>/
经验/期末复习/<github-username>/
```

组织原则：

1. 用户名使用GitHub登录名。已有目录则沿用，不另建。
2. 用户名目录内可自行组织文件，不强制层级。
3. 不同贡献者的同名文件因路径不同不会冲突。
4. 模拟题属于个人资料，放在课程或主题目录下的用户名目录，不单独建顶层题库。
5. 多人共同完善同一主题时，由主要贡献者目录维护，其他人通过Pull Request补充并注明合作者。
6. 无课程归属的内容放在`经验/`下，再按用户名组织。
7. 文件名体现内容类型和主题，避免“新建文档”“最终版”。
8. Markdown（`.md`）优先。PDF仅用于不便转换为文本的材料，单个文件尽量不超过10 MB。

### 文件命名规范

1. 课程资料：`课程名_内容类型_主题_年份.ext`
2. 复习提纲：`课程名_复习提纲_主题.ext`
3. 模拟题：`课程名_模拟题_主题_来源.ext`
4. 避免“新建文档”“最终版”“副本”等模糊名称
5. 同一课程内命名风格保持一致

### 大文件规则

1. 单个文件不超过10 MB时，优先直接上传
2. 10-100 MB的文件，先转成更小的格式或拆分，不要直接传原件
   - PDF：优先转为Markdown（公式用LaTeX，图片单独存放）；确需保留PDF时，删除大图或降低清晰度
   - 图片：单独压缩（降低分辨率、转JPEG/WebP等），不要把整个目录打成压缩包上传
   - 长文档：按章节拆成多个Markdown文件
3. 超过100 MB的文件，不直接提交，改为在课程README中贴网盘链接
4. 网盘链接需注明提取方式、文件大小和失效风险
5. 二进制文件只在必要时上传，避免重复和冗余

## 使用方式

1. 按课程或主题浏览，进入贡献者目录查看笔记、复习提纲、练习题和模拟题
2. 用仓库内搜索按课程名、用户名或关键词查找
3. 问题通过Issue反馈
4. 补充内容通过Pull Request提交
5. 不会Pull Request可用Issue代传

## 贡献方式

贡献者无需会写代码或本地部署。推荐网页端或GitHub Desktop，批量整理可用本地Git，不会上传可用Issue代传。

### 零基础最短路径

适合只会用浏览器的同学。不用安装Git，也不用命令行。

1. 点[Fork仓库](https://github.com/jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub/fork)创建你的副本
2. 在副本里进入目标目录，点击**Add file**→**Upload files**上传文件；目标目录不存在时，在上传时把路径写进文件名（如`目录名/文件名`）即可新建，规则见「内容组织」
3. 填一句提交说明，例如`新增：数据结构笔记`
4. 点**Commit changes**
5. 点**Contribute**→**Open pull request**
6. 按「Pull Request填写说明」填写课程、文件名和内容类型，提交

卡住时提Issue，写“我想上传什么，卡在哪一步”，维护者会帮你。

### 贡献前确认

- [ ] 内容属于原创笔记、个人整理、经验总结或模拟题
- [ ] 不包含试卷原件、老师课件、教材扫描件、考试内容及答案
- [ ] 引用外部资料时标明来源；如有公开链接，一并附上
- [ ] 如使用AI收集、处理或编写资料，已在说明用的Markdown文件中注明AI使用情况
- [ ] 文件路径包含你的GitHub用户名目录；同一课程或主题下已有目录则沿用
- [ ] 文件命名清晰，放入合适位置
- [ ] 未与仓库已有内容重复；补充已有内容时在原文件上修改
- [ ] 已隐去姓名、学号、头像等个人信息
- [ ] 不收录可直接照抄的作业/实验报告原件
- [ ] 不包含公众号引流、付费入群、倒卖资料或打包售卖资料
- [ ] 模拟题已注明题目来源和答案来源
- [ ] 提交内容按CC BY-NC-SA 4.0许可发布
- [ ] 已阅读并同意学术诚信声明

### 方式一：网页端提交详细步骤

适合新增、修改、上传文件，无需Git基础。

1. 打开仓库页面，点击**Fork**创建副本。
2. 在你的Fork中进入目标目录，点击**Add file**→**Create new file**或**Upload files**。
3. 按「内容组织」与「文件命名规范」命名文件，填写内容或上传文件。
4. 填写提交信息，例如`新增：数据结构复习提纲`。
5. 点击**Commit changes**。
6. 回到Fork页面，点击**Contribute**→**Open pull request**。
7. 按「Pull Request填写说明」提交审核。
8. 如需修改，继续在Fork中编辑并推送，Pull Request会自动更新。

### 方式二：GitHub Desktop提交（图形界面）

适合不熟悉命令行，但需在本地编辑Markdown的贡献者。

1. 安装并登录GitHub Desktop。
2. 添加仓库：
   - 已克隆：`File`→`Add Local Repository`，选择仓库目录。
   - 未克隆：`File`→`Clone repository`，选择自己的Fork（`<你的用户名>/jnu-cs2026-reviewhub`）或粘贴自己的Fork地址；仓库所有者可直接选择`jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub`。
3. 在本地编辑文件，GitHub Desktop左侧会列出变更。
4. 在`Summary`填写提交说明，`Description`可补充细节。
5. 点击`Commit to main`。
6. 点击右上角`Push origin`推送。
7. 推送后：仓库所有者改动直接进入`main`；其他贡献者在Fork页面点击`Create Pull Request`提交审核。

### 方式三：本地Git提交（可选）

适合批量整理或用本地工具处理文件。其他贡献者请先Fork仓库，再克隆自己的Fork；仅仓库所有者可直接克隆主仓库并推送到`main`。

```bash
git clone https://github.com/<你的用户名>/jnu-cs2026-reviewhub.git
cd jnu-cs2026-reviewhub
git checkout -b add-your-topic
# 添加或修改文件
git add <文件>
git commit -m "新增：数据结构复习提纲"
git push origin add-your-topic
```

推送后，在自己的Fork页面打开Pull Request。

### 方式四：Issue代传

适合不方便Fork或上传文件的同学。

1. 打开[资料投稿Issue](https://github.com/jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub/issues/new?template=contribute.md)
2. 按模板填写课程、内容类型、来源、是否原创等信息
3. 上传文件或贴出网盘链接和提取方式
4. 维护者检查后代为提交
5. 审核结果会在Issue中回复

### Fork同步说明

Fork落后主分支时：

1. 熟悉Git：执行以下命令同步主分支，同步后再新建分支，避免把旧历史带入Pull Request（已添加过`upstream`时跳过第一行）
2. 不熟悉Git：先备份自己的文件；仅当Fork中没有需要保留的提交时，才删除旧Fork后重新Fork（会丢失未合并的改动）

```bash
git remote add upstream https://github.com/jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub.git
git fetch upstream
git checkout main
git pull --rebase upstream main
git push origin main
```

### Pull Request填写说明

提交时写清楚：

1. 课程或主题
2. 你的GitHub用户名/所在目录
3. 内容类型：笔记/复习提纲/经验总结/模拟题/自测题/勘误或其他
4. 是否为原创或个人整理
5. 是否确认不含试卷、课件原件、教材扫描件、考试内容及答案
6. 引用外部资料时列出来源；模拟题需注明题目来源和答案来源
7. AI使用情况：如使用AI收集、处理或编写资料，请注明使用范围
8. 变更摘要

### 提交标题规范

1. 新增资料：`新增：课程名 内容类型`
2. 补充资料：`补充：课程名 主题`
3. 修正资料：`修正：课程名 问题`
4. 删除或移动：`删除：课程名 文件名`或`移动：课程名 文件名`
5. 一次提交只做一件事

示例：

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

1. 维护者检查内容范围、目录路径、文件命名、来源标注、AI使用情况标注、隐私处理、学术诚信声明、商业引流、重复文件和PR说明。
2. 符合要求则合并，否则留言说明原因。
3. 合并后按CC BY-NC-SA 4.0发布。

## 想成为维护者？

项目规模扩大后，仓库所有者难以承担所有维护工作。
欢迎持续贡献、熟悉内容边界并愿意参与审核的同学成为维护者。

### 维护者职责

- 审核Pull Request，确认内容范围、目录路径、文件命名、来源标注、AI使用情况标注、隐私处理和学术诚信声明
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

感谢所有贡献者。头像墙按GitHub提交记录自动生成，Pull Request合并后会自动出现，随新贡献自动更新。

[![贡献者](https://contrib.rocks/image?repo=jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub)](https://github.com/jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub/graphs/contributors)

如需展示真实姓名或项目角色，可在个人GitHub资料中补充，或通过Issue告知维护者。

## 课程级README模板

每门课程目录建议放一个README.md。单独下载目录时也能看到来源和免责声明。模板见 [templates/course-readme-template.md](templates/course-readme-template.md)，填写时请一并注明AI使用情况（如有）。

在线习题集网站可参考 [templates/习题集网站框架/](templates/习题集网站框架/README.md)，复制到课程目录后按说明替换配置与题库。

## 免责声明

本项目为学生自发维护的非官方仓库，不使用校徽或官方标识，不代表暨南大学或相关课程教师立场。

贡献者应确保提交内容符合学校规定、平台条款和版权要求。提交内容应隐去姓名、学号、头像等个人信息。作业/实验报告原件不作为可照抄材料收录。模拟题仅供自测，不代表官方考试范围。本项目不接受公众号关注、转发、付费入群等商业引流，也不接受付费资料包和倒卖资料。

若任何内容涉嫌侵权、泄露考试内容或违反学校规定，请通过Issue联系我们，维护者核实后将尽快删除。

## 学术诚信

本仓库资料仅供学习参考，不构成作业、实验报告、课程论文或考试作答的替代方案。

1. 不得直接复制他人作业、实验报告、课程论文或考试答案提交
2. 不得将仓库内容用于作弊、抄袭或其他学术不端行为
3. 引用他人资料时应标明来源，并按课程要求独立完成任务
4. 因直接抄袭或不当使用造成的学术不端后果由使用者自行承担

如有疑问，请先通过Issue讨论，再决定是否提交。

## 侵权处理

若你认为仓库中某些内容侵犯权益，请通过[侵权下架Issue](https://github.com/jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub/issues/new?template=takedown.md)提交，或在普通Issue中写明：

1. 你的姓名或名称
2. 联系方式
3. 涉嫌侵权作品名称
4. 作品在仓库中的路径或链接
5. 初步权利证明
6. 需要处理的方式

维护者核实后尽快处理。GitHub平台侧也提供DMCA下架通道。

## 许可证

本仓库中由贡献者原创的文字内容采用CC BY-NC-SA 4.0许可。该许可的核心是：

1. 署名：使用或改编时标明作者和来源
2. 非商业性使用：不得用于商业目的
3. 相同方式共享：改编作品需按相同许可发布

第三方材料、教师课件、试题、教材和平台内容版权归原权利人，不在本仓库许可范围内。

| 项目 | 内容 |
|---|---|
| SPDX标识符 | `CC-BY-NC-SA-4.0` |
| 权威许可证正文 | [LICENSE](LICENSE) |
| 简体中文参考文本 | [LICENSE.zh-CN.md](LICENSE.zh-CN.md) |
| 许可证网址 | https://creativecommons.org/licenses/by-nc-sa/4.0/ |

`LICENSE`英文文本为权威版本，简体中文仅供参考。如某部分内容（如脚本或工具代码）需要采用其他许可方式，再另行标注。

## 相关项目

本项目不替代以下项目，而是在已有实践基础上，面向暨南大学计科/软工复习场景的补充型共享库：只收原创或个人整理的文字资料，不收试卷、课件、教材扫描件等原件，内容边界更明确。以下链接仅作参考，与本仓库无隶属或合作关系。

暨南大学相关：

- [H3Art-q/JNU-IS-CST-Courses](https://github.com/H3Art-q/JNU-IS-CST-Courses)
- [peanutzhen/JnuCS](https://github.com/peanutzhen/JnuCS)
- [LUOYILUOYILUO/JNU_EIST](https://github.com/LUOYILUOYILUO/JNU_EIST)
- [Eajack/JNU_EIST](https://github.com/Eajack/JNU_EIST)
- [Blossom0913/JNU_AI_Project](https://github.com/Blossom0913/JNU_AI_Project)
- [Charles-Ziang/JNU-CPP-Review](https://github.com/Charles-Ziang/JNU-CPP-Review)
- [zhanjuex/JNU_848](https://github.com/zhanjuex/JNU_848)
- [yuanduobin/university-sources](https://github.com/yuanduobin/university-sources)

其他高校（参考其组织方式）：

- [QSCTech/zju-icicles](https://github.com/QSCTech/zju-icicles)
- [lib-pku/libpku](https://github.com/lib-pku/libpku)
- [PKUanonym/REKCARC-TSC-UHT](https://github.com/PKUanonym/REKCARC-TSC-UHT)
- [USTC-Resource/USTC-Course](https://github.com/USTC-Resource/USTC-Course)
- [idealclover/NJU-Review-Materials](https://github.com/idealclover/NJU-Review-Materials)
- [c-hj/SJTU-Courses](https://github.com/c-hj/SJTU-Courses)
- [SEU-Share/SEU-Share](https://github.com/SEU-Share/SEU-Share)
- [ZZU-Share/ZZU-Courses](https://github.com/ZZU-Share/ZZU-Courses)
- [xjtu-share/xjtu-share](https://github.com/xjtu-share/xjtu-share)
- [openwhu/OpenWHU](https://github.com/openwhu/OpenWHU)
- [bjut-swift/BJUT-Helper](https://github.com/bjut-swift/BJUT-Helper)
- [CQUT-OpenProject/Archive-Program](https://github.com/CQUT-OpenProject/Archive-Program)
