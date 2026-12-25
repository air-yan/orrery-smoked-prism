import { Platform, TFile, getLanguage, type App } from 'obsidian';
import { START_COPY, type StartCopy } from './copy';
import {
  buildStartPageModel,
  extractCleanExcerpt,
  formatCompactStartWords,
  type EmptyTabMode,
  type StartLanguage,
  type StartNoteCandidate,
  type StartPageModel,
  type StartRediscoverPick,
  type StartRhythmSnapshot
} from './start-model';

export interface StartSurfaceHostPlugin {
  pluginSettings: {
    language?: string;
    emptyTabMode?: EmptyTabMode;
  };
  getStartSnapshot(): Promise<{
    records: StartNoteCandidate[];
    streakDays: number;
    rhythm?: StartRhythmSnapshot;
  }>;
  activateDashboard(tab?: string): Promise<void>;
  activateCosmos(): Promise<void>;
  openPostcardModal(source: 'dashboard' | 'astrolabe'): void;
}

interface AppWithCommands extends App {
  commands?: {
    commands?: Record<string, unknown>;
    executeCommandById?: (id: string) => boolean;
  };
}

interface MountedStartSurface {
  rootEl: HTMLDivElement;
  generation: number;
  excerptGen: number;
}

const SVG_NS = 'http://www.w3.org/2000/svg';
const HOST_CLASS = 'op-has-start-surface';
const SURFACE_CLASS = 'op-start-surface';
const MOUNTED_SURFACES = new WeakMap<HTMLElement, MountedStartSurface>();

