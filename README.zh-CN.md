# Orrery Smoked Prism

[English](./README.md) · **简体中文**

> **不覆盖你原来的主题，零 Style Settings 依赖。给 Obsidian 装上一层耐看的烟熏极光，顺手送你一座打开前 5 秒就能接住思绪的纯本地星轨看板。**

[![GitHub Release](https://img.shields.io/github/v/release/air-yan/orrery-smoked-prism?color=6366F1&label=Release)](https://github.com/air-yan/orrery-smoked-prism/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/air-yan/orrery-smoked-prism/total?color=0EA5E9&label=Downloads)](https://github.com/air-yan/orrery-smoked-prism/releases)
[![Obsidian Desktop & Mobile](https://img.shields.io/badge/Obsidian-Desktop%20%26%20Mobile%201.8.7%2B-7C3AED.svg)](https://obsidian.md)
[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](./LICENSE)

![Orrery Smoked Prism — 黑曜石深色主界面](./assets/preview-dark.png)

## 为什么要做这个插件

前阵子在编程软件里迷上一套 4500+ Star 的神仙皮肤 `Obsidian Prism`（[`RMvdesi/obsidian-prism`](https://github.com/RMvdesi/obsidian-prism)），兴冲冲切回 Obsidian 翻遍商店，结果根本搜不到。原来人家名字里的「Obsidian」指的是黑曜石矿石，跟笔记软件压根没关系。

既然没有，我们干脆自己给 Obsidian 搓了一套，调成深夜关大灯也能舒服写字的烟熏质感，并把我们在 **Orrery Desktop** 里打磨的纯本地知识轨道看板、轻星盘与脱敏明信片/体检处方单也一并开源带进了 Obsidian。

---

## 一、给眼睛一个安静的书桌（不折腾主题，一关秒还原）

晚上十一点关掉大灯写字，纯黑刺眼，纯灰又死气沉沉像在加班。Smoked Prism 在不改动默认主题的前提下，为 Obsidian 披上一层带柔和微光的烟熏暗玻璃；白天切回浅色，立刻变成清透的日光水晶。

| 1.5px 光标追踪彩虹细边（实录动图） | Daylight Crystal 浅色水晶模式 |
| :---: | :---: |
| ![Orrery Smoked Prism — 1.5px 光标棱镜扫光实录](./assets/demo-prism-rim.gif) | ![Orrery Smoked Prism — 浅色模式预览](./assets/preview-light.png) |

- **冷暖深浅四套材质**：夜间提供 **烟熏黑曜石** 与 **暖炭黑**，白天自动切换 **日光水晶** 与 **暖雪花石**，搭配 5 种强调色调（棱镜光谱 / 钴蓝 / 鸢尾紫 / 暖珀金 / 极简单色）。
- **像铅笔尖一样细的棱镜微光**：按 `Ctrl/Cmd + P` 呼出命令面板或划过菜单、Callout 与看板卡片时，一道 `1.5px` 彩虹细边会贴着光标柔和折射。手机端保留底部纯 CSS 极光，并为卡片加上斜角玻璃反光与落指光斑。
- **边调边看的实时预览设置台**：打开 **设置 → Orrery Smoked Prism**，卡片顶部自带迷你实时工作区舞台，切换材质、极光强度、圆角或粗斜体颜色都能当场看到效果，不用反复关弹窗猜变化。
- **告别换主题内耗与样式打架**：它本质是插件而非主题。保持 Obsidian 默认外观即可生效；切换去其他社区主题时，光学皮肤会自动退让，只保留数据看板。哪天想素颜了，关掉开关 1 秒还原。

---

## 二、打开前 5 秒的 Good Start 星轨看板（不是考核 KPI 的报表）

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

<a id="install"></a>

## 30 秒安装上手

### 方式一：Obsidian 官方社区插件市场（推荐）

1. 打开 **设置 → 第三方插件**（首次使用先点「开启社区插件 / 关闭受限模式」），点击 **浏览**。
2. 搜索 **Orrery Smoked Prism**，点击 **安装** 并 **启用**。
3. Obsidian 外观主题保持系统自带的 **默认（Default）** 即可。
4. 点击左侧栏仪表盘图标（或按 `Ctrl/Cmd + P` 执行 `Orrery Dashboard`）即可打开星轨看板；所有配色与光效均可在 **设置 → Orrery Smoked Prism** 实时调节（界面语言自动跟随 Obsidian 中英文）。

完整支持 **Windows、macOS、Linux、iOS 与 Android**（需 `Obsidian 1.8.7+`）。

<details>
<summary>备选方式：通过 BRAT 安装（体验测试版）</summary>

1. 在 Obsidian 社区插件市场安装并启用 **BRAT**。
2. 打开 **设置 → BRAT → Add Beta Plugin**，粘贴仓库地址 `https://github.com/air-yan/orrery-smoked-prism`。
3. 在 **设置 → 第三方插件** 中启用 **Orrery Smoked Prism**。

</details>

---

## 交流与反馈

- **遇到问题**：到 [GitHub Issues](https://github.com/air-yan/orrery-smoked-prism/issues) 提一下，带上 Obsidian 版本、插件版本和一张截图，会更快定位。
- **想聊两句**：皮肤配色想怎么调、看板下一版加什么、Obsidian 知识库怎么整理，都在公众号「子时说」回复 **prism**，加我微信进共创群。被采纳的许愿，会在更新日志里点名致谢。

---

## 真实工作流与第三方插件兼容

- **克制的按钮样式隔离**：按钮样式仅作用于 Obsidian 原生设置项、弹窗与插件列表，不污染 **Excalidraw** 调色板/工具栏、**Calendar** 日历格子与其他第三方插件图标。
- **高频插件视觉协调**：内置 **Notebook Navigator**、**Vertical Tabs**、**Quiet Outline**、**Dataview** 表格与 **Task Progress Bar** 的视觉融合规则。
- **内置粗体与斜体配色**：默认跟随正文不上色，直接在设置页使用 Obsidian 官方原生下拉框与取色器按需配色，无需额外安装 Style Settings。

---

## 由 Orrery 团队开源献礼

**Orrery Smoked Prism** 由桌面端第二大脑工具 [**Orrery Desktop**](https://www.orrery-ai.com/?ref=smoked-prism) 团队（air-yan）开发并开源献给 Obsidian 社区。在 Obsidian 内，它始终保持 **100% 免费、纯本地离线、基于 `GPL-3.0` 开源**，无账号登录、无付费墙、无任何联网请求。

- 偏好完全静默的纯本地环境？可在 **设置 → Orrery Smoked Prism** 开启 **纯净单机模式**，一键隐藏看板、示例星海与设置页脚中的全部 Orrery Desktop 静态介绍链接。
- 如果想在同一份本地 Markdown 文件夹上进一步体验本地 AI 资料蒸馏、多笔记综合整理与 3D 机械星盘，欢迎访问 **[www.orrery-ai.com](https://www.orrery-ai.com/?ref=smoked-prism)**。

---

## 隐私、透明披露与致谢

- **100% 纯本地离线运行**：所有统计、图表、脱敏星盘明信片、知识库体检处方单与光学效果完全依托 Obsidian 本地 Vault 与 MetadataCache 接口完成。
- **零遥测、零联网请求**：不含任何统计埋点、账号登录或付费墙；GitHub 官方 Release 由 CI 从源码构建并附带加密构建溯源签名（SLSA Provenance）。
- **透明静态链接与可控水印**：指向 [**Orrery Desktop**](https://www.orrery-ai.com/?ref=smoked-prism) 的静态介绍链接不携带任何知识库指标或标识，仅出现在本插件自身的仪表盘、示例星海与设置页，并支持通过「纯净单机模式」一键隐藏；明信片与体检处方单导出水印默认极淡，取消勾选后导出图完全不含品牌字样。
- **致敬与开源协议**：视觉灵感源自 [**`RMvdesi/obsidian-prism`**](https://github.com/RMvdesi/obsidian-prism) 及其上游 [**`0DNANCY/agy-claude-style`**](https://github.com/0DNANCY/agy-claude-style)（均为 Antigravity 桌面端主题，非 Obsidian 插件）。本项目采用 **GNU GPL v3.0** 协议开源，完整声明见 [`LICENSE`](./LICENSE) 与 [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)。
