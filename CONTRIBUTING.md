# Contributing to Orrery Smoked Prism

Thank you for your interest in contributing to **Orrery Smoked Prism**!

## Reporting Issues

Before opening an issue, please check existing issues to avoid duplicates. When reporting a bug, include:

- Obsidian version and operating system
- Active Obsidian theme and `Optical UI Scope` setting (`Auto`, `Always On`, or `Dashboard Only`)
- Steps to reproduce and any console errors from the Developer Console (`Ctrl/Cmd + Shift + I`)

## Local Development Setup

`Orrery Smoked Prism` is built from TypeScript (`src/`) and `styles.css` with zero runtime npm dependencies. Bundled `main.js` is never committed to git and is generated cleanly at build/release time.

```bash
npm ci
npm run release:check
```

## Compliance & Pre-Release Hard Gate

Obsidian's community directory temporarily delists an already-published plugin if a new release introduces even a single automated review `Error`. Every commit to `main`, every pull request, and every release tag must pass `npm run release:check` with **0 errors and 0 warnings**:

- `npm run typecheck` — TypeScript strict type-checking (`tsc --noEmit`)
- `npm run lint:js` — `eslint-plugin-obsidianmd` with type-aware checks and `--max-warnings=0`
- `npm run lint:css` — Official Obsidian Stylelint ruleset (`stylelint` + `stylelint-no-unsupported-browser-features`, mapping `manifest.json` `minAppVersion` to Obsidian's Electron baseline, banning `!important`, `:has()`, named colors, and unsupported browser features)
- `node scripts/scorecard-check.mjs` — Strict community-scanner rules matching Obsidian's pinned online scanner (bans direct `.style.<prop> =` assignments including `= ''`, `.createElement(`, committed `main.js`, and verifies bundled `main.js`)
- `npm test` & `npm run build` — Full unit test suite and clean bundle verification

Core coding standards:

- Never use `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `eval`, or `new Function`. Build DOM and SVG nodes via Obsidian helpers (`createDiv`, `createEl`, `createSpan`) and `createElementNS`.
- Keep all plugin styles scoped in `styles.css` (or dynamic CSS custom properties via `setCssProps` / `style.setProperty('--...', ...)`). Never assign element inline properties (`el.style.cursor = ...`) or use `!important`.
- Follow Obsidian's Developer Policies: 100% local execution, no client-side telemetry, and no remote asset loading.
- Use sentence case for English UI labels and settings text.

## Pull Request & Release Workflow

1. Fork or branch from `main`.
2. Run `npm run release:check` locally and verify visual behavior in an isolated Obsidian test vault.
3. Never tag a release until `npm run release:check` passes locally; `.github/workflows/release.yml` also blocks GitHub Release creation on any lint, Stylelint, Scorecard, test, or metadata mismatch.
