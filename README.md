# Orrery Smoked Prism (`v0.2.0`)

> **Smoked Obsidian optical UI, interactive cosmic horizon aurora, 1.5px cursor-tracking prismatic rim sheen, and a built-in Orrery Knowledge Orbit & Vault Analytics Dashboard — crafted as a single-repo all-in-one plugin for Obsidian.**
>
> **黑曜石烟熏光学界面 × 交互式宇宙极光地平线 × 1.5px 光标棱镜扫光 × 内置 Orrery 今日知识轨道与第二大脑数据仪表盘 —— 一键启用的 Obsidian 光学视觉与知识库看板套件。**

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](./LICENSE)
[![Obsidian Desktop](https://img.shields.io/badge/Obsidian-Desktop%201.6%2B-7C3AED.svg)](https://obsidian.md)
[![Orrery Desktop](https://img.shields.io/badge/Orrery%20AI-www.orrery--ai.com-F59E0B.svg)](https://www.orrery-ai.com/)
[![Install via BRAT](https://img.shields.io/badge/Install-BRAT-0EA5E9.svg)](#-installation-via-brat--通过-brat-一键安装)

---

## 📊 Built-in Orrery Vault Dashboard & Knowledge Orbit / 内置 Orrery 知识轨道与数据仪表盘

Click the **left ribbon dashboard icon**, run `Open Orrery Vault Dashboard` from Command Palette, or click **Orrery Vault Dashboard** on any new empty tab to inspect your entire Obsidian Vault locally inside the Smoked Prism optical canvas:

点击左侧栏 **仪表盘图标**、在命令面板执行 `Open Orrery Vault Dashboard`，或在新标签页点击 **Orrery Vault Dashboard**，即可在烟熏玻璃与宇宙极光画布上查看纯本地知识轨道与三维指标看板：

| Smoked Obsidian Dark · Knowledge Orbit & Overview | Warm Charcoal Amber · Health & Quadrant Scatter |
| :---: | :---: |
| ![Orrery Vault Dashboard — Overview](./assets/preview-dashboard-overview.png) | ![Orrery Vault Dashboard — Health](./assets/preview-dashboard-health.png) |
| **Iris Purple Dark · Writing Rhythm & 7-Axis Radar** | **Daylight Crystal Light · 30-Day Daily Trend** |
| ![Orrery Vault Dashboard — Writing](./assets/preview-dashboard-writing.png) | ![Orrery Vault Dashboard — Daylight](./assets/preview-dashboard-daylight.png) |

- **Today in Orbit + Live Pulse Cards / 今日知识轨道与实时脉冲**：Visualizes your top Vault folders as glowing planets orbiting the official **Orrery** emblem (click any planet to filter the entire Dashboard!), paired with live cards for **New Arrivals (7D)**, **Active Links**, **Needs Review**, and 1-click **Continue Writing**.
- **Dynamic Time-Range X-Axis / 时间轴真联动**：Switching between `30D` / `90D` / `1Y` / `All Time` dynamically re-buckets the X-axis across daily (30 days), weekly (13 weeks), and monthly (12–24 months) granularities and zooms the Activity Heatmap (`35D` / `91D` / `365D`).
- **Overview / 总览**：6 KPI cards (Notes, Words, Links, Tags, Vault Size, Weekly Pace), dual-metric Output Trend, Link Coverage donut, Activity Heatmap (`Notes` / `Words`), Folder Distribution donut, and Tag Pareto curve.
- **Health / 健康度**：Composite Vault Health Score (0–100), Orphan Rate, Broken Links, Stale Rate (>180d), Freshness Heatbar, Word Count Histogram, Folder Link Density, **2D Tag Health Quadrant Scatter** (*Popular & Stale vs. Fresh & Sparse*), and clickable **Orphan Notes** table.
- **Writing / 写作节奏**：Current & Longest Streaks, 7-day / 30-day velocity, word output trend bars, Day-of-Week 7-axis Rhythm Radar, and clickable Recent Creation Timeline.
- **100% Local & Zero Dependencies**：Scans Markdown files directly via Obsidian's native Vault & MetadataCache APIs — no cloud uploads, no external charting bundle bloat, and every Dashboard card inherits Smoked Prism's **1.5px prismatic cursor rim sheen**.

---

## 📸 Optical UI Preview / 光学界面预览

![Orrery Smoked Prism — Smoked Obsidian Dark](./assets/preview-dark.png)

| Command Palette & 1.5px Prismatic Rim | Daylight Crystal (Light Mode) |
| :---: | :---: |
| ![Orrery Smoked Prism — Command Palette Rim](./assets/preview-command-palette.png) | ![Orrery Smoked Prism — Daylight Crystal Light](./assets/preview-light.png) |

---

## 🪐 Built by Orrery AI / 来自 Orrery Desktop 的开源献礼

The **Knowledge Orbit**, Vault Health diagnostics, Writing Rhythm analytics, and Second Brain taxonomy framework powering **Orrery Vault Dashboard** originate from [**Orrery Desktop**](https://www.orrery-ai.com/) — our AI-native Second Brain desktop workbench built around the **CODE** methodology (*Capture → Organize → Distill → Express*).

- If you love this dashboard inside Obsidian and want full AI-assisted inbox triage, cross-note distillation, verifiable inline citations, and unified visual knowledge workflows, visit **[www.orrery-ai.com](https://www.orrery-ai.com/)** to try **Orrery Desktop**!
- Inside Obsidian, **Orrery Smoked Prism** remains 100% free, local-first, and open source under `GPL-3.0`.

---

## ✨ Tribute & Credits / 致敬与致谢

**Orrery Smoked Prism** is an affectionate cross-ecosystem tribute to [**Obsidian Prism (`RMvdesi/obsidian-prism`)**](https://github.com/RMvdesi/obsidian-prism) and its foundational upstream [**`0DNANCY/agy-claude-style`**](https://github.com/0DNANCY/agy-claude-style).

Full license texts and upstream copyright notices are preserved in [`LICENSE`](./LICENSE) and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).

---

## 🌟 Features / 核心特性

- **Built-in Orrery Vault Analytics Dashboard & Knowledge Orbit** (`Overview` / `Health` / `Writing`) with interactive folder planet filtering and dynamic time-range X-axis scaling.
- **4 Smoked Optical Palettes / 四套光学材质色板**：**Smoked Obsidian** & **Warm Charcoal** (Dark), **Daylight Crystal** & **Warm Alabaster** (Light).
- **5 Accent Spectrum Tones / 五种棱镜强调色调**：`Follow`, `Cobalt`, `Iris`, `Amber`, `Mono`.
- **Interactive Cosmic Horizon / 交互式宇宙极光地平线** + optional experimental WebGL2 shader with automatic pixel fallback.
- **1.5px Cursor-Tracking Prismatic Rim / 光标棱镜扫光** across modals, command palette, menus, callouts, and Dashboard cards.
- **Damped-Spring Motion / 阻尼弹簧微动效**：Sidebar Glide Pill, `55ms` smooth caret glide, optical sonar jump highlight, status-bar reading progress HUD, and **Zero Style Settings dependency**.

---

## 🚀 Installation via BRAT / 通过 BRAT 一键安装

> **All-in-one single repository**: installing this single plugin gives you the complete UI styling, optical effects, built-in settings panel, and **Orrery Vault Dashboard**. Keep Obsidian's base theme on **Default**.
>
> **单仓库一步到位**：只需在 BRAT 添加这一个插件仓库并开启即可拥有全套样式、光效与知识库仪表盘，Obsidian 外观主题保持默认的 **Default（默认）** 即可。

1. Install **BRAT** (*Beta Reviewers Auto-update Tester*) from Obsidian Community Plugins and enable it.
2. Open **Settings → BRAT → Add Beta Plugin**.
3. Paste this repository URL:
   ```text
   https://github.com/air-yan/smoked-prism
   ```
4. Click **Add Plugin**, then enable **Orrery Smoked Prism** under **Settings → Community Plugins**.
5. Click the dashboard icon on the left ribbon (or press `Ctrl/Cmd + P` → `Open Orrery Vault Dashboard`) and customize visuals in **Settings → Orrery Smoked Prism**.

---

## 🧩 Plugin Compatibility / 第三方插件适配

Includes native visual harmony rules for **Notebook Navigator**, **Vertical Tabs**, **Quiet Outline**, **Dataview** tables, and **Task Progress Bar**.

---

## 📄 License / 开源协议

Licensed under the **GNU General Public License v3.0 (`GPL-3.0`)**. See [`LICENSE`](./LICENSE) and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) for details.
