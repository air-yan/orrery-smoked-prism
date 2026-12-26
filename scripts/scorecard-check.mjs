import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const CHECK_BUNDLE = process.argv.includes('--check-bundle');

function stripCssCommentsPreserveLines(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, (match) => match.replace(/[^\r\n]/g, ' '));
}

function stripJsCommentsPreserveLines(code) {
  let out = '';
  let i = 0;
  const len = code.length;
  let state = 'code'; // code | sq | dq | tpl | line | block
  while (i < len) {
    const ch = code[i];
    const next = i + 1 < len ? code[i + 1] : '';
    if (state === 'code') {
      if (ch === '/' && next === '/') {
        state = 'line';
        out += '  ';
        i += 2;
        continue;
      }
      if (ch === '/' && next === '*') {
        state = 'block';
        out += '  ';
        i += 2;
        continue;
      }
      if (ch === "'") {
        state = 'sq';
        out += ch;
        i++;
        continue;
      }
      if (ch === '"') {
        state = 'dq';
        out += ch;
        i++;
        continue;
      }
      if (ch === '`') {
        state = 'tpl';
        out += ch;
        i++;
        continue;
      }
      out += ch;
      i++;
    } else if (state === 'line') {
      if (ch === '\n' || ch === '\r') {
        state = 'code';
        out += ch;
      } else {
        out += ' ';
      }
      i++;
    } else if (state === 'block') {
      if (ch === '*' && next === '/') {
        state = 'code';
        out += '  ';
        i += 2;
      } else {
        out += ch === '\n' || ch === '\r' ? ch : ' ';
        i++;
      }
    } else if (state === 'sq' || state === 'dq') {
      const quote = state === 'sq' ? "'" : '"';
      if (ch === '\\' && i + 1 < len) {
        out += '  ';
        i += 2;
      } else if (ch === quote) {
        state = 'code';
        out += ch;
        i++;
      } else {
        out += ch === '\n' || ch === '\r' ? ch : ' ';
        i++;
      }
    } else if (state === 'tpl') {
      if (ch === '\\' && i + 1 < len) {
        out += '  ';
        i += 2;
      } else if (ch === '`') {
        state = 'code';
        out += ch;
        i++;
      } else {
        out += ch === '\n' || ch === '\r' ? ch : ' ';
        i++;
      }
    }
  }
  return out;
}

function collectSourceFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(full));
    } else if (entry.isFile() && /\.(ts|js)$/.test(entry.name) && !entry.name.endsWith('.d.ts')) {
      results.push(full);
    }
  }
  return results;
}

function scanPatternLines(cleanText, rawText, regex) {
  const hits = [];
  const cleanLines = cleanText.split(/\r?\n/);
  const rawLines = rawText.split(/\r?\n/);
  for (let idx = 0; idx < cleanLines.length; idx++) {
    const line = cleanLines[idx];
    const re = new RegExp(regex.source, regex.flags.includes('g') ? regex.flags : `${regex.flags}g`);
    let m;
    while ((m = re.exec(line)) !== null) {
      hits.push({ line: idx + 1, match: m[0], snippet: (rawLines[idx] ?? line).trim() });
    }
  }
  return hits;
}

const risks = [];
const warnings = [];

