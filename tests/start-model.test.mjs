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
    export * from './src/start/start-model.ts';
    export * from './src/start/copy.ts';
  `;
  const result = await esbuild.build({
    stdin: {
      contents: entry,
      resolveDir: ROOT,
      sourcefile: 'start-model-bundle.ts',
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

describe('normalizeEmptyTabMode', () => {
  it('defaults to start-page and honors valid explicit modes', () => {
    assert.equal(mod.normalizeEmptyTabMode(undefined), 'start-page');
    assert.equal(mod.normalizeEmptyTabMode(null), 'start-page');
    assert.equal(mod.normalizeEmptyTabMode('invalid'), 'start-page');
    assert.equal(mod.normalizeEmptyTabMode('start-page'), 'start-page');
    assert.equal(mod.normalizeEmptyTabMode('quick-button'), 'quick-button');
    assert.equal(mod.normalizeEmptyTabMode('off'), 'off');
  });

  it('falls back to off when rawMode is invalid and legacyShowBtn is false', () => {
    assert.equal(mod.normalizeEmptyTabMode(undefined, false), 'off');
    assert.equal(mod.normalizeEmptyTabMode('unknown', false), 'off');
    assert.equal(mod.normalizeEmptyTabMode(undefined, true), 'start-page');
    assert.equal(mod.normalizeEmptyTabMode('quick-button', false), 'quick-button');
  });
});

describe('resolveGreetingPeriod', () => {
  it('maps boundary hours accurately across all four periods', () => {
    assert.equal(mod.resolveGreetingPeriod(0), 'late-night');
    assert.equal(mod.resolveGreetingPeriod(4), 'late-night');
    assert.equal(mod.resolveGreetingPeriod(5), 'morning');
    assert.equal(mod.resolveGreetingPeriod(11), 'morning');
    assert.equal(mod.resolveGreetingPeriod(12), 'afternoon');
    assert.equal(mod.resolveGreetingPeriod(17), 'afternoon');
    assert.equal(mod.resolveGreetingPeriod(18), 'evening');
    assert.equal(mod.resolveGreetingPeriod(21), 'evening');
    assert.equal(mod.resolveGreetingPeriod(22), 'late-night');
    assert.equal(mod.resolveGreetingPeriod(23), 'late-night');
  });
});

describe('formatRelativeTime', () => {
  it('formats minutes, today, last night, days, and older dates in zh and en', () => {
    const now = new Date(2026, 11, 22, 14, 30, 0).getTime();

    assert.equal(mod.formatRelativeTime(now - 20_000, now, 'zh'), '刚刚');
    assert.equal(mod.formatRelativeTime(now - 20_000, now, 'en'), 'Just now');

    assert.equal(mod.formatRelativeTime(now - 18 * 60_000, now, 'zh'), '18 分钟前');
    assert.equal(mod.formatRelativeTime(now - 18 * 60_000, now, 'en'), '18m ago');

    const earlierToday = new Date(2026, 11, 22, 9, 15, 0).getTime();
    assert.equal(mod.formatRelativeTime(earlierToday, now, 'zh'), '今天 09:15');
    assert.equal(mod.formatRelativeTime(earlierToday, now, 'en'), 'Today 09:15');

    const lastNight = new Date(2026, 11, 21, 23, 42, 0).getTime();
    assert.equal(mod.formatRelativeTime(lastNight, now, 'zh'), '昨晚 23:42');
    assert.equal(mod.formatRelativeTime(lastNight, now, 'en'), 'Last night 23:42');

    const threeDaysAgo = new Date(2026, 11, 19, 10, 0, 0).getTime();
    assert.equal(mod.formatRelativeTime(threeDaysAgo, now, 'zh'), '3 天前');
    assert.equal(mod.formatRelativeTime(threeDaysAgo, now, 'en'), '3d ago');

    const oldDate = new Date(2026, 6, 5, 10, 0, 0).getTime();
    assert.equal(mod.formatRelativeTime(oldDate, now, 'zh'), '2026-07-05');
    assert.equal(mod.formatRelativeTime(oldDate, now, 'en'), '2026-07-05');
  });
});

describe('extractCleanExcerpt', () => {
  it('strips frontmatter, code fences, callout headers, headings, embeds, and inline markup', () => {
    const md = [
      '---',
      'title: Demo',
      'tags: [prism, obsidian]',
      '---',
      '# Heading Should Disappear',
      '',
      '> [!NOTE] Callout Header',
      '> Quoted insight with **bold**, *italic*, ==highlight==, and `code`.',
      '',
      '```ts',
      'const ignored = true;',
      '```',
      '',
      '![[cover.png]]',
      '![alt](https://example.com/pic.png)',
      'See [[Target Note|display alias]], [[Plain Note]], and [external link](https://example.com).'
    ].join('\n');

    const excerpt = mod.extractCleanExcerpt(md, 300);
    assert.equal(excerpt.includes('title: Demo'), false);
    assert.equal(excerpt.includes('Heading Should Disappear'), false);
    assert.equal(excerpt.includes('[!NOTE]'), false);
    assert.equal(excerpt.includes('const ignored'), false);
    assert.equal(excerpt.includes('cover.png'), false);
    assert.equal(excerpt.includes('pic.png'), false);
    assert.equal(excerpt.includes('**'), false);
    assert.equal(excerpt.includes('=='), false);
    assert.equal(excerpt.includes('`'), false);
    assert.ok(excerpt.includes('Quoted insight with bold, italic, highlight, and code.'));
    assert.ok(excerpt.includes('See display alias, Plain Note, and external link.'));
  });

  it('truncates long text with ellipsis and handles empty input cleanly', () => {
    assert.equal(mod.extractCleanExcerpt(''), '');
    assert.equal(mod.extractCleanExcerpt('---\nkey: val\n---\n'), '');

    const longText = 'A'.repeat(200);
    const trimmed = mod.extractCleanExcerpt(longText, 50);
    assert.equal(trimmed.endsWith('…'), true);
    assert.ok(trimmed.length <= 50);
  });
});

