# Orrery Smoked Prism

**English** · [简体中文](./README.zh-CN.md)

> **Give Obsidian a calm, smoked-glass home and a 5-second Good Start every time you open your vault. One plugin, zero themes to overwrite, zero Style Settings.**

[![GitHub Release](https://img.shields.io/github/v/release/air-yan/orrery-smoked-prism?color=6366F1&label=Release)](https://github.com/air-yan/orrery-smoked-prism/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/air-yan/orrery-smoked-prism/total?color=0EA5E9&label=Downloads)](https://github.com/air-yan/orrery-smoked-prism/releases)
[![Obsidian Desktop & Mobile](https://img.shields.io/badge/Obsidian-Desktop%20%26%20Mobile%201.8.7%2B-7C3AED.svg)](https://obsidian.md)
[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](./LICENSE)

![Orrery Smoked Prism — Smoked Obsidian Dark](./assets/preview-dark.png)

## Why I Built This

I fell in love with a 4,500+ star skin called *Obsidian Prism* ([`RMvdesi/obsidian-prism`](https://github.com/RMvdesi/obsidian-prism)) and rushed back to Obsidian to install it. Turns out "Obsidian" meant the volcanic rock, not Obsidian the note app.

So I built one for Obsidian myself, tuned it for late-night writing without straining your eyes, and brought in a pure-local Knowledge Orbit dashboard, Astrolabe Lite view, and redacted Vault Postcard & Health Checkup studio from our work on **Orrery Desktop**.

---

## 1. A Calm Home for Your Eyes (Without Overwriting Your Theme)

Pure black glares at 11 PM; flat gray feels like overtime. Smoked Prism wraps Obsidian's default interface in layered dark glass with a subtle horizon glow, then flips cleanly into crisp light glass when the sun is up.

| 1.5px Cursor-Tracking Prismatic Rim (Live) | Daylight Crystal (Light Mode) |
| :---: | :---: |
| ![Orrery Smoked Prism — Live 1.5px Prismatic Rim](./assets/demo-prism-rim.gif) | ![Orrery Smoked Prism — Daylight Crystal Light](./assets/preview-light.png) |

- **Four calibrated surfaces**: **Smoked Obsidian** and **Warm Charcoal** for night; **Daylight Crystal** and **Warm Alabaster** for day, plus five accent tones (`Prism spectrum`, `Cobalt`, `Iris`, `Amber`, `Mono`).
- **A razor-thin prismatic rim**: Move your cursor near the command palette, menus, callouts, or dashboard cards and a `1.5px` rainbow sheen glides along the edge. On Mobile, cards carry a quiet diagonal glass bevel with a fingertip prism burst when tapped, paired with a pure-CSS bottom aurora.
- **Preview live while you tweak**: Open **Settings → Orrery Smoked Prism** to see your palette, accent, bottom aurora, corner geometry, prism rim, and optional bold/italic colors update live inside a built-in mini workspace.
- **Zero lock-in, zero theme fights**: Smoked Prism is a plugin, not a theme. Keep Obsidian on **Default** to use the optical UI; switch to any third-party community theme and the UI layer automatically steps aside while keeping the dashboard ready. Turn the plugin off and everything returns to stock in one click.

---

## 2. A 5-Second "Good Start" Dashboard (Not a KPI Spreadsheet)

Opening a vault with thousands of notes can feel like staring into a dark closet. **Orrery Vault Dashboard** is built for your first five seconds: see where your thoughts live, feel the momentum of what you have written, and jump straight back into your draft.

![Orrery Vault Dashboard — Live Heatmap Toggle & Prismatic Cards](./assets/demo-dashboard-motion.gif)

| Smoked Obsidian · Knowledge Orbit & Overview | Warm Charcoal · Vault Health & Tag Quadrant |
| :---: | :---: |
| ![Orrery Vault Dashboard — Overview](./assets/preview-dashboard-overview.png) | ![Orrery Vault Dashboard — Health](./assets/preview-dashboard-health.png) |
| **Iris Dark · Writing Streaks & Rhythm Radar** | **Daylight Crystal · 30-Day Output Trend** |
| ![Orrery Vault Dashboard — Writing](./assets/preview-dashboard-writing.png) | ![Orrery Vault Dashboard — Daylight](./assets/preview-dashboard-daylight.png) |

- **Knowledge Orbit + 1-Click Continue Writing**: Your top folders turn into glowing planets orbiting the center. Click any planet to filter the entire dashboard to that folder, switch smoothly across `30D` / `90D` / `1Y` / `All Time`, or click **Continue Writing** to land right back on last night's draft.
- **Rebuilds your real history after bulk syncs**: Switched computers or synced via iCloud/OneDrive and watched every note get stamped with today's date? Orrery reads frontmatter (`created` / `updated` / `date`) and filename date prefixes to recover true creation dates, filtering out batch-sync spikes so your real writing heatmap stays legible.
- **Gentle vault checkup**: Spot broken links, dusty orphan notes, and popular-but-stale tags at a glance. Click any item to open and tend it right away.
- **Turn off your Wi-Fi and test it**: Every chart and metric runs 100% locally on your device. Even on a vault with thousands of Markdown notes, the dashboard opens immediately with zero cloud uploads, zero accounts, and zero external charting bundles.

---

<a id="install"></a>

## Install in 30 Seconds

### Official Obsidian Community Plugins (Recommended)

1. Open **Settings → Community Plugins** (turn off **Restricted Mode** if prompted) and click **Browse**.
2. Search for **Orrery Smoked Prism**, click **Install**, then **Enable**.
3. Keep Obsidian's base theme on **Default**.
4. Click the dashboard icon in the left ribbon (or press `Ctrl/Cmd + P` → `Orrery Dashboard`) to open your Knowledge Orbit, and customize everything live under **Settings → Orrery Smoked Prism** (follows Obsidian's English or Chinese interface automatically).

Works on **Windows, macOS, Linux, iOS, and Android** (`Obsidian 1.8.7+`).

<details>
<summary>Alternative: Install via BRAT (for pre-release testing)</summary>

1. Install and enable **BRAT** from Obsidian Community Plugins.
2. Open **Settings → BRAT → Add Beta Plugin** and paste `https://github.com/air-yan/orrery-smoked-prism`.
3. Enable **Orrery Smoked Prism** in **Settings → Community Plugins**.

</details>

---

## Feedback & Community

- **Bugs and feature requests**: please open a [GitHub Issue](https://github.com/air-yan/orrery-smoked-prism/issues) with your Obsidian version, plugin version, and a screenshot.
- **中文交流**（皮肤配色、看板许愿、知识库整理）: 在微信公众号「子时说」回复 **prism**，可以加作者微信进共创群，详见[简体中文说明](./README.zh-CN.md#交流与反馈)。

---

## Built for Real-World Setups

- **Scoped button styles**: Button styling targets native Obsidian settings, modals, and plugin lists only, leaving **Excalidraw** swatches/toolbars, **Calendar** grids, and third-party icon buttons completely untouched.
- **Native plugin harmony**: Includes tailored visual integration for **Notebook Navigator**, **Vertical Tabs**, **Quiet Outline**, **Dataview** tables, and **Task Progress Bar**.
- **Built-in bold & italic colors**: Matches body text by default (`None`), with native Obsidian dropdown presets and color pickers built in, so no Style Settings plugin is required.

---

## Open Source from the Orrery Team

**Orrery Smoked Prism** is built and open-sourced for the Obsidian community by the team behind [**Orrery Desktop**](https://www.orrery-ai.com/?ref=smoked-prism) (a local-first AI Second Brain workbench). Inside Obsidian, Smoked Prism stays **100% free, offline-first, and open source under `GPL-3.0`** with zero account walls, zero telemetry, and zero network requests.

- Want a completely silent setup? Turn on **Pure standalone mode** in **Settings → Orrery Smoked Prism** to hide every static link to Orrery Desktop across the dashboard, example galaxy, and settings footer.
- Curious about full local AI inbox triage, cross-note distillation, and 3D Astrolabe exploration on the same local Markdown folder? Visit **[www.orrery-ai.com](https://www.orrery-ai.com/?ref=smoked-prism)**.

---

## Privacy, Disclosures & Credits

- **100% local & offline**: All analytics, charts, redacted postcards, health checkup receipts, and optical effects run strictly inside Obsidian using native Vault and MetadataCache APIs.
- **Zero telemetry & zero network requests**: No tracking, no analytics beacons, no login, and no paywall. Official GitHub Releases are built from source in CI and include cryptographic SLSA build provenance attestations.
- **Transparent static links & optional watermark**: Static informational links to [**Orrery Desktop**](https://www.orrery-ai.com/?ref=smoked-prism) carry no vault metrics or identifiers, appear only inside this plugin's Dashboard, example galaxy, and Settings views, and can be hidden in one click via **Pure standalone mode**. Postcard and health receipt exports include an optional subtle mark that turns off completely when unchecked.
- **Tribute & license**: Visual styling is inspired by [**`RMvdesi/obsidian-prism`**](https://github.com/RMvdesi/obsidian-prism) and its upstream [**`0DNANCY/agy-claude-style`**](https://github.com/0DNANCY/agy-claude-style) (both Antigravity desktop UI themes, not Obsidian plugins). Licensed under **GNU GPL v3.0**; see [`LICENSE`](./LICENSE) and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).