// 1. CSS checks on styles.css
const cssPath = path.join(ROOT, 'styles.css');
if (fs.existsSync(cssPath)) {
  const rawCss = fs.readFileSync(cssPath, 'utf8');
  const cleanCss = stripCssCommentsPreserveLines(rawCss);

  for (const hit of scanPatternLines(cleanCss, rawCss, /!\s*important\b/i)) {
    warnings.push({
      rule: 'css/no-important',
      file: 'styles.css',
      line: hit.line,
      message: `Avoid !important: ${hit.snippet}`,
    });
  }

  for (const hit of scanPatternLines(cleanCss, rawCss, /\bui-(?:monospace|sans-serif|serif|rounded)\b/)) {
    warnings.push({
      rule: 'css/no-extended-system-fonts',
      file: 'styles.css',
      line: hit.line,
      message: `Avoid unsupported extended-system-fonts keyword (${hit.match}): ${hit.snippet}`,
    });
  }

  for (const hit of scanPatternLines(cleanCss, rawCss, /:has\s*\(/)) {
    warnings.push({
      rule: 'css/no-has-selector',
      file: 'styles.css',
      line: hit.line,
      message: `Avoid :has() selector: ${hit.snippet}`,
    });
  }
}

// 2. Source checks on src/**/*.{ts,js}
const srcFiles = collectSourceFiles(path.join(ROOT, 'src'));
for (const file of srcFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const raw = fs.readFileSync(file, 'utf8');
  const clean = stripJsCommentsPreserveLines(raw);

  // Direct inline style assignment (Risk): el.style.<prop> = ...
  for (const hit of scanPatternLines(clean, raw, /\.style\.[a-zA-Z_$][\w$]*\s*=(?!=)/)) {
    risks.push({
      rule: 'dom/no-direct-style-assignment',
      file: rel,
      line: hit.line,
      message: `Sets styles directly instead of CSS classes / setCssProps / setCssStyles: ${hit.snippet}`,
    });
  }

  // setAttribute('style', ...) (Risk)
  for (const hit of scanPatternLines(raw, raw, /\.setAttribute\s*\(\s*['"`]style['"`]/)) {
    risks.push({
      rule: 'dom/no-style-attribute',
      file: rel,
      line: hit.line,
      message: `Sets style attribute directly: ${hit.snippet}`,
    });
  }

  // createElement(...) instead of Obsidian createEl helpers (Warning)
  for (const hit of scanPatternLines(clean, raw, /\.\s*createElement\s*\(/)) {
    warnings.push({
      rule: 'dom/prefer-create-el',
      file: rel,
      line: hit.line,
      message: `Uses createElement instead of Obsidian createEl helpers: ${hit.snippet}`,
    });
  }
}

// 3. Optional bundle verification on built main.js
const bundlePath = path.join(ROOT, 'main.js');
if (CHECK_BUNDLE || fs.existsSync(bundlePath)) {
  if (!fs.existsSync(bundlePath)) {
    risks.push({
      rule: 'bundle/missing',
      file: 'main.js',
      line: 1,
      message: '--check-bundle requested but main.js does not exist',
    });
  } else {
    const bundle = fs.readFileSync(bundlePath, 'utf8');
    const cleanBundle = stripJsCommentsPreserveLines(bundle);
    const styleHits = scanPatternLines(cleanBundle, bundle, /\.style\.[a-zA-Z_$][\w$]*\s*=(?!=)/);
    for (const hit of styleHits) {
      risks.push({
        rule: 'bundle/no-direct-style-assignment',
        file: 'main.js',
        line: hit.line,
        message: `Bundled direct style assignment: ${hit.snippet.slice(0, 120)}`,
      });
    }
    const createElHits = scanPatternLines(cleanBundle, bundle, /\.\s*createElement\s*\(/);
    for (const hit of createElHits) {
      warnings.push({
        rule: 'bundle/prefer-create-el',
        file: 'main.js',
        line: hit.line,
        message: `Bundled createElement call: ${hit.snippet.slice(0, 120)}`,
      });
    }
  }
}

// 4. Ensure bundled main.js is not tracked in git
try {
  const tracked = execFileSync('git', ['ls-files', 'main.js'], { cwd: ROOT, encoding: 'utf8' }).trim();
  if (tracked) {
    warnings.push({
      rule: 'git/no-committed-main-js',
      file: 'main.js',
      line: 1,
      message: 'Bundled main.js must not be committed to git in a TypeScript plugin repo',
    });
  }
} catch {
  // Outside git worktree or git unavailable; skip git tracking check.
}

const byRule = new Map();
for (const item of [...risks, ...warnings]) {
  byRule.set(item.rule, (byRule.get(item.rule) ?? 0) + 1);
}

console.log(`Scorecard check: ${risks.length} risk(s), ${warnings.length} warning(s)`);
for (const [rule, count] of byRule.entries()) {
  console.log(`  - ${rule}: ${count}`);
}

if (risks.length > 0 || warnings.length > 0) {
  console.log('');
  for (const r of risks) {
    console.error(`[RISK] ${r.file}:${r.line} (${r.rule}) ${r.message}`);
  }
  for (const w of warnings) {
    console.warn(`[WARN] ${w.file}:${w.line} (${w.rule}) ${w.message}`);
  }
  process.exit(1);
}