describe('buildStartPageModel', () => {
  const DAY = 86_400_000;

  it('handles an empty vault safely', () => {
    const now = new Date(2026, 11, 22, 23, 0, 0).getTime();
    const model = mod.buildStartPageModel([], { now, lang: 'en', streakDays: 0 });
    assert.equal(model.period, 'late-night');
    assert.equal(model.totalNotes, 0);
    assert.equal(model.streakDays, 0);
    assert.deepEqual(model.recentDrafts, []);
    assert.deepEqual(model.rediscoverPool, []);
  });

  it('picks top 3 recent drafts while deprioritizing 0-word stubs when >3 notes exist', () => {
    const now = new Date(2026, 11, 22, 15, 0, 0).getTime();
    const records = [
      {
        path: 'stub.md',
        title: 'Empty Stub',
        folder: '0. Inbox',
        words: 0,
        activeAt: now - 1000,
        createdAt: now - 1000,
        outLinks: 0,
        inLinks: 0
      },
      {
        path: 'a.md',
        title: 'Draft A',
        folder: '1. Project',
        words: 500,
        activeAt: now - 2 * 60_000,
        createdAt: now - DAY,
        outLinks: 2,
        inLinks: 1
      },
      {
        path: 'b.md',
        title: 'Draft B',
        folder: '2. Areas',
        words: 300,
        activeAt: now - 10 * 60_000,
        createdAt: now - 2 * DAY,
        outLinks: 1,
        inLinks: 0
      },
      {
        path: 'c.md',
        title: 'Draft C',
        folder: 'Daily Notes',
        words: 200,
        activeAt: now - 30 * 60_000,
        createdAt: now - 3 * DAY,
        outLinks: 0,
        inLinks: 0
      }
    ];

    const model = mod.buildStartPageModel(records, { now, lang: 'zh', streakDays: 5 });
    assert.equal(model.period, 'afternoon');
    assert.equal(model.totalNotes, 4);
    assert.equal(model.streakDays, 5);
    assert.deepEqual(
      model.recentDrafts.map((d) => d.path),
      ['a.md', 'b.md', 'c.md']
    );
    assert.deepEqual(
      model.rediscoverPool.map((p) => p.path),
      ['stub.md']
    );
  });

  it('prioritizes On This Day anniversaries, excludes recent drafts, and builds deterministic pool', () => {
    const now = new Date(2026, 11, 22, 20, 0, 0).getTime();
    const oneYearAgo = new Date(2025, 11, 22, 10, 0, 0).getTime();
    const twoYearsAgo = new Date(2024, 11, 22, 10, 0, 0).getTime();

    const records = [
      {
        path: 'recent-1.md',
        title: 'Recent 1',
        folder: '1. Project',
        words: 400,
        activeAt: now - 60_000,
        createdAt: now - DAY,
        outLinks: 1,
        inLinks: 1
      },
      {
        path: 'recent-2.md',
        title: 'Recent 2',
        folder: '1. Project',
        words: 350,
        activeAt: now - 120_000,
        createdAt: now - DAY,
        outLinks: 1,
        inLinks: 0
      },
      {
        path: 'recent-3.md',
        title: 'Recent 3',
        folder: '1. Project',
        words: 300,
        activeAt: now - 180_000,
        createdAt: now - DAY,
        outLinks: 0,
        inLinks: 0
      },
      {
        path: 'old-regular.md',
        title: 'Old Regular',
        folder: '2. Areas',
        words: 220,
        activeAt: now - 120 * DAY,
        createdAt: now - 120 * DAY,
        outLinks: 2,
        inLinks: 2
      },
      {
        path: 'anniv-1.md',
        title: 'Last Year Note',
        folder: '2. Areas',
        words: 180,
        activeAt: oneYearAgo,
        createdAt: oneYearAgo,
        outLinks: 1,
        inLinks: 3
      },
      {
        path: 'anniv-2.md',
        title: 'Two Years Ago Note',
        folder: '3. Resources',
        words: 260,
        activeAt: twoYearsAgo,
        createdAt: twoYearsAgo,
        outLinks: 0,
        inLinks: 1
      }
    ];

    const zhA = mod.buildStartPageModel(records, { now, lang: 'zh', streakDays: 12 });
    const zhB = mod.buildStartPageModel(records, { now, lang: 'zh', streakDays: 12 });
    const en = mod.buildStartPageModel(records, { now, lang: 'en', streakDays: 12 });

    assert.deepEqual(zhA, zhB);
    assert.equal(zhA.period, 'evening');

    const recentSet = new Set(zhA.recentDrafts.map((d) => d.path));
    for (const pick of zhA.rediscoverPool) {
      assert.equal(recentSet.has(pick.path), false);
    }

    assert.equal(zhA.rediscoverPool[0].isAnniversary, true);
    assert.equal(zhA.rediscoverPool[1].isAnniversary, true);
    assert.equal(zhA.rediscoverPool[2].path, 'old-regular.md');
    assert.equal(zhA.rediscoverPool[2].isAnniversary, false);

    const zhLabels = new Map(zhA.rediscoverPool.map((p) => [p.path, p.ageLabel]));
    assert.equal(zhLabels.get('anniv-1.md'), '去年今日');
    assert.equal(zhLabels.get('anniv-2.md'), '2 年前今日');

    const enLabels = new Map(en.rediscoverPool.map((p) => [p.path, p.ageLabel]));
    assert.equal(enLabels.get('anniv-1.md'), 'On this day · 1 yr ago');
    assert.equal(enLabels.get('anniv-2.md'), 'On this day · 2 yr ago');
  });

  it('deprioritizes short anniversary stubs and boilerplate notes below substantial notes', () => {
    const now = new Date(2026, 11, 22, 20, 0, 0).getTime();
    const threeYearsAgo = new Date(2023, 11, 22, 10, 0, 0).getTime();
    const records = [
      {
        path: 'recent-1.md',
        title: 'Recent 1',
        folder: '1. Project',
        words: 300,
        activeAt: now - 60_000,
        createdAt: now - DAY,
        outLinks: 1,
        inLinks: 0
      },
      {
        path: 'recent-2.md',
        title: 'Recent 2',
        folder: '1. Project',
        words: 280,
        activeAt: now - 120_000,
        createdAt: now - DAY,
        outLinks: 1,
        inLinks: 0
      },
      {
        path: 'recent-3.md',
        title: 'Recent 3',
        folder: '1. Project',
        words: 240,
        activeAt: now - 180_000,
        createdAt: now - DAY,
        outLinks: 0,
        inLinks: 0
      },
      {
        path: '2. Areas/Effects and presets.md',
        title: 'Effects and presets',
        folder: '2. Areas',
        words: 4,
        activeAt: threeYearsAgo,
        createdAt: threeYearsAgo,
        outLinks: 0,
        inLinks: 0
      },
      {
        path: '1. Project/sketch.excalidraw.md',
        title: 'sketch.excalidraw',
        folder: '1. Project',
        words: 2400,
        activeAt: threeYearsAgo,
        createdAt: threeYearsAgo,
        outLinks: 0,
        inLinks: 0
      },
      {
        path: '1. Project/Video/ASSETS-MAP.md',
        title: 'ASSETS-MAP',
        folder: '1. Project',
        words: 900,
        activeAt: now - 90 * DAY,
        createdAt: now - 90 * DAY,
        outLinks: 0,
        inLinks: 0
      },
      {
        path: '3. Resources/real-essay.md',
        title: 'Real Essay',
        folder: '3. Resources',
        words: 320,
        activeAt: now - 100 * DAY,
        createdAt: now - 100 * DAY,
        outLinks: 2,
        inLinks: 1
      }
    ];

    const model = mod.buildStartPageModel(records, { now, lang: 'en', streakDays: 4 });
    assert.equal(model.rediscoverPool[0].path, '3. Resources/real-essay.md');
    assert.equal(model.rediscoverPool[0].isAnniversary, false);
  });
});

