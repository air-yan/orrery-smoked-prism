# Contributing to Orrery Smoked Prism

Thank you for your interest in contributing to **Orrery Smoked Prism**!

## Reporting Issues

Before opening an issue, please check existing issues to avoid duplicates. When reporting a bug, include:

- Obsidian version and operating system
- Active Obsidian theme and `Optical UI Scope` setting (`Auto`, `Always On`, or `Dashboard Only`)
- Steps to reproduce and any console errors from the Developer Console (`Ctrl/Cmd + Shift + I`)

## Local Development Setup

`main.js` and `styles.css` are direct JavaScript and CSS plugin sources with zero runtime npm dependencies. Node tooling is used strictly for local compliance linting:

```bash
npm install
npm run lint
```

## Compliance & Code Standards

All changes must pass `npm run lint` (`eslint-plugin-obsidianmd` with type-aware checks and manifest validation) with zero errors:

- Never use `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `eval`, or `new Function`. Build DOM and SVG nodes via Obsidian helpers (`createDiv`, `createEl`, `createSpan`) and `createElementNS`.
- Keep all plugin styles scoped in `styles.css` (or dynamic properties via `setCssProps`).
- Follow Obsidian's Developer Policies: 100% local execution, no client-side telemetry, and no remote asset loading.
- Use sentence case for English UI labels and settings text.

## Pull Request Workflow

1. Fork the repository and create a branch from `main`.
2. Make focused changes and verify both `npm run lint` and live behavior in an Obsidian test vault.
3. Open a pull request describing what changed and how you verified it.
