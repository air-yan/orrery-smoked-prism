# Orrery Smoked Prism (`v0.3.1`)

**English** · [简体中文](./README.zh-CN.md)

> **Smoked Obsidian optical UI, interactive cosmic horizon aurora, 1.5px cursor-tracking prismatic rim sheen, and a built-in Orrery Knowledge Orbit & Vault Analytics Dashboard — crafted as a single-repo all-in-one plugin for Obsidian.**

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](./LICENSE)
[![Obsidian Desktop & Mobile](https://img.shields.io/badge/Obsidian-Desktop%20%26%20Mobile%201.8.7%2B-7C3AED.svg)](https://obsidian.md)
[![Orrery Desktop](https://img.shields.io/badge/Orrery%20AI-www.orrery--ai.com-F59E0B.svg)](https://www.orrery-ai.com/)
[![Install via BRAT](https://img.shields.io/badge/Install-BRAT-0EA5E9.svg)](#install)

---

## Built-in Orrery Vault Dashboard & Knowledge Orbit

Click the **left ribbon dashboard icon**, run `Orrery Dashboard` (or `Orrery Health`, `Orrery Writing`) from the Command Palette, or click **Orrery Dashboard** on any new empty tab to inspect your entire Obsidian Vault locally inside the Smoked Prism optical canvas:

| Smoked Obsidian Dark · Knowledge Orbit & Overview | Warm Charcoal Amber · Health & Quadrant Scatter |
| :---: | :---: |
| ![Orrery Vault Dashboard — Overview](./assets/preview-dashboard-overview.png) | ![Orrery Vault Dashboard — Health](./assets/preview-dashboard-health.png) |
| **Iris Purple Dark · Writing Rhythm & 7-Axis Radar** | **Daylight Crystal Light · 30-Day Daily Trend** |
| ![Orrery Vault Dashboard — Writing](./assets/preview-dashboard-writing.png) | ![Orrery Vault Dashboard — Daylight](./assets/preview-dashboard-daylight.png) |

- **Today in Orbit + Live Pulse Cards**: Visualizes your top Vault folders as glowing planets orbiting the official **Orrery** emblem (click any planet to filter the entire Dashboard), paired with live cards for **New Arrivals (7D)**, **Active Links**, **Needs Review**, and 1-click **Continue Writing**.
- **Dynamic Time-Range X-Axis**: Switching between `30D` / `90D` / `1Y` / `All Time` dynamically re-buckets the X-axis across daily (30 days), weekly (13 weeks), and monthly (12–24 months) granularities and zooms the Activity Heatmap (`35D` / `91D` / `365D`).
- **Smart Date Recovery & Percentile Heatmap**: Recovers true note dates from frontmatter (`created` / `updated` / `date`) and filename prefixes across bulk-sync migrations, filters out batch-sync timestamp spikes, provides an `Active / Created` toggle, and uses `p92` percentile color scaling so everyday writing rhythm stays vivid.
- **Overview**: 6 KPI cards (Notes, Words, Links, Tags, Vault Size, Weekly Pace), dual-metric Output Trend, Link Coverage donut, Activity Heatmap (`Notes` / `Words`), Folder Distribution donut, and Tag Pareto curve.
- **Health**: Composite Vault Health Score (0–100), Orphan Rate, Broken Links, Stale Rate (>180d), Freshness Heatbar, Word Count Histogram, Folder Link Density, **2D Tag Health Quadrant Scatter** (*Popular & Stale vs. Fresh & Sparse*), and clickable **Orphan Notes** table.
- **Writing**: Current & Longest Streaks, 7-day / 30-day velocity, word output trend bars, Day-of-Week 7-axis Rhythm Radar, and clickable Recent Creation Timeline.
- **100% Local & Zero Dependencies**: Scans Markdown files directly via Obsidian's native Vault & MetadataCache APIs — no cloud uploads, no external charting bundle bloat, and every Dashboard card inherits Smoked Prism's **1.5px prismatic cursor rim sheen**.

---

## Optical UI Preview

![Orrery Smoked Prism — Smoked Obsidian Dark](./assets/preview-dark.png)

| Command Palette & 1.5px Prismatic Rim | Daylight Crystal (Light Mode) |
| :---: | :---: |
| ![Orrery Smoked Prism — Command Palette Rim](./assets/preview-command-palette.png) | ![Orrery Smoked Prism — Daylight Crystal Light](./assets/preview-light.png) |

---

## Built by Orrery AI

The **Knowledge Orbit**, Vault Health diagnostics, Writing Rhythm analytics, and Second Brain taxonomy framework powering **Orrery Vault Dashboard** originate from [**Orrery Desktop**](https://www.orrery-ai.com/) — our AI-native Second Brain desktop workbench built around the **CODE** methodology (*Capture → Organize → Distill → Express*).

- If you enjoy this dashboard inside Obsidian and want full AI-assisted inbox triage, cross-note distillation, verifiable inline citations, and unified visual knowledge workflows, visit **[www.orrery-ai.com](https://www.orrery-ai.com/)** to explore **Orrery Desktop**.
- Inside Obsidian, **Orrery Smoked Prism** remains 100% free, local-first, and open source under `GPL-3.0`.

---

## Features

- **Built-in Orrery Vault Dashboard & Knowledge Orbit** (`Overview` / `Health` / `Writing`) with interactive folder planet filtering, Smart Date Recovery, and dynamic time-range X-axis scaling.
- **4 Smoked Optical Palettes**: **Smoked Obsidian** & **Warm Charcoal** (Dark), **Daylight Crystal** & **Warm Alabaster** (Light).
- **5 Accent Spectrum Tones**: `Follow`, `Cobalt`, `Iris`, `Amber`, `Mono`.
- **Interactive Cosmic Horizon** + optional experimental WebGL2 shader with automatic pixel fallback.
- **1.5px Cursor-Tracking Prismatic Rim** across modals, command palette, menus, callouts, and Dashboard cards.
- **Damped-Spring Motion**: Sidebar Glide Pill, `55ms` smooth caret glide, optical sonar jump highlight, status-bar reading progress HUD, and **Interface Language setting** (`Auto / English / Chinese`) with **zero Style Settings dependency**.
- **Desktop & Mobile Ready**: Responsive Dashboard layout, `44px` touch targets, bottom Cosmic Horizon aurora with note-switch surge, resting diagonal prism glass bevel + fingertip tap burst, tap-to-inspect chart tooltips, horizontal heatmap scrolling, and native mobile modals/action sheets preserved.

---

<a id="install"></a>

## Installation via BRAT

> **All-in-one single repository**: installing this single plugin gives you the complete UI styling, optical effects, built-in settings panel, and **Orrery Vault Dashboard**. Keep Obsidian's base theme on **Default**.

1. Install **BRAT** (*Beta Reviewers Auto-update Tester*) from Obsidian Community Plugins and enable it.
2. Open **Settings → BRAT → Add Beta Plugin**.
3. Paste this repository URL:
   ```text
   https://github.com/air-yan/orrery-smoked-prism
   ```
4. Click **Add Plugin**, then enable **Orrery Smoked Prism** under **Settings → Community Plugins**.
5. Click the dashboard icon on the left ribbon (or press `Ctrl/Cmd + P` → `Orrery Dashboard`) and customize visuals or language in **Settings → Orrery Smoked Prism**.

---

## Plugin Compatibility

Includes native visual harmony rules for **Notebook Navigator**, **Vertical Tabs**, **Quiet Outline**, **Dataview** tables, and **Task Progress Bar**.

---

## Disclosures

- **100% Local & Offline**: All vault analytics, charts, and optical effects run strictly inside Obsidian using native Vault and MetadataCache APIs.
- **Zero Telemetry & Zero Network Requests**: This plugin makes no network requests, includes no client-side or server-side telemetry, and requires no account or payment.
- **In-Plugin Product Links**: Static informational links to [**Orrery Desktop**](https://www.orrery-ai.com/) appear solely within this plugin's own Dashboard and Settings views.

---

## Tribute & Credits

**Orrery Smoked Prism** is an independent Obsidian plugin inspired by [**`RMvdesi/obsidian-prism`**](https://github.com/RMvdesi/obsidian-prism) and its upstream [**`0DNANCY/agy-claude-style`**](https://github.com/0DNANCY/agy-claude-style). Both upstream projects are Antigravity desktop UI themes/extensions (not Obsidian community plugins or themes).

Full license texts and upstream copyright notices are preserved in [`LICENSE`](./LICENSE) and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).

---

## License

Licensed under the **GNU General Public License v3.0 (`GPL-3.0`)**. See [`LICENSE`](./LICENSE) and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) for details.