describe('sliceRecentHeatmap and formatCompactStartWords', () => {
  it('slices the latest N weeks, aligns columns to Monday, and quantizes 0..4 levels safely', () => {
    const start = new Date(2026, 0, 1).getTime();
    const entries = Array.from({ length: 365 }, (_, i) => {
      const d = new Date(start + i * 86_400_000);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      return [key, i % 5 === 0 ? 0 : (i % 7) + 1];
    });

    const grid28 = mod.sliceRecentHeatmap(entries, 28);
    assert.equal(grid28.weeks, 28);
    assert.equal(grid28.cells.length, 28 * 7);
    assert.ok(grid28.cols >= 28 && grid28.cols <= 29);
    assert.ok(grid28.activeDays > 100);
    for (const cell of grid28.cells) {
      assert.ok(cell.row >= 0 && cell.row <= 6);
      assert.ok(cell.level >= 0 && cell.level <= 4);
      if (cell.count === 0) assert.equal(cell.level, 0);
      else assert.ok(cell.level >= 1);
    }

    const emptyGrid = mod.sliceRecentHeatmap([], 28);
    assert.equal(emptyGrid.activeDays, 0);
    assert.equal(emptyGrid.cells.length, 0);
  });

  it('formats compact word counts accurately', () => {
    assert.equal(mod.formatCompactStartWords(6420), '6,420');
    assert.equal(mod.formatCompactStartWords(428000), '428K');
    assert.equal(mod.formatCompactStartWords(1250000), '1.3M');
    assert.equal(mod.formatCompactStartWords(-10), '0');
  });
});

