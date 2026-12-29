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

describe('third-party theme safety and Scheme A uiMode contracts (#6)', () => {
  it('identifies third-party themes while keeping Default and Orrery themes native', () => {
    assert.equal(mod.isThirdPartyThemeName(''), false);
    assert.equal(mod.isThirdPartyThemeName('   '), false);
    assert.equal(mod.isThirdPartyThemeName(undefined), false);
    assert.equal(mod.isThirdPartyThemeName('Orrery Dark'), false);
    assert.equal(mod.isThirdPartyThemeName('Baseline'), true);
    assert.equal(mod.isThirdPartyThemeName('Minimal'), true);
  });

  it('normalizes legacy always and unknown uiMode values smoothly to auto', () => {
    assert.equal(mod.normalizeUiMode('auto'), 'auto');
    assert.equal(mod.normalizeUiMode('dashboard-only'), 'dashboard-only');
    assert.equal(mod.normalizeUiMode('always'), 'auto');
    assert.equal(mod.normalizeUiMode(''), 'auto');
    assert.equal(mod.normalizeUiMode(undefined), 'auto');
    assert.equal(mod.normalizeUiMode('unexpected'), 'auto');
  });

  it('always yields optical UI on third-party themes, including migrated legacy always mode', () => {
    assert.equal(mod.shouldEnableOpticalUi('auto', ''), true);
    assert.equal(mod.shouldEnableOpticalUi('auto', 'Baseline'), false);
    assert.equal(mod.shouldEnableOpticalUi('always', 'Baseline'), false);
    assert.equal(mod.shouldEnableOpticalUi('always', ''), true);
    assert.equal(mod.shouldEnableOpticalUi('dashboard-only', ''), false);
    assert.equal(mod.shouldEnableOpticalUi('dashboard-only', 'Baseline'), false);
  });

  it('never forces optical UI when toggling on a third-party theme and cleanly toggles on Default', () => {
    const guarded = mod.resolveToggleOpticalUiAction({
      uiActive: false,
      uiMode: 'auto',
      themeName: 'Baseline'
    });
    assert.deepEqual(guarded, { nextUiMode: 'auto', noticeKind: 'third-party-guard' });

    const guardedFromLegacyAlways = mod.resolveToggleOpticalUiAction({
      uiActive: true,
      uiMode: 'always',
      themeName: 'Baseline'
    });
    assert.deepEqual(guardedFromLegacyAlways, { nextUiMode: 'auto', noticeKind: 'third-party-guard' });

    const guardedFromDashOnly = mod.resolveToggleOpticalUiAction({
      uiActive: false,
      uiMode: 'dashboard-only',
      themeName: 'Baseline'
    });
    assert.deepEqual(guardedFromDashOnly, { nextUiMode: 'auto', noticeKind: 'third-party-guard' });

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

  it('reports Scheme A status banner states cleanly without forced-third-party or active-always branches', () => {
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
      'yielding'
    );
    assert.equal(
      mod.resolveOpticalUiStatusKind({ uiActive: true, uiMode: 'always', themeName: '' }),
      'active-auto'
    );
    assert.equal(
      mod.resolveOpticalUiStatusKind({ uiActive: true, uiMode: 'auto', themeName: '' }),
      'active-auto'
    );
  });

  it('removes always option and dead warning/forced branches from runtime UI and stylesheet', () => {
    const core = fs.readFileSync(path.join(ROOT, 'src', 'prism-core.js'), 'utf8');
    const cssText = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
    assert.equal(core.includes("['always'"), false);
    assert.equal(core.includes('statusTitleForcedThirdParty'), false);
    assert.equal(core.includes('toggleNoticeYieldRestored'), false);
    assert.equal(cssText.includes('.op-set-dot.is-warn'), false);
  });

  it('excludes .callout from prism rim targeting on third-party themes while keeping it on Default', () => {
    assert.equal(mod.getRimSelectorForTheme(true, '').includes('.callout'), true);
    assert.equal(mod.getRimSelectorForTheme(true, 'Baseline').includes('.callout'), false);
    assert.equal(mod.getRimSelectorForTheme(false, ''), mod.DASHBOARD_RIM_SELECTOR);
  });

  it('scopes modal rim targeting to .modal-container so full-window popout modals are never targeted (#6)', () => {
    for (const sel of [mod.RIM_SELECTORS_DEFAULT, mod.RIM_SELECTORS_THIRD_PARTY]) {
      const parts = sel.split(',').map((s) => s.trim());
      assert.equal(parts.includes('.modal-container .modal:not(.mod-settings)'), true);
      assert.equal(parts.includes('.modal:not(.mod-settings)'), false);
    }
  });

  it('distinguishes legacy Obsidian RGB callout triplets from Obsidian 1.16+ CSS colors', () => {
    assert.equal(mod.isRgbTripletValue('8, 109, 221'), true);
    assert.equal(mod.isRgbTripletValue(' 102,157,246 '), true);
    assert.equal(mod.isRgbTripletValue('#669DF6'), false);
    assert.equal(mod.isRgbTripletValue('rgb(2, 122, 255)'), false);
    assert.equal(mod.isRgbTripletValue('var(--color-blue)'), false);
    assert.equal(mod.isRgbTripletValue(''), false);
    assert.equal(mod.isRgbTripletValue(undefined), false);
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

  it('guarantees readable notice contrast across .notice and .notice-message without !important or .mod-native regressions (#3, #4)', () => {
    const cleanCss = css.replace(/\/\*[\s\S]*?\*\//g, '');
    assert.match(cleanCss, /--notice-background:\s*var\(--op-menu-bg\);/);
    assert.match(cleanCss, /--notice-color:\s*var\(--op-fg\);/);
    assert.match(cleanCss, /\.notice-container\s+\.notice:not\(\.mod-native\)\s+\.notice-message[\s\S]*?color:\s*var\(--op-fg\);/);
    assert.match(cleanCss, /\.notice-container\s+\.notice:not\(\.mod-native\)\s+a,[\s\S]*?color:\s*var\(--op-link\);/);
    assert.equal(
      /\.notice(?::not\(\.mod-native\))?\s*\{[^}]*position\s*:\s*relative/i.test(cleanCss),
      false,
      '.notice rules must not force position: relative (breaks .notice.mod-native hiding)'
    );
    assert.equal(/!\s*important/i.test(cleanCss), false, 'styles.css must not contain !important');
  });

  it('prevents popout settings/community modals from stacking above third-party frameless titlebar controls (#6)', () => {
    assert.match(
      css,
      /html\s+body\.op-ui-active\.is-popout-modal\s*>\s*\.modal,[\s\S]*?position:\s*static;[\s\S]*?z-index:\s*auto;/
    );
    assert.match(
      css,
      /html\s+body\.op-ui-active\s+\.modal-container\s+\.modal\s*\{\s*z-index:\s*2;\s*\}/
    );
    assert.match(
      css,
      /body\.is-popout-modal\s*>\s*\.modal\[data-op-prism-rim="1"\]::after\s*\{\s*display:\s*none;\s*\}/
    );
    assert.match(
      css,
      /body\.op-ui-active\.theme-dark:not\(\.op-third-party-theme\)\s*\{\s*--titlebar-background:\s*var\(--op-sidebar\);/
    );
    assert.match(
      css,
      /body\.op-ui-active\.theme-light:not\(\.op-third-party-theme\)\s*\{\s*--titlebar-background:\s*var\(--op-sidebar\);/
    );
  });

  it('guards custom callout overrides and --callout-radius against third-party themes while supporting Obsidian 1.16+ colors (#6)', () => {
    const cleanCss = css.replace(/\/\*[\s\S]*?\*\//g, '');
    const bodyActiveBlock = cleanCss.match(/body\.op-ui-active\s*\{([\s\S]*?)\}/);
    assert.ok(bodyActiveBlock, 'Expected body.op-ui-active rule block');
    assert.equal(
      bodyActiveBlock[1].includes('--callout-radius'),
      false,
      '--callout-radius must not be set unconditionally on body.op-ui-active'
    );
    assert.match(
      cleanCss,
      /body\.op-ui-active:not\(\.op-third-party-theme\):not\(\.callouts-outlined\):not\(\.callouts-padded\)\s*\{\s*--callout-radius:\s*3px;\s*\}/
    );
    assert.match(
      cleanCss,
      /body\.op-ui-active:not\(\.op-third-party-theme\):not\(\.callouts-outlined\):not\(\.callouts-padded\)\s+\.callout\s*\{[\s\S]*?--op-callout-tint:\s*var\(--callout-color\);/
    );
    assert.match(
      cleanCss,
      /body\.op-ui-active\.op-callout-rgb:not\(\.op-third-party-theme\):not\(\.callouts-outlined\):not\(\.callouts-padded\)\s+\.callout\s*\{\s*--op-callout-tint:\s*rgb\(var\(--callout-color\)\);\s*\}/
    );
    assert.match(
      cleanCss,
      /body\.op-third-party-theme\s+\.callout\[data-op-prism-rim="1"\]::after/
    );
  });

  it('handles popout window lifecycle cleanly: existing floatingSplit, AbortController teardown, deferred focus, and pointer doc tracking', () => {
    const core = fs.readFileSync(path.join(ROOT, 'src', 'prism-core.js'), 'utf8');
    assert.match(core, /this\._bodyObservers\s*=\s*new Map\(\)/);
    assert.match(core, /this\._windowAbortControllers\s*=\s*new Map\(\)/);
    assert.match(core, /this\._bindExistingPopoutWindows\(\)/);
    assert.match(core, /this\.app\.workspace\.on\('window-close'[\s\S]*?this\._unbindWindowDoc\(doc\)/);
    assert.match(core, /_hasAnyFocusedDoc\(\)/);
    assert.match(core, /this\._lastPointerDoc\s*=\s*evtDoc/);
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
