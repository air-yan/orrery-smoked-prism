# Smoked Prism

> **Smoked Obsidian optical UI, interactive cosmic horizon aurora, cursor-tracking 1.5px prismatic rim sheen, and damped-spring choreography — crafted as an all-in-one plugin for Obsidian.**
>
> **黑曜石烟熏光学界面 × 交互式宇宙极光地平线 × 1.5px 光标棱镜扫光 × 阻尼弹簧微动效 —— 一键启用的 Obsidian 光学视觉套件。**

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](./LICENSE)
[![Obsidian Desktop](https://img.shields.io/badge/Obsidian-Desktop%201.6%2B-7C3AED.svg)](https://obsidian.md)
[![Install via BRAT](https://img.shields.io/badge/Install-BRAT-0EA5E9.svg)](#-installation-via-brat--通过-brat-一键安装)

---

## 📸 Preview / 效果预览

![Smoked Prism — Smoked Obsidian Dark](./assets/preview-dark.png)

| Command Palette & 1.5px Prismatic Rim | Daylight Crystal (Light Mode) |
| :---: | :---: |
| ![Smoked Prism — Command Palette Rim](./assets/preview-command-palette.png) | ![Smoked Prism — Daylight Crystal Light](./assets/preview-light.png) |

---

## ✨ Tribute & Credits / 致敬与致谢

**Smoked Prism** is an affectionate cross-ecosystem tribute to [**Obsidian Prism (`RMvdesi/obsidian-prism`)**](https://github.com/RMvdesi/obsidian-prism) and its foundational upstream [**`0DNANCY/agy-claude-style`**](https://github.com/0DNANCY/agy-claude-style).

We loved the *Smoked Obsidian* optical design language, cosmic horizon glow, and damped-spring choreography inside Antigravity so much that we wanted to live inside that same visual atmosphere while writing notes in **Obsidian** — without naming collision against the existing community theme *Prism*.

> **Smoked Prism** 是向开源项目 [**RMvdesi/obsidian-prism**](https://github.com/RMvdesi/obsidian-prism) 及其上游 [**0DNANCY/agy-claude-style**](https://github.com/0DNANCY/agy-claude-style) 的跨生态致敬之作。  
> 我们在使用 Antigravity 时深深迷上了它那套 *Smoked Obsidian* 烟熏光学材质、宇宙极光地平线与丝滑的阻尼弹簧手感，因此将这套设计哲学与 WebGL2 着色器移植并适配进了 **Obsidian**，并以单一插件形式开箱即用（同时避开与社区现有纯 CSS 主题 *Prism* 重名）。

Full license texts and upstream copyright notices are preserved in [`LICENSE`](./LICENSE) and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).

---

## 🌟 Features / 核心特性

- **4 Smoked Optical Palettes / 四套光学材质色板**
  - Dark: **Smoked Obsidian** (cool obsidian glass) & **Warm Charcoal** (warm studio slate)
  - Light: **Daylight Crystal** (crisp sapphire crystal) & **Warm Alabaster** (editorial parchment)
- **5 Accent Spectrum Tones / 五种棱镜强调色调**
  - `Follow` (full 4-stop prism spectrum), `Cobalt`, `Iris`, `Amber`, and restrained `Mono`.
- **Interactive Cosmic Horizon / 交互式宇宙极光地平线**
  - Layered aurora gradients + perspective halftone stardust matrix along the root workspace floor that subtly shifts with pointer position (`--op-mouse-x`), swells gently when switching notes, and adapts across `Subtle`, `Balanced`, `Cosmic Immersion`, and `Off` (plus an optional experimental WebGL2 shader mode with automatic GPU fallback).
- **1.5px Cursor-Tracking Prismatic Rim / 1.5px 光标棱镜边缘扫光**
  - Pointer-tracked chromatic refraction across Command Palette, Modals, Menus, Popovers, Properties cards, Callouts, and Search inputs.
- **Damped-Spring Motion & Optical Craft / 阻尼弹簧动效与光学细节**
  - **Sidebar Glide Pill**: highlight capsule glides smoothly between files and settings tabs.
  - **Smooth Gliding Caret**: `55ms` cubic-bezier CodeMirror 6 caret glide.
  - **Optical Sonar Pulse**: backlink/jump highlight replaces harsh yellow flashes with a soft accent sonar ring.
  - **Zero-Jank Editor**: keeps the CodeMirror 6 text scroller fast and crisp while elevating shell surfaces, tapered hairlines, `<kbd>` graphite keycaps, and a compact status-bar reading progress HUD.
- **Zero Extra Dependencies / 零额外依赖**
  - Ships with a built-in native Obsidian Settings tab (`Settings → Smoked Prism`) — no *Style Settings* plugin required.

---

## 🚀 Installation via BRAT / 通过 BRAT 一键安装

> **All-in-one single repository**: installing this single plugin gives you the complete UI styling, interactive cosmic horizon, cursor optics, and built-in settings panel. Just keep Obsidian's base theme on **Default**.
>
> **单仓库一步到位**：只需在 BRAT 添加这一个插件仓库并开启即可拥有全套样式与光效，Obsidian 外观主题保持默认的 **Default（默认）** 即可。

1. Install **BRAT** (*Beta Reviewers Auto-update Tester*) from Obsidian Community Plugins and enable it.
2. Open **Settings → BRAT → Add Beta Plugin**.
3. Paste this repository URL:
   ```text
   https://github.com/air-yan/smoked-prism
   ```
4. Click **Add Plugin**, then enable **Smoked Prism** under **Settings → Community Plugins**.
5. Customize palette, accent tone, cosmic horizon intensity, and optical toggles in **Settings → Smoked Prism**.

### Manual Installation / 手动安装

1. Download `manifest.json`, `main.js`, and `styles.css` from the [latest Release](https://github.com/air-yan/smoked-prism/releases).
2. Place them into `<your-vault>/.obsidian/plugins/smoked-prism/`.
3. Reload Obsidian (`Ctrl/Cmd + R`) and enable **Smoked Prism** in **Settings → Community Plugins**.

---

## 🧩 Plugin Compatibility / 第三方插件适配

Includes native visual harmony rules for:
- **Notebook Navigator**
- **Vertical Tabs**
- **Quiet Outline**
- **Dataview** tables
- **Task Progress Bar**

---

## 📄 License / 开源协议

Licensed under the **GNU General Public License v3.0 (`GPL-3.0`)**. See [`LICENSE`](./LICENSE) and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) for details.
