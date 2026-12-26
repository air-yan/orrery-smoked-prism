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

So I built one for Obsidian myself, tuned it for late-night writing without straining your eyes, and brought in a pure-local Knowledge Orbit dashboard, Astrolabe Lite view, Astral Desk new tab page, and redacted Vault Postcard & Health Checkup studio from our work on **Orrery Desktop**.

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

## 3. Knowledge Astrolabe Lite (Desktop)

Individual notes tell you what you wrote yesterday; an orbital star chart shows how your whole vault actually holds together. Zoom out across your projects, areas, evergreen wiki concepts, and resources, then dive straight into any sector's link graph.

![Knowledge Astrolabe Lite — Optical Lenses, Issue Filters & Radial Dive into Sector Voyage](./assets/demo-astrolabe-voyage.gif)

| Organized Example (3,000 Notes) · Orbital Star Chart | Sector Voyage · Directed Link Graph & Inspector |
| :---: | :---: |
| ![Knowledge Astrolabe Lite — Orbital Star Chart](./assets/preview-astrolabe-cosmos.png) | ![Knowledge Astrolabe Lite — Sector Voyage Link Graph](./assets/preview-astrolabe-voyage.png) |

- **Five semantic PARA rings + Wiki core**: Maps **Active projects**, **Evergreen areas** (anchored by your **Wiki core**), **Resources**, **Inbox**, and **Archive** onto concentric rings. Auto-detects your existing folders in one click, or lets you remap paths, hide rings, and rename labels in **Orbit settings**.
- **Sector Voyage link-graph dive**: Click **Enter** (or double-click any domain) to dive into its local link graph. Six node roles (`MOC`, `Wiki`, `Project`, `Note`, `Resource`, `Inbox`) and directed **cyan-in · gold-out** edges let you trace hubs and citations, inspect neighbors in the side panel, and jump straight to **Open note**.
- **Three optical lenses & instant issue filters**: Switch between **Astrolabe** (domain structure), **Vitality** (active vs. dormant notes), and **Flow** (knowledge moving from Resources into Wiki/Areas and Projects). Scrub between **Scattered** and **Astrolabe** views to spotlight **Orphans**, **Broken** links, **Duplicates**, or **Unclassified** notes.
- **Built-in 3,000-note reference galaxy (Desktop-only)**: Flip to **Organized example (3,000)** in the top bar to explore a fully linked bilingual PARA + Wiki vault and compare its link density with yours. Astrolabe Lite is tailored for Desktop canvases; on Mobile, the plugin stays lightweight with the Vault Dashboard and shows a clean fallback card if a synced tab opens.

---

## 4. Astral Desk: A Calm New Tab Page

An empty new tab shouldn't feel like a blank wall waiting for you to remember what you were doing. **Astral Desk** turns every new tab into a quiet writing surface that greets you by time of day and puts your active drafts and one rediscovered note within arm's reach.

![Astral Desk — Calm New Tab Page with Recent Drafts, On This Day & 28-Week Activity Calendar](./assets/preview-astral-desk.png)

- **Quiet greeting & one-key launchpad**: Adapts to morning, afternoon, evening, and late-night sessions alongside your current writing streak and note count, with a Quick Switcher search bar (`Ctrl/Cmd + O`), **New note**, and a smart **Daily note** shortcut (works with core Daily Notes or Periodic Notes).
- **Continue writing + Rediscover a note**: Surfaces your top **3 recent drafts** (automatically skipping empty 0-word stubs) next to a daily **Rediscover a note** card that prioritizes **"On this day"** anniversaries and mature notes with clean, readable excerpts — hit **Shuffle** whenever you want a fresh spark.
- **28-week writing rhythm & quick portals**: Glance at your 28-week activity calendar (16 weeks on Mobile) paired with four inline numbers (`this wk`, `linked`, `words`, `7d new`), or jump straight to **Open dashboard**, **Knowledge Astrolabe**, or **Export postcard** from the bottom pills.
- **Your new tab, your way**: Available on both Desktop and Mobile, with three modes in **Settings → Orrery Smoked Prism → New tab page**: **Astral desk start page**, **Quick dashboard button only**, or Obsidian's **Default empty tab**.

---

## 5. Redacted Vault Postcard & Health Checkup Receipt

Want to share a writing milestone or save a seasonal snapshot of your second brain without exposing private titles or folder names? The built-in studio renders crisp, high-resolution PNG cards right on your device with privacy baked in from the start.

![Orrery Postcard & Health Receipt Studio — Live Privacy Tiers, Templates & Light/Dark Finishes](./assets/demo-postcard-studio.gif)

| Vault Postcard · Observatory (`16:9` · Structure Only) | Health Checkup Receipt · Daylight (`3:4` · Pure Galaxy) |
| :---: | :---: |
| ![Orrery Vault Postcard Studio — Observatory Mode](./assets/preview-postcard-studio.png) | ![Orrery Vault Health Checkup Receipt — Daylight Crystal](./assets/preview-health-receipt.png) |

