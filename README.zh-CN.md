# Orrery Smoked Prism (`v0.3.1`)

[English](./README.md) · **简体中文**

> **黑曜石烟熏光学界面 × 交互式宇宙极光地平线 × 1.5px 光标棱镜扫光 × 内置 Orrery 今日知识轨道与第二大脑数据仪表盘 —— 单仓库一键启用的 Obsidian 光学视觉与知识库看板套件。**

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](./LICENSE)
[![Obsidian Desktop & Mobile](https://img.shields.io/badge/Obsidian-Desktop%20%26%20Mobile%201.8.7%2B-7C3AED.svg)](https://obsidian.md)
[![Orrery Desktop](https://img.shields.io/badge/Orrery%20AI-www.orrery--ai.com-F59E0B.svg)](https://www.orrery-ai.com/)
[![通过 BRAT 安装](https://img.shields.io/badge/Install-BRAT-0EA5E9.svg)](#install)

---

## 内置 Orrery 知识轨道与数据仪表盘

点击左侧栏 **仪表盘图标**、在命令面板执行 `Orrery Dashboard`（或 `Orrery Health`、`Orrery Writing`），或在新建空标签页点击 **Orrery Dashboard**，即可直接在烟熏玻璃与宇宙极光画布上查看纯本地知识轨道与三维数据看板：

| Smoked Obsidian 深色 · 知识轨道与总览看板 | Warm Charcoal 琥珀 · 健康度与四象限散点 |
| :---: | :---: |
| ![Orrery Vault Dashboard — 总览页面](./assets/preview-dashboard-overview.png) | ![Orrery Vault Dashboard — 健康度页面](./assets/preview-dashboard-health.png) |
| **Iris 靛紫深色 · 写作节奏与七日节律雷达** | **Daylight Crystal 浅色 · 近 30 日产出趋势** |
| ![Orrery Vault Dashboard — 写作节奏页面](./assets/preview-dashboard-writing.png) | ![Orrery Vault Dashboard — 浅色模式预览](./assets/preview-dashboard-daylight.png) |

- **今日知识轨道与实时脉冲**：将你的知识库核心文件夹映射为围绕 **Orrery** 官方徽标旋转的行星（点击任意文件夹行星即可联动过滤整个看板），搭配 **近 7 天活跃**、**双向连接**、**待整理节点** 与一键 **继续写作** 卡片。
- **时间轴真联动**：在 `近 30 天` / `近 90 天` / `近 1 年` / `全部` 之间切换时，趋势图横轴会自动按天（30 天）、按周（13 周）、按月（12–24 个月）动态重分桶，活动热力图也同步缩放（`35 天` / `91 天` / `365 天`）。
- **智能日期恢复与分位热力图**：在全库迁移或网盘批量同步后，自动从 YAML 前置属性（`created` / `updated` / `date`）与文件名日期前缀恢复真实创作时间，隔离批量同步造成的假性尖峰；支持工具栏 **活跃 / 创建** 口径切换，并采用 `p92` 分位热力图染色，让日常写作起伏清晰可见。
- **总览**：6 项核心指标卡片（笔记数、字数、双向链接、标签、库体积、周节奏）、双指标产出趋势图、链接覆盖率环图、活动热力图（支持切 `篇数` / `字数`）、目录占比环图与标签长尾帕累托曲线。
- **健康度**：知识库综合健康分（0–100）、孤立率、断链检测、沉睡率（>180 天）、新鲜度分布条、篇幅分布直方图、目录连接密度、**标签健康四象限散点图**（高频陈旧 vs 新鲜低频）以及可点击直达编辑的 **孤立笔记列表**。
- **写作节奏**：当前与最长连续写作天数、7 天 / 30 天产出速度、字数产出趋势柱状图、周一至周日七维写作节律雷达图，以及可点击打开的近期创作时间线。
- **100% 本地零依赖**：直接通过 Obsidian 原生 Vault 与 MetadataCache 接口读取本地 Markdown 文件，零云端上传、零外部图表重型依赖，看板上的每一张玻璃卡片都自带 **1.5px 光标棱镜扫光**。

---

## 光学界面预览

![Orrery Smoked Prism — 黑曜石深色主界面](./assets/preview-dark.png)

| 命令面板与 1.5px 棱镜扫光 | Daylight Crystal 浅色透亮模式 |
| :---: | :---: |
| ![Orrery Smoked Prism — 命令面板扫光](./assets/preview-command-palette.png) | ![Orrery Smoked Prism — 浅色模式预览](./assets/preview-light.png) |

---

## 来自 Orrery AI 的开源献礼

驱动 **Orrery Vault Dashboard** 的 **知识轨道**、知识库健康度诊断、写作节律分析与第二大脑分类方法论，均源自 [**Orrery Desktop**](https://www.orrery-ai.com/) —— 我们围绕 **CODE** 方法论（*Capture 收集 → Organize 整理 → Distill 提炼 → Express 表达*）打造的 AI 原生第二大脑桌面工作台。

- 如果你喜欢这套内置在 Obsidian 里的数据仪表盘，并想体验完整的 AI 辅助收件箱分拣、跨笔记自动提炼、可追溯内联引用与可视化知识工作流，欢迎访问 **[www.orrery-ai.com](https://www.orrery-ai.com/)** 了解 **Orrery Desktop**。
- 在 Obsidian 内部，**Orrery Smoked Prism** 始终坚持 100% 免费、本地优先，并基于 `GPL-3.0` 协议完全开源。

---

## 核心特性

- **内置 Orrery 知识库仪表盘与今日轨道**（`总览` / `健康度` / `写作节奏`），支持行星目录筛选、智能日期恢复与动态时间轴联动。
- **四套烟熏光学材质色板**：深色双模式 **Smoked Obsidian** 与 **Warm Charcoal**，浅色双模式 **Daylight Crystal** 与 **Warm Alabaster**。
- **五种棱镜强调色调**：`Follow（跟随系统）`、`Cobalt（钴蓝）`、`Iris（靛紫）`、`Amber（琥珀）`、`Mono（极简黑白）`。
- **交互式宇宙极光地平线** + 可选实验性 WebGL2 流体着色器（支持不支持环境自动降级回像素渲染）。
- **1.5px 光标追踪棱镜扫光**：全面覆盖弹窗、命令面板、右键菜单、Callout 与仪表盘卡片边缘。
- **阻尼弹簧微动效与原生多语言**：侧边栏果冻滑动胶囊、`55ms` 丝滑光标、搜索跳转光学声呐高亮、状态栏阅读进度胶囊，并内置 **界面语言切换**（跟随 Obsidian / 简体中文 / English），**零 Style Settings 依赖**。
- **桌面与移动端全适配**：自适应窄屏仪表盘、44px 触控热区、移动端原生纯 CSS 底部极光与切笔记涌动、卡片斜角常驻棱镜反光与落指光斑爆发、点击触发图表气泡提示与热力图横向滑动，同时完整保留移动端原生弹窗与底部菜单体验。

---

<a id="install"></a>

## 通过 BRAT 一键安装

> **单仓库一步到位**：只需在 BRAT 中添加这一个插件仓库并开启，即可拥有全套光学界面、交互光效、内置设置面板与 Orrery 知识库仪表盘。Obsidian 外观主题保持默认的 **Default（默认）** 即可。

1. 在 Obsidian 社区插件市场安装并启用 **BRAT**（*Beta Reviewers Auto-update Tester*）。
2. 打开 **设置 → BRAT → Add Beta Plugin**。
3. 粘贴本仓库地址：
   ```text
   https://github.com/air-yan/orrery-smoked-prism
   ```
4. 点击 **Add Plugin** 安装完成后，前往 **设置 → 第三方插件** 启用 **Orrery Smoked Prism**。
5. 点击左侧栏仪表盘图标（或按 `Ctrl/Cmd + P` 搜索 `Orrery Dashboard`）即可打开看板，并在 **设置 → Orrery Smoked Prism** 中自由调整配色、光效与界面语言。

---

## 第三方插件视觉适配

内置针对 **Notebook Navigator**、**Vertical Tabs**、**Quiet Outline**、**Dataview** 表格及 **Task Progress Bar** 的原生视觉协调样式规则。

---

## 隐私与合规披露

- **100% 纯本地离线运行**：所有知识库分析、图表与光学动效均完全在本地通过 Obsidian 原生 Vault 与 MetadataCache 接口运行。
- **零遥测、零网络请求**：本插件不发起任何网络请求，不包含客户端或服务端遥测，无需登录账号或付费。
- **插件内产品链接**：指向 [**Orrery Desktop**](https://www.orrery-ai.com/) 的静态介绍链接仅出现在本插件自身的仪表盘与设置页面内。

---

## 致敬与致谢

**Orrery Smoked Prism** 是面向 Obsidian 社区的独立开源插件，视觉灵感与基础光学质感源自 [**`RMvdesi/obsidian-prism`**](https://github.com/RMvdesi/obsidian-prism) 及其上游开源项目 [**`0DNANCY/agy-claude-style`**](https://github.com/0DNANCY/agy-claude-style)。上述两个上游项目均为 Antigravity 桌面端 UI 项目（并非 Obsidian 社区插件或主题）。

完整的开源协议文本与上游版权声明均完整保留在 [`LICENSE`](./LICENSE) 与 [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) 中。

---

## 开源协议

本项目基于 **GNU General Public License v3.0（`GPL-3.0`）** 开源发布，详情请参阅 [`LICENSE`](./LICENSE) 与 [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)。
