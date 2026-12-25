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
    export * from './src/postcard/postcard-model.ts';
    export * from './src/postcard/postcard-renderer.ts';
    export * from './src/postcard/copy.ts';
    export * from './src/cosmos/orbit-config.ts';
    export * from './src/cosmos/vault-adapter.ts';
    export * from './src/cosmos/showcase.ts';
  `;
  const result = await esbuild.build({
    stdin: {
      contents: entry,
      resolveDir: ROOT,
      sourcefile: 'postcard-model-bundle.ts',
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

const SECRET_VAULT = 'TopSecretBoardVault';
const SAMPLE_STATS = {
  vaultName: SECRET_VAULT,
  totalNotes: 1284,
  totalWords: 428000,
  linkedRate: 78,
  currentStreak: 12,
  dateLabel: '2026-12-22',
  heatmap: [
    ['2026-12-20', 3],
    ['2026-12-21', 7],
    ['2026-12-22', 5]
  ]
};

describe('dimensions and theme resolution', () => {
  it('returns exact dimensions for 16:9, 3:4, and 1:1', () => {
    assert.deepEqual(mod.getPostcardDimensions('16:9'), { width: 1600, height: 900 });
    assert.deepEqual(mod.getPostcardDimensions('3:4'), { width: 1080, height: 1440 });
    assert.deepEqual(mod.getPostcardDimensions('1:1'), { width: 1200, height: 1200 });
  });

  it('resolves all 4 dark/light x obsidian/warm theme combinations', () => {
    assert.equal(mod.resolvePostcardTheme(true, 'warm'), 'warm');
    assert.equal(mod.resolvePostcardTheme(true, 'WARM'), 'warm');
    assert.equal(mod.resolvePostcardTheme(true, 'obsidian'), 'obsidian');
    assert.equal(mod.resolvePostcardTheme(true, undefined), 'obsidian');
    assert.equal(mod.resolvePostcardTheme(false, 'warm'), 'alabaster');
    assert.equal(mod.resolvePostcardTheme(false, 'obsidian'), 'daylight');
    assert.equal(mod.resolvePostcardTheme(false, ''), 'daylight');
  });
});

describe('formatters and persona', () => {
  it('formats compact counts and words consistently', () => {
    assert.equal(mod.formatCompactCount(1284), '1,284');
    assert.equal(mod.formatCompactCount(0), '0');
    assert.equal(mod.formatCompactCount(Number.NaN), '0');
    assert.equal(mod.formatCompactWords(428000), '428K');
    assert.equal(mod.formatCompactWords(1240000), '1.2M');
    assert.equal(mod.formatCompactWords(8420), '8,420');
    assert.equal(mod.formatCompactWords(0), '0');
  });

  it('computes deterministic vault personas in zh and en', () => {
    assert.equal(
      mod.computeVaultPersona({ ...SAMPLE_STATS, totalNotes: 0, totalWords: 0, linkedRate: 0, currentStreak: 0 }, 'zh'),
      '初醒观测者'
    );
    assert.equal(
      mod.computeVaultPersona({ ...SAMPLE_STATS, currentStreak: 35, linkedRate: 80 }, 'en'),
      'Stellar weaver'
    );
    assert.equal(mod.computeVaultPersona(SAMPLE_STATS, 'zh'), '星图建筑师');
    assert.equal(mod.computeVaultPersona(SAMPLE_STATS, 'en'), 'Star-chart architect');
    assert.equal(
      mod.computeVaultPersona({ ...SAMPLE_STATS, totalNotes: 120, linkedRate: 20, currentStreak: 9 }, 'zh'),
      '长夜著述者'
    );
    assert.equal(
      mod.computeVaultPersona({ ...SAMPLE_STATS, totalNotes: 120, totalWords: 50000, linkedRate: 20, currentStreak: 9 }, 'zh'),
      '深夜造星师'
    );
  });

  it('sanitizes exported PNG filenames safely', () => {
    const opts = {
      style: 'observatory',
      content: 'astrolabe',
      ratio: '3:4',
      privacy: 'pure',
      theme: 'daylight',
      caption: '',
      showWatermark: true,
      lang: 'en'
    };
    assert.equal(
      mod.buildPostcardFilename(opts, '2026-12-22'),
      'orrery-postcard-observatory-3x4-2026-12-22.png'
    );
    assert.equal(
      mod.buildPostcardFilename({ ...opts, style: 'gallery', ratio: '1:1' }, '2026/12/22 !!'),
      'orrery-postcard-gallery-1x1-2026-12-22.png'
    );
    assert.equal(
      mod.buildPostcardFilename({ ...opts, content: 'receipt', style: 'observatory', ratio: '3:4' }, '2026-12-25'),
      'orrery-checkup-observatory-3x4-2026-12-25.png'
    );
  });
});

describe('computeVaultCheckup and zero-watermark canvas invariant', () => {
  it('classifies all 8 bilingual checkup archetypes deterministically without NaN', () => {
    const empty = mod.computeVaultCheckup(
      { ...SAMPLE_STATS, totalNotes: 0, totalWords: 0, linkedRate: 0, currentStreak: 0 },
      'zh'
    );
    assert.equal(empty.archetype, '初醒观测站');
    assert.equal(empty.healthScore, 0);
    assert.equal(empty.rows.length, 4);
    assert.equal(empty.rxLines.length, 2);

    const multiverse = mod.computeVaultCheckup(
      { ...SAMPLE_STATS, health: { brokenLinkCount: 18, orphanRate: 20, healthScore: 66 } },
      'zh'
    );
    assert.equal(multiverse.archetype, '平行宇宙建筑师');
    assert.ok(multiverse.rxLines[0].includes('18'));

    const hamster = mod.computeVaultCheckup(
      {
        ...SAMPLE_STATS,
        totalNotes: 240,
        linkedRate: 30,
        health: { orphanCount: 150, orphanRate: 63, brokenLinkCount: 2, healthScore: 51 }
      },
      'zh'
    );
    assert.equal(hamster.archetype, '赛博仓鼠症');
    assert.equal(
      mod.computeVaultCheckup(
        {
          ...SAMPLE_STATS,
          totalNotes: 240,
          linkedRate: 30,
          health: { orphanCount: 150, orphanRate: 63, brokenLinkCount: 2, healthScore: 51 }
        },
        'en'
      ).archetype,
      'Digital hamster syndrome'
    );

    const inboxHoarder = mod.computeVaultCheckup(
      {
        ...SAMPLE_STATS,
        totalNotes: 120,
        linkedRate: 65,
        health: { brokenLinkCount: 1, orphanRate: 20, inboxCount: 24, healthScore: 72 }
      },
      'zh'
    );
    assert.equal(inboxHoarder.archetype, '深夜闪念收藏家');

    const dupArchivist = mod.computeVaultCheckup(
      {
        ...SAMPLE_STATS,
        totalNotes: 120,
        linkedRate: 70,
        health: { brokenLinkCount: 0, orphanRate: 15, inboxCount: 2, duplicateCount: 6, healthScore: 76 }
      },
      'en'
    );
    assert.equal(dupArchivist.archetype, 'Doppelganger archivist');

    const weaver = mod.computeVaultCheckup(
      {
        ...SAMPLE_STATS,
        totalNotes: 500,
        linkedRate: 85,
        health: { brokenLinkCount: 0, orphanCount: 10, orphanRate: 2, healthScore: 91, recoveredDatesCount: 312 }
      },
      'zh'
    );
    assert.equal(weaver.archetype, '双链永动机');
    assert.ok(weaver.recoveredBadge && weaver.recoveredBadge.includes('312'));
    assert.equal(weaver.rows[3].label, '同步日期纠偏');

    const essayist = mod.computeVaultCheckup(
      {
        ...SAMPLE_STATS,
        totalNotes: 80,
        totalWords: 260000,
        linkedRate: 55,
        health: { brokenLinkCount: 0, orphanRate: 25, healthScore: 74 }
      },
      'zh'
    );
    assert.equal(essayist.archetype, '深海长文潜水员');

    const organic = mod.computeVaultCheckup(
      {
        ...SAMPLE_STATS,
        totalNotes: 40,
        totalWords: 8000,
        linkedRate: 52,
        health: { brokenLinkCount: 1, orphanRate: 30, healthScore: 70 }
      },
      'en'
    );
    assert.equal(organic.archetype, 'Organic drift galaxy');
  });

  it('redacts vault and folder names in receipt mode and emits zero Orrery text when showWatermark is false across all 72 layout combinations', () => {
    const showcase = mod.buildShowcaseCosmosDataset('zh');
    const scene = mod.buildPostcardSceneFromCosmos(
      showcase,
      {
        ...SAMPLE_STATS,
        health: {
          healthScore: 64,
          orphanCount: 120,
          orphanRate: 48,
          brokenLinkCount: 14,
          staleRate: 35,
          duplicateCount: 3,
          inboxCount: 9,
          recoveredDatesCount: 188
        }
      },
      'zh'
    );

    const makeMockCanvas = () => {
      const drawnTexts = [];
      const noop = () => {};
      const grad = { addColorStop: noop };
      const ctx = {
        save: noop,
        restore: noop,
        beginPath: noop,
        closePath: noop,
        moveTo: noop,
        lineTo: noop,
        arc: noop,
        arcTo: noop,
        quadraticCurveTo: noop,
        roundRect: noop,
        clip: noop,
        fill: noop,
        stroke: noop,
        fillRect: noop,
        setLineDash: noop,
        createLinearGradient: () => grad,
        createRadialGradient: () => grad,
        measureText: (txt) => ({ width: String(txt).length * 8 }),
        fillText: (txt) => {
          drawnTexts.push(String(txt));
        }
      };
      return {
        canvas: { width: 0, height: 0, getContext: () => ctx },
        drawnTexts
      };
    };

    const styles = ['observatory', 'ticket', 'gallery'];
    const contents = ['astrolabe', 'hybrid', 'heatmap', 'receipt'];
    const ratios = ['16:9', '3:4', '1:1'];
    const langs = ['zh', 'en'];

    for (const style of styles) {
      for (const content of contents) {
        for (const ratio of ratios) {
          for (const lang of langs) {
            const optsOff = {
              style,
              content,
              ratio,
              privacy: 'pure',
              theme: 'obsidian',
              caption: '',
              showWatermark: false,
              lang
            };
            const { canvas, drawnTexts } = makeMockCanvas();
            mod.renderPostcardCanvas(canvas, scene, optsOff);
            const joined = drawnTexts.join(' | ');
            assert.equal(
              /orrery|smoked\s*prism/i.test(joined),
              false,
              `Watermark leaked for ${style}/${content}/${ratio}/${lang}: ${joined}`
            );
            assert.equal(
              joined.includes(SECRET_VAULT),
              false,
              `Secret vault leaked in pure mode for ${style}/${content}/${ratio}/${lang}`
            );

            const { canvas: canvasOn, drawnTexts: drawnOn } = makeMockCanvas();
            mod.renderPostcardCanvas(canvasOn, scene, { ...optsOff, showWatermark: true });
            assert.equal(
              /orrery/i.test(drawnOn.join(' | ')),
              true,
              `Expected Orrery watermark when showWatermark=true for ${style}/${content}/${ratio}/${lang}`
            );
          }
        }
      }
    }
  });
});

describe('buildPostcardSceneFromCosmos and privacy redaction', () => {
  const NOW_MS = Date.UTC(2026, 11, 22);

  it('projects a real multi-ring vault with bounded coords and non-colliding angles', () => {
    const secretDomains = ['ConfidentialIPO', 'MedicalRecords', 'FamilyTrust'];
    const nodes = [];
    const links = [];

    secretDomains.forEach((folder, dIdx) => {
      for (let i = 0; i < 8; i++) {
        nodes.push({
          name: `SecretNote-${dIdx}-${i}`,
          path: `2. Areas/${folder}/SecretNote-${dIdx}-${i}.md`,
          degree: i === 0 ? 5 : 2,
          mtime: NOW_MS - i * 86_400_000
        });
      }
      nodes.push({
        name: `Project-${dIdx}`,
        path: `1. Projects/${folder}/Project-${dIdx}.md`,
        degree: 3,
        mtime: NOW_MS - 86_400_000
      });
      nodes.push({
        name: `Ref-${dIdx}`,
        path: `3. Resources/${folder}/Ref-${dIdx}.md`,
        degree: 1,
        mtime: NOW_MS - 5 * 86_400_000
      });
      links.push({
        source: `1. Projects/${folder}/Project-${dIdx}.md`,
        target: `2. Areas/${folder}/SecretNote-${dIdx}-0.md`
      });
      links.push({
        source: `2. Areas/${folder}/SecretNote-${dIdx}-0.md`,
        target: `3. Resources/${folder}/Ref-${dIdx}.md`
      });
    });

    const dataset = mod.buildCosmosDatasetFromNoteGraph({ nodes, links }, NOW_MS, 'en');
    const scene = mod.buildPostcardSceneFromCosmos(dataset, SAMPLE_STATS, 'en');

    assert.equal(scene.anchors.length, 3);
    assert.ok(scene.points.length === nodes.length);
    assert.ok(scene.links.length > 0 && scene.links.length <= 80);

    // Bounded normalized coordinates and zero NaNs
    for (const pt of scene.points) {
      assert.ok(Number.isFinite(pt.nx) && pt.nx >= -1 && pt.nx <= 1);
      assert.ok(Number.isFinite(pt.ny) && pt.ny >= -1 && pt.ny <= 1);
      assert.ok(pt.ringIdx >= 0 && pt.ringIdx <= 4);
      assert.ok(Number.isFinite(pt.size) && pt.size > 0);
    }
    for (const lk of scene.links) {
      assert.ok(Number.isFinite(lk.x1) && lk.x1 >= -1 && lk.x1 <= 1);
      assert.ok(Number.isFinite(lk.y1) && lk.y1 >= -1 && lk.y1 <= 1);
      assert.ok(Number.isFinite(lk.x2) && lk.x2 >= -1 && lk.x2 <= 1);
      assert.ok(Number.isFinite(lk.y2) && lk.y2 >= -1 && lk.y2 <= 1);
    }

    // No domain anchor collides with 12 o'clock (-Math.PI / 2)
    for (const anchor of scene.anchors) {
      const diff = Math.abs(Math.atan2(Math.sin(anchor.angle + Math.PI / 2), Math.cos(anchor.angle + Math.PI / 2)));
      assert.ok(diff > 0.35, `Anchor angle ${anchor.angle} too close to 12 o'clock`);
    }

    // STRICT PRIVACY INVARIANT: pure mode
    const baseOpts = {
      style: 'observatory',
      content: 'astrolabe',
      ratio: '16:9',
      privacy: 'pure',
      theme: 'daylight',
      caption: 'Late night study',
      showWatermark: true,
      lang: 'en'
    };
    const pure = mod.redactPostcardText(scene, baseOpts);
    assert.equal(pure.ringLabels, null);
    assert.equal(pure.anchorLabels, null);
    const pureDump = JSON.stringify(pure);
    assert.equal(pureDump.includes(SECRET_VAULT), false);
    for (const name of secretDomains) {
      assert.equal(pureDump.includes(name), false);
    }

    // STRICT PRIVACY INVARIANT: structure mode
    const structure = mod.redactPostcardText(scene, { ...baseOpts, privacy: 'structure' });
    assert.equal(structure.ringLabels.length, 5);
    assert.deepEqual(structure.anchorLabels, ['Area A', 'Area B', 'Area C']);
    const structureDump = JSON.stringify(structure);
    assert.equal(structureDump.includes(SECRET_VAULT), false);
    for (const name of secretDomains) {
      assert.equal(structureDump.includes(name), false);
    }

    // FULL mode exposes real vault and domain names
    const full = mod.redactPostcardText(scene, { ...baseOpts, privacy: 'full' });
    assert.equal(full.title, SECRET_VAULT);
    assert.equal(full.ringLabels.length, 5);
    for (const name of secretDomains) {
      assert.ok(full.anchorLabels.some((lbl) => lbl.includes(name.slice(0, 10))));
    }
  });

  it('caps showcase 3,000-note dataset deterministically to <= 900 stars and <= 80 links', () => {
    const showcase = mod.buildShowcaseCosmosDataset('zh');
    const sceneA = mod.buildPostcardSceneFromCosmos(showcase, SAMPLE_STATS, 'zh');
    const sceneB = mod.buildPostcardSceneFromCosmos(showcase, SAMPLE_STATS, 'zh');

    assert.ok(sceneA.points.length <= 900 && sceneA.points.length > 0);
    assert.ok(sceneA.links.length <= 80);
    assert.ok(sceneA.anchors.length <= 7 && sceneA.anchors.length > 0);
    assert.deepEqual(sceneA.points.slice(0, 20), sceneB.points.slice(0, 20));
    assert.deepEqual(sceneA.links.slice(0, 10), sceneB.links.slice(0, 10));
  });

  it('handles an empty vault gracefully with zero NaNs', () => {
    const emptyDataset = mod.buildCosmosDatasetFromNoteGraph({ nodes: [], links: [] }, NOW_MS, 'zh');
    const emptyStats = {
      vaultName: '',
      totalNotes: 0,
      totalWords: 0,
      linkedRate: 0,
      currentStreak: 0,
      dateLabel: '2026-12-22',
      heatmap: []
    };
    const scene = mod.buildPostcardSceneFromCosmos(emptyDataset, emptyStats, 'zh');
    assert.equal(scene.points.length, 0);
    assert.equal(scene.anchors.length, 0);
    assert.equal(scene.links.length, 0);
    assert.equal(scene.ringLabels.length, 5);
    assert.equal(scene.personaLabel, '初醒观测者');

    const redacted = mod.redactPostcardText(scene, {
      style: 'gallery',
      content: 'astrolabe',
      ratio: '1:1',
      privacy: 'pure',
      theme: 'alabaster',
      caption: '',
      showWatermark: true,
      lang: 'zh'
    });
    assert.equal(redacted.title, '我的知识星海');
    assert.equal(redacted.ringLabels, null);
    assert.equal(redacted.anchorLabels, null);
  });
});

describe('POSTCARD_COPY bilingual completeness', () => {
  it('defines matching non-empty keys in zh and en', () => {
    const zh = mod.POSTCARD_COPY.zh;
    const en = mod.POSTCARD_COPY.en;
    assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort());
    assert.deepEqual(Object.keys(zh.styles).sort(), Object.keys(en.styles).sort());
    assert.deepEqual(Object.keys(zh.contents).sort(), Object.keys(en.contents).sort());
    assert.deepEqual(Object.keys(zh.ratios).sort(), Object.keys(en.ratios).sort());
    assert.deepEqual(Object.keys(zh.themes).sort(), Object.keys(en.themes).sort());
    assert.deepEqual(Object.keys(zh.privacy).sort(), Object.keys(en.privacy).sort());
    for (const [k, v] of Object.entries(en)) {
      if (typeof v === 'string') {
        assert.ok(v.trim().length > 0, `Empty en copy for ${k}`);
      }
    }
    for (const [k, v] of Object.entries(zh)) {
      if (typeof v === 'string') {
        assert.ok(v.trim().length > 0, `Empty zh copy for ${k}`);
      }
    }
  });
});
