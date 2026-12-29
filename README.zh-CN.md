# Orrery Smoked Prism

[English](./README.md) · **简体中文** · [30 秒安装 ↓](#install)

> **给深夜写字的 Obsidian 换一张护眼的烟熏暗玻璃书桌，每次新建标签页直接接着昨晚的草稿写，想拉远看时还有纯本地星图与零泄密分享卡。每个模块都能独立开关——不覆盖原主题、不装 Style Settings、零数据上云。**

[![GitHub Release](https://img.shields.io/github/v/release/air-yan/orrery-smoked-prism?color=6366F1&label=Release)](https://github.com/air-yan/orrery-smoked-prism/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/air-yan/orrery-smoked-prism/total?color=0EA5E9&label=Downloads)](https://github.com/air-yan/orrery-smoked-prism/releases)
[![Obsidian Desktop & Mobile](https://img.shields.io/badge/Obsidian-Desktop%20%26%20Mobile%201.8.7%2B-7C3AED.svg)](https://obsidian.md)
[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](./LICENSE)

![Orrery Smoked Prism — 黑曜石深色主界面](./assets/preview-dark.png)

## 为什么要做这个插件

前阵子在编程软件里迷上一套 4,500+ Star 的神仙皮肤 `Obsidian Prism`（[`RMvdesi/obsidian-prism`](https://github.com/RMvdesi/obsidian-prism)），兴冲冲切回 Obsidian 翻遍商店，结果根本搜不到。原来人家名字里的「Obsidian」指的是黑曜石矿石，跟笔记软件压根没关系。

既然没有，干脆自己动手给 Obsidian 做了一套，作为给朋友团队 **Orrery** 生态顺手共建的独立开源联名插件：调成夜里十一点关大灯也能舒服写字的烟熏质感，并把平时自己最离不开的几件纯本地小工具也带了进来——能接住昨晚草稿的新标签页书桌、5 秒看清近况的看板，还有一张能俯瞰全库脉络的星图。你可以全开，也可以只留那层安静的玻璃皮肤。

---

## 一、给眼睛一个安静的书桌（不折腾主题，一关秒还原）

晚上十一点关掉大灯写字，纯黑刺眼，纯灰又死气沉沉像在加班。Smoked Prism 在不改动默认主题的前提下，为 Obsidian 披上一层带柔和微光的烟熏暗玻璃；白天切回浅色，立刻变成清透的日光水晶。

| 1.5px 光标追踪彩虹细边（实录动图） | Daylight Crystal 浅色水晶模式 |
| :---: | :---: |
| ![Orrery Smoked Prism — 1.5px 光标棱镜扫光实录](./assets/demo-prism-rim.gif) | ![Orrery Smoked Prism — 浅色模式预览](./assets/preview-light.png) |

- **冷暖深浅四套材质**：夜间提供 **烟熏黑曜石** 与 **暖炭黑**，白天自动切换 **日光水晶** 与 **暖雪花石**，搭配 5 种强调色调（棱镜光谱 / 钴蓝 / 鸢尾紫 / 暖珀金 / 极简单色）。
- **像铅笔尖一样细的棱镜微光**：按 `Ctrl/Cmd + P` 呼出命令面板或划过菜单、Callout 与卡片时，一道 `1.5px` 彩虹细边会贴着光标柔和折射。手机端保留底部纯 CSS 极光，并为卡片加上斜角玻璃反光与落指光斑。
- **边调边看的实时预览设置台**：打开 **设置 → Orrery Smoked Prism**，卡片顶部自带迷你实时工作区舞台，切换材质、极光强度、圆角或粗斜体颜色都能当场看到效果，不用反复关弹窗猜变化。
- **告别换主题内耗与样式打架**：它本质是插件而非主题。保持 Obsidian 默认外观即可生效；切换去其他社区主题时，光学皮肤会自动退让，只保留书桌与看板视图。哪天想素颜了，关掉开关 1 秒还原。

---

## 二、星轨书桌：每次新建标签页，直接接着写

新建标签页不该是一面催你回忆「刚才想干嘛」的冷白墙。按下 `Ctrl/Cmd + T`，**星轨书桌**会按早晚时段轻声问候，把昨晚没写完的草稿和一篇差点被遗忘的老笔记顺手摆在你手边。

![星轨书桌 — 最近草稿、往年今日重逢与 28 周写作日历](./assets/preview-astral-desk.png)

- **随早晚轻声问候，顺手就能开写**：问候语随清晨、午后、夜晚与深夜自然切换，一旁安静放着连续写作天数与笔记总数；中间直接留好快速搜索框（`Ctrl/Cmd + O`）、**新建笔记** 与智能 **今日日记** 按钮（自动兼容官方日记与 Periodic Notes）。
- **左边接着写草稿，右边重逢旧笔记**：左侧摆出 **最近 3 篇真正在写的草稿**（自动跳过 0 字空笔记）；右侧每天挑出一张 **重逢旧笔记**，优先翻出 **「去年今日 / N 年前今日」** 写下的文字与沉淀已久的长文并摘出干净段落，点一下 **换一张** 就能撞见新灵感。
- **半年写作节律与底部捷径**：下方铺开 **28 周写作热力日历**（手机端自动收为 16 周），顺带看一眼本周字数、已建链、总字数与近 7 天新增；从底部按钮点一下，就能去 **打开看板**、**知识星盘** 或 **导出明信片**。
- **想留回默认空白页？随时能关**：桌面端与手机端都能用。如果你更喜欢极简空白页，在 **设置 → Orrery Smoked Prism → 新标签页首页** 里随时切回 **仅显示看板快捷按钮** 或 Obsidian **保持默认空白页**。

---

## 三、打开前 5 秒的 Good Start 星轨看板（不是考核 KPI 的报表）

笔记写到几百上千篇后，每次打开软件容易像对着黑箱发呆。**Orrery 知识库看板**不给你制造输出焦虑，只帮你花 5 秒看清思维版图，然后直接接着昨晚那句话往下写。

![Orrery 知识库看板 — 365 天热力图切换与棱镜卡片扫光实录](./assets/demo-dashboard-motion.gif)

| 烟熏黑曜石 · 知识轨道与总览看板 | 暖炭琥珀 · 健康度体检与标签四象限 |
| :---: | :---: |
| ![Orrery Vault Dashboard — 总览页面](./assets/preview-dashboard-overview.png) | ![Orrery Vault Dashboard — 健康度页面](./assets/preview-dashboard-health.png) |
| **鸢尾紫深色 · 连续写作与七日节律雷达** | **日光水晶浅色 · 近 30 日产出趋势** |
| ![Orrery Vault Dashboard — 写作节奏页面](./assets/preview-dashboard-writing.png) | ![Orrery Vault Dashboard — 浅色模式预览](./assets/preview-dashboard-daylight.png) |

- **今日知识轨道 + 一键「继续写作」**：核心文件夹化作发光行星绕中心运转，点哪颗就能聚焦筛选哪个目录，支持 `30天 / 90天 / 1年 / 全部` 丝滑联动；点一下 **继续写作**，直接跳回昨晚没写完的草稿。
- **换电脑或网盘同步弄乱日期？帮你挖回真实时间线**：全库迁移或 iCloud / OneDrive 批量同步后，几百篇笔记的修改时间全变成同一天？看板会自动读取 YAML 属性（`created` / `updated` / `date`）与文件名日期前缀，过滤批量同步尖峰，还原你真实的日常写作热力图。
- **温柔的知识库体检**：一眼揪出断链、角落里吃灰的孤立笔记，以及高频但很久没更新的老标签，点一下直接打开整理。
- **拔掉网线也能秒开**：全部计算 100% 在本地完成，哪怕是几千篇 Markdown 的主力库也能秒出结果，零数据上云、零账号登录、零外部重型图表库。

---

## 四、知识星盘：一张星图看清全库脉络（桌面端）

单篇笔记只留住了某天晚上的一个念头，拉远成一张星图，才能看清这一整年攒下的想法是怎么彼此牵连的。先从高空俯瞰整座知识库，再点进任意主题局部看清笔记之间的来龙去脉，找准那篇直接打开。

![知识星盘 — 轨道星图俯瞰、三档光学视角与主题双链下潜实录](./assets/demo-astrolabe-voyage.gif)

![知识星盘 — 真实笔记库的主题双链网络（青入 · 金出方向连线与一键打开笔记）](./assets/preview-astrolabe-voyage.png)

- **不用先按特定方法改目录，拿现有的库就能直接看**：完全不需要为了看图先把文件夹重排一遍。星盘会自动识别你现有的项目、常驻主题与常青笔记、剪藏资料、日常闪念和归档目录并分层排开；打开 **轨道配置**，随时能把任意一环指向你自己的文件夹、改个顺眼的名字，或者把用不上的环直接藏起来。
- **点进任意主题，看清谁引用了谁**：点击 **进入**（或双击任意主题星团）就能钻进这一片的局部双链网。**青入 · 金出** 的双色连线一眼分清「谁提到了它、它又连向了谁」；点中任意一颗星，右侧直接列出上下游邻居笔记，点一下 **打开笔记** 就能接着改。
- **三种光学视角，顺手找出断链与孤岛**：在底部随时切换 **星盘**（主题分布）、**生机**（哪些笔记最近常写、哪些在安静休眠）与 **流向**（零散剪藏是怎么一步步长成常青笔记与项目的）；拖动 **散落 ↔ 星盘** 滑块，还能单独点亮 **零连接孤岛**、**含断裂死链**、**跨目录重名** 与 **待归类笔记**。
- **自带 3,000 篇示例星海对照（桌面端专属）**：想看看一座高连接度的成熟笔记库长什么样？在顶部切到 **整理后示例 (3,000)** 就能自由逛一圈，还能和自己当前的建链率并排比对。高密度星图专为桌面端大屏打造；手机端保持轻快，只留星轨书桌与看板。

---

## 五、脱敏星盘明信片与知识库体检处方单

想在年底或写满一千篇时留一张第二大脑纪念卡，又怕截图不小心露出一行私密日记标题或客户目录名？内置明信片工坊全程在本地离线绘制高清 PNG，打开那一刻默认就是最高隐私脱敏。

![脱敏星盘明信片与体检处方单工坊 — 隐私档位、装裱版式与深浅纸感实时切换](./assets/demo-postcard-studio.gif)

| 导出的 `16:9` 星盘明信片原图 · 黑曜石（结构脱敏） | 导出的 `3:4` 体检处方单原图 · 日光水晶（纯星海脱敏） |
| :---: | :---: |
| ![导出的脱敏星盘明信片 — 黑曜石深空天文台](./assets/preview-postcard-studio.png) | ![导出的知识库体检处方单 — 日光水晶纸感](./assets/preview-health-receipt.png) |

- **默认「纯星海」脱敏，绝不漏出半个私密标题**：一打开就是 **完全隐私（纯星海）** 档位，自动抹去库名、文件夹名和所有笔记标题，只留下星轨疏密与写作节律；需要展示结构时可切到匿名 **领域 A / B / C** 的 **结构脱敏**，或公开演示用的 **原貌展示**（依然绝不显示单篇笔记标题）。
- **深浅四种纸感，横屏壁纸与竖版藏书票都能印**：可以把星图或年度写作热力图装裱成 `16:9` 宽屏桌面壁纸、`1:1` 方形社交卡片或 `3:4` 竖版画廊藏品——夜间有 **黑曜石** 与 **暖炭琥珀** 暗底，白天有 **日光水晶** 与 **暖雪花石** 纸感，底部还能写上一句自己的落款题注。
- **一张会给你起绰号的知识库体检处方单**：切到 `3:4` **体检处方单**，除了 `0–100` 健康度表盘与同步日期纠偏徽章，它还会根据你的建链与囤积习惯评出 **8 种双语写作者人格**（比如「双链永动机」「深夜闪念收藏家」或「赛博仓鼠症」），再附上 **2 条不催命的本地整理小处方**。
- **一键复制或存高清图，角落铭牌随手可关**：点 **复制图片到剪贴板** 就能直接粘贴分享，点 **保存高清 PNG** 即可存盘（桌面端直接下载，手机端自动存入当前库）；取消勾选 **显示极淡 Orrery 铭牌**，导出的就是一张干干净净的无字署名原图。

---

<a id="install"></a>

## 30 秒安装上手

### 方式一：Obsidian 官方社区插件市场（推荐）

1. 打开 **设置 → 第三方插件**（首次使用先点「开启社区插件 / 关闭受限模式」），点击 **浏览**。
2. 搜索 **Orrery Smoked Prism**，点击 **安装** 并 **启用**。
3. Obsidian 外观主题保持系统自带的 **默认（Default）** 即可。
4. 按 **`Ctrl/Cmd + T`** 新建一个标签页——**星轨书桌**已经替你铺好，底部一键就能打开**星轨看板**、**知识星盘**（桌面端）与**明信片工坊**；想调配色与微光，去 **设置 → Orrery Smoked Prism** 边调边看即可。

完整支持 **Windows、macOS、Linux、iOS 与 Android**（需 `Obsidian 1.8.7+`）。

<details>
<summary>备选方式：通过 BRAT 安装（体验抢先版）</summary>

1. 在 Obsidian 社区插件市场安装并启用 **BRAT**。
2. 打开 **设置 → BRAT → Add Beta Plugin**，粘贴仓库地址 `https://github.com/air-yan/orrery-smoked-prism`。
3. 在 **设置 → 第三方插件** 中启用 **Orrery Smoked Prism**。

</details>

---

## 交流与反馈

- **遇到问题或提建议**：欢迎到 [**GitHub Issues**](https://github.com/air-yan/orrery-smoked-prism/issues) 提交，附上 Obsidian 版本、插件版本、当前主题与截图，排查定位最快。
- **加入「Orrery × Obsidian 知识库交流群」**：业余维护精力有限，插件反馈、看板许愿、知识库防烂体检清单与伴侣小工具内测统一借用朋友团队的 Orrery 官方交流群。点击访问 [**www.orrery-ai.com/group**](https://www.orrery-ai.com/group) 或直接扫码加入：

  <a href="https://www.orrery-ai.com/group"><img src="https://www.orrery-ai.com/group-qr.png" alt="Orrery × Obsidian 知识库交流群二维码" width="180" /></a>

  *由主理人 CC 负责日常接待，扫码若显示合作运营主体请放心加入。*

---

## 真实工作流与第三方插件兼容

- **克制的按钮样式隔离**：按钮样式仅作用于 Obsidian 原生设置项、弹窗与插件列表，不污染 **Excalidraw** 调色板/工具栏、**Calendar** 日历格子与其他第三方插件图标。
- **第三方主题安全退让**：使用 Baseline、Minimal 等社区主题时，全局光学皮肤会自动退让，完整保留主题原生的 Callout 排版与弹出设置窗窗口控制按钮（`- □ ×`），同时仪表盘、知识星盘、明信片与星轨书桌照常可用；如需烟熏光学皮肤，将 Obsidian 主题切回 **默认（Default）** 即可。
- **高频插件视觉协调**：内置 **Notebook Navigator**、**Vertical Tabs**、**Quiet Outline**、**Dataview** 表格与 **Task Progress Bar** 的视觉融合规则。
- **内置粗体与斜体配色**：默认跟随正文不上色，直接在设置页使用 Obsidian 官方原生下拉框与取色器按需配色，无需额外安装 Style Settings。
- **在设置搜索框里敲关键词直达开关**：在 `Obsidian 1.13+` 顶部的全局设置搜索框里直接搜「极光」「新标签页」「星盘」或「纯净单机」就能跳到对应开关；同时细致适配了 `Obsidian 1.16+` 的独立弹出设置窗与浅色模式提示条对比度（向下兼容至 `Obsidian 1.8.7+`）。

---

## 独立开源与 Orrery 生态联名

**Orrery Smoked Prism** 是由 `air-yan` 独立维护、与朋友团队 [**Orrery**](https://www.orrery-ai.com/?ref=smoked-prism)（本地优先 Markdown AI 桌面端工作台）生态联名共建的开源插件。在 Obsidian 内，它始终保持 **100% 免费、纯本地离线、基于 `GPL-3.0` 开源**，无账号登录、无付费墙、无任何运行时联网请求。

- 偏好完全静默的纯本地环境？可在 **设置 → Orrery Smoked Prism** 开启 **纯净单机模式**，一键隐藏看板、示例星海与设置页脚中的全部外部静态链接（含 Orrery Desktop 与交流群入口）。
- 想了解同一份本地 Markdown 文件夹上的本地 AI 整理工具，或加入中文交流群一起交流，可访问 **[www.orrery-ai.com](https://www.orrery-ai.com/?ref=smoked-prism)** 或 **[www.orrery-ai.com/group](https://www.orrery-ai.com/group)**。

---

## 隐私、透明披露与致谢

- **100% 纯本地离线运行**：所有统计、图表、知识星盘、脱敏明信片、体检处方单与光学效果完全依托 Obsidian 本地 Vault 与 MetadataCache 接口完成。
- **零遥测、零运行时联网、公开源码自动构建**：不含任何统计埋点、账号登录、更新弹窗或付费墙；插件运行时不内置也不远程拉取任何二维码图片。每次发版均在 CI 中由公开源码自动构建，通过 Obsidian 官方插件规范与浏览器兼容性检查，并附带可公开核验的构建溯源记录。
- **透明静态链接与可控水印**：指向 [**Orrery Desktop**](https://www.orrery-ai.com/?ref=smoked-prism) 与交流群门牌页（[**`https://www.orrery-ai.com/group`**](https://www.orrery-ai.com/group)，仅出现在设置页脚与看板「健康度」页底部）的均为纯静态浏览器外链，不携带任何知识库指标或标识、零后台网络请求，并支持通过「纯净单机模式」一键隐藏；明信片与体检处方单导出水印默认极淡，取消勾选后导出图完全不含品牌字样。
- **致敬与开源协议**：视觉灵感源自 [**`RMvdesi/obsidian-prism`**](https://github.com/RMvdesi/obsidian-prism) 及其上游 [**`0DNANCY/agy-claude-style`**](https://github.com/0DNANCY/agy-claude-style)（均为 Antigravity 桌面端主题，非 Obsidian 插件）。本项目采用 **GNU GPL v3.0** 协议开源，完整声明见 [`LICENSE`](./LICENSE) 与 [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)。