function resolveStartLanguage(pref?: string): StartLanguage {
  if (pref === 'zh' || pref === 'en') return pref;
  try {
    const loc = getLanguage();
    return String(loc || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

function createSvgElement(
  doc: Document,
  tag: string,
  attrs?: Record<string, string | number>,
  children?: SVGElement[]
): SVGElement {
  const node = doc.createElementNS(SVG_NS, tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
  }
  if (children) {
    for (const child of children) {
      node.appendChild(child);
    }
  }
  return node;
}

function createIconSvg(
  doc: Document,
  size: number,
  strokeWidth: number,
  paths: Array<[string, Record<string, string | number>]>
): SVGElement {
  return createSvgElement(
    doc,
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': strokeWidth,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
      class: 'op-start-icon-svg'
    },
    paths.map(([tag, attrs]) => createSvgElement(doc, tag, attrs))
  );
}

function runCommand(app: App, commandIds: readonly string[]): boolean {
  const commands = (app as AppWithCommands).commands;
  const executor = commands?.executeCommandById;
  if (typeof executor !== 'function') return false;
  for (const id of commandIds) {
    if (commands?.commands && !(id in commands.commands)) {
      continue;
    }
    try {
      if (executor.call(commands, id)) {
        return true;
      }
    } catch {
      // Try next fallback command id.
    }
  }
  return false;
}

function getAvailableDailyCommandId(app: App): string | null {
  const registry = (app as AppWithCommands).commands?.commands;
  if (!registry) return null;
  if ('daily-notes' in registry) return 'daily-notes';
  if ('periodic-notes:open-daily-note' in registry) return 'periodic-notes:open-daily-note';
  return null;
}

async function createFallbackUntitledNote(app: App): Promise<void> {
  const base = 'Untitled';
  let candidate = `${base}.md`;
  let idx = 1;
  while (app.vault.getAbstractFileByPath(candidate)) {
    candidate = `${base} ${idx}.md`;
    idx += 1;
  }
  const file = await app.vault.create(candidate, '');
  const leaf = app.workspace.getLeaf(false);
  await leaf.openFile(file);
}

function triggerNewNote(app: App): void {
  if (runCommand(app, ['file-explorer:new-file'])) {
    return;
  }
  void createFallbackUntitledNote(app).catch(() => {
    // Ignore vault creation errors triggered from start surface fallback.
  });
}

function formatFolderDisplay(folder: string, t: StartCopy): string {
  const trimmed = folder.trim();
  return trimmed.length > 0 ? trimmed : t.rootFolder;
}

function isSurfaceLive(containerEl: HTMLElement, state: MountedStartSurface, gen: number): boolean {
  return (
    state.generation === gen &&
    MOUNTED_SURFACES.get(containerEl) === state &&
    containerEl.contains(state.rootEl)
  );
}

function renderSurfaceContent(
  containerEl: HTMLElement,
  state: MountedStartSurface,
  app: App,
  host: StartSurfaceHostPlugin,
  model: StartPageModel,
  lang: StartLanguage,
  surfaceGen: number,
  isLoading: boolean
): void {
  const doc = containerEl.ownerDocument;
  const t = START_COPY[lang];
  const root = state.rootEl;
  root.empty();

  const wrap = root.createDiv({ cls: 'op-start-wrap' });

  // Header row: greeting + pulse line.
  const greetingRow = wrap.createDiv({ cls: 'op-start-greeting-row' });
  greetingRow.createEl('h2', {
    cls: 'op-start-greeting',
    text: t.greetings[model.period]
  });

  const pulseLine = greetingRow.createDiv({ cls: 'op-start-pulse-line' });
  pulseLine.createSpan({ cls: 'op-start-pulse-dot', attr: { 'aria-hidden': 'true' } });
  const pulseParts: string[] = [];
  if (model.streakDays > 0) {
    pulseParts.push(t.streakLabel(model.streakDays));
  }
  pulseParts.push(t.totalNotesLabel(model.totalNotes));
  pulseLine.createSpan({ text: pulseParts.join(' · ') });

  // Search + quick action bar.
  const searchBar = wrap.createDiv({ cls: 'op-start-search-bar op-start-prism-card' });
  const searchTrigger = searchBar.createEl('button', {
    cls: 'op-start-search-trigger',
    attr: { type: 'button', 'aria-label': t.searchAriaLabel }
  });
  searchTrigger.appendChild(
    createIconSvg(doc, 16, 1.9, [
      ['circle', { cx: 11, cy: 11, r: 8 }],
      ['line', { x1: 21, y1: 21, x2: 16.65, y2: 16.65 }]
    ])
  );
  searchTrigger.createSpan({ cls: 'op-start-search-placeholder', text: t.searchPlaceholder });
  if (!Platform.isMobile) {
    searchTrigger.createSpan({
      cls: 'op-start-kbd-hint',
      text: Platform.isMacOS ? '⌘ O' : 'Ctrl O'
    });
  }
  searchTrigger.addEventListener('click', () => {
    runCommand(app, ['switcher:open', 'global-search:open']);
  });

  const quickActions = searchBar.createDiv({ cls: 'op-start-quick-actions' });

  const newNoteBtn = quickActions.createEl('button', {
    cls: 'op-start-act-btn is-primary',
    attr: { type: 'button' }
  });
  newNoteBtn.appendChild(
    createIconSvg(doc, 13, 2.1, [
      ['line', { x1: 12, y1: 5, x2: 12, y2: 19 }],
      ['line', { x1: 5, y1: 12, x2: 19, y2: 12 }]
    ])
  );
  newNoteBtn.createSpan({ text: t.newNote });
  newNoteBtn.addEventListener('click', () => {
    triggerNewNote(app);
  });

  const dailyCmdId = getAvailableDailyCommandId(app);
  const secondaryBtn = quickActions.createEl('button', {
    cls: 'op-start-act-btn',
    attr: { type: 'button' }
  });
  if (dailyCmdId) {
    secondaryBtn.appendChild(
      createIconSvg(doc, 13, 1.9, [
        ['rect', { x: 3, y: 4, width: 18, height: 18, rx: 2 }],
        ['line', { x1: 16, y1: 2, x2: 16, y2: 6 }],
        ['line', { x1: 8, y1: 2, x2: 8, y2: 6 }],
        ['line', { x1: 3, y1: 10, x2: 21, y2: 10 }]
      ])
    );
    secondaryBtn.createSpan({ text: t.dailyNote });
    secondaryBtn.addEventListener('click', () => {
      runCommand(app, [dailyCmdId, 'command-palette:open']);
    });
  } else {
    secondaryBtn.appendChild(
      createIconSvg(doc, 13, 1.9, [
        ['polyline', { points: '4 17 10 11 4 5' }],
        ['line', { x1: 12, y1: 19, x2: 20, y2: 19 }]
      ])
    );
    secondaryBtn.createSpan({ text: t.commandPalette });
    secondaryBtn.addEventListener('click', () => {
      runCommand(app, ['command-palette:open']);
    });
  }

  // Two-column main grid: Continue writing + Rediscover a note.
  const grid = wrap.createDiv({ cls: 'op-start-grid' });

  // Left card: Continue writing (recent 3).
  const continueCard = grid.createDiv({ cls: 'op-start-card op-start-prism-card' });
  const continueHead = continueCard.createDiv({ cls: 'op-start-card-head' });
  const continueLabel = continueHead.createSpan({ cls: 'op-start-card-label' });
  continueLabel.appendChild(
    createIconSvg(doc, 13, 2, [
      ['polyline', { points: '12 6 12 12 16 14' }],
      ['circle', { cx: 12, cy: 12, r: 10 }]
    ])
  );
  continueLabel.createSpan({ text: t.continueTitle });
  continueHead.createSpan({ cls: 'op-start-card-hint', text: t.recentThreeBadge });

  if (isLoading) {
    const skelList = continueCard.createDiv({ cls: 'op-start-draft-list op-start-is-loading' });
    for (let i = 0; i < 3; i += 1) {
      skelList.createDiv({ cls: 'op-start-skeleton-row' });
    }
  } else if (model.recentDrafts.length === 0) {
    const emptyBox = continueCard.createDiv({ cls: 'op-start-empty-box' });
    emptyBox.createDiv({ cls: 'op-start-empty-title', text: t.emptyDraftsTitle });
    emptyBox.createEl('p', { cls: 'op-start-empty-desc', text: t.emptyDraftsDesc });
    const firstBtn = emptyBox.createEl('button', {
      cls: 'op-start-act-btn is-primary',
      text: t.createFirstNote,
      attr: { type: 'button' }
    });
    firstBtn.addEventListener('click', () => {
      triggerNewNote(app);
    });
  } else {
    const draftList = continueCard.createDiv({ cls: 'op-start-draft-list' });
    model.recentDrafts.forEach((item, index) => {
      const row = draftList.createEl('button', {
        cls: index === 0 ? 'op-start-draft-row is-top' : 'op-start-draft-row',
        attr: { type: 'button' }
      });
      row.createSpan({ cls: 'op-start-draft-title', text: item.title });
      const meta = row.createSpan({ cls: 'op-start-draft-meta' });
      meta.createSpan({ cls: 'op-start-chip', text: formatFolderDisplay(item.folder, t) });
      const infoParts = [t.wordsLabel(item.words)];
      if (item.relativeLabel) {
        infoParts.push(item.relativeLabel);
      }
      meta.createSpan({ text: infoParts.join(' · ') });
      row.addEventListener('click', () => {
        void app.workspace.openLinkText(item.path, '', false);
      });
    });
  }

  // Right card: Rediscover a note.
  const rediscoverCard = grid.createDiv({ cls: 'op-start-card op-start-prism-card' });
  const rediscoverHead = rediscoverCard.createDiv({ cls: 'op-start-card-head' });
  const rediscoverLabel = rediscoverHead.createSpan({ cls: 'op-start-card-label' });
  rediscoverLabel.appendChild(
    createIconSvg(doc, 13, 2, [
      [
        'polygon',
        {
          points:
            '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'
        }
      ]
    ])
  );
  rediscoverLabel.createSpan({ text: t.rediscoverTitle });

  const pool = model.rediscoverPool;
  let activePickIndex = 0;

  if (isLoading) {
    const skelBody = rediscoverCard.createDiv({ cls: 'op-start-rediscover-body op-start-is-loading' });
    skelBody.createDiv({ cls: 'op-start-skeleton-block' });
  } else if (pool.length === 0) {
    const emptyBox = rediscoverCard.createDiv({ cls: 'op-start-empty-box' });
    emptyBox.createDiv({ cls: 'op-start-empty-title', text: t.emptyRediscoverTitle });
    emptyBox.createEl('p', { cls: 'op-start-empty-desc', text: t.emptyRediscoverDesc });
  } else {
    const body = rediscoverCard.createDiv({ cls: 'op-start-rediscover-body' });
    const textWrap = body.createDiv({ cls: 'op-start-old-copy' });
    const titleEl = textWrap.createDiv({ cls: 'op-start-old-title' });
    const excerptEl = textWrap.createEl('p', { cls: 'op-start-old-excerpt', text: t.loadingExcerpt });
    const foot = body.createDiv({ cls: 'op-start-old-foot' });
    const metaEl = foot.createSpan({ cls: 'op-start-old-meta' });
    const openOldBtn = foot.createEl('button', {
      cls: 'op-start-text-btn is-accent',
      text: t.openNote,
      attr: { type: 'button' }
    });

    const applyPickHeader = (pick: StartRediscoverPick): void => {
      titleEl.setText(pick.title);
      const metaParts = [formatFolderDisplay(pick.folder, t)];
      if (pick.ageLabel) {
        metaParts.push(pick.ageLabel);
      }
      metaEl.setText(metaParts.join(' · '));
      metaEl.toggleClass('is-anniversary', pick.isAnniversary);
    };

    const showPick = (startIndex: number): void => {
      state.excerptGen += 1;
      const myExcerptGen = state.excerptGen;
      const initialIdx = ((startIndex % pool.length) + pool.length) % pool.length;
      activePickIndex = initialIdx;
      applyPickHeader(pool[initialIdx]);
      excerptEl.setText(t.loadingExcerpt);

      const maxProbes = Math.min(pool.length, 12);
      void (async () => {
        for (let offset = 0; offset < maxProbes; offset += 1) {
          const probeIdx = (initialIdx + offset) % pool.length;
          const candidate = pool[probeIdx];
          const abstractFile = app.vault.getAbstractFileByPath(candidate.path);
          if (!(abstractFile instanceof TFile)) {
            continue;
          }
          try {
            const raw = await app.vault.cachedRead(abstractFile);
            if (!isSurfaceLive(containerEl, state, surfaceGen) || state.excerptGen !== myExcerptGen) {
              return;
            }
            const excerpt = extractCleanExcerpt(raw, 110);
            if (excerpt) {
              activePickIndex = probeIdx;
              applyPickHeader(candidate);
              excerptEl.setText(excerpt);
              return;
            }
          } catch {
            // Try next candidate in pool.
          }
        }
        if (!isSurfaceLive(containerEl, state, surfaceGen) || state.excerptGen !== myExcerptGen) {
          return;
        }
        excerptEl.setText(t.emptyExcerpt);
      })();
    };

    openOldBtn.addEventListener('click', () => {
      const pick = pool[activePickIndex];
      if (pick) {
        void app.workspace.openLinkText(pick.path, '', false);
      }
    });

    if (pool.length > 1) {
      const shuffleBtn = rediscoverHead.createEl('button', {
        cls: 'op-start-text-btn',
        attr: { type: 'button', 'aria-label': t.shuffleAriaLabel }
      });
      shuffleBtn.appendChild(
        createIconSvg(doc, 12, 2, [
          ['polyline', { points: '1 4 1 10 7 10' }],
          ['path', { d: 'M3.51 15a9 9 0 1 0 2.13-9.36L1 10' }]
        ])
      );
      shuffleBtn.createSpan({ text: t.shuffle });
      shuffleBtn.addEventListener('click', () => {
        showPick(activePickIndex + 1);
      });
    }

    showPick(0);
  }

  // Bottom C1 Rhythm & Inline Metrics Card.
  const rhythmCard = wrap.createDiv({ cls: 'op-start-rhythm-card op-start-prism-card' });
  if (isLoading) {
    rhythmCard.createDiv({ cls: 'op-start-skeleton-rhythm' });
  } else if (model.totalNotes > 0 && model.rhythm.calendar.cells.length > 0) {
    const rhythmHead = rhythmCard.createDiv({ cls: 'op-start-rhythm-head' });
    const rhythmTitle = rhythmHead.createSpan({ cls: 'op-start-card-label' });
    rhythmTitle.appendChild(
      createIconSvg(doc, 13, 1.9, [
        ['rect', { x: 3, y: 4, width: 18, height: 18, rx: 2 }],
        ['line', { x1: 16, y1: 2, x2: 16, y2: 6 }],
        ['line', { x1: 8, y1: 2, x2: 8, y2: 6 }],
        ['line', { x1: 3, y1: 10, x2: 21, y2: 10 }]
      ])
    );
    rhythmTitle.createSpan({ text: Platform.isMobile ? t.rhythmTitleMobile : t.rhythmTitle });

    const metricsRow = rhythmHead.createDiv({ cls: 'op-start-rhythm-metrics' });
    const metricItems: Array<[string, string]> = [
      [formatCompactStartWords(model.rhythm.weeklyWords), t.metricWeeklyWords],
      [`${model.rhythm.linkedRate}%`, t.metricLinkedRate],
      [formatCompactStartWords(model.rhythm.totalWords), t.metricTotalWords],
      [`+${model.rhythm.newArrivals7d.toLocaleString('en-US')}`, t.metricNew7d]
    ];
    metricItems.forEach(([val, lbl], idx) => {
      if (idx > 0) {
        metricsRow.createSpan({ cls: 'op-start-rm-sep', attr: { 'aria-hidden': 'true' } });
      }
      const item = metricsRow.createSpan({ cls: 'op-start-rm-item' });
      item.createSpan({ cls: 'op-start-rm-val', text: val });
      item.createSpan({ cls: 'op-start-rm-lbl', text: lbl });
    });

    const cal = model.rhythm.calendar;
    const cellSize = Platform.isMobile ? 15 : 16.5;
    const cellGap = Platform.isMobile ? 3.5 : 4;
    const pitch = cellSize + cellGap;
    const ox = Platform.isMobile ? 18 : 20;
    const oy = Platform.isMobile ? 15 : 16;
    const svgW = ox + cal.cols * pitch + 2;
    const svgH = oy + 7 * pitch + 2;

    const svgChildren: SVGElement[] = [];
    const dowRows: readonly [number, number][] = [
      [0, 0],
      [2, 1],
      [4, 2]
    ];
    for (const [rowIdx, labelIdx] of dowRows) {
      const dowText = createSvgElement(doc, 'text', {
        x: 13,
        y: (oy + rowIdx * pitch + cellSize * 0.78).toFixed(1),
        'text-anchor': 'end',
        class: 'op-start-hm-axis'
      });
      dowText.textContent = t.rhythmDows[labelIdx];
      svgChildren.push(dowText);
    }

    for (const cell of cal.cells) {
      const cx = (ox + cell.col * pitch).toFixed(1);
      const cy = (oy + cell.row * pitch).toFixed(1);
      if (cell.monthIndex !== null) {
        const mLabel = t.rhythmMonths[cell.monthIndex] ?? String(cell.monthIndex + 1);
        const mText = createSvgElement(doc, 'text', {
          x: cx,
          y: 10.5,
          class: 'op-start-hm-axis'
        });
        mText.textContent = mLabel;
        svgChildren.push(mText);
      }
      svgChildren.push(
        createSvgElement(doc, 'rect', {
          x: cx,
          y: cy,
          width: cellSize,
          height: cellSize,
          rx: 3.5,
          class: `op-start-hm-cell is-lv-${cell.level}`,
          'data-op-hm-tip': t.rhythmCellTip(cell.dateStr, cell.count)
        })
      );
    }

    const hmWrap = rhythmCard.createDiv({ cls: 'op-start-hm-wrap' });
    const hmSvg = createSvgElement(
      doc,
      'svg',
      {
        class: 'op-start-hm-svg',
        viewBox: `0 0 ${svgW.toFixed(0)} ${svgH.toFixed(0)}`,
        role: 'img',
        'aria-label': t.rhythmTitle
      },
      svgChildren
    );
    hmWrap.appendChild(hmSvg);

    const hmTip = root.createDiv({ cls: 'op-start-hm-tip', attr: { 'aria-hidden': 'true' } });
    hmWrap.addEventListener('pointermove', (evt: PointerEvent) => {
      if (evt.pointerType === 'touch') return;
      const target = evt.target;
      const tipAttr =
        target && typeof (target as Element).getAttribute === 'function'
          ? (target as Element).getAttribute('data-op-hm-tip')
          : null;
      if (!tipAttr) {
        hmTip.removeClass('is-visible');
        return;
      }
      const rootRect = root.getBoundingClientRect();
      const left = Math.max(12, Math.min(rootRect.width - 170, evt.clientX - rootRect.left + 12));
      const top = Math.max(10, evt.clientY - rootRect.top - 34);
      hmTip.setText(tipAttr);
      hmTip.setCssProps({ left: `${left.toFixed(0)}px`, top: `${top.toFixed(0)}px` });
      hmTip.addClass('is-visible');
    });
    hmWrap.addEventListener('pointerleave', () => {
      hmTip.removeClass('is-visible');
    });

    const rhythmFoot = rhythmCard.createDiv({ cls: 'op-start-rhythm-foot' });
    const footBtn = rhythmFoot.createEl('button', {
      cls: 'op-start-rhythm-link',
      text: t.rhythmFooter(cal.weeks, cal.activeDays),
      attr: { type: 'button', 'aria-label': t.rhythmOpenAriaLabel }
    });
    footBtn.addEventListener('click', () => {
      void host.activateDashboard('writing');
    });

    const legend = rhythmFoot.createDiv({ cls: 'op-start-hm-legend', attr: { 'aria-hidden': 'true' } });
    legend.createSpan({ text: t.rhythmLess });
    for (const lv of [0, 1, 2, 3, 4]) {
      legend.createSpan({ cls: `op-start-hm-dot is-lv-${lv}` });
    }
    legend.createSpan({ text: t.rhythmMore });
  } else {
    rhythmCard.remove();
  }

  // Bottom portal pills.
  const portals = wrap.createDiv({ cls: 'op-start-portals' });

  const dashboardBtn = portals.createEl('button', {
    cls: 'op-start-portal-pill',
    attr: { type: 'button' }
  });
  dashboardBtn.appendChild(
    createIconSvg(doc, 13, 1.9, [
      ['rect', { x: 3, y: 3, width: 7, height: 9, rx: 1 }],
      ['rect', { x: 14, y: 3, width: 7, height: 5, rx: 1 }],
      ['rect', { x: 14, y: 12, width: 7, height: 9, rx: 1 }],
      ['rect', { x: 3, y: 16, width: 7, height: 5, rx: 1 }]
    ])
  );
  dashboardBtn.createSpan({ text: t.portalDashboard });
  dashboardBtn.addEventListener('click', () => {
    void host.activateDashboard();
  });

  if (!Platform.isMobile) {
    const astrolabeBtn = portals.createEl('button', {
      cls: 'op-start-portal-pill',
      attr: { type: 'button' }
    });
    astrolabeBtn.appendChild(
      createIconSvg(doc, 13, 1.9, [
        ['circle', { cx: 12, cy: 12, r: 3 }],
        ['path', { d: 'M10.4 21.9a10 10 0 0 0 9.94-15.42' }],
        ['path', { d: 'M13.5 2.1a10 10 0 0 0-9.84 15.42' }]
      ])
    );
    astrolabeBtn.createSpan({ text: t.portalAstrolabe });
    astrolabeBtn.addEventListener('click', () => {
      void host.activateCosmos();
    });
  }

  const postcardBtn = portals.createEl('button', {
    cls: 'op-start-portal-pill',
    attr: { type: 'button' }
  });
  postcardBtn.appendChild(
    createIconSvg(doc, 13, 1.9, [
      ['rect', { x: 3, y: 5, width: 18, height: 14, rx: 2 }],
      ['circle', { cx: 8.5, cy: 10.5, r: 1.5 }],
      ['polyline', { points: '21 15 16 10 5 21' }]
    ])
  );
  postcardBtn.createSpan({ text: t.portalPostcard });
  postcardBtn.addEventListener('click', () => {
    host.openPostcardModal('dashboard');
  });
}

export function mountStartSurface(
  containerEl: HTMLElement,
  app: App,
  host: StartSurfaceHostPlugin,
  forceRefresh = false
): void {
  const existing = MOUNTED_SURFACES.get(containerEl);
  if (existing && containerEl.contains(existing.rootEl) && !forceRefresh) {
    return;
  }
  if (existing) {
    unmountStartSurface(containerEl);
  }

  containerEl.addClass(HOST_CLASS);
  const rootEl = containerEl.createDiv({ cls: SURFACE_CLASS });
  const state: MountedStartSurface = {
    rootEl,
    generation: 1,
    excerptGen: 0
  };
  const currentGen = state.generation;
  MOUNTED_SURFACES.set(containerEl, state);

  const lang = resolveStartLanguage(host.pluginSettings.language);
  const fallbackModel = buildStartPageModel([], { now: Date.now(), lang, streakDays: 0 });
  renderSurfaceContent(containerEl, state, app, host, fallbackModel, lang, currentGen, true);

  void host
    .getStartSnapshot()
    .then((snapshot) => {
      if (!isSurfaceLive(containerEl, state, currentGen)) {
        return;
      }
      const nextLang = resolveStartLanguage(host.pluginSettings.language);
      const model = buildStartPageModel(snapshot.records, {
        now: Date.now(),
        lang: nextLang,
        streakDays: snapshot.streakDays,
        rhythm: snapshot.rhythm,
        calendarWeeks: Platform.isMobile ? 16 : 28
      });
      renderSurfaceContent(containerEl, state, app, host, model, nextLang, currentGen, false);
    })
    .catch(() => {
      if (!isSurfaceLive(containerEl, state, currentGen)) {
        return;
      }
      renderSurfaceContent(containerEl, state, app, host, fallbackModel, lang, currentGen, false);
    });
}

export function unmountStartSurface(containerEl: HTMLElement): void {
  const existing = MOUNTED_SURFACES.get(containerEl);
  if (existing) {
    existing.generation += 1;
    existing.excerptGen += 1;
    existing.rootEl.remove();
    MOUNTED_SURFACES.delete(containerEl);
  }
  const stray = containerEl.querySelector(`.${SURFACE_CLASS}`);
  if (stray) {
    stray.remove();
  }
  containerEl.removeClass(HOST_CLASS);
}
