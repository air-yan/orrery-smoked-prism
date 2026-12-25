import assert from 'node:assert/strict';
import path from 'node:path';
import { before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let mod;

before(async () => {
  const entry = `
    export * from './src/cosmos/types.ts';
    export * from './src/cosmos/orbit-config.ts';
    export * from './src/cosmos/copy.ts';
    export * from './src/cosmos/layout.ts';
    export * from './src/cosmos/sector-graph.ts';
    export * from './src/cosmos/transition.ts';
    export * from './src/cosmos/vault-adapter.ts';
    export * from './src/cosmos/showcase.ts';
  `;
  const result = await esbuild.build({
    stdin: {
      contents: entry,
      resolveDir: ROOT,
      sourcefile: 'cosmos-model-bundle.ts',
      loader: 'ts'
    },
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

describe('orbit-config', () => {
  it('normalizes invalid, duplicate, and all-hidden orbit settings safely', () => {
    const defaults = mod.normalizeCosmosOrbitSettings(null);
    assert.equal(defaults.autoDetectFallback, true);
    assert.equal(defaults.showCosmosRibbon, true);
    assert.equal(defaults.defaultSource, 'vault');
    assert.deepEqual(mod.getVisibleRingFlags(defaults), [true, true, true, true, true]);

    const messy = mod.normalizeCosmosOrbitSettings({
      folders: {
        project: [' ./1. Projects\\ ', '1. projects/', '', 42],
        wiki: ['3. Resources\\Orrery Wiki///', '3. Resources/Orrery Wiki']
      },
      autoDetectFallback: false,
      showCosmosRibbon: false,
      defaultSource: 'showcase',
      rings: {
        project: { visible: false, label: '  Long Custom Project Ring Name Exceeding Limit  ' },
        area: { visible: false, label: '' },
        resource: { visible: false, label: 'Refs' },
        inbox: { visible: false, label: '' },
        archive: { visible: false, label: '' }
      }
    });

    assert.deepEqual(messy.folders.project, ['1. Projects']);
    assert.deepEqual(messy.folders.wiki, ['3. Resources/Orrery Wiki']);
    assert.equal(messy.autoDetectFallback, false);
    assert.equal(messy.showCosmosRibbon, false);
    assert.equal(messy.defaultSource, 'showcase');
    assert.equal(messy.rings.project.label.length, 24);
    assert.equal(messy.rings.area.visible, true);
    assert.deepEqual(mod.getVisibleRingFlags(messy), [false, true, false, false, false]);
  });

  it('detects English, Chinese PARA folders, and nested Wiki inside Resources', () => {
    const detected = mod.detectVaultParaFolders([
      '.obsidian',
      '.trash',
      '0. Inbox',
      '1. Projects',
      '1. Projects/SubProject',
      '2. Areas',
      '3. Resources',
      '3. Resources/Orrery Wiki',
      '3. Resources/Orrery Wiki/Deep',
      '3. Resources/Papers',
      '4. Archives',
      '01-项目',
      '02-领域',
      '03-资料',
      '00-收件箱',
      '04-归档',
      '知识库'
    ]);

    assert.deepEqual(detected.inbox, ['0. Inbox', '00-收件箱']);
    assert.deepEqual(detected.project, ['01-项目', '1. Projects']);
    assert.deepEqual(detected.area, ['02-领域', '2. Areas']);
    assert.deepEqual(detected.resource, ['03-资料', '3. Resources']);
    assert.deepEqual(detected.archive, ['04-归档', '4. Archives']);
    assert.deepEqual(detected.wiki, ['知识库', '3. Resources/Orrery Wiki']);
  });
});

describe('vault-adapter', () => {
  const NOW_MS = Date.UTC(2026, 11, 16);

  it('applies longest-prefix explicit matching for nested Wiki inside Resources and strips prefixes', () => {
    const settings = mod.createDefaultCosmosOrbitSettings();
    settings.folders.project = ['1. Projects'];
    settings.folders.area = ['2. Areas'];
    settings.folders.resource = ['3. Resources'];
    settings.folders.wiki = ['3. Resources/Orrery Wiki', 'Wiki'];

    const graph = {
      nodes: [
        { name: 'MOC', path: '1. Projects/Alpha/MOC.md', degree: 1, mtime: NOW_MS - 86_400_000 },
        { name: 'Concept', path: '3. Resources/Orrery Wiki/Concept.md', degree: 2, mtime: NOW_MS - 86_400_000 },
        { name: 'EventBus', path: '3. Resources/Orrery Wiki/Systems/EventBus.md', degree: 1, mtime: NOW_MS - 86_400_000 },
        { name: 'Atomic', path: 'Wiki/Atomic.md', degree: 1, mtime: NOW_MS - 86_400_000 },
        { name: 'Attention', path: '3. Resources/Papers/Attention.md', degree: 1, mtime: NOW_MS - 86_400_000 },
        { name: 'Guide', path: '2. Areas/Craft/Guide.md', degree: 1, mtime: NOW_MS - 86_400_000 }
      ],
      links: [
        { source: '1. Projects/Alpha/MOC.md', target: '3. Resources/Orrery Wiki/Concept.md' },
        { source: '3. Resources/Orrery Wiki/Systems/EventBus.md', target: '3. Resources/Orrery Wiki/Concept.md' },
        { source: '3. Resources/Papers/Attention.md', target: '2. Areas/Craft/Guide.md' },
        { source: 'Wiki/Atomic.md', target: '2. Areas/Craft/Guide.md' }
      ]
    };

    const ds = mod.buildCosmosDatasetFromNoteGraph(graph, NOW_MS, 'en', settings);
    assert.equal(ds.hasExplicitMapping, true);
    assert.equal(ds.matchedSlotCount, 4);
    assert.equal(ds.summary.totalNotes, 6);
    assert.equal(ds.summary.linkedPct, 100);

    const byPath = new Map(ds.notes.map((n) => [n.relPath, n]));
    const concept = byPath.get('3. Resources/Orrery Wiki/Concept.md');
    const eventBus = byPath.get('3. Resources/Orrery Wiki/Systems/EventBus.md');
    const atomic = byPath.get('Wiki/Atomic.md');
    const paper = byPath.get('3. Resources/Papers/Attention.md');
    const moc = byPath.get('1. Projects/Alpha/MOC.md');

    assert.equal(concept.paraRing, 1);
    assert.equal(concept.celestialKind, 1);
    assert.equal(ds.domains[concept.domainIdx].name, 'Orrery Wiki');

    assert.equal(eventBus.paraRing, 1);
    assert.equal(eventBus.celestialKind, 1);
    assert.equal(ds.domains[eventBus.domainIdx].name, 'Systems');

    assert.equal(atomic.paraRing, 1);
    assert.equal(atomic.celestialKind, 1);
    assert.equal(ds.domains[atomic.domainIdx].name, 'Wiki');

    assert.equal(paper.paraRing, 2);
    assert.equal(paper.celestialKind, 2);

    assert.equal(moc.paraRing, 0);
    assert.equal(moc.celestialKind, 3);
  });

  it('respects autoDetectFallback=false for unmatched notes', () => {
    const settings = mod.createDefaultCosmosOrbitSettings();
    settings.folders.wiki = ['VaultWiki'];
    settings.autoDetectFallback = false;

    const graph = {
      nodes: [
        { name: 'Term', path: 'VaultWiki/Term.md', degree: 0 },
        { name: 'UnmappedProject', path: '1. Projects/Beta/Task.md', degree: 0 },
        { name: 'Loose', path: 'Loose.md', degree: 0 }
      ],
      links: []
    };

    const ds = mod.buildCosmosDatasetFromNoteGraph(graph, NOW_MS, 'en', settings);
    const byPath = new Map(ds.notes.map((n) => [n.relPath, n]));

    assert.equal(byPath.get('VaultWiki/Term.md').paraRing, 1);
    assert.equal(byPath.get('VaultWiki/Term.md').celestialKind, 1);
    assert.equal(byPath.get('1. Projects/Beta/Task.md').paraRing, 1);
    assert.equal(byPath.get('Loose.md').paraRing, 3);
    assert.equal((byPath.get('Loose.md').flags & mod.COSMOS_FLAGS.MISSING_DOMAIN) !== 0, true);
    assert.equal(ds.matchedSlotCount, 1);
  });

  it('hides rings cleanly, redistributes radial bands, filters notes/links, and honors custom labels', () => {
    const settings = mod.createDefaultCosmosOrbitSettings();
    settings.rings.project = { visible: true, label: 'Sprints' };
    settings.rings.area = { visible: true, label: 'Knowledge core' };
    settings.rings.resource = { visible: true, label: '' };
    settings.rings.inbox = { visible: false, label: 'Hidden inbox' };
    settings.rings.archive = { visible: false, label: 'Hidden archive' };

    const graph = {
      nodes: [
        { name: 'Launch', path: '1. Projects/V1/Launch.md', degree: 1 },
        { name: 'Design', path: '2. Areas/UX/Design.md', degree: 2 },
        { name: 'Paper', path: '3. Resources/UX/Paper.md', degree: 1 },
        { name: 'Idea', path: '0. Inbox/Idea.md', degree: 1 },
        { name: 'Old', path: '4. Archives/2024/Old.md', degree: 1 }
      ],
      links: [
        { source: '1. Projects/V1/Launch.md', target: '2. Areas/UX/Design.md' },
        { source: '3. Resources/UX/Paper.md', target: '2. Areas/UX/Design.md' },
        { source: '0. Inbox/Idea.md', target: '2. Areas/UX/Design.md' },
        { source: '4. Archives/2024/Old.md', target: '2. Areas/UX/Design.md' }
      ],
      unresolvedLinks: [
        { source: '0. Inbox/Idea.md', target: 'MissingDraft' },
        { source: '2. Areas/UX/Design.md', target: 'MissingSpec' }
      ]
    };

    const ds = mod.buildCosmosDatasetFromNoteGraph(graph, NOW_MS, 'en', settings);

    assert.equal(ds.notes.length, 3);
    assert.equal(ds.notes.some((n) => n.paraRing === 3 || n.paraRing === 4), false);
    assert.equal(ds.links.length, 2);
    assert.equal(ds.archives.length, 0);
    assert.equal(ds.summary.bufferCount, 0);
    assert.equal(ds.summary.brokenLinks, 1);
    assert.equal(ds.summary.linkedPct, 100);

    assert.equal(ds.paraRings[0].label, 'Sprints');
    assert.equal(ds.paraRings[1].label, 'Knowledge core');
    assert.equal(ds.paraRings[2].label, mod.COSMOS_COPY.en.paraRingNames[2]);
    assert.equal(ds.paraRings[3].visible, false);
    assert.equal(ds.paraRings[4].visible, false);
    assert.equal(ds.paraRings[3].rIn, ds.paraRings[3].rOut);
    assert.equal(ds.paraRings[4].rIn, ds.paraRings[4].rOut);
    assert.equal(ds.paraRings[0].rIn, 64);
    assert.equal(ds.paraRings[2].rOut, 550);

    const layout = mod.computeSpiralCosmosLayout(ds);
    assert.equal(Number.isFinite(layout.rRef), true);
    for (const pt of layout.orderBefore) {
      assert.equal(Number.isFinite(pt.ox) && Number.isFinite(pt.oy) && Number.isFinite(pt.oz), true);
    }
    for (const pt of layout.orderAfter) {
      assert.equal(Number.isFinite(pt.ax) && Number.isFinite(pt.ay) && Number.isFinite(pt.az), true);
    }
  });

  it('handles non-PARA plain vaults gracefully with matchedSlotCount=0', () => {
    const graph = {
      nodes: [
        { name: 'Pasta', path: 'Cooking/Pasta.md', degree: 1 },
        { name: 'Sauce', path: 'Cooking/Sauce.md', degree: 1 },
        { name: 'Kyoto', path: 'Travel/Kyoto.md', degree: 0 },
        { name: 'Scratch', path: 'Scratch.md', degree: 0 }
      ],
      links: [{ source: 'Cooking/Pasta.md', target: 'Cooking/Sauce.md' }]
    };

    const ds = mod.buildCosmosDatasetFromNoteGraph(graph, NOW_MS, 'zh');
    assert.equal(ds.matchedSlotCount, 0);
    assert.equal(ds.hasExplicitMapping, false);
    assert.equal(ds.domains.length, 2);
    assert.equal(ds.summary.totalNotes, 4);
    assert.equal(ds.summary.orphanCount, 2);
    assert.equal(ds.summary.linkedPct, 50);

    const scratch = ds.notes.find((n) => n.relPath === 'Scratch.md');
    assert.equal(scratch.paraRing, 3);

    const layout = mod.computeSpiralCosmosLayout(ds);
    assert.equal(layout.orderBefore.length, 4);
    assert.equal(layout.orderBefore.every((p) => Number.isFinite(p.ox) && Number.isFinite(p.oz)), true);
  });

  it('produces valid fallback layout when Area ring is hidden and only Resource ring is visible', () => {
    const settings = mod.createDefaultCosmosOrbitSettings();
    settings.rings.project.visible = false;
    settings.rings.area.visible = false;
    settings.rings.resource.visible = true;
    settings.rings.inbox.visible = false;
    settings.rings.archive.visible = false;

    const graph = {
      nodes: [
        { name: 'NoteA', path: '2. Areas/Tech/NoteA.md', degree: 1 },
        { name: 'Ref1', path: '3. Resources/Papers/Ref1.md', degree: 1 },
        { name: 'Ref2', path: '3. Resources/Books/Ref2.md', degree: 0 }
      ],
      links: [{ source: '3. Resources/Papers/Ref1.md', target: '2. Areas/Tech/NoteA.md' }]
    };

    const ds = mod.buildCosmosDatasetFromNoteGraph(graph, NOW_MS, 'en', settings);
    assert.equal(ds.notes.length, 2);
    assert.equal(ds.notes.every((n) => n.paraRing === 2), true);
    assert.equal(ds.links.length, 0);
    assert.equal(ds.paraRings[2].rIn, 64);
    assert.equal(ds.paraRings[2].rOut, 550);

    const layout = mod.computeSpiralCosmosLayout(ds);
    assert.equal(layout.rRef, 64);
    assert.equal(layout.projectAnchors.length, 0);
    assert.equal(layout.areaAnchors.length, 0);
    assert.equal(layout.orderBefore.every((p) => Number.isFinite(p.ox) && Number.isFinite(p.oz)), true);
  });
});

describe('layout', () => {
  it('redistributes orbital ring area across visible bands and guards all-hidden flags', () => {
    const bands = mod.computeOrbitalRingBands([10, 40, 20, 5, 15], 64, 550, [
      true,
      true,
      true,
      false,
      false
    ]);
    assert.equal(bands.length, 5);
    assert.equal(bands[0].rIn, 64);
    assert.equal(bands[2].rOut, 550);
    assert.equal(bands[3].rIn, 550);
    assert.equal(bands[3].rOut, 550);
    assert.equal(bands[4].rIn, 550);
    assert.equal(bands[4].rOut, 550);

    const visibleArea =
      bands[0].rOut ** 2 -
      bands[0].rIn ** 2 +
      (bands[1].rOut ** 2 - bands[1].rIn ** 2) +
      (bands[2].rOut ** 2 - bands[2].rIn ** 2);
    assert.ok(Math.abs(visibleArea - (550 ** 2 - 64 ** 2)) < 1e-3);

    const fallback = mod.computeOrbitalRingBands([10, 10, 10, 10, 10], 64, 550, [
      false,
      false,
      false,
      false,
      false
    ]);
    assert.equal(fallback[0].rIn, 64);
    assert.equal(fallback[0].rOut, 64);
    assert.equal(fallback[1].rIn, 64);
    assert.equal(fallback[1].rOut, 550);
  });

  it('skips nebulae for zero-width hidden project and area rings without NaN', () => {
    const base = mod.buildShowcaseCosmosDataset('en', 240);

    const hideProjectRings = base.paraRings.map((ring, idx) =>
      idx === 0 ? { ...ring, rIn: 64, rOut: 64, r: 64, visible: false } : ring
    );
    const layoutNoProj = mod.computeSpiralCosmosLayout({ ...base, paraRings: hideProjectRings });
    assert.equal(layoutNoProj.projectAnchors.length, 0);
    assert.equal(layoutNoProj.rRef, hideProjectRings[1].rIn);
    assert.equal(layoutNoProj.orderBefore.every((p) => Number.isFinite(p.ox) && Number.isFinite(p.oz)), true);

    const hideAreaRings = base.paraRings.map((ring, idx) =>
      idx === 1 ? { ...ring, rIn: ring.rIn, rOut: ring.rIn, r: ring.rIn, visible: false } : ring
    );
    const layoutNoArea = mod.computeSpiralCosmosLayout({ ...base, paraRings: hideAreaRings });
    assert.equal(layoutNoArea.areaAnchors.length, 0);
    assert.equal(layoutNoArea.orderAfter.every((p) => Number.isFinite(p.ax) && Number.isFinite(p.az)), true);
  });
});

describe('showcase', () => {
  it('generates a deterministic, sanitized 3,000-note 5-ring dataset in zh and en', () => {
    const zhA = mod.buildShowcaseCosmosDataset('zh', 3000);
    const zhB = mod.buildShowcaseCosmosDataset('zh', 3000);
    const en = mod.buildShowcaseCosmosDataset('en', 3000);

    assert.deepEqual(zhA, zhB);
    assert.equal(zhA.notes.length, 3000);
    assert.equal(en.notes.length, 3000);
    assert.equal(zhA.source, 'showcase');
    assert.equal(zhA.matchedSlotCount, 6);
    assert.equal(zhA.hasExplicitMapping, false);
    assert.equal(zhA.paraRings.every((r) => r.visible), true);
    assert.equal(en.paraRings.every((r) => r.visible), true);
    assert.ok(zhA.summary.linkedPct > 50 && zhA.summary.linkedPct <= 100);
    assert.ok(en.summary.linkedPct > 50 && en.summary.linkedPct <= 100);

    const forbidden = [
      'Orrery 桌面端发布战役',
      'ORRERY-',
      '首航六幕',
      '银月棱镜',
      'Silver Prism',
      'First Voyage',
      'Tauri',
      'nocheese',
      'stonework',
      'B站',
      '子时',
      '三通道',
      '交付物自动浮现',
      'Orrery Desktop'
    ];

    for (const ds of [zhA, en]) {
      const corpus = [
        ...ds.domains.flatMap((d) => [d.name, d.short, d.tagline, ...d.subClusters]),
        ...ds.projects.flatMap((p) => [p.name, p.short]),
        ...ds.archives.flatMap((a) => [a.name, a.short]),
        ...ds.notes.flatMap((n) => [n.title, n.relPath, ...n.tags])
      ].join('\n');

      for (const term of forbidden) {
        assert.equal(
          corpus.toLowerCase().includes(term.toLowerCase()),
          false,
          `Found forbidden showcase string: ${term}`
        );
      }
    }

    const layout = mod.computeSpiralCosmosLayout(zhA);
    assert.equal(layout.orderBefore.length, 3000);
    assert.equal(layout.orderAfter.length, 3000);
    assert.equal(layout.orderBefore.every((p) => Number.isFinite(p.ox) && Number.isFinite(p.oz)), true);
  });
});

describe('sector-graph', () => {
  it('classifies all sector node roles including wiki and builds a valid sector graph', () => {
    assert.equal(mod.classifySectorNodeRole({ paraRing: 0, celestialKind: 0 }), 'project');
    assert.equal(mod.classifySectorNodeRole({ paraRing: 1, celestialKind: 3 }), 'moc');
    assert.equal(mod.classifySectorNodeRole({ paraRing: 1, celestialKind: 1 }), 'wiki');
    assert.equal(mod.classifySectorNodeRole({ paraRing: 1, celestialKind: 0 }), 'note');
    assert.equal(mod.classifySectorNodeRole({ paraRing: 2, celestialKind: 2 }), 'resource');
    assert.equal(mod.classifySectorNodeRole({ paraRing: 3, celestialKind: 0 }), 'inbox');

    assert.equal(
      mod.formatSectorNodeTitle({ title: 'MOC', relPath: '2. Areas/01-Systems/MOC.md' }),
      'Systems / MOC'
    );
    assert.equal(
      mod.formatSectorNodeTitle({ title: 'EventBus', relPath: 'Wiki/Systems/EventBus.md' }),
      'EventBus'
    );

    const settings = mod.createDefaultCosmosOrbitSettings();
    settings.folders.project = ['1. Projects'];
    settings.folders.area = ['2. Areas'];
    settings.folders.wiki = ['3. Resources/Wiki'];
    settings.folders.resource = ['3. Resources'];
    settings.folders.inbox = ['0. Inbox'];

    const graph = {
      nodes: [
        { name: 'MOC', path: '2. Areas/Systems/MOC.md', degree: 3 },
        { name: 'Consensus', path: '3. Resources/Wiki/Systems/Consensus.md', degree: 2 },
        { name: 'Raft', path: '2. Areas/Systems/Raft.md', degree: 1 },
        { name: 'Release', path: '1. Projects/Core/Release.md', degree: 1 },
        { name: 'Paper', path: '3. Resources/Systems/Paper.md', degree: 1 },
        { name: 'Draft', path: '0. Inbox/Draft.md', degree: 1 }
      ],
      links: [
        { source: '3. Resources/Wiki/Systems/Consensus.md', target: '2. Areas/Systems/MOC.md' },
        { source: '2. Areas/Systems/Raft.md', target: '3. Resources/Wiki/Systems/Consensus.md' },
        { source: '1. Projects/Core/Release.md', target: '2. Areas/Systems/MOC.md' },
        { source: '3. Resources/Systems/Paper.md', target: '2. Areas/Systems/MOC.md' },
        { source: '0. Inbox/Draft.md', target: '2. Areas/Systems/MOC.md' }
      ]
    };

    const ds = mod.buildCosmosDatasetFromNoteGraph(graph, Date.UTC(2026, 11, 16), 'en', settings);
    const systemsIdx = ds.domains.findIndex((d) => d.name === 'Systems');
    assert.ok(systemsIdx >= 0);

    const sector = mod.buildSectorGraph(ds, systemsIdx);
    assert.equal(sector.domainName, 'Systems');
    assert.equal(sector.roleCounts.moc, 1);
    assert.equal(sector.roleCounts.wiki, 1);
    assert.equal(sector.roleCounts.project, 1);
    assert.equal(sector.roleCounts.note, 1);
    assert.equal(sector.roleCounts.resource, 1);
    assert.equal(sector.roleCounts.inbox, 1);
    assert.ok(sector.coreNodes.some((n) => n.role === 'wiki'));
    assert.equal(
      sector.nodes.every((n) => Number.isFinite(n.wx) && Number.isFinite(n.wy) && Number.isFinite(n.wz)),
      true
    );
  });
});

describe('transition and copy', () => {
  it('computes bounded dive and reveal poses across endpoints, midpoints, and NaN', () => {
    assert.equal(mod.TIER_ENTER_DURATION_MS, 680);
    assert.equal(mod.TIER_EXIT_DURATION_MS, 520);

    const diveStart = mod.computeCosmosDivePose(0);
    const diveMid = mod.computeCosmosDivePose(0.4);
    const diveEnd = mod.computeCosmosDivePose(1);
    const diveNan = mod.computeCosmosDivePose(Number.NaN);

    assert.equal(diveStart.alpha, 1);
    assert.equal(diveStart.zoomAdd, 0);
    assert.ok(diveMid.alpha > 0 && diveMid.alpha < 1);
    assert.ok(diveMid.focusPulse > 0);
    assert.equal(diveEnd.alpha, 0);
    assert.equal(diveEnd.zoomAdd, 1.38);
    assert.deepEqual(diveNan, diveStart);

    const revealStart = mod.computeSectorRevealPose(0);
    const revealMid = mod.computeSectorRevealPose(0.5);
    const revealEnd = mod.computeSectorRevealPose(1);

    assert.equal(revealStart.alpha, 0);
    assert.equal(revealStart.zoomMul, 0.72);
    assert.ok(revealMid.alpha > 0 && revealMid.alpha < 1);
    assert.equal(revealEnd.alpha, 1);
    assert.equal(revealEnd.zoomMul, 1);
    assert.equal(revealEnd.yawOffset, 0);
    assert.equal(revealEnd.labelAlpha, 1);
    assert.equal(revealEnd.labelLiftPx, 0);

    assert.equal(mod.shouldShowVoyageChrome(0.44), false);
    assert.equal(mod.shouldShowVoyageChrome(0.45), true);
    assert.equal(mod.shouldShowVoyageChrome(Number.NaN), false);
  });

  it('provides complete bilingual Lite HUD and Settings Studio copy', () => {
    for (const lang of ['zh', 'en']) {
      const ui = mod.COSMOS_COPY[lang];
      const settingsCopy = mod.COSMOS_SETTINGS_COPY[lang];
      assert.equal(ui.paraRingNames.length, 5);
      assert.equal(ui.paraRingShortNames.length, 5);
      assert.ok(ui.showcaseCardTitle.length > 0);
      assert.ok(ui.showcaseCardBody.length > 0);
      assert.ok(ui.showcaseCardCta.length > 0);
      assert.ok(ui.showcaseCompareHint(82, 34).includes('82'));
      assert.ok(ui.showcaseCompareHint(82, 34).includes('34'));
      assert.ok(ui.unmappedHint.length > 0);
      assert.ok(ui.configureOrbitsBtn.length > 0);
      for (const slot of mod.COSMOS_SLOT_ORDER) {
        assert.ok(settingsCopy.slots[slot].label.length > 0);
      }
      for (const ring of mod.COSMOS_RING_ORDER) {
        assert.ok(settingsCopy.rings[ring].defaultLabel.length > 0);
      }
    }
    assert.equal(mod.COSMOS_COPY.en.crumbVaultTitle, 'My galaxy');
    assert.equal(mod.COSMOS_COPY.en.crumbShowcaseTitle, 'Organized example');
    assert.equal(mod.COSMOS_COPY.en.orbitSettingsBtn, 'Orbit settings');
    assert.equal(mod.COSMOS_COPY.en.projectSectionTitle, 'Active projects');
    assert.equal(mod.COSMOS_COPY.en.areaSectionTitle, 'Evergreen areas');
    assert.equal(mod.COSMOS_COPY.en.reconOpenNote, 'Open note');
    assert.equal(mod.COSMOS_COPY.en.reconOpenSectorBtn, 'Enter sector');
  });
});
