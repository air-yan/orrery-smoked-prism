# Orrery Smoked Prism

**English** · [简体中文](./README.zh-CN.md) · [30-Second Install ↓](#install)

> **Give Obsidian a calm smoked-glass home for late-night writing, a quiet new-tab desk that picks up last night's draft, and pure-local star maps & zero-leak share cards. Every piece toggles independently — zero themes overwritten, zero Style Settings, zero cloud.**

[![GitHub Release](https://img.shields.io/github/v/release/air-yan/orrery-smoked-prism?color=6366F1&label=Release)](https://github.com/air-yan/orrery-smoked-prism/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/air-yan/orrery-smoked-prism/total?color=0EA5E9&label=Downloads)](https://github.com/air-yan/orrery-smoked-prism/releases)
[![Obsidian Desktop & Mobile](https://img.shields.io/badge/Obsidian-Desktop%20%26%20Mobile%201.8.7%2B-7C3AED.svg)](https://obsidian.md)
[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](./LICENSE)

![Orrery Smoked Prism — Smoked Obsidian Dark](./assets/preview-dark.png)

## Why I Built This

I fell in love with a 4,500+ star skin called *Obsidian Prism* ([`RMvdesi/obsidian-prism`](https://github.com/RMvdesi/obsidian-prism)) and rushed back to Obsidian to install it. Turns out "Obsidian" meant the volcanic rock, not Obsidian the note app.

So I built one for Obsidian myself as an independently maintained open-source co-built plugin for the **Orrery** ecosystem, tuned for 11 PM writing without glaring at your eyes, and brought in the quiet local tools I use most inside a Markdown vault — a calm desk when you open a new tab, a 5-second momentum check, and a star map of how your notes connect. Use all of it, or keep just the glass.

---

## 1. A Calm Home for Your Eyes (Without Overwriting Your Theme)

Pure black glares at 11 PM; flat gray feels like overtime. Smoked Prism wraps Obsidian's default interface in layered dark glass with a subtle horizon glow, then flips cleanly into crisp light glass when the sun is up.

| 1.5px Cursor-Tracking Prismatic Rim (Live) | Daylight Crystal (Light Mode) |
| :---: | :---: |
| ![Orrery Smoked Prism — Live 1.5px Prismatic Rim](./assets/demo-prism-rim.gif) | ![Orrery Smoked Prism — Daylight Crystal Light](./assets/preview-light.png) |

- **Four calibrated surfaces**: **Smoked Obsidian** and **Warm Charcoal** for night; **Daylight Crystal** and **Warm Alabaster** for day, plus five accent tones (`Prism spectrum`, `Cobalt`, `Iris`, `Amber`, `Mono`).
- **A razor-thin prismatic rim**: Move your cursor near the command palette, menus, callouts, or cards and a `1.5px` rainbow sheen glides along the edge. On Mobile, cards carry a quiet diagonal glass bevel with a fingertip prism burst when tapped, paired with a pure-CSS bottom aurora.
- **Preview live while you tweak**: Open **Settings → Orrery Smoked Prism** to see your palette, accent, bottom aurora, corner geometry, prism rim, and optional bold/italic colors update live inside a built-in mini workspace.
- **Zero lock-in, zero theme fights**: Smoked Prism is a plugin, not a theme. Keep Obsidian on **Default** to use the optical UI; switch to any third-party community theme and the UI layer automatically steps aside while keeping your desk and views ready. Turn the plugin off and everything returns to stock in one click.

---

## 2. Astral Desk: A Quiet Desk on Every New Tab

A new tab shouldn't stare back like a blank wall asking what you meant to do. Press `Ctrl/Cmd + T` and **Astral Desk** greets you by time of day with your active drafts and one forgotten note already on the table.

![Astral Desk — Quiet New Tab Desk with Recent Drafts, On This Day & 28-Week Writing Rhythm](./assets/preview-astral-desk.png)

- **Quiet greeting & instant start**: Shifts gently across morning, afternoon, evening, and late-night sessions alongside your writing streak and note count, with a Quick Switcher search bar (`Ctrl/Cmd + O`), **New note**, and a smart **Daily note** button (works automatically with core Daily Notes or Periodic Notes).
- **Pick up last night's draft — or rediscover an old gem**: Lists your **last 3 real drafts** on the left (automatically skipping 0-word empty stubs) next to a daily **Rediscover a note** card on the right that surfaces **"On this day"** notes from past years and mature pieces with clean excerpts — tap **Shuffle** anytime for a fresh spark.
- **28-week writing rhythm & one-click doors**: Glance at your 28-week writing calendar (16 weeks on Mobile) alongside four quiet numbers (`this wk`, `linked`, `words`, `7d new`), or step straight into **Open dashboard**, **Knowledge Astrolabe**, or **Export postcard** from the bottom bar.
- **Keep Obsidian's blank tab anytime**: Works on both Desktop and Mobile. Prefer a minimal button or stock Obsidian? Switch **Settings → Orrery Smoked Prism → New tab page** between **Astral desk start page**, **Quick dashboard button only**, and **Default empty tab** in one click.

---

## 3. A 5-Second "Good Start" Dashboard (Not a KPI Spreadsheet)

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

## 4. Knowledge Astrolabe: See Your Whole Vault on One Star Map (Desktop)

A single note tells you what you thought Tuesday night; a star map shows how a whole year of thinking actually holds together. Zoom out to see your entire vault in orbit, then dive into any topic's local backlink web and open the exact note you need.

![Knowledge Astrolabe — Live Orbital Star Map, Optical Views & Dive into a Topic's Backlink Web](./assets/demo-astrolabe-voyage.gif)

![Knowledge Astrolabe — Real-Vault Topic Backlink Web with Cyan-In / Gold-Out Links & Open Note](./assets/preview-astrolabe-voyage.png)

- **Works with the folders you already have**: No need to reorganize your vault first. Your existing folders arrange onto concentric orbits automatically — separating active projects, ongoing topics & evergreen notes, clippings, daily inbox captures, and archives — or open **Orbit settings** to point any ring at your own folders, rename labels, and hide rings you don't use.
- **Dive into any topic's backlink web**: Click **Enter** (or double-click any topic cluster) to zoom into its local web of notes. Directional **cyan-in · gold-out** lines show at a glance who cites whom; click any star to browse its incoming and outgoing neighbors on the right and hit **Open note** to start editing.
- **Three optical views & gentle tidy-up filters**: Flip between **Astrolabe** (topic layout), **Vitality** (recently active vs. resting notes), and **Flow** (how raw clippings and drafts mature into lasting notes and projects). Slide **Scattered ↔ Astrolabe** anytime to spotlight **Orphans**, **Broken** links, **Duplicates**, or **Unclassified** notes.
- **Built-in 3,000-note reference galaxy (Desktop canvas)**: Toggle **Organized example (3,000)** in the top bar whenever you want to explore a richly linked reference vault and compare its link density next to yours. Knowledge Astrolabe is built for Desktop screens; on Mobile, the plugin stays light and snappy with Astral Desk and the Vault Dashboard.

---

## 5. Redacted Vault Postcard & Health Checkup Receipt

Want to mark a writing milestone or keep a seasonal snapshot of your second brain without exposing a single private note title or folder name? The built-in studio paints print-crisp PNG cards right on your device, with redaction turned on before you touch a slider.

![Orrery Postcard & Health Receipt Studio — Live Privacy Tiers, Layouts & Paper Finishes](./assets/demo-postcard-studio.gif)

| Exported `16:9` Postcard · Smoked Obsidian (Structure Only) | Exported `3:4` Checkup Receipt · Daylight Crystal (Pure Galaxy) |
| :---: | :---: |
| ![Exported Redacted Vault Postcard — Smoked Obsidian Observatory](./assets/preview-postcard-studio.png) | ![Exported Vault Health Checkup Receipt — Daylight Crystal](./assets/preview-health-receipt.png) |

- **Zero-leak privacy by default**: Opens in **Pure galaxy** mode, stripping out your vault name, every folder name, and every note title so only the shape and rhythm of your constellation appear. Switch to **Structure only** for anonymous `Area A / B / C` rings, or **Full vault** for public demos (still zero private note titles).
- **Print-ready dark & daylight paper finishes**: Frame your star map or yearly writing heatmap as a `16:9` widescreen desktop wallpaper, a `1:1` square social card, or a `3:4` vertical gallery print — across dark **Obsidian** and **Warm amber** finishes or crisp **Daylight** and **Alabaster** paper stocks, with space for a short personal caption.
- **A lighthearted checkup receipt (with 8 writer personalities)**: Flip to the `3:4` **Health receipt** to get a `0–100` vault health dial, a batch-sync date recovery badge, one of **8 bilingual writer personalities** (from *Perpetual link weaver* and *Midnight thought collector* to *Digital hamster syndrome*), and **2 gentle tidy-up prescriptions** for broken links or forgotten orphans.
- **One-click copy or PNG save, removable mark**: Hit **Copy image** to paste straight into a chat or post, or **Save PNG** (downloads on Desktop, saves cleanly into your vault on Mobile). Uncheck **Show subtle Orrery mark** anytime for a completely blank-margin export.

---

<a id="install"></a>

## Install in 30 Seconds

### Official Obsidian Community Plugins (Recommended)

1. Open **Settings → Community Plugins** (turn off **Restricted Mode** if prompted) and click **Browse**.
2. Search for **Orrery Smoked Prism**, click **Install**, then **Enable**.
3. Keep Obsidian's base theme on **Default**.
4. Press **`Ctrl/Cmd + T`** to open a new tab — **Astral Desk** is already waiting, with one-click buttons at the bottom for your **Dashboard**, **Knowledge Astrolabe** (Desktop), and **Postcard Studio**. Tweak palettes and glow live anytime in **Settings → Orrery Smoked Prism**.

Works on **Windows, macOS, Linux, iOS, and Android** (`Obsidian 1.8.7+`).

<details>
<summary>Alternative: Install via BRAT (for pre-release builds)</summary>

1. Install and enable **BRAT** from Obsidian Community Plugins.
2. Open **Settings → BRAT → Add Beta Plugin** and paste `https://github.com/air-yan/orrery-smoked-prism`.
3. Enable **Orrery Smoked Prism** in **Settings → Community Plugins**.

</details>

---

## Feedback & Community

- **Bug reports & feature requests (English & Chinese)**: Open an issue on [**GitHub Issues**](https://github.com/air-yan/orrery-smoked-prism/issues) with your Obsidian version, plugin version, active theme, and a screenshot if applicable.
- **Chinese WeChat community group (`Orrery × Obsidian 知识库交流群`)**: For Chinese-speaking Obsidian users, plugin discussions, vault tidy-up checklists, and early companion-plugin beta sharing are hosted in the partner **Orrery** team's official WeChat group (moderated daily by **CC**; English-speaking users should use GitHub Issues above). Open [**www.orrery-ai.com/group**](https://www.orrery-ai.com/group) or scan below:

  <a href="https://www.orrery-ai.com/group"><img src="https://www.orrery-ai.com/group-qr.png" alt="Orrery × Obsidian Chinese WeChat Community Group QR Code" width="180" /></a>

  *Chinese-speaking WeChat group hosted by CC (partner operating entity may appear on the WeChat verification screen — safe to join).*

---

## Built for Real-World Setups

- **Scoped button styles**: Button styling targets native Obsidian settings, modals, and plugin lists only, leaving **Excalidraw** swatches/toolbars, **Calendar** grids, and third-party icon buttons completely untouched.
- **Third-party theme safety**: Global optical appearance automatically yields whenever a community theme (such as Baseline, Minimal, or Border) is active, so custom callouts and frameless window controls (`- □ ×`) stay 100% untouched while Dashboard, Knowledge Astrolabe, Postcard, and Astral Desk remain fully available. Switch Obsidian back to the **Default** theme whenever you want the smoked optical skin.
- **Native plugin harmony**: Includes tailored visual integration for **Notebook Navigator**, **Vertical Tabs**, **Quiet Outline**, **Dataview** tables, and **Task Progress Bar**.
- **Built-in bold & italic colors**: Matches body text by default (`None`), with native Obsidian dropdown presets and color pickers built in, so no Style Settings plugin is required.
- **Find any switch from Obsidian's Settings search**: Type `aurora`, `new tab`, `orbit`, or `standalone` straight into Obsidian's global Settings search bar (`Obsidian 1.13+`) to jump right to that toggle, with clean popout settings windows and crisp light-mode notices on `Obsidian 1.16+` (compatible back to `Obsidian 1.8.7+`).

---

## Independent Open Source & Orrery Ecosystem

**Orrery Smoked Prism** is an independently maintained, open-source co-built plugin created for the Obsidian community and the [**Orrery**](https://www.orrery-ai.com/?ref=smoked-prism) ecosystem (a local-first Markdown AI desktop workbench built by friends at the Orrery team). Inside Obsidian, Smoked Prism stays **100% free, offline-first, and open source under `GPL-3.0`** with zero account walls, zero telemetry, and zero runtime network requests.

- Want a completely silent setup? Turn on **Pure standalone mode** in **Settings → Orrery Smoked Prism** to hide every static link to Orrery Desktop and the community group across the dashboard, example galaxy, and settings footer.
- Curious about local-first Markdown AI tools on the same local folder, or looking for the Chinese community group? Visit **[www.orrery-ai.com](https://www.orrery-ai.com/?ref=smoked-prism)** or **[www.orrery-ai.com/group](https://www.orrery-ai.com/group)**.

---

## Privacy, Disclosures & Credits

- **100% local & offline**: All analytics, charts, star maps, redacted postcards, health checkup receipts, and optical effects run strictly inside Obsidian using native Vault and MetadataCache APIs.
- **Zero telemetry, zero runtime network requests, verifiable builds**: No tracking, no analytics beacons, no login, no update popups, no bundled or remote QR images inside the plugin runtime, and no paywall. Every release is built cleanly from public source in CI against Obsidian's official plugin and browser-compatibility rules, with verifiable build provenance attached to each download.
- **Transparent static links & optional watermark**: Static informational links to [**Orrery Desktop**](https://www.orrery-ai.com/?ref=smoked-prism) and the community group page ([**`https://www.orrery-ai.com/group`**](https://www.orrery-ai.com/group), appearing only in the Settings footer and below the Dashboard Health tab) are plain browser links carrying no vault metrics or identifiers, make zero background requests, and can be hidden in one click via **Pure standalone mode**. Postcard and health receipt exports include an optional subtle mark that disappears completely when unchecked.
- **Tribute & license**: Visual styling is inspired by [**`RMvdesi/obsidian-prism`**](https://github.com/RMvdesi/obsidian-prism) and its upstream [**`0DNANCY/agy-claude-style`**](https://github.com/0DNANCY/agy-claude-style) (both Antigravity desktop UI themes, not Obsidian plugins). Licensed under **GNU GPL v3.0**; see [`LICENSE`](./LICENSE) and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).
