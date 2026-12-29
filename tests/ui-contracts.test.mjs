import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let mod;

before(async () => {
  const result = await esbuild.build({
    entryPoints: [path.join(ROOT, 'src', 'ui-contracts.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'es2022',
    write: false
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  mod = await import(dataUrl);
});

describe('third-party theme safety and toggle contracts (#6)', () => {
  it('identifies third-party themes while keeping Default and Orrery themes native', () => {
    assert.equal(mod.isThirdPartyThemeName(''), false);
    assert.equal(mod.isThirdPartyThemeName('   '), false);
    assert.equal(mod.isThirdPartyThemeName(undefined), false);
    assert.equal(mod.isThirdPartyThemeName('Orrery Dark'), false);
    assert.equal(mod.isThirdPartyThemeName('Baseline'), true);
    assert.equal(mod.isThirdPartyThemeName('Minimal'), true);
  });

  it('auto-yields on third-party themes and only activates on explicit always mode', () => {
    assert.equal(mod.shouldEnableOpticalUi('auto', ''), true);
    assert.equal(mod.shouldEnableOpticalUi('auto', 'Baseline'), false);
    assert.equal(mod.shouldEnableOpticalUi('always', 'Baseline'), true);
    assert.equal(mod.shouldEnableOpticalUi('dashboard-only', ''), false);
    assert.equal(mod.shouldEnableOpticalUi('dashboard-only', 'Baseline'), false);
  });

  it('never silently switches uiMode to always when toggling optical UI on a third-party theme', () => {
    const guarded = mod.resolveToggleOpticalUiAction({
      uiActive: false,
      uiMode: 'auto',
      themeName: 'Baseline'
    });
    assert.deepEqual(guarded, { nextUiMode: 'auto', noticeKind: 'third-party-guard' });

    const guardedFromDashOnly = mod.resolveToggleOpticalUiAction({
      uiActive: false,
      uiMode: 'dashboard-only',
      themeName: 'Baseline'
    });
    assert.deepEqual(guardedFromDashOnly, { nextUiMode: 'auto', noticeKind: 'third-party-guard' });

    const yieldRestored = mod.resolveToggleOpticalUiAction({
      uiActive: true,
      uiMode: 'always',
      themeName: 'Baseline'
    });
    assert.deepEqual(yieldRestored, { nextUiMode: 'auto', noticeKind: 'yield-restored' });

    const defaultOff = mod.resolveToggleOpticalUiAction({
      uiActive: true,
      uiMode: 'auto',
      themeName: ''
    });
    assert.deepEqual(defaultOff, { nextUiMode: 'dashboard-only', noticeKind: 'off' });

    const defaultOn = mod.resolveToggleOpticalUiAction({
      uiActive: false,
      uiMode: 'dashboard-only',
      themeName: ''
    });
    assert.deepEqual(defaultOn, { nextUiMode: 'auto', noticeKind: 'on' });
  });

  it('reports accurate status banner states for auto, forced-third-party, always, yielding, and dashboard-only', () => {
    assert.equal(
      mod.resolveOpticalUiStatusKind({ uiActive: false, uiMode: 'dashboard-only', themeName: '' }),
      'dashboard-only'
    );
    assert.equal(
      mod.resolveOpticalUiStatusKind({ uiActive: false, uiMode: 'auto', themeName: 'Baseline' }),
      'yielding'
    );
    assert.equal(
      mod.resolveOpticalUiStatusKind({ uiActive: true, uiMode: 'always', themeName: 'Baseline' }),
      'forced-third-party'
    );
    assert.equal(
      mod.resolveOpticalUiStatusKind({ uiActive: true, uiMode: 'always', themeName: '' }),
      'active-always'
    );
    assert.equal(
      mod.resolveOpticalUiStatusKind({ uiActive: true, uiMode: 'auto', themeName: '' }),
      'active-auto'
    );
  });

  it('excludes .callout from prism rim targeting on third-party themes while keeping it on Default', () => {
    assert.equal(mod.getRimSelectorForTheme(true, '').includes('.callout'), true);
    assert.equal(mod.getRimSelectorForTheme(true, 'Baseline').includes('.callout'), false);
    assert.equal(mod.getRimSelectorForTheme(false, ''), mod.DASHBOARD_RIM_SELECTOR);
  });
});

describe('static community link and standalone mode contracts', () => {
  it('uses a clean static group URL without tracking query parameters', () => {
    const parsed = new URL(mod.ORRERY_GROUP_URL);
    assert.equal(parsed.origin, 'https://www.orrery-ai.com');
    assert.equal(parsed.pathname, '/group');
    assert.equal(parsed.search, '');
    assert.equal(parsed.hash, '');
  });

  it('hides external community links when pureStandaloneMode is enabled', () => {
    assert.equal(mod.shouldShowCommunityLinks(false), true);
    assert.equal(mod.shouldShowCommunityLinks(undefined), true);
    assert.equal(mod.shouldShowCommunityLinks(true), false);
  });
});

describe('CSS contrast, popout modal chrome, callout guard, and runtime safety invariants', () => {
  const css = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');

  it('guarantees readable notice contrast across .notice and .notice-message without !important (#3, #4)', () => {
    const cleanCss = css.replace(/\/\*[\s\S]*?\*\//g, '');
    assert.match(cleanCss, /--notice-background:\s*var\(--op-menu-bg\);/);
    assert.match(cleanCss, /--notice-color:\s*var\(--op-fg\);/);
    assert.match(cleanCss, /\.notice-container\s+\.notice\s+\.notice-message[\s\S]*?color:\s*var\(--op-fg\);/);
    assert.match(cleanCss, /\.notice-container\s+\.notice\s+a,[\s\S]*?color:\s*var\(--op-link\);/);
    assert.equal(/!\s*important/i.test(cleanCss), false, 'styles.css must not contain !important');
  });

  it('prevents popout settings modal from stacking above third-party frameless titlebar controls (#6)', () => {
    assert.match(
      css,
      /html\s+body\.op-ui-active\.is-popout-modal\s*>\s*\.modal,[\s\S]*?position:\s*static;[\s\S]*?z-index:\s*auto;/
    );
    assert.match(
      css,
      /html\s+body\.op-ui-active\s+\.modal-container\s+\.modal\s*\{\s*z-index:\s*2;\s*\}/
    );
  });

  it('guards custom callout overrides against third-party and Baseline callout classes (#6)', () => {
    assert.match(
      css,
      /body\.op-ui-active:not\(\.op-third-party-theme\):not\(\.callouts-outlined\):not\(\.callouts-padded\)\s+\.callout\s*\{/
    );
    assert.match(
      css,
      /body\.op-third-party-theme\s+\.callout\[data-op-prism-rim="1"\]::after/
    );
  });

  it('keeps plugin runtime source free of QR images, network APIs, and raw HTML sinks', () => {
    const collect = (dir) => {
      const out = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) out.push(...collect(full));
        else if (entry.isFile() && /\.(ts|js)$/.test(entry.name)) out.push(full);
      }
      return out;
    };
    const forbidden = [
      /group-qr\.png/i,
      /\bfetch\s*\(/,
      /\bXMLHttpRequest\b/,
      /\brequestUrl\b/,
      /\binnerHTML\b/,
      /\bouterHTML\b/,
      /\binsertAdjacentHTML\b/
    ];
    for (const file of collect(path.join(ROOT, 'src'))) {
      const content = fs.readFileSync(file, 'utf8');
      for (const pattern of forbidden) {
        assert.equal(
          pattern.test(content),
          false,
          `Forbidden pattern ${pattern} found in ${path.relative(ROOT, file)}`
        );
      }
    }
  });
});
