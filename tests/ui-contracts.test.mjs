import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let mod;
let qrMod;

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

  const qrResult = await esbuild.build({
    entryPoints: [path.join(ROOT, 'src', 'community-qr.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'es2022',
    write: false,
    plugins: [
      {
        name: 'obsidian-stub',
        setup(build) {
          build.onResolve({ filter: /^obsidian$/ }, () => ({
            path: 'obsidian',
            namespace: 'obsidian-stub'
          }));
          build.onLoad({ filter: /.*/, namespace: 'obsidian-stub' }, () => ({
            contents: 'export class Modal { constructor(app) { this.app = app; } open() {} close() {} setTitle() {} }',
            loader: 'js'
          }));
        }
      }
    ]
  });
  const qrCode = qrResult.outputFiles[0].text;
  const qrDataUrl = `data:text/javascript;base64,${Buffer.from(qrCode, 'utf8').toString('base64')}`;
  qrMod = await import(qrDataUrl);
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

  it('embeds the exact lossless offline PNG QR code as a local data URI with verified SHA-256 and 396x396 dimensions', () => {
    const uri = qrMod.ORRERY_GROUP_QR_DATA_URI;
    assert.equal(typeof uri, 'string');
    assert.equal(uri.startsWith('data:image/png;base64,'), true);
    const pngBytes = Buffer.from(uri.slice('data:image/png;base64,'.length), 'base64');
    assert.equal(pngBytes.length, 10391);
    assert.equal(pngBytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(pngBytes.readUInt32BE(16), 396);
    assert.equal(pngBytes.readUInt32BE(20), 396);
    const digest = crypto.createHash('sha256').update(pngBytes).digest('hex');
    assert.equal(digest, '8a4ee15bf5acfba84a09c9c9af7b62adf20d39a2d28f5cd531d75a0990d8ef22');
    assert.equal(digest, qrMod.ORRERY_GROUP_QR_SHA256);
  });

  it('gates both Scheme B friend-link entry points behind shouldShowCommunityLinks and uses clean Orrery × Obsidian group copy', () => {
    const core = fs.readFileSync(path.join(ROOT, 'src', 'prism-core.js'), 'utf8');
    const calls = core.match(/renderCommunityFriendCard\s*\(/g) ?? [];
    assert.equal(calls.length, 2, 'Expected exactly 2 Scheme B entry points (Health tab + Settings footer)');
    assert.match(core, /if\s*\(shouldShowCommunityLinks\(pureStandalone\)\)\s*\{\s*renderCommunityFriendCard\(shell/);
    assert.match(core, /if\s*\(shouldShowCommunityLinks\(pureStandalone\)\)\s*\{\s*renderCommunityFriendCard\(stack/);

    assert.equal(qrMod.COMMUNITY_QR_COPY.zh.cardTitle, 'Orrery × Obsidian 交流群');
    assert.equal(qrMod.COMMUNITY_QR_COPY.zh.compactTitle, '友情链接 · Orrery × Obsidian 交流群');
    assert.equal(qrMod.COMMUNITY_QR_COPY.zh.modalTitle, 'Orrery × Obsidian 交流群');
    assert.equal(
      qrMod.COMMUNITY_QR_COPY.zh.modalHint,
      '手机微信扫码直接进 Orrery × Obsidian 交流群，无需先加好友。'
    );
    assert.equal('modalSafeNote' in qrMod.COMMUNITY_QR_COPY.zh, false);
    assert.equal('modalSafeNote' in qrMod.COMMUNITY_QR_COPY.en, false);

    assert.equal(qrMod.COMMUNITY_QR_COPY.en.cardTitle, 'Orrery × Obsidian community group');
    assert.equal(qrMod.COMMUNITY_QR_COPY.en.modalTitle, 'Orrery × Obsidian group (Chinese WeChat)');
    assert.match(qrMod.COMMUNITY_QR_COPY.en.cardDesc, /GitHub issues/);
    assert.match(qrMod.COMMUNITY_QR_COPY.en.modalHint, /GitHub issues/);

    const readmeEn = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
    const readmeZh = fs.readFileSync(path.join(ROOT, 'README.zh-CN.md'), 'utf8');
    const qrSrc = fs.readFileSync(path.join(ROOT, 'src', 'community-qr.ts'), 'utf8');
    for (const [label, text] of [
      ['src/community-qr.ts', qrSrc],
      ['src/prism-core.js', core],
      ['README.md', readmeEn],
      ['README.zh-CN.md', readmeZh]
    ]) {
      for (const banned of [/主理人/, /合作运营主体/, /partner operating/i, /Hosted daily/i, /hosted by CC/i, /moderated daily by/i]) {
        assert.equal(banned.test(text), false, `Removed disclaimer ${banned} must not appear in ${label}`);
      }
    }
  });

  it('renders the canonical official Orrery BrandMark SVG via createElementNS with exact geometry and theme colors', () => {
    const createStubDoc = () => ({
      createElementNS(ns, tag) {
        const attrs = {};
        const children = [];
        return {
          ns,
          tag,
          attrs,
          children,
          setAttribute(k, v) {
            attrs[k] = String(v);
          },
          appendChild(child) {
            children.push(child);
            return child;
          }
        };
      }
    });

    const doc = createStubDoc();
    const svg = qrMod.createOrreryBrandMarkSvg(doc, 38);
    assert.equal(svg.ns, 'http://www.w3.org/2000/svg');
    assert.equal(svg.tag, 'svg');
    assert.equal(svg.attrs.viewBox, '0 0 256 256');
    assert.equal(svg.attrs.width, '38');
    assert.equal(svg.attrs.height, '38');
    assert.equal(svg.attrs.fill, 'none');
    assert.equal(svg.children.length, 4);

    const [ring, arc, node, glint] = svg.children;
    assert.equal(ring.tag, 'circle');
    assert.deepEqual(ring.attrs, {
      class: 'op-comm-brand-ring',
      cx: '128',
      cy: '129.5',
      r: '75',
      stroke: 'currentColor',
      'stroke-width': '20.5'
    });
    assert.equal(arc.tag, 'path');
    assert.deepEqual(arc.attrs, {
      class: 'op-comm-brand-arc',
      d: 'M87 139.5C82.75 114.5 96.5 93.5 116.75 86.75C130.5 82.25 145 84.75 155 91.75',
      stroke: 'currentColor',
      'stroke-width': '12.5',
      'stroke-linecap': 'round'
    });
    assert.equal(node.tag, 'circle');
    assert.deepEqual(node.attrs, {
      class: 'op-comm-brand-node',
      cx: '163',
      cy: '103.5',
      r: '13.5',
      'stroke-width': '1'
    });
    assert.equal(glint.tag, 'ellipse');
    assert.deepEqual(glint.attrs, {
      class: 'op-comm-brand-glint',
      cx: '159',
      cy: '99.5',
      rx: '4.25',
      ry: '3',
      fill: '#ECFEFF',
      'fill-opacity': '0.45'
    });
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

  it('keeps plugin runtime source free of remote image URLs, network APIs, and raw HTML sinks', () => {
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
      /https?:\/\/[^\s'"`)]+\.(?:png|jpe?g|gif|webp|svg)\b/i,
      /\bfetch\s*\(/,
      /\bXMLHttpRequest\b/,
      /\brequestUrl\b/,
      /\bWebSocket\b/,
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

  it('styles Scheme B BrandMark + QR plates cleanly without dead orbit/safe rules, !important, or :has()', () => {
    const cleanCss = css.replace(/\/\*[\s\S]*?\*\//g, '');
    assert.match(cleanCss, /\.op-comm-badge\s*\{[\s\S]*?color:\s*#ECEFF5;/i);
    assert.match(cleanCss, /body\.theme-light\s+\.op-comm-badge[\s\S]*?color:\s*#141821;/i);
    assert.match(cleanCss, /\.op-comm-brand-node\s*\{[\s\S]*?fill:\s*#22D3EE;[\s\S]*?stroke:\s*#CCFBF1;/i);
    assert.match(cleanCss, /body\.theme-light\s+\.op-comm-brand-node\s*\{[\s\S]*?fill:\s*#0EA5B7;[\s\S]*?stroke:\s*rgba\(14,\s*165,\s*183,\s*0\.25\);/i);
    assert.equal(cleanCss.includes('.op-comm-modal-safe'), false);
    assert.equal(cleanCss.includes('.op-comm-orbit-'), false);
    assert.match(cleanCss, /\.op-comm-card\s+\.op-comm-qr-wrap\s+button\.op-comm-qr-btn\s*\{[\s\S]*?background-color:\s*#FFFFFF;/i);
    assert.match(cleanCss, /\.op-comm-modal-plate\s*\{[\s\S]*?background-color:\s*#FFFFFF;/i);
    assert.match(cleanCss, /\.modal\.op-community-qr-modal\s*\{[\s\S]*?max-width:\s*436px;/);
    assert.equal(/:has\s*\(/i.test(cleanCss), false, 'styles.css must not use :has()');
  });
});