- **Three privacy tiers, zero accidental leaks**: Defaults to **Pure galaxy** (hides vault name, folders, and every note title), with **Structure only** (generic PARA rings + lettered `Area A/B/C`) and **Full vault** (vault + top area names for public demos — still zero private note titles).
- **Postcards styled like collectibles**: Mix **3 templates** (`Observatory`, `Prism ticket`, `Gallery frame`), **4 artwork modes** (`Astrolabe`, `Hybrid`, `Heatmap`, `Health receipt`), **3 ratios** (`16:9`, `3:4`, `1:1`), and **4 calibrated light/dark finishes** (`Obsidian`, `Warm amber`, `Daylight`, `Alabaster`), plus an optional custom caption.
- **Lighthearted Vault Health Checkup Receipt**: Switches to a clean `3:4` checkup slip featuring a circular `0–100` health dial, **8 bilingual vault archetypes** (like *Perpetual link weaver* or *Midnight thought collector*), a batch-sync date recovery badge, and **2 gentle local `Rx` notes** for tending broken links or orphans.
- **1-click copy or save, optional watermark**: Hit **Copy image** or **Save PNG** (downloads directly on Desktop or saves cleanly into your vault on Mobile). Uncheck **Show subtle Orrery mark** anytime to export a completely unmarked image.

---

<a id="install"></a>

## Install in 30 Seconds

### Official Obsidian Community Plugins (Recommended)

1. Open **Settings → Community Plugins** (turn off **Restricted Mode** if prompted) and click **Browse**.
2. Search for **Orrery Smoked Prism**, click **Install**, then **Enable**.
3. Keep Obsidian's base theme on **Default**.
4. Open any new tab to land on **Astral Desk**, click the ribbon icons for **Orrery Dashboard** or **Knowledge Astrolabe** (Desktop), or press `Ctrl/Cmd + P` and search `Orrery Smoked Prism` (`Open dashboard`, `Open knowledge Astrolabe`, `Export vault postcard`, `Export vault checkup receipt`). Customize everything live under **Settings → Orrery Smoked Prism** (follows Obsidian's English or Chinese interface automatically).

Works on **Windows, macOS, Linux, iOS, and Android** (`Obsidian 1.8.7+`).

<details>
<summary>Alternative: Install via BRAT (for pre-release testing)</summary>

1. Install and enable **BRAT** from Obsidian Community Plugins.
2. Open **Settings → BRAT → Add Beta Plugin** and paste `https://github.com/air-yan/orrery-smoked-prism`.
3. Enable **Orrery Smoked Prism** in **Settings → Community Plugins**.

</details>

---

## Built for Real-World Setups

- **Scoped button styles**: Button styling targets native Obsidian settings, modals, and plugin lists only, leaving **Excalidraw** swatches/toolbars, **Calendar** grids, and third-party icon buttons completely untouched.
- **Native plugin harmony**: Includes tailored visual integration for **Notebook Navigator**, **Vertical Tabs**, **Quiet Outline**, **Dataview** tables, and **Task Progress Bar**.
- **Built-in bold & italic colors**: Matches body text by default (`None`), with native Obsidian dropdown presets and color pickers built in, so no Style Settings plugin is required.
- **Obsidian 1.13+ searchable settings & 1.16 polish**: Registers native declarative settings with English & Chinese search aliases so every palette, aurora, orbit, and standalone toggle appears in Obsidian's global Settings Search, alongside clean Obsidian 1.16 popout modal frames and high-contrast light-theme notices (while staying compatible back to `Obsidian 1.8.7+`).

---

## Open Source from the Orrery Team

**Orrery Smoked Prism** is built and open-sourced for the Obsidian community by the team behind [**Orrery Desktop**](https://www.orrery-ai.com/?ref=smoked-prism) (a local-first AI Second Brain workbench). Inside Obsidian, Smoked Prism stays **100% free, offline-first, and open source under `GPL-3.0`** with zero account walls, zero telemetry, and zero network requests.

- Want a completely silent setup? Turn on **Pure standalone mode** in **Settings → Orrery Smoked Prism** to hide every static link to Orrery Desktop across the dashboard, example galaxy, and settings footer.
- Curious about full local AI inbox triage, cross-note distillation, and 3D Astrolabe exploration on the same local Markdown folder? Visit **[www.orrery-ai.com](https://www.orrery-ai.com/?ref=smoked-prism)**.

---

## Privacy, Disclosures & Credits

- **100% local & offline**: All analytics, charts, redacted postcards, health checkup receipts, and optical effects run strictly inside Obsidian using native Vault and MetadataCache APIs.
- **Zero telemetry, zero network requests & 0-Risk / 0-Warning code hygiene**: No tracking, no analytics beacons, no login, and no paywall. Every release passes a strict **0-Risk / 0-Warning Obsidian Community Scorecard** check (official `eslint-plugin-obsidianmd` + Stylelint browser-compat gates) in CI and ships with cryptographic SLSA build provenance attestations.
- **Transparent static links & optional watermark**: Static informational links to [**Orrery Desktop**](https://www.orrery-ai.com/?ref=smoked-prism) carry no vault metrics or identifiers, appear only inside this plugin's Dashboard, example galaxy, and Settings views, and can be hidden in one click via **Pure standalone mode**. Postcard and health receipt exports include an optional subtle mark that turns off completely when unchecked.
- **Tribute & license**: Visual styling is inspired by [**`RMvdesi/obsidian-prism`**](https://github.com/RMvdesi/obsidian-prism) and its upstream [**`0DNANCY/agy-claude-style`**](https://github.com/0DNANCY/agy-claude-style) (both Antigravity desktop UI themes, not Obsidian plugins). Licensed under **GNU GPL v3.0**; see [`LICENSE`](./LICENSE) and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).
