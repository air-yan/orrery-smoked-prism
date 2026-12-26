import fs from 'node:fs';
import path from 'node:path';
import stylelint from 'stylelint';

const ROOT = process.cwd();

// Mirrors obsidianmd/obsidian-workflows (src/lint.ts -> community-workers/src/worker/electronVersions.json)
const ELECTRON_VERSIONS = {
  25: '1.4.5',
  28: '1.5.8',
  30: '1.6.5',
  31: '1.7.4',
  37: '1.9.12',
  39: '1.11.4',
};
const DEFAULT_ELECTRON = 39;

function semverToNum(v) {
  const [major = 0, minor = 0, patch = 0] = String(v).split('.').map(Number);
  return major * 100_000 + minor * 1_000 + patch;
}

function getMinElectronVersion(minAppVersion) {
  if (!minAppVersion) return DEFAULT_ELECTRON;
  const target = semverToNum(minAppVersion);
  let result = Math.min(...Object.keys(ELECTRON_VERSIONS).map(Number));
  for (const [electronStr, obsidianVersion] of Object.entries(ELECTRON_VERSIONS)) {
    const electron = Number(electronStr);
    if (semverToNum(obsidianVersion) <= target) {
      result = Math.max(result, electron);
    }
  }
  return result;
}

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
const minElectron = getMinElectronVersion(manifest.minAppVersion);
const mappedObsidian = ELECTRON_VERSIONS[minElectron] ?? manifest.minAppVersion;

const config = {
  plugins: ['stylelint-no-unsupported-browser-features'],
  ignoreDisables: true,
  rules: {
    'function-url-scheme-disallowed-list': [
      ['http', 'https', 'file'],
      {
        severity: 'error',
        message: 'External URLs are not allowed in styles.css.',
      },
    ],
    'function-url-scheme-allowed-list': ['data'],
    'declaration-no-important': [
      true,
      {
        severity: 'warning',
        message: 'Avoid !important — override styles by increasing selector specificity or using CSS variables instead.',
      },
    ],
    'color-named': [
      'never',
      {
        severity: 'warning',
        message: 'Use hex colors or Obsidian CSS variables instead of named colors.',
      },
    ],
    'declaration-block-no-duplicate-properties': [true, { severity: 'warning' }],
    'plugin/no-unsupported-browser-features': [
      true,
      {
        severity: 'warning',
        browsers: [`electron >= ${minElectron}`],
        ignore: ['css-nesting', 'css-cascade-layers'],
      },
    ],
    'selector-pseudo-class-disallowed-list': [
      ['has'],
      {
        severity: 'warning',
        message: 'Avoid :has() — it can cause performance issues due to broad selector invalidation.',
      },
    ],
    'selector-pseudo-class-no-unknown': [
      true,
      {
        ignorePseudoClasses: ['global', 'local'],
        severity: 'warning',
      },
    ],
    'selector-pseudo-element-no-unknown': [true, { severity: 'warning' }],
    'selector-type-no-unknown': [true, { ignoreTypes: [], severity: 'warning' }],
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['layer', 'property', 'container'],
        severity: 'warning',
      },
    ],
    'unit-no-unknown': [true, { severity: 'warning' }],
    'property-disallowed-list': [['all'], { severity: 'warning' }],
  },
};

const result = await stylelint.lint({
  files: path.join(ROOT, 'styles.css'),
  config,
  configBasedir: path.join(ROOT, 'node_modules'),
});

let errors = 0;
let warnings = 0;

for (const item of result.results) {
  const rel = path.relative(ROOT, item.source ?? 'styles.css').replace(/\\/g, '/');
  for (const parseErr of item.parseErrors ?? []) {
    errors += 1;
    console.error(`[CSS ERROR] ${rel}:${parseErr.line ?? 0} ${parseErr.text ?? String(parseErr)}`);
  }
  for (const w of item.warnings ?? []) {
    if (w.severity === 'error') {
      errors += 1;
      console.error(`[CSS ERROR] ${rel}:${w.line}:${w.column} (${w.rule}) ${w.text}`);
    } else {
      warnings += 1;
      console.warn(`[CSS WARN]  ${rel}:${w.line}:${w.column} (${w.rule}) ${w.text}`);
    }
  }
}

console.log(
  `Official Stylelint scanner (minAppVersion=${manifest.minAppVersion} -> electron>=${minElectron}, Obsidian ${mappedObsidian}): ${errors} error(s), ${warnings} warning(s)`
);

if (errors > 0 || warnings > 0) {
  process.exit(1);
}