describe('START_COPY', () => {
  it('provides complete bilingual copy strings and formatters', () => {
    for (const lang of ['zh', 'en']) {
      const c = mod.START_COPY[lang];
      for (const period of ['late-night', 'morning', 'afternoon', 'evening']) {
        assert.ok(c.greetings[period].length > 0);
      }
      assert.ok(c.streakLabel(12).includes('12'));
      assert.ok(c.totalNotesLabel(1284).includes('1,284') || c.totalNotesLabel(1284).includes('1284'));
      assert.ok(c.wordsLabel(620).includes('620'));
      for (const key of [
        'searchPlaceholder',
        'searchAriaLabel',
        'newNote',
        'dailyNote',
        'commandPalette',
        'continueTitle',
        'recentThreeBadge',
        'rootFolder',
        'emptyDraftsTitle',
        'emptyDraftsDesc',
        'createFirstNote',
        'rediscoverTitle',
        'shuffle',
        'shuffleAriaLabel',
        'openNote',
        'loadingExcerpt',
        'emptyExcerpt',
        'emptyRediscoverTitle',
        'emptyRediscoverDesc',
        'portalDashboard',
        'portalAstrolabe',
        'portalPostcard'
      ]) {
        assert.ok(typeof c[key] === 'string' && c[key].length > 0, `Missing START_COPY.${lang}.${key}`);
      }
    }
    assert.equal(mod.START_COPY.en.continueTitle, 'Continue writing');
    assert.equal(mod.START_COPY.en.rediscoverTitle, 'Rediscover a note');
    assert.equal(mod.START_COPY.en.newNote, 'New note');
    assert.equal(mod.START_COPY.en.dailyNote, 'Daily note');
    assert.equal(mod.START_COPY.en.commandPalette, 'Command palette');
    assert.equal(mod.START_COPY.en.openNote, 'Open note');
    assert.equal(mod.START_COPY.en.shuffle, 'Shuffle');
    assert.equal(mod.START_COPY.en.portalDashboard, 'Open dashboard');
    assert.equal(mod.START_COPY.en.portalAstrolabe, 'Knowledge Astrolabe');
    assert.equal(mod.START_COPY.en.portalPostcard, 'Export postcard');
  });
});
