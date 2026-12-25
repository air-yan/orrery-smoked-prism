import { ItemView, Platform, getLanguage, type WorkspaceLeaf } from 'obsidian';
import { COSMOS_COPY, type CosmosUiCopy } from './copy';
import { OrreryCosmosEngine } from './cosmos-engine';
import { readObsidianVaultGraph } from './obsidian-graph';
import { normalizeCosmosOrbitSettings } from './orbit-config';
import {
  SECTOR_ROLE_COLORS,
  SECTOR_ROLE_ORDER,
  buildSectorGraph,
  classifySectorNodeRole,
  formatSectorNodeTitle,
  type SectorGraph,
  type SectorGraphNode
} from './sector-graph';
import { OrrerySectorVoyageEngine } from './sector-voyage-engine';
import { buildShowcaseCosmosDataset } from './showcase';
import {
  TIER_ENTER_DURATION_MS,
  TIER_EXIT_DURATION_MS,
  shouldShowVoyageChrome,
  type TierTransitionPhase
} from './transition';
import type {
  CosmosDataset,
  CosmosLanguage,
  CosmosLens,
  CosmosNote,
  CosmosOrbitSettings,
  CosmosPathologyFilter,
  CosmosSourceMode,
  CosmosViewMode,
  SectorNodeRole
} from './types';
import { buildCosmosDatasetFromNoteGraph } from './vault-adapter';

export const ORRERY_COSMOS_VIEW_TYPE = 'orrery-prism-cosmos';
export const ORRERY_COSMOS_REF_URL = 'https://www.orrery-ai.com/?ref=smoked-prism-cosmos';

export interface CosmosHostPlugin {
  pluginSettings: {
    language?: string;
    reducedMotion?: boolean;
    pureStandaloneMode?: boolean;
    cosmos: CosmosOrbitSettings;
  };
  saveSettings(): Promise<void>;
  openCosmosSettings(): void;
  activateDashboard(tab?: string): Promise<void>;
  openPostcardModal(source?: 'dashboard' | 'astrolabe' | 'receipt'): void;
}

interface DirectedNeighborMaps {
  outMap: Map<number, CosmosNote[]>;
  inMap: Map<number, CosmosNote[]>;
}

const SVG_NS = 'http://www.w3.org/2000/svg';
const LENS_CYCLE: readonly CosmosLens[] = ['default', 'vitality', 'code'];
const SHOWCASE_CACHE: Partial<Record<CosmosLanguage, CosmosDataset>> = {};

function resolveCosmosLanguage(pref?: string): CosmosLanguage {
  if (pref === 'zh' || pref === 'en') return pref;
  try {
    const loc = getLanguage();
    return String(loc || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

function getCachedShowcaseDataset(lang: CosmosLanguage): CosmosDataset {
  const existing = SHOWCASE_CACHE[lang];
  if (existing) return existing;
  const built = buildShowcaseCosmosDataset(lang, 3000);
  SHOWCASE_CACHE[lang] = built;
  return built;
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
      'stroke-width': 1.85,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
      class: 'op-cosmos-icon-svg'
    },
    paths.map(([tag, attrs]) => createSvgElement(doc, tag, attrs))
  );
}

function createBrandOrbitEmblem(doc: Document, size: number): SVGElement {
  return createSvgElement(
    doc,
    'svg',
    {
      width: size,
      height: size,
      viewBox: '33 34.5 190 190',
      fill: 'none',
      'aria-hidden': 'true',
      class: 'op-cosmos-brand-emblem'
    },
    [
      createSvgElement(doc, 'circle', {
        cx: 128,
        cy: 129.5,
        r: 75,
        stroke: '#DFC088',
        'stroke-width': 16,
        fill: 'none'
      }),
      createSvgElement(doc, 'path', {
        d: 'M87 139.5C82.75 114.5 96.5 93.5 116.75 86.75C130.5 82.25 145 84.75 155 91.75',
        stroke: '#F2EFE9',
        'stroke-width': 11,
        'stroke-linecap': 'round',
        fill: 'none'
      }),
      createSvgElement(doc, 'circle', {
        cx: 163,
        cy: 103.5,
        r: 13,
        fill: '#6EC7CE',
        stroke: '#FFF9EA',
        'stroke-width': 1.2
      })
    ]
  );
}

function createRoleGlyphSvg(doc: Document, role: SectorNodeRole): SVGElement {
  const color = SECTOR_ROLE_COLORS[role];
  if (role === 'moc') {
    return createSvgElement(
      doc,
      'svg',
      { width: 14, height: 14, viewBox: '0 0 14 14', 'aria-hidden': 'true', class: 'op-cosmos-role-svg' },
      [
        createSvgElement(doc, 'circle', {
          cx: 7,
          cy: 7,
          r: 5.3,
          fill: 'none',
          stroke: color,
          'stroke-width': 1,
          'stroke-dasharray': '2 1.5'
        }),
        createSvgElement(doc, 'circle', { cx: 7, cy: 7, r: 2.5, fill: '#FFF7E2' })
      ]
    );
  }
  if (role === 'wiki') {
    return createSvgElement(
      doc,
      'svg',
      { width: 14, height: 14, viewBox: '0 0 14 14', 'aria-hidden': 'true', class: 'op-cosmos-role-svg' },
      [
        createSvgElement(doc, 'circle', {
          cx: 7,
          cy: 7,
          r: 4.5,
          fill: 'none',
          stroke: color,
          'stroke-width': 1.2
        }),
        createSvgElement(doc, 'circle', { cx: 7, cy: 7, r: 1.9, fill: color })
      ]
    );
  }
  if (role === 'project') {
    return createSvgElement(
      doc,
      'svg',
      { width: 14, height: 14, viewBox: '0 0 14 14', 'aria-hidden': 'true', class: 'op-cosmos-role-svg' },
      [
        createSvgElement(doc, 'polygon', {
          points: '7,1.8 12,7 7,12.2 2,7',
          fill: color,
          'fill-opacity': 0.25,
          stroke: color,
          'stroke-width': 1.2
        }),
        createSvgElement(doc, 'circle', { cx: 7, cy: 7, r: 1.6, fill: color })
      ]
    );
  }
  if (role === 'resource') {
    return createSvgElement(
      doc,
      'svg',
      { width: 14, height: 14, viewBox: '0 0 14 14', 'aria-hidden': 'true', class: 'op-cosmos-role-svg' },
      [
        createSvgElement(doc, 'rect', {
          x: 4,
          y: 4,
          width: 6,
          height: 6,
          rx: 1,
          transform: 'rotate(45 7 7)',
          fill: 'none',
          stroke: color,
          'stroke-width': 1.2
        })
      ]
    );
  }
  if (role === 'inbox') {
    return createSvgElement(
      doc,
      'svg',
      { width: 14, height: 14, viewBox: '0 0 14 14', 'aria-hidden': 'true', class: 'op-cosmos-role-svg' },
      [
        createSvgElement(doc, 'circle', {
          cx: 7,
          cy: 7,
          r: 4.2,
          fill: 'none',
          stroke: color,
          'stroke-width': 1.1,
          'stroke-dasharray': '2 2'
        })
      ]
    );
  }
  return createSvgElement(
    doc,
    'svg',
    { width: 14, height: 14, viewBox: '0 0 14 14', 'aria-hidden': 'true', class: 'op-cosmos-role-svg' },
    [createSvgElement(doc, 'circle', { cx: 7, cy: 7, r: 2.8, fill: color })]
  );
}

function roleCueClass(role: SectorNodeRole): string {
  if (role === 'moc') return 'op-cosmos-row-cue is-moc';
  if (role === 'wiki') return 'op-cosmos-row-cue is-wiki';
  if (role === 'project') return 'op-cosmos-row-cue is-project';
  if (role === 'resource') return 'op-cosmos-row-cue is-resource';
  if (role === 'inbox') return 'op-cosmos-row-cue is-inbox';
  return 'op-cosmos-row-cue';
}

function formatDisplayPath(relPath: string): string {
  return relPath.replace(/\\/g, '/').split('/').filter(Boolean).join(' / ');
}

function formatNoteOwner(note: CosmosNote, dataset: CosmosDataset, t: CosmosUiCopy): string {
  if (note.paraRing === 0) {
    const proj =
      note.projectId !== null ? dataset.projects.find((p) => p.id === note.projectId) : undefined;
    return t.reconOwnerProject(proj?.short ?? dataset.paraRings[0]?.label ?? t.paraRingNames[0]);
  }
  if (note.paraRing === 1) {
    const dom = note.domainIdx >= 0 ? dataset.domains[note.domainIdx] : undefined;
    return t.reconOwnerArea(dom?.short ?? dataset.paraRings[1]?.label ?? t.paraRingNames[1]);
  }
  if (note.paraRing === 2) {
    const dom = note.domainIdx >= 0 ? dataset.domains[note.domainIdx] : undefined;
    return dom ? t.reconOwnerResourceLinked(dom.short) : t.reconOwnerResourceBelt;
  }
  if (note.paraRing === 3) {
    return t.reconOwnerInbox;
  }
  const arc =
    note.archiveId !== null ? dataset.archives.find((a) => a.id === note.archiveId) : undefined;
  return t.reconOwnerArchive(arc?.short ?? dataset.paraRings[4]?.label ?? t.paraRingNames[4]);
}

function buildDirectedNeighborMaps(dataset: CosmosDataset): DirectedNeighborMaps {
  const outMap = new Map<number, CosmosNote[]>();
  const inMap = new Map<number, CosmosNote[]>();
  const byId = new Map<number, CosmosNote>();
  for (const n of dataset.notes) {
    byId.set(n.id, n);
  }
  for (const [s, d] of dataset.links) {
    const ns = byId.get(s);
    const nd = byId.get(d);
    if (!ns || !nd) continue;
    const outList = outMap.get(s);
    if (outList) {
      if (outList.length < 16 && !outList.some((item) => item.id === d)) {
        outList.push(nd);
      }
    } else {
      outMap.set(s, [nd]);
    }
    const inList = inMap.get(d);
    if (inList) {
      if (inList.length < 16 && !inList.some((item) => item.id === s)) {
        inList.push(ns);
      }
    } else {
      inMap.set(d, [ns]);
    }
  }
  return { outMap, inMap };
}

function computeRingNoteCounts(dataset: CosmosDataset): [number, number, number, number, number] {
  const counts: [number, number, number, number, number] = [0, 0, 0, 0, 0];
  for (const note of dataset.notes) {
    if (note.paraRing >= 0 && note.paraRing < 5) {
      counts[note.paraRing] += 1;
    }
  }
  return counts;
}

function isEditableKeyboardTarget(node: Node | null): boolean {
  if (!node) return false;
  const tag = node.nodeName.toUpperCase();
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if ('isContentEditable' in node) {
    return Boolean((node as HTMLElement).isContentEditable);
  }
  return false;
}

export class OrreryCosmosView extends ItemView {
  private readonly plugin: CosmosHostPlugin;

  private lang: CosmosLanguage = 'en';
  private orbitSettings: CosmosOrbitSettings;
  private vaultDataset: CosmosDataset;
  private showcaseDataset: CosmosDataset;
  private directedNeighbors: DirectedNeighborMaps = { outMap: new Map(), inMap: new Map() };
  private sectorNodeById = new Map<number, SectorGraphNode>();

  private sourceMode: CosmosSourceMode = 'vault';
  private viewMode: CosmosViewMode = 'cosmos';
  private transitionPhase: TierTransitionPhase = 'idle';
  private leftCollapsed = false;
  private morph = 1;
  private lens: CosmosLens = 'default';
  private pathologyFilter: CosmosPathologyFilter = 'all';
  private activeRingFilter: number | null = null;
  private focusedDomain: number | null = null;
  private focusedProject: number | null = null;
  private selectedNote: CosmosNote | null = null;
  private voyageDomainId = 0;
  private sectorGraph: SectorGraph | null = null;
  private sectorRoleFilter: SectorNodeRole | null = null;
  private sectorLabelMode: 'core' | 'all' = 'core';
  private selectedSectorNode: SectorGraphNode | null = null;

  private mounted = false;
  private eventsRegistered = false;
  private tierProgress = 0;
  private tierDomainId = 0;
  private tierTransitionRafId: number | null = null;
  private tierTransitionWin: Window | null = null;
  private refreshTimer: number | null = null;

  private shellEl: HTMLDivElement | null = null;
  private tier1Canvas: HTMLCanvasElement | null = null;
  private tier2Canvas: HTMLCanvasElement | null = null;
  private topbarEl: HTMLElement | null = null;
  private leftSheetEl: HTMLElement | null = null;
  private inspectorEl: HTMLElement | null = null;
  private bottomCapsuleEl: HTMLDivElement | null = null;
  private tooltipEl: HTMLDivElement | null = null;
  private emptyOverlayEl: HTMLDivElement | null = null;
  private scrubAfterLabelEl: HTMLSpanElement | null = null;

  private cosmosEngine: OrreryCosmosEngine | null = null;
  private voyageEngine: OrrerySectorVoyageEngine | null = null;
  private shellResizeObserver: ResizeObserver | null = null;

  constructor(leaf: WorkspaceLeaf, plugin: CosmosHostPlugin) {
    super(leaf);
    this.plugin = plugin;
    this.lang = resolveCosmosLanguage(plugin.pluginSettings.language);
    this.orbitSettings = normalizeCosmosOrbitSettings(plugin.pluginSettings.cosmos);
    this.sourceMode = this.orbitSettings.defaultSource;
    this.vaultDataset = buildCosmosDatasetFromNoteGraph(null, Date.now(), this.lang, this.orbitSettings);
    this.showcaseDataset = getCachedShowcaseDataset(this.lang);
  }

  getViewType(): string {
    return ORRERY_COSMOS_VIEW_TYPE;
  }

  getDisplayText(): string {
    return 'Knowledge Astrolabe';
  }

  getIcon(): string {
    return 'orbit';
  }

  private get activeDataset(): CosmosDataset {
    return this.sourceMode === 'showcase' ? this.showcaseDataset : this.vaultDataset;
  }

  private get copy(): CosmosUiCopy {
    return COSMOS_COPY[this.lang];
  }

  private get isReducedMotion(): boolean {
    return Boolean(this.plugin.pluginSettings.reducedMotion);
  }

  private get isEmptyVault(): boolean {
    return this.sourceMode === 'vault' && this.activeDataset.notes.length === 0;
  }

  private get hasInspectorSelection(): boolean {
    if (this.viewMode === 'voyage') {
      return this.selectedSectorNode !== null;
    }
    return (
      this.selectedNote !== null ||
      this.focusedProject !== null ||
      this.focusedDomain !== null
    );
  }

  private getOwnerDoc(): Document {
    return this.contentEl.ownerDocument;
  }

  private getOwnerWin(): Window | null {
    return this.contentEl.ownerDocument.defaultView;
  }

  onOpen(): Promise<void> {
    this.mounted = true;
    this.contentEl.addClass('op-cosmos-view-content');
    this.contentEl.empty();

    this.lang = resolveCosmosLanguage(this.plugin.pluginSettings.language);
    this.orbitSettings = normalizeCosmosOrbitSettings(this.plugin.pluginSettings.cosmos);
    this.sourceMode = this.orbitSettings.defaultSource;

    if (Platform.isMobile) {
      this.renderMobileGuard();
      return Promise.resolve();
    }

    this.rebuildVaultDataset();
    this.showcaseDataset = getCachedShowcaseDataset(this.lang);
    this.directedNeighbors = buildDirectedNeighborMaps(this.activeDataset);

    this.mountDesktopWorkspace();
    this.bindLifecycleEvents();
    this.renderAllHud();
    return Promise.resolve();
  }

  onClose(): Promise<void> {
    this.mounted = false;
    this.cancelTierTransition();
    if (this.refreshTimer !== null) {
      window.clearTimeout(this.refreshTimer);
      this.refreshTimer = null;
    }
    this.shellResizeObserver?.disconnect();
    this.shellResizeObserver = null;
    this.cosmosEngine?.dispose();
    this.cosmosEngine = null;
    this.voyageEngine?.dispose();
    this.voyageEngine = null;

    this.shellEl = null;
    this.tier1Canvas = null;
    this.tier2Canvas = null;
    this.topbarEl = null;
    this.leftSheetEl = null;
    this.inspectorEl = null;
    this.bottomCapsuleEl = null;
    this.tooltipEl = null;
    this.emptyOverlayEl = null;
    this.scrubAfterLabelEl = null;

    this.contentEl.removeClass('op-cosmos-view-content');
    this.contentEl.empty();
    return Promise.resolve();
  }

  setSourceMode(mode: CosmosSourceMode): void {
    if (Platform.isMobile || !this.mounted) {
      this.sourceMode = mode;
      return;
    }
    if (mode === this.sourceMode) return;
    this.resetTierTransition();
    this.sourceMode = mode;
    this.viewMode = 'cosmos';
    this.clearSelectionAndFilters();
    this.directedNeighbors = buildDirectedNeighborMaps(this.activeDataset);

    this.voyageEngine?.setActive(false);
    this.voyageEngine?.setData(this.activeDataset);
    this.cosmosEngine?.setData(this.activeDataset);
    this.cosmosEngine?.setMode('cosmos');
    this.cosmosEngine?.setFilter('all');
    this.cosmosEngine?.setRingFilter(null);
    this.cosmosEngine?.setLens(this.lens);
    this.cosmosEngine?.setMorph(this.morph);
    this.cosmosEngine?.setActive(true);
    this.cosmosEngine?.resize();

    this.hideTooltip();
    this.renderAllHud();
  }

  refreshFromSettings(): void {
    if (!this.mounted) return;
    const prevLang = this.lang;
    this.lang = resolveCosmosLanguage(this.plugin.pluginSettings.language);
    this.orbitSettings = normalizeCosmosOrbitSettings(this.plugin.pluginSettings.cosmos);

    if (Platform.isMobile) {
      this.contentEl.empty();
      this.renderMobileGuard();
      return;
    }

    const animEnabled = !this.isReducedMotion;
    this.rebuildVaultDataset();
    if (this.lang !== prevLang || !this.showcaseDataset) {
      this.showcaseDataset = getCachedShowcaseDataset(this.lang);
    }

    this.cosmosEngine?.setLanguage(this.lang);
    this.cosmosEngine?.setAnimationsEnabled(animEnabled);
    this.voyageEngine?.setLanguage(this.lang);
    this.voyageEngine?.setAnimationsEnabled(animEnabled);

    const ds = this.activeDataset;
    this.directedNeighbors = buildDirectedNeighborMaps(ds);

    if (
      this.activeRingFilter !== null &&
      (!ds.paraRings[this.activeRingFilter] || !ds.paraRings[this.activeRingFilter].visible)
    ) {
      this.activeRingFilter = null;
      this.cosmosEngine?.setRingFilter(null);
    }

    this.selectedNote = null;
    this.selectedSectorNode = null;
    this.focusedDomain = null;
    this.focusedProject = null;
    this.hideTooltip();

    this.cosmosEngine?.setData(ds);
    this.voyageEngine?.setData(ds);

    if (this.viewMode === 'voyage') {
      if (ds.domains.length === 0) {
        this.resetTierTransition();
        this.viewMode = 'cosmos';
        this.voyageEngine?.setActive(false);
        this.cosmosEngine?.setMode('cosmos');
        this.cosmosEngine?.setActive(true);
      } else {
        this.voyageDomainId = Math.min(this.voyageDomainId, ds.domains.length - 1);
        this.voyageEngine?.enterDomain(this.voyageDomainId);
      }
    }

    this.renderAllHud();
  }

  private renderMobileGuard(): void {
    const doc = this.getOwnerDoc();
    const t = this.copy;
    const shell = this.contentEl.createDiv({ cls: 'op-cosmos-shell is-mobile-guard' });
    const card = shell.createDiv({ cls: 'op-cosmos-mobile-card' });
    card.appendChild(createBrandOrbitEmblem(doc, 46));
    card.createEl('h2', { cls: 'op-cosmos-empty-title', text: t.mobileGuardTitle });
    card.createEl('p', { cls: 'op-cosmos-insp-prose', text: t.mobileGuardDesc });
    const btn = card.createEl('button', {
      cls: 'op-cosmos-cta-ivory',
      text: t.mobileGuardBtn,
      attr: { type: 'button' }
    });
    btn.addEventListener('click', () => {
      void this.plugin.activateDashboard();
    });
  }

  private rebuildVaultDataset(): void {
    const graph = readObsidianVaultGraph(this.app);
    this.vaultDataset = buildCosmosDatasetFromNoteGraph(
      graph,
      Date.now(),
      this.lang,
      this.orbitSettings
    );
  }

  private mountDesktopWorkspace(): void {
    const t = this.copy;
    const ds = this.activeDataset;
    const animEnabled = !this.isReducedMotion;

    const shell = this.contentEl.createDiv({ cls: 'op-cosmos-shell' });
    this.shellEl = shell;

    const tier1 = shell.createEl('canvas', {
      cls: 'op-cosmos-canvas',
      attr: { 'aria-label': t.canvasTitleCosmos }
    });
    const tier2 = shell.createEl('canvas', {
      cls: 'op-cosmos-canvas',
      attr: { 'aria-label': t.canvasTitleSector }
    });
    tier2.hidden = true;
    this.tier1Canvas = tier1;
    this.tier2Canvas = tier2;

    this.topbarEl = shell.createEl('header', { cls: 'op-cosmos-topbar' });
    this.leftSheetEl = shell.createEl('aside', { cls: 'op-cosmos-left-sheet' });
    this.inspectorEl = shell.createEl('aside', { cls: 'op-cosmos-inspector' });
    this.inspectorEl.hidden = true;
    this.bottomCapsuleEl = shell.createDiv({ cls: 'op-cosmos-bottom-capsule' });
    this.tooltipEl = shell.createDiv({ cls: 'op-cosmos-tooltip' });
    this.tooltipEl.hidden = true;
    this.emptyOverlayEl = shell.createDiv({ cls: 'op-cosmos-empty-overlay' });
    this.emptyOverlayEl.hidden = true;

    const cosmos = new OrreryCosmosEngine(
      tier1,
      ds,
      {
        onHover: (note, px, py) => {
          if (this.viewMode !== 'cosmos' || this.transitionPhase !== 'idle') {
            this.hideTooltip();
            return;
          }
          if (!note) {
            this.hideTooltip();
            return;
          }
          this.showCosmosTooltip(note, px, py);
        },
        onSelectNote: (note) => {
          this.selectedNote = note;
          if (note !== null) {
            this.focusedDomain = null;
            this.focusedProject = null;
            this.cosmosEngine?.setFocusedDomain(null);
            this.cosmosEngine?.setFocusedProject(null);
          }
          this.renderLeftSheet();
          this.renderInspector();
          this.syncCanvasVisibilityAndInsets();
        },
        onSelectDomain: (domId) => this.selectDomainFocus(domId),
        onSelectProject: (projId) => this.selectProjectFocus(projId),
        onEnterVoyage: (domId) => this.enterVoyage(domId)
      },
      this.lang
    );
    cosmos.setViewportInsets(264, 0);
    cosmos.setMorph(this.morph);
    cosmos.setAnimationsEnabled(animEnabled);
    cosmos.setActive(true);
    this.cosmosEngine = cosmos;

    const voyage = new OrrerySectorVoyageEngine(
      tier2,
      ds,
      {
        onSectorBuilt: (built) => {
          this.sectorGraph = built;
          this.sectorNodeById.clear();
          for (const node of built.nodes) {
            this.sectorNodeById.set(node.id, node);
          }
          if (this.viewMode === 'voyage') {
            this.renderTopbar();
            this.renderLeftSheet();
            this.renderBottomCapsule();
          }
        },
        onSelectNode: (node) => {
          this.selectedSectorNode = node;
          this.selectedNote = node ? node.note : null;
          if (this.viewMode === 'voyage') {
            this.renderLeftSheet();
            this.renderInspector();
            this.syncCanvasVisibilityAndInsets();
          }
        },
        onHoverNode: (node, px, py) => {
          if (this.viewMode !== 'voyage' || this.transitionPhase !== 'idle') {
            this.hideTooltip();
            return;
          }
          if (!node) {
            this.hideTooltip();
            return;
          }
          this.showSectorTooltip(node, px, py);
        }
      },
      this.lang
    );
    voyage.setViewportInsets(264, 0);
    voyage.setAnimationsEnabled(animEnabled);
    voyage.setActive(false);
    this.voyageEngine = voyage;

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => {
        if (this.transitionPhase !== 'idle') {
          this.cosmosEngine?.resize();
          this.voyageEngine?.resize();
        } else if (this.viewMode === 'voyage') {
          this.voyageEngine?.resize();
        } else {
          this.cosmosEngine?.resize();
        }
      });
      ro.observe(shell);
      this.shellResizeObserver = ro;
    }
  }

  private bindLifecycleEvents(): void {
    if (this.eventsRegistered) return;
    this.eventsRegistered = true;

    const win = this.getOwnerWin();
    if (win) {
      this.registerDomEvent(win, 'keydown', (evt: KeyboardEvent) => {
        if (!this.mounted) return;
        if (this.app.workspace.getActiveViewOfType(OrreryCosmosView) !== this) return;
        if (isEditableKeyboardTarget(evt.targetNode)) return;

        if (evt.key === 'Escape') {
          if (this.transitionPhase === 'entering') {
            this.exitVoyage();
            return;
          }
          if (this.transitionPhase === 'exiting') return;
          if (this.viewMode === 'voyage') {
            if (this.selectedSectorNode !== null) {
              this.selectSectorNodeById(null);
            } else {
              this.exitVoyage();
            }
          } else if (this.selectedNote !== null) {
            this.selectedNote = null;
            this.cosmosEngine?.setSelectedNoteId(null);
            this.renderInspector();
            this.syncCanvasVisibilityAndInsets();
          } else if (this.focusedProject !== null) {
            this.selectProjectFocus(null);
          } else if (this.focusedDomain !== null) {
            this.selectDomainFocus(null);
          }
          return;
        }

        if ((evt.key === 'r' || evt.key === 'R') && !evt.ctrlKey && !evt.metaKey && !evt.altKey) {
          this.handleResetAction();
        }
      });
    }

    this.registerEvent(
      this.app.metadataCache.on('resolved', () => {
        this.scheduleVaultRefresh();
      })
    );
  }

  private scheduleVaultRefresh(): void {
    if (!this.mounted || Platform.isMobile) return;
    if (this.refreshTimer !== null) {
      window.clearTimeout(this.refreshTimer);
    }
    this.refreshTimer = window.setTimeout(() => {
      this.refreshTimer = null;
      if (!this.mounted) return;
      if (this.transitionPhase !== 'idle') {
        this.scheduleVaultRefresh();
        return;
      }
      this.rebuildVaultDataset();
      if (this.sourceMode === 'showcase') {
        this.renderTopbar();
        this.renderLeftSheet();
        return;
      }
      const ds = this.activeDataset;
      this.directedNeighbors = buildDirectedNeighborMaps(ds);
      this.selectedNote = null;
      this.selectedSectorNode = null;
      this.focusedDomain = null;
      this.focusedProject = null;
      this.hideTooltip();
      this.cosmosEngine?.setData(ds);
      this.voyageEngine?.setData(ds);
      if (this.viewMode === 'voyage') {
        if (ds.domains.length === 0) {
          this.viewMode = 'cosmos';
          this.voyageEngine?.setActive(false);
          this.cosmosEngine?.setMode('cosmos');
          this.cosmosEngine?.setActive(true);
        } else {
          this.voyageDomainId = Math.min(this.voyageDomainId, ds.domains.length - 1);
          this.voyageEngine?.enterDomain(this.voyageDomainId);
        }
      }
      this.renderAllHud();
    }, 450);
  }

  private clearSelectionAndFilters(): void {
    this.focusedDomain = null;
    this.focusedProject = null;
    this.selectedNote = null;
    this.selectedSectorNode = null;
    this.pathologyFilter = 'all';
    this.activeRingFilter = null;
    this.sectorRoleFilter = null;
    this.sectorLabelMode = 'core';
    this.sectorGraph = null;
    this.sectorNodeById.clear();
  }

  private cancelTierTransition(): void {
    if (this.tierTransitionRafId !== null) {
      this.tierTransitionWin?.cancelAnimationFrame(this.tierTransitionRafId);
      this.tierTransitionRafId = null;
      this.tierTransitionWin = null;
    }
    this.transitionPhase = 'idle';
  }

  private resetTierTransition(): void {
    this.cancelTierTransition();
    this.tierProgress = 0;
    this.cosmosEngine?.setTierTransition(null, 0);
    this.voyageEngine?.setRevealProgress(1);
  }

  private selectProjectFocus(projectId: number | null): void {
    this.focusedProject = projectId;
    if (projectId !== null) {
      this.focusedDomain = null;
      this.selectedNote = null;
      this.cosmosEngine?.setSelectedNoteId(null);
    }
    this.cosmosEngine?.setFocusedProject(projectId);
    this.renderLeftSheet();
    this.renderInspector();
    this.syncCanvasVisibilityAndInsets();
  }

  private selectDomainFocus(domainId: number | null): void {
    this.focusedDomain = domainId;
    if (domainId !== null) {
      this.focusedProject = null;
      this.selectedNote = null;
      this.cosmosEngine?.setSelectedNoteId(null);
    }
    this.cosmosEngine?.setFocusedDomain(domainId);
    this.renderLeftSheet();
    this.renderInspector();
    this.syncCanvasVisibilityAndInsets();
  }

  private selectSectorNodeById(nodeId: number | null): void {
    if (this.voyageEngine) {
      this.voyageEngine.selectNode(nodeId);
      return;
    }
    const node = nodeId !== null ? (this.sectorNodeById.get(nodeId) ?? null) : null;
    this.selectedSectorNode = node;
    this.selectedNote = node ? node.note : null;
    this.renderLeftSheet();
    this.renderInspector();
    this.syncCanvasVisibilityAndInsets();
  }

  private togglePathologyFilter(target: CosmosPathologyFilter): void {
    const next: CosmosPathologyFilter = this.pathologyFilter === target ? 'all' : target;
    this.pathologyFilter = next;
    this.cosmosEngine?.setFilter(next);
    this.renderLeftSheet();
  }

  private handleResetAction(): void {
    if (this.viewMode === 'voyage') {
      this.sectorRoleFilter = null;
      this.selectedSectorNode = null;
      this.selectedNote = null;
      this.voyageEngine?.setRoleFilter(null);
      this.voyageEngine?.selectNode(null);
      this.voyageEngine?.resetCamera();
    } else {
      this.focusedDomain = null;
      this.focusedProject = null;
      this.selectedNote = null;
      this.pathologyFilter = 'all';
      this.activeRingFilter = null;
      this.cosmosEngine?.setSelectedNoteId(null);
      this.cosmosEngine?.setFilter('all');
      this.cosmosEngine?.setRingFilter(null);
      this.cosmosEngine?.resetCamera();
    }
    this.hideTooltip();
    this.renderAllHud();
  }

  private closeInspector(): void {
    if (this.viewMode === 'voyage') {
      this.selectSectorNodeById(null);
      return;
    }
    if (this.selectedNote !== null) {
      this.selectedNote = null;
      this.cosmosEngine?.setSelectedNoteId(null);
      this.renderInspector();
      this.syncCanvasVisibilityAndInsets();
      return;
    }
    if (this.focusedProject !== null) {
      this.selectProjectFocus(null);
      return;
    }
    if (this.focusedDomain !== null) {
      this.selectDomainFocus(null);
    }
  }

  private enterVoyage(domId: number): void {
    const ds = this.activeDataset;
    if (ds.domains.length === 0) return;
    const safeDomId = Math.max(0, Math.min(ds.domains.length - 1, Math.trunc(domId)));

    this.focusedProject = null;
    this.focusedDomain = null;
    this.selectedNote = null;
    this.selectedSectorNode = null;
    this.sectorRoleFilter = null;
    this.sectorLabelMode = 'core';
    this.voyageDomainId = safeDomId;
    this.tierDomainId = safeDomId;
    this.hideTooltip();

    this.cosmosEngine?.setFocusedProject(null);
    this.cosmosEngine?.setFocusedDomain(null);
    this.cosmosEngine?.setHoveredProject(null);
    this.cosmosEngine?.setHoveredDomain(null);
    this.cosmosEngine?.setSelectedNoteId(null);

    const cosmos = this.cosmosEngine;
    const voyage = this.voyageEngine;
    if (voyage) {
      voyage.setRoleFilter(null);
      voyage.setLabelMode('core');
      voyage.enterDomain(safeDomId);
    } else {
      this.sectorGraph = buildSectorGraph(ds, safeDomId);
    }

    const win = this.getOwnerWin();
    if (this.isReducedMotion || !cosmos || !voyage || !win || this.tierProgress >= 0.999) {
      this.cancelTierTransition();
      this.tierProgress = 1;
      this.viewMode = 'voyage';
      cosmos?.setTierTransition(null, 0);
      cosmos?.setMode('voyage');
      cosmos?.setActive(false);
      voyage?.setRevealProgress(1);
      voyage?.setActive(true);
      voyage?.resize();
      this.renderAllHud();
      return;
    }

    if (this.tierTransitionRafId !== null) {
      this.tierTransitionWin?.cancelAnimationFrame(this.tierTransitionRafId);
      this.tierTransitionRafId = null;
    }

    const startT = Math.max(0, Math.min(1, this.tierProgress));
    const durationMs = Math.max(120, (1 - startT) * TIER_ENTER_DURATION_MS);
    const startTime = win.performance.now();

    this.transitionPhase = 'entering';
    cosmos.setMode('cosmos');
    cosmos.setTierTransition(safeDomId, startT);
    cosmos.setActive(true);
    voyage.setRevealProgress(startT);
    voyage.setActive(true);
    voyage.resize();

    let chromeSwitched = shouldShowVoyageChrome(startT);
    if (chromeSwitched) {
      this.viewMode = 'voyage';
    }
    this.renderAllHud();

    this.tierTransitionWin = win;
    const step = (now: number): void => {
      if (!this.mounted) return;
      const elapsed = Math.max(0, now - startTime);
      const p = Math.min(1, elapsed / durationMs);
      const nextT = startT + (1 - startT) * p;
      this.tierProgress = nextT;
      cosmos.setTierTransition(safeDomId, nextT);
      voyage.setRevealProgress(nextT);

      if (!chromeSwitched && shouldShowVoyageChrome(nextT)) {
        chromeSwitched = true;
        this.viewMode = 'voyage';
        this.renderAllHud();
      }

      if (p < 1) {
        this.tierTransitionRafId = win.requestAnimationFrame(step);
        return;
      }

      this.tierTransitionRafId = null;
      this.tierTransitionWin = null;
      this.tierProgress = 1;
      this.viewMode = 'voyage';
      this.transitionPhase = 'idle';
      cosmos.setTierTransition(null, 0);
      cosmos.setMode('voyage');
      cosmos.setActive(false);
      voyage.setRevealProgress(1);
      this.renderAllHud();
    };

    this.tierTransitionRafId = win.requestAnimationFrame(step);
  }

  private exitVoyage(): void {
    this.selectedSectorNode = null;
    this.selectedNote = null;
    this.sectorRoleFilter = null;
    this.hideTooltip();
    this.voyageEngine?.setRoleFilter(null);
    this.voyageEngine?.selectNode(null);

    const cosmos = this.cosmosEngine;
    const voyage = this.voyageEngine;
    const win = this.getOwnerWin();

    if (this.isReducedMotion || !cosmos || !voyage || !win || this.tierProgress <= 0.001) {
      this.cancelTierTransition();
      this.tierProgress = 0;
      this.viewMode = 'cosmos';
      voyage?.setRevealProgress(1);
      voyage?.setActive(false);
      cosmos?.setTierTransition(null, 0);
      cosmos?.setMode('cosmos');
      cosmos?.setActive(true);
      cosmos?.resize();
      this.renderAllHud();
      return;
    }

    if (this.tierTransitionRafId !== null) {
      this.tierTransitionWin?.cancelAnimationFrame(this.tierTransitionRafId);
      this.tierTransitionRafId = null;
    }

    const startT = Math.max(0, Math.min(1, this.tierProgress));
    const durationMs = Math.max(120, startT * TIER_EXIT_DURATION_MS);
    const startTime = win.performance.now();
    const domId = this.tierDomainId;

    this.transitionPhase = 'exiting';
    cosmos.setMode('cosmos');
    cosmos.setTierTransition(domId, startT);
    cosmos.setActive(true);
    cosmos.resize();
    voyage.setRevealProgress(startT);
    voyage.setActive(true);

    let chromeReturned = !shouldShowVoyageChrome(startT);
    if (chromeReturned) {
      this.viewMode = 'cosmos';
    }
    this.renderAllHud();

    this.tierTransitionWin = win;
    const step = (now: number): void => {
      if (!this.mounted) return;
      const elapsed = Math.max(0, now - startTime);
      const p = Math.min(1, elapsed / durationMs);
      const nextT = startT * (1 - p);
      this.tierProgress = nextT;
      cosmos.setTierTransition(domId, nextT);
      voyage.setRevealProgress(nextT);

      if (!chromeReturned && !shouldShowVoyageChrome(nextT)) {
        chromeReturned = true;
        this.viewMode = 'cosmos';
        this.renderAllHud();
      }

      if (p < 1) {
        this.tierTransitionRafId = win.requestAnimationFrame(step);
        return;
      }

      this.tierTransitionRafId = null;
      this.tierTransitionWin = null;
      this.tierProgress = 0;
      this.viewMode = 'cosmos';
      this.transitionPhase = 'idle';
      cosmos.setTierTransition(null, 0);
      voyage.setRevealProgress(1);
      voyage.setActive(false);
      this.renderAllHud();
    };

    this.tierTransitionRafId = win.requestAnimationFrame(step);
  }

  private renderAllHud(): void {
    if (!this.mounted || Platform.isMobile) return;
    this.syncCanvasVisibilityAndInsets();
    this.renderTopbar();
    this.renderLeftSheet();
    this.renderInspector();
    this.renderBottomCapsule();
    this.renderEmptyOverlay();
  }

  private syncCanvasVisibilityAndInsets(): void {
    const shell = this.shellEl;
    if (!shell) return;
    const empty = this.isEmptyVault;
    const flying = this.transitionPhase !== 'idle';

    if (this.tier1Canvas) {
      this.tier1Canvas.hidden = this.viewMode === 'voyage' && !flying;
      this.tier1Canvas.toggleClass('is-flying', flying);
    }
    if (this.tier2Canvas) {
      this.tier2Canvas.hidden = this.viewMode !== 'voyage' && !flying;
      this.tier2Canvas.toggleClass('is-flying', flying);
    }

    const leftInset = !empty && !this.leftCollapsed ? 264 : 0;
    const rightInset = !empty && this.hasInspectorSelection ? 322 : 0;
    this.cosmosEngine?.setViewportInsets(leftInset, rightInset);
    this.voyageEngine?.setViewportInsets(leftInset, rightInset);
    shell.setCssProps({ '--op-left-inset': `${leftInset}px` });
    shell.setAttr('data-source-mode', this.sourceMode);
    shell.setAttr('data-view-mode', this.viewMode);
    shell.setAttr('data-transition-phase', this.transitionPhase);
    shell.setAttr('data-animations', this.isReducedMotion ? 'off' : 'on');
    shell.setAttr('data-left-collapsed', String(this.leftCollapsed));
  }

  private renderTopbar(): void {
    const bar = this.topbarEl;
    if (!bar) return;
    bar.empty();
    const doc = this.getOwnerDoc();
    const t = this.copy;
    const ds = this.activeDataset;
    const crumbSourceTitle = this.sourceMode === 'vault' ? t.crumbVaultTitle : t.crumbShowcaseTitle;

    const crumb = bar.createDiv({ cls: 'op-cosmos-crumb' });

    const collapseLabel = this.leftCollapsed ? t.expandLeftLabel : t.collapseLeftLabel;
    const collapseBtn = crumb.createEl('button', {
      cls: 'op-cosmos-collapse-btn',
      attr: {
        type: 'button',
        'aria-label': collapseLabel,
        'aria-expanded': String(!this.leftCollapsed),
        title: collapseLabel
      }
    });
    collapseBtn.appendChild(
      createIconSvg(
        doc,
        15,
        this.leftCollapsed
          ? [
              ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
              ['line', { x1: 9, y1: 3, x2: 9, y2: 21 }],
              ['polyline', { points: '13 9 16 12 13 15' }]
            ]
          : [
              ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
              ['line', { x1: 9, y: 3, x2: 9, y2: 21 }],
              ['polyline', { points: '15 9 12 12 15 15' }]
            ]
      )
    );
    collapseBtn.addEventListener('click', () => {
      this.leftCollapsed = !this.leftCollapsed;
      this.renderTopbar();
      this.renderLeftSheet();
      this.syncCanvasVisibilityAndInsets();
    });

    crumb.createSpan({ cls: 'op-cosmos-crumb-div', attr: { 'aria-hidden': 'true' } });

    if (this.viewMode === 'voyage') {
      const backBtn = crumb.createEl('button', {
        cls: 'op-cosmos-crumb-back',
        attr: { type: 'button' }
      });
      backBtn.appendChild(
        createIconSvg(doc, 13, [
          ['line', { x1: 19, y1: 12, x2: 5, y2: 12 }],
          ['polyline', { points: '12 19 5 12 12 5' }]
        ])
      );
      backBtn.createSpan({ text: crumbSourceTitle });
      backBtn.addEventListener('click', () => this.exitVoyage());

      crumb.createSpan({ cls: 'op-cosmos-crumb-sep', text: '/', attr: { 'aria-hidden': 'true' } });

      const selWrap = crumb.createSpan({ cls: 'op-cosmos-crumb-select-wrap' });
      const select = selWrap.createEl('select', {
        cls: 'op-cosmos-crumb-select',
        attr: { 'aria-label': t.crumbDomainSelectLabel }
      });
      for (const dom of ds.domains) {
        const opt = select.createEl('option', {
          text: `${dom.short} (${dom.count})`,
          attr: { value: String(dom.id) }
        });
        if (dom.id === this.voyageDomainId) {
          opt.selected = true;
        }
      }
      select.value = String(this.voyageDomainId);
      select.addEventListener('change', () => {
        const nextId = Number(select.value);
        if (Number.isFinite(nextId)) {
          this.enterVoyage(nextId);
        }
      });
      const chevron = createIconSvg(doc, 13, [['polyline', { points: '6 9 12 15 18 9' }]]);
      chevron.setAttribute('class', 'op-cosmos-crumb-chevron');
      selWrap.appendChild(chevron);

      if (this.sectorGraph) {
        crumb.createSpan({
          cls: 'op-cosmos-crumb-count',
          text: t.crumbNoteCount(this.sectorGraph.nodes.length)
        });
      }
    } else {
      crumb.createSpan({ cls: 'op-cosmos-crumb-title', text: crumbSourceTitle });
      crumb.createSpan({
        cls: 'op-cosmos-crumb-count',
        text: t.crumbNoteCount(ds.summary.totalNotes)
      });
    }

    const right = bar.createDiv({ cls: 'op-cosmos-top-right' });

    const sourcePill = right.createDiv({ cls: 'op-cosmos-pill-bar', attr: { role: 'group' } });
    const vaultBtn = sourcePill.createEl('button', {
      cls: `op-cosmos-pill-item ${this.sourceMode === 'vault' ? 'is-active' : ''}`,
      text: t.sourceVault(this.vaultDataset.summary.totalNotes),
      attr: { type: 'button', 'aria-pressed': String(this.sourceMode === 'vault') }
    });
    vaultBtn.addEventListener('click', () => this.setSourceMode('vault'));

    const showcaseBtn = sourcePill.createEl('button', {
      cls: `op-cosmos-pill-item ${this.sourceMode === 'showcase' ? 'is-active' : ''}`,
      text: t.sourceShowcase,
      attr: { type: 'button', 'aria-pressed': String(this.sourceMode === 'showcase') }
    });
    showcaseBtn.addEventListener('click', () => this.setSourceMode('showcase'));

    const utilPill = right.createDiv({ cls: 'op-cosmos-pill-bar' });
    const postcardBtn = utilPill.createEl('button', {
      cls: 'op-cosmos-pill-item',
      attr: { type: 'button' }
    });
    postcardBtn.appendChild(
      createIconSvg(doc, 12, [
        ['rect', { x: 3, y: 5, width: 18, height: 14, rx: 2 }],
        ['circle', { cx: 8.5, cy: 10.5, r: 1.5 }],
        ['polyline', { points: '21 15 16 10 5 21' }]
      ])
    );
    postcardBtn.createSpan({ text: t.postcardBtn });
    postcardBtn.addEventListener('click', () => this.plugin.openPostcardModal('astrolabe'));

    utilPill.createSpan({ cls: 'op-cosmos-pill-sep', attr: { 'aria-hidden': 'true' } });

    const orbitsBtn = utilPill.createEl('button', {
      cls: 'op-cosmos-pill-item',
      attr: { type: 'button' }
    });
    orbitsBtn.appendChild(
      createIconSvg(doc, 12, [
        ['line', { x1: 4, y1: 21, x2: 4, y2: 14 }],
        ['line', { x1: 4, y1: 10, x2: 4, y2: 3 }],
        ['line', { x1: 12, y1: 21, x2: 12, y2: 12 }],
        ['line', { x1: 12, y1: 8, x2: 12, y2: 3 }],
        ['line', { x1: 20, y1: 21, x2: 20, y2: 16 }],
        ['line', { x1: 20, y1: 12, x2: 20, y2: 3 }],
        ['line', { x1: 2, y1: 14, x2: 6, y2: 14 }],
        ['line', { x1: 10, y1: 8, x2: 14, y2: 8 }],
        ['line', { x1: 18, y1: 16, x2: 22, y2: 16 }]
      ])
    );
    orbitsBtn.createSpan({ text: t.orbitSettingsBtn });
    orbitsBtn.addEventListener('click', () => this.plugin.openCosmosSettings());

    utilPill.createSpan({ cls: 'op-cosmos-pill-sep', attr: { 'aria-hidden': 'true' } });

    const resetBtn = utilPill.createEl('button', {
      cls: 'op-cosmos-pill-item',
      attr: { type: 'button' }
    });
    resetBtn.appendChild(
      createIconSvg(doc, 12, [
        ['polyline', { points: '1 4 1 10 7 10' }],
        ['path', { d: 'M3.51 15a9 9 0 1 0 2.13-9.36L1 10' }]
      ])
    );
    resetBtn.createSpan({ text: t.resetCam });
    resetBtn.addEventListener('click', () => this.handleResetAction());
  }

  private renderLeftSheet(): void {
    const sheet = this.leftSheetEl;
    if (!sheet) return;
    if (this.isEmptyVault) {
      sheet.hidden = true;
      sheet.empty();
      return;
    }

    sheet.hidden = false;
    sheet.toggleClass('is-collapsed', this.leftCollapsed);
    sheet.setAttr('aria-hidden', String(this.leftCollapsed));
    sheet.empty();

    const doc = this.getOwnerDoc();
    const t = this.copy;
    const ds = this.activeDataset;
    const isAfterPhase = this.morph >= 0.65;

    const body = sheet.createDiv({ cls: 'op-cosmos-sheet-body' });

    if (this.viewMode === 'voyage' && this.sectorGraph) {
      const graph = this.sectorGraph;
      let linked = 0;
      for (const node of graph.nodes) {
        if (node.inIds.length + node.outIds.length > 0) linked += 1;
      }
      const sectorLinkedPct =
        graph.nodes.length > 0 ? Math.round((linked * 100) / graph.nodes.length) : 0;

      const head = body.createDiv({ cls: 'op-cosmos-sheet-head' });
      head.createEl('h1', { cls: 'op-cosmos-heading', text: graph.domainName });
      const meta = head.createDiv({ cls: 'op-cosmos-domain-meta' });
      const linkedSpan = meta.createSpan();
      linkedSpan.appendText(`${t.linkedLabel} `);
      linkedSpan.createEl('strong', { text: `${sectorLinkedPct}%` });
      meta.createSpan({ text: '·' });
      meta.createSpan({ text: t.sectorNotesSummary(graph.nodes.length) });
      const bar = head.createDiv({ cls: 'op-cosmos-hairline-bar' });
      bar.createDiv({ cls: 'op-cosmos-hairline-fill' }).setCssProps({
        '--op-bar-w': `${sectorLinkedPct}%`
      });

      const sec = body.createDiv({ cls: 'op-cosmos-sec' });
      const secHead = sec.createDiv({ cls: 'op-cosmos-sec-head' });
      secHead.createSpan({ text: t.sectorCoreSectionTitle });
      secHead.createSpan({ cls: 'op-cosmos-sec-count', text: String(graph.coreNodes.length) });

      const list = sec.createDiv({ cls: 'op-cosmos-list' });
      for (const node of graph.coreNodes.slice(0, 16)) {
        const displayTitle = formatSectorNodeTitle(node.note);
        const active = this.selectedSectorNode?.id === node.id;
        const row = list.createEl('button', {
          cls: `op-cosmos-row ${active ? 'is-active' : ''}`,
          attr: { type: 'button', title: displayTitle }
        });
        row.appendChild(createRoleGlyphSvg(doc, node.role));
        row.createSpan({ cls: 'op-cosmos-row-title', text: displayTitle });
        row.createSpan({ cls: roleCueClass(node.role), text: t.sectorRoles[node.role].short });
        row.createSpan({
          cls: 'op-cosmos-row-num',
          text: String(node.inIds.length + node.outIds.length)
        });
        row.addEventListener('mouseenter', () => this.voyageEngine?.setHoveredNode(node.id));
        row.addEventListener('mouseleave', () => this.voyageEngine?.setHoveredNode(null));
        row.addEventListener('click', () => {
          this.selectSectorNodeById(this.selectedSectorNode?.id === node.id ? null : node.id);
        });
      }
      return;
    }

    const head = body.createDiv({ cls: 'op-cosmos-sheet-head' });
    const headingText = !isAfterPhase
      ? t.leftTitleBefore
      : this.sourceMode === 'showcase'
        ? t.crumbShowcaseTitle
        : t.crumbVaultTitle;
    head.createEl('h1', { cls: 'op-cosmos-heading', text: headingText });

    const linkedPct = ds.summary.linkedPct;
    const meta = head.createDiv({ cls: 'op-cosmos-domain-meta' });
    const linkedSpan = meta.createSpan();
    linkedSpan.appendText(`${t.linkedLabel} `);
    linkedSpan.createEl('strong', { text: `${linkedPct}%` });
    meta.createSpan({ text: '·' });
    meta.createSpan({ text: t.cosmosAreasSummary(ds.domains.length) });

    const bar = head.createDiv({ cls: 'op-cosmos-hairline-bar' });
    bar.createDiv({ cls: 'op-cosmos-hairline-fill' }).setCssProps({
      '--op-bar-w': `${linkedPct}%`
    });

    if (this.sourceMode === 'showcase') {
      head.createDiv({
        cls: 'op-cosmos-compare-pill',
        text: t.showcaseCompareHint(
          this.showcaseDataset.summary.linkedPct,
          this.vaultDataset.summary.linkedPct
        )
      });
    } else if (ds.matchedSlotCount === 0 && !ds.hasExplicitMapping) {
      const cue = head.createDiv({ cls: 'op-cosmos-unmapped-cue' });
      cue.createSpan({ cls: 'op-cosmos-unmapped-text', text: t.unmappedHint });
      const cfgLink = cue.createEl('button', {
        cls: 'op-cosmos-unmapped-link',
        text: t.configureOrbitsBtn,
        attr: { type: 'button' }
      });
      cfgLink.addEventListener('click', () => this.plugin.openCosmosSettings());
    }

    const grid = body.createDiv({ cls: 'op-cosmos-chaos-grid' });

    const orphanBtn = grid.createEl('button', {
      cls: `op-cosmos-chaos-cell is-interactive ${this.pathologyFilter === 'orphan' ? 'is-active' : ''}`,
      attr: {
        type: 'button',
        'aria-pressed': String(this.pathologyFilter === 'orphan')
      }
    });
    orphanBtn.createDiv({
      cls: 'op-cosmos-chaos-val',
      text: ds.summary.orphanCount.toLocaleString()
    });
    orphanBtn.createDiv({ cls: 'op-cosmos-chaos-lbl', text: t.statOrphans });
    orphanBtn.addEventListener('click', () => this.togglePathologyFilter('orphan'));

    const brokenBtn = grid.createEl('button', {
      cls: `op-cosmos-chaos-cell is-interactive ${this.pathologyFilter === 'broken' ? 'is-active' : ''}`,
      attr: {
        type: 'button',
        'aria-pressed': String(this.pathologyFilter === 'broken')
      }
    });
    brokenBtn.createDiv({
      cls: 'op-cosmos-chaos-val',
      text: ds.summary.brokenLinks.toLocaleString()
    });
    brokenBtn.createDiv({ cls: 'op-cosmos-chaos-lbl', text: t.statBroken });
    brokenBtn.addEventListener('click', () => this.togglePathologyFilter('broken'));

    const dupCell = grid.createDiv({ cls: 'op-cosmos-chaos-cell' });
    dupCell.createDiv({
      cls: 'op-cosmos-chaos-val',
      text: ds.summary.duplicateGroupCount.toLocaleString()
    });
    dupCell.createDiv({ cls: 'op-cosmos-chaos-lbl', text: t.statDuplicates });

    const mocCell = grid.createDiv({ cls: 'op-cosmos-chaos-cell' });
    mocCell.createDiv({ cls: 'op-cosmos-chaos-val', text: `${ds.summary.mocCoveragePct}%` });
    mocCell.createDiv({ cls: 'op-cosmos-chaos-lbl', text: t.statMoc });

    if (!isAfterPhase) {
      const pathSec = body.createDiv({ cls: 'op-cosmos-sec' });
      const pathHead = pathSec.createDiv({ cls: 'op-cosmos-sec-head' });
      pathHead.createSpan({ text: t.pathologySectionTitle });
      pathHead.createSpan({
        cls: 'op-cosmos-sec-count',
        text: ds.summary.totalNotes.toLocaleString()
      });

      const pathList = pathSec.createDiv({ cls: 'op-cosmos-list' });
      const filterItems: ReadonlyArray<{
        id: CosmosPathologyFilter;
        label: string;
        count: number;
        color: string;
      }> = [
        { id: 'all', label: t.filterAll, count: ds.summary.totalNotes, color: '#9ba4b5' },
        { id: 'orphan', label: t.filterOrphan, count: ds.summary.orphanCount, color: '#e56b6b' },
        { id: 'broken', label: t.filterBroken, count: ds.summary.brokenLinks, color: '#e56b6b' },
        {
          id: 'duplicate',
          label: t.filterDuplicate,
          count: ds.summary.duplicateGroupCount,
          color: '#dfc088'
        },
        {
          id: 'missingDomain',
          label: t.filterMissingDomain,
          count: ds.summary.missingDomainCount,
          color: '#dfc088'
        }
      ];
      for (const item of filterItems) {
        const row = pathList.createEl('button', {
          cls: `op-cosmos-row ${this.pathologyFilter === item.id ? 'is-active' : ''}`,
          attr: { type: 'button' }
        });
        row.createSpan({ cls: 'op-cosmos-dot' }).setCssProps({ '--op-dot-color': item.color });
        row.createSpan({ cls: 'op-cosmos-row-title', text: item.label });
        row.createSpan({ cls: 'op-cosmos-row-num', text: item.count.toLocaleString() });
        row.addEventListener('click', () => {
          this.pathologyFilter = item.id;
          this.cosmosEngine?.setFilter(item.id);
          this.renderLeftSheet();
        });
      }
    } else {
      if (ds.projects.length > 0) {
        const projSec = body.createDiv({ cls: 'op-cosmos-sec' });
        const projHead = projSec.createDiv({ cls: 'op-cosmos-sec-head' });
        projHead.createSpan({ text: t.projectSectionTitle });
        projHead.createSpan({ cls: 'op-cosmos-sec-count', text: String(ds.projects.length) });
        const projList = projSec.createDiv({ cls: 'op-cosmos-list' });

        for (const proj of ds.projects) {
          const active = this.focusedProject === proj.id;
          const row = projList.createEl('button', {
            cls: `op-cosmos-row ${active ? 'is-active' : ''}`,
            attr: { type: 'button', title: proj.name }
          });
          row.appendChild(createRoleGlyphSvg(doc, 'project'));
          row.createSpan({ cls: 'op-cosmos-row-title', text: proj.short });
          if (proj.isMultiDomain) {
            row.createSpan({
              cls: 'op-cosmos-row-cue is-project',
              text: t.projectMultiDomainBadge(proj.areaLinks.length)
            });
          } else if (proj.areaLinks.length === 0) {
            row.createSpan({ cls: 'op-cosmos-row-cue', text: t.projectUnlinkedBadge });
          }
          row.createSpan({ cls: 'op-cosmos-row-num', text: proj.count.toLocaleString() });
          row.addEventListener('mouseenter', () => this.cosmosEngine?.setHoveredProject(proj.id));
          row.addEventListener('mouseleave', () => this.cosmosEngine?.setHoveredProject(null));
          row.addEventListener('click', () => {
            this.selectProjectFocus(this.focusedProject === proj.id ? null : proj.id);
          });
        }
      }

      if (ds.domains.length > 0) {
        const areaSec = body.createDiv({ cls: 'op-cosmos-sec' });
        const areaHead = areaSec.createDiv({ cls: 'op-cosmos-sec-head' });
        areaHead.createSpan({ text: t.areaSectionTitle });
        areaHead.createSpan({ cls: 'op-cosmos-sec-count', text: String(ds.domains.length) });
        const areaList = areaSec.createDiv({ cls: 'op-cosmos-list' });

        for (const dom of ds.domains) {
          const active = this.focusedDomain === dom.id;
          const rowGroup = areaList.createDiv({
            cls: `op-cosmos-row-group ${active ? 'is-active' : ''}`
          });
          rowGroup.addEventListener('mouseenter', () => this.cosmosEngine?.setHoveredDomain(dom.id));
          rowGroup.addEventListener('mouseleave', () => this.cosmosEngine?.setHoveredDomain(null));

          const mainBtn = rowGroup.createEl('button', {
            cls: 'op-cosmos-row-main',
            attr: { type: 'button', title: dom.name }
          });
          mainBtn.createSpan({ cls: 'op-cosmos-dot' }).setCssProps({ '--op-dot-color': dom.color });
          mainBtn.createSpan({ cls: 'op-cosmos-row-title', text: dom.short });
          mainBtn.createSpan({ cls: 'op-cosmos-row-num', text: dom.count.toLocaleString() });
          mainBtn.addEventListener('click', () => {
            this.selectDomainFocus(this.focusedDomain === dom.id ? null : dom.id);
          });
          mainBtn.addEventListener('dblclick', () => this.enterVoyage(dom.id));

          const flyBtn = rowGroup.createEl('button', {
            cls: 'op-cosmos-fly-link',
            text: t.flyInBtn,
            attr: { type: 'button', 'aria-label': `${t.flyInBtn}: ${dom.name}` }
          });
          flyBtn.addEventListener('click', () => this.enterVoyage(dom.id));
        }
      }

      if (ds.archives.length > 0) {
        const ringCounts = computeRingNoteCounts(ds);
        body.createDiv({
          cls: 'op-cosmos-archive-footer',
          text: t.archiveFooter(ds.archives.length, ringCounts[4])
        });
      }
    }

    if (this.sourceMode === 'showcase') {
      const pureStandalone = Boolean(this.plugin.pluginSettings.pureStandaloneMode);
      const card = body.createDiv({ cls: 'op-cosmos-showcase-card' });
      card.createEl('h3', { cls: 'op-cosmos-showcase-title', text: t.showcaseCardTitle });
      card.createEl('p', {
        cls: 'op-cosmos-showcase-body',
        text: pureStandalone ? t.showcaseCardBodyStandalone : t.showcaseCardBody
      });
      if (!pureStandalone) {
        card.createEl('a', {
          cls: 'op-cosmos-showcase-cta',
          text: t.showcaseCardCta,
          attr: {
            href: ORRERY_COSMOS_REF_URL,
            target: '_blank',
            rel: 'noopener'
          }
        });
      }
    }
  }

  private renderInspector(): void {
    const panel = this.inspectorEl;
    if (!panel) return;
    if (this.isEmptyVault || !this.hasInspectorSelection) {
      panel.hidden = true;
      panel.empty();
      return;
    }

    panel.hidden = false;
    panel.empty();
    const doc = this.getOwnerDoc();
    const t = this.copy;
    const ds = this.activeDataset;

    const addCloseBtn = (topEl: HTMLElement): void => {
      const closeBtn = topEl.createEl('button', {
        cls: 'op-cosmos-close-btn',
        attr: {
          type: 'button',
          'aria-label': t.closeInspectorLabel,
          title: t.closeInspectorLabel
        }
      });
      closeBtn.appendChild(
        createIconSvg(doc, 14, [
          ['line', { x1: 18, y1: 6, x2: 6, y2: 18 }],
          ['line', { x1: 6, y1: 6, x2: 18, y2: 18 }]
        ])
      );
      closeBtn.addEventListener('click', () => this.closeInspector());
    };

    if (this.viewMode === 'voyage' && this.selectedSectorNode) {
      const node = this.selectedSectorNode;
      const top = panel.createDiv({ cls: 'op-cosmos-insp-top' });
      const headWrap = top.createDiv({ cls: 'op-cosmos-insp-head-wrap' });
      const roleEl = headWrap.createDiv({
        cls: `op-cosmos-insp-role ${node.role === 'wiki' ? 'is-wiki' : ''}`
      });
      roleEl.appendChild(createRoleGlyphSvg(doc, node.role));
      roleEl.createSpan({ text: t.sectorRoles[node.role].label });
      headWrap.createEl('h2', {
        cls: 'op-cosmos-insp-title',
        text: formatSectorNodeTitle(node.note)
      });
      addCloseBtn(top);

      panel.createDiv({
        cls: 'op-cosmos-insp-path',
        text: formatDisplayPath(node.note.relPath)
      });

      this.renderMetricsSplit(panel, node.inIds.length, node.outIds.length);
      this.renderNoteActionCta(panel, node.note.relPath);

      const outNodes = node.outIds
        .map((id) => this.sectorNodeById.get(id))
        .filter((n): n is SectorGraphNode => Boolean(n));
      const inNodes = node.inIds
        .map((id) => this.sectorNodeById.get(id))
        .filter((n): n is SectorGraphNode => Boolean(n));

      if (outNodes.length === 0 && inNodes.length === 0) {
        panel.createEl('p', { cls: 'op-cosmos-insp-prose', text: t.reconNoNeighbors });
      } else {
        if (outNodes.length > 0) {
          this.renderSectorNeighborList(panel, t.inspOutSectionTitle, outNodes);
        }
        if (inNodes.length > 0) {
          this.renderSectorNeighborList(panel, t.inspInSectionTitle, inNodes);
        }
      }
      return;
    }

    if (this.selectedNote) {
      const note = this.selectedNote;
      const role = classifySectorNodeRole(note);
      const top = panel.createDiv({ cls: 'op-cosmos-insp-top' });
      const headWrap = top.createDiv({ cls: 'op-cosmos-insp-head-wrap' });
      const roleEl = headWrap.createDiv({
        cls: `op-cosmos-insp-role ${role === 'wiki' ? 'is-wiki' : ''}`
      });
      roleEl.appendChild(createRoleGlyphSvg(doc, role));
      roleEl.createSpan({ text: t.sectorRoles[role].label });
      headWrap.createEl('h2', { cls: 'op-cosmos-insp-title', text: note.title });
      addCloseBtn(top);

      panel.createDiv({
        cls: 'op-cosmos-insp-path',
        text: formatDisplayPath(note.relPath)
      });

      this.renderMetricsSplit(panel, note.inDeg, note.outDeg);
      this.renderNoteActionCta(panel, note.relPath);

      const outNotes = this.directedNeighbors.outMap.get(note.id) ?? [];
      const inNotes = this.directedNeighbors.inMap.get(note.id) ?? [];

      if (outNotes.length === 0 && inNotes.length === 0) {
        panel.createEl('p', { cls: 'op-cosmos-insp-prose', text: t.reconNoNeighbors });
      } else {
        if (outNotes.length > 0) {
          this.renderCosmosNeighborList(panel, t.inspOutSectionTitle, outNotes);
        }
        if (inNotes.length > 0) {
          this.renderCosmosNeighborList(panel, t.inspInSectionTitle, inNotes);
        }
      }
      return;
    }

    const activeProject =
      this.focusedProject !== null
        ? (ds.projects.find((p) => p.id === this.focusedProject) ?? null)
        : null;
    if (activeProject) {
      const top = panel.createDiv({ cls: 'op-cosmos-insp-top' });
      const headWrap = top.createDiv({ cls: 'op-cosmos-insp-head-wrap' });
      const roleEl = headWrap.createDiv({ cls: 'op-cosmos-insp-role' });
      roleEl.appendChild(createRoleGlyphSvg(doc, 'project'));
      roleEl.createSpan({ text: t.reconProjectRole });
      headWrap.createEl('h2', { cls: 'op-cosmos-insp-title', text: activeProject.name });
      addCloseBtn(top);

      panel.createEl('p', {
        cls: 'op-cosmos-insp-prose',
        text:
          activeProject.areaLinks.length > 0
            ? t.reconProjectDesc(
                activeProject.count,
                activeProject.areaLinks.length,
                activeProject.resourceLinkCount
              )
            : t.reconProjectUnlinkedDesc(activeProject.count)
      });

      if (activeProject.areaLinks.length > 0) {
        const sec = panel.createDiv({ cls: 'op-cosmos-sec' });
        const secHead = sec.createDiv({ cls: 'op-cosmos-sec-head' });
        secHead.createSpan({ text: t.reconProjectLinkedAreasTitle });
        secHead.createSpan({
          cls: 'op-cosmos-sec-count',
          text: String(activeProject.areaLinks.length)
        });
        const list = sec.createDiv({ cls: 'op-cosmos-list' });
        const maxLinks = Math.max(1, activeProject.areaLinks[0]?.linkCount ?? 1);

        for (const link of activeProject.areaLinks) {
          const dom = ds.domains[link.domainIdx];
          if (!dom) continue;
          const pct = Math.max(10, Math.round((link.linkCount / maxLinks) * 100));
          const row = list.createEl('button', {
            cls: 'op-cosmos-row',
            attr: { type: 'button' }
          });
          row.createSpan({ cls: 'op-cosmos-dot' }).setCssProps({ '--op-dot-color': dom.color });
          row.createSpan({ cls: 'op-cosmos-bridge-name', text: dom.short });
          const track = row.createSpan({ cls: 'op-cosmos-bridge-track' });
          track.createSpan({ cls: 'op-cosmos-bridge-fill' }).setCssProps({
            '--op-bar-w': `${pct}%`,
            '--op-dot-color': dom.color
          });
          row.createSpan({
            cls: 'op-cosmos-row-num',
            text: t.reconProjectLinksUnit(link.linkCount)
          });
          row.addEventListener('click', () => this.selectDomainFocus(dom.id));
        }
      }
      return;
    }

    const activeDomain =
      this.focusedDomain !== null ? (ds.domains[this.focusedDomain] ?? null) : null;
    if (activeDomain) {
      const callers = ds.projects
        .map((proj) => {
          const hit = proj.areaLinks.find((l) => l.domainIdx === activeDomain.id);
          return hit && hit.linkCount > 0 ? { project: proj, linkCount: hit.linkCount } : null;
        })
        .filter((x): x is { project: (typeof ds.projects)[number]; linkCount: number } => x !== null)
        .sort((a, b) => b.linkCount - a.linkCount);

      const top = panel.createDiv({ cls: 'op-cosmos-insp-top' });
      const headWrap = top.createDiv({ cls: 'op-cosmos-insp-head-wrap' });
      const roleEl = headWrap.createDiv({ cls: 'op-cosmos-insp-role is-area' });
      roleEl.createSpan({ cls: 'op-cosmos-dot' }).setCssProps({
        '--op-dot-color': activeDomain.color
      });
      roleEl.createSpan({ text: t.reconAreaRole });
      headWrap.createEl('h2', { cls: 'op-cosmos-insp-title', text: activeDomain.name });
      addCloseBtn(top);

      panel.createEl('p', {
        cls: 'op-cosmos-insp-prose',
        text:
          callers.length > 0
            ? t.reconAreaDesc(activeDomain.count, callers.length)
            : t.reconAreaNoCallers(activeDomain.count)
      });

      const enterBtn = panel.createEl('button', {
        cls: 'op-cosmos-cta-ivory',
        attr: { type: 'button' }
      });
      enterBtn.appendChild(
        createIconSvg(doc, 14, [
          ['circle', { cx: 12, cy: 12, r: 10 }],
          ['polygon', { points: '16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76' }]
        ])
      );
      enterBtn.createSpan({ text: t.reconOpenSectorBtn });
      enterBtn.addEventListener('click', () => this.enterVoyage(activeDomain.id));

      if (callers.length > 0) {
        const sec = panel.createDiv({ cls: 'op-cosmos-sec' });
        const secHead = sec.createDiv({ cls: 'op-cosmos-sec-head' });
        secHead.createSpan({ text: t.reconAreaCallersTitle });
        secHead.createSpan({ cls: 'op-cosmos-sec-count', text: String(callers.length) });
        const list = sec.createDiv({ cls: 'op-cosmos-list' });
        for (const item of callers) {
          const row = list.createEl('button', {
            cls: 'op-cosmos-row',
            attr: { type: 'button' }
          });
          row.appendChild(createRoleGlyphSvg(doc, 'project'));
          row.createSpan({ cls: 'op-cosmos-row-title', text: item.project.short });
          row.createSpan({
            cls: 'op-cosmos-row-num',
            text: t.reconAreaCallerUnit(item.linkCount)
          });
          row.addEventListener('click', () => this.selectProjectFocus(item.project.id));
        }
      }
    }
  }

  private renderMetricsSplit(parent: HTMLElement, inCount: number, outCount: number): void {
    const t = this.copy;
    const split = parent.createDiv({ cls: 'op-cosmos-metrics-split' });
    const inCol = split.createDiv({ cls: 'op-cosmos-metric-col' });
    inCol.createDiv({ cls: 'op-cosmos-metric-num is-in', text: String(inCount) });
    inCol.createDiv({ cls: 'op-cosmos-metric-lbl', text: t.inspInLinksLabel });

    const outCol = split.createDiv({ cls: 'op-cosmos-metric-col' });
    outCol.createDiv({ cls: 'op-cosmos-metric-num is-out', text: String(outCount) });
    outCol.createDiv({ cls: 'op-cosmos-metric-lbl', text: t.inspOutLinksLabel });
  }

  private renderNoteActionCta(parent: HTMLElement, relPath: string): void {
    const doc = this.getOwnerDoc();
    const t = this.copy;
    if (this.sourceMode === 'vault') {
      const btn = parent.createEl('button', {
        cls: 'op-cosmos-cta-ivory',
        attr: { type: 'button' }
      });
      btn.createSpan({ text: t.reconOpenNote });
      btn.appendChild(
        createIconSvg(doc, 13, [
          ['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }],
          ['polyline', { points: '15 3 21 3 21 9' }],
          ['line', { x1: 10, y1: 14, x2: 21, y2: 3 }]
        ])
      );
      btn.addEventListener('click', () => {
        void this.app.workspace.openLinkText(relPath, '', false);
      });
      return;
    }

    parent.createDiv({
      cls: 'op-cosmos-example-badge',
      text: t.showcaseExampleBadge
    });
  }

  private renderSectorNeighborList(
    parent: HTMLElement,
    title: string,
    nodes: readonly SectorGraphNode[]
  ): void {
    const doc = this.getOwnerDoc();
    const t = this.copy;
    const sec = parent.createDiv({ cls: 'op-cosmos-sec' });
    const head = sec.createDiv({ cls: 'op-cosmos-sec-head' });
    head.createSpan({ text: title });
    head.createSpan({ cls: 'op-cosmos-sec-count', text: String(nodes.length) });
    const list = sec.createDiv({ cls: 'op-cosmos-list' });
    for (const nb of nodes.slice(0, 10)) {
      const row = list.createEl('button', {
        cls: 'op-cosmos-row',
        attr: { type: 'button' }
      });
      row.appendChild(createRoleGlyphSvg(doc, nb.role));
      row.createSpan({ cls: 'op-cosmos-row-title', text: formatSectorNodeTitle(nb.note) });
      row.createSpan({ cls: roleCueClass(nb.role), text: t.sectorRoles[nb.role].short });
      row.addEventListener('mouseenter', () => this.voyageEngine?.setHoveredNode(nb.id));
      row.addEventListener('mouseleave', () => this.voyageEngine?.setHoveredNode(null));
      row.addEventListener('click', () => this.selectSectorNodeById(nb.id));
    }
  }

  private renderCosmosNeighborList(
    parent: HTMLElement,
    title: string,
    notes: readonly CosmosNote[]
  ): void {
    const doc = this.getOwnerDoc();
    const t = this.copy;
    const sec = parent.createDiv({ cls: 'op-cosmos-sec' });
    const head = sec.createDiv({ cls: 'op-cosmos-sec-head' });
    head.createSpan({ text: title });
    head.createSpan({ cls: 'op-cosmos-sec-count', text: String(notes.length) });
    const list = sec.createDiv({ cls: 'op-cosmos-list' });
    for (const nb of notes.slice(0, 10)) {
      const nbRole = classifySectorNodeRole(nb);
      const row = list.createEl('button', {
        cls: 'op-cosmos-row',
        attr: { type: 'button' }
      });
      row.appendChild(createRoleGlyphSvg(doc, nbRole));
      row.createSpan({ cls: 'op-cosmos-row-title', text: nb.title });
      row.createSpan({ cls: roleCueClass(nbRole), text: t.sectorRoles[nbRole].short });
      row.addEventListener('click', () => {
        this.selectedNote = nb;
        this.focusedDomain = null;
        this.focusedProject = null;
        this.cosmosEngine?.setSelectedNoteId(nb.id);
        this.renderInspector();
        this.syncCanvasVisibilityAndInsets();
      });
    }
  }

  private renderBottomCapsule(): void {
    const cap = this.bottomCapsuleEl;
    if (!cap) return;
    if (this.isEmptyVault) {
      cap.hidden = true;
      cap.empty();
      return;
    }

    cap.hidden = false;
    cap.empty();
    this.scrubAfterLabelEl = null;

    const doc = this.getOwnerDoc();
    const t = this.copy;
    const ds = this.activeDataset;

    if (this.viewMode === 'voyage') {
      const roleCounts = this.sectorGraph?.roleCounts;
      for (const role of SECTOR_ROLE_ORDER) {
        const count = roleCounts ? roleCounts[role] : 0;
        const active = this.sectorRoleFilter === role;
        const btn = cap.createEl('button', {
          cls: `op-cosmos-cap-btn ${active ? 'is-active' : ''}`,
          attr: { type: 'button', 'aria-pressed': String(active) }
        });
        btn.appendChild(createRoleGlyphSvg(doc, role));
        btn.createSpan({ text: t.sectorRoles[role].short });
        btn.createSpan({ cls: 'op-cosmos-cap-count', text: String(count) });
        btn.addEventListener('click', () => {
          const next = this.sectorRoleFilter === role ? null : role;
          this.sectorRoleFilter = next;
          this.voyageEngine?.setRoleFilter(next);
          this.renderBottomCapsule();
        });
      }

      cap.createSpan({ cls: 'op-cosmos-cap-sep', attr: { 'aria-hidden': 'true' } });

      const labelBtn = cap.createEl('button', {
        cls: `op-cosmos-cap-btn ${this.sectorLabelMode === 'all' ? 'is-active' : ''}`,
        attr: { type: 'button', 'aria-pressed': String(this.sectorLabelMode === 'all') }
      });
      labelBtn.appendChild(
        createIconSvg(doc, 12, [
          ['path', { d: 'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z' }],
          ['line', { x1: 7, y1: 7, x2: 7.01, y2: 7 }]
        ])
      );
      labelBtn.createSpan({
        text: this.sectorLabelMode === 'core' ? t.sectorLabelModeCore : t.sectorLabelModeAll
      });
      labelBtn.addEventListener('click', () => {
        const next = this.sectorLabelMode === 'core' ? 'all' : 'core';
        this.sectorLabelMode = next;
        this.voyageEngine?.setLabelMode(next);
        this.renderBottomCapsule();
      });

      if ((this.sectorGraph?.cometIds.length ?? 0) > 0) {
        const cometBtn = cap.createEl('button', {
          cls: 'op-cosmos-cap-btn',
          attr: { type: 'button', title: t.voyageCometTitle }
        });
        cometBtn.appendChild(
          createIconSvg(doc, 12, [
            ['circle', { cx: 12, cy: 12, r: 9 }],
            ['circle', { cx: 12, cy: 12, r: 5 }],
            ['circle', { cx: 12, cy: 12, r: 1.5 }]
          ])
        );
        cometBtn.createSpan({ text: t.voyageCometBtn });
        cometBtn.addEventListener('click', () => {
          this.voyageEngine?.focusNextComet();
        });
      }

      cap.createSpan({ cls: 'op-cosmos-cap-sep', attr: { 'aria-hidden': 'true' } });

      const coreEdge = cap.createSpan({ cls: 'op-cosmos-cap-edge' });
      coreEdge.createSpan({ cls: 'op-cosmos-line-core', attr: { 'aria-hidden': 'true' } });
      coreEdge.createSpan({ text: t.sectorLegendCoreEdge });

      const regEdge = cap.createSpan({ cls: 'op-cosmos-cap-edge' });
      regEdge.createSpan({ cls: 'op-cosmos-line-reg', attr: { 'aria-hidden': 'true' } });
      regEdge.createSpan({ text: t.sectorLegendRegularEdge });

      cap.createSpan({ cls: 'op-cosmos-cap-edge is-dir', text: t.sectorLegendDirection });
      return;
    }

    const isAfterPhase = this.morph >= 0.65;
    cap.createSpan({ cls: 'op-cosmos-cap-edge', text: t.scrubBefore });

    const range = cap.createEl('input', {
      cls: 'op-cosmos-scrub-range',
      attr: {
        type: 'range',
        min: '0',
        max: '1000',
        value: String(Math.round(this.morph * 1000)),
        'aria-label': t.scrubAfter
      }
    });
    range.addEventListener('input', () => {
      const prevAfter = this.morph >= 0.65;
      const next = Math.max(0, Math.min(1, Number(range.value) / 1000));
      this.morph = next;
      this.cosmosEngine?.setMorph(next);
      const nextAfter = next >= 0.65;
      if (this.scrubAfterLabelEl) {
        this.scrubAfterLabelEl.toggleClass('is-bright', nextAfter);
      }
      if (prevAfter !== nextAfter) {
        this.renderLeftSheet();
        this.syncTier1CapsuleFilterVisibility(cap, nextAfter);
      }
    });

    this.scrubAfterLabelEl = cap.createSpan({
      cls: `op-cosmos-cap-edge ${isAfterPhase ? 'is-bright' : ''}`,
      text: t.scrubAfter
    });

    const filterSlot = cap.createSpan({
      cls: `op-cosmos-cap-filters ${isAfterPhase && ds.notes.length > 0 ? '' : 'is-hidden'}`
    });
    this.populateTier1CapsuleFilters(filterSlot);
  }

  private syncTier1CapsuleFilterVisibility(cap: HTMLElement, show: boolean): void {
    const slot = cap.querySelector('.op-cosmos-cap-filters');
    if (slot) {
      slot.toggleClass('is-hidden', !(show && this.activeDataset.notes.length > 0));
    }
  }

  private populateTier1CapsuleFilters(slot: HTMLElement): void {
    slot.empty();
    const t = this.copy;
    const ds = this.activeDataset;

    slot.createSpan({ cls: 'op-cosmos-cap-sep', attr: { 'aria-hidden': 'true' } });

    const allBtn = slot.createEl('button', {
      cls: `op-cosmos-cap-btn ${this.activeRingFilter === null ? 'is-active' : ''}`,
      text: t.ringAll,
      attr: { type: 'button', 'aria-pressed': String(this.activeRingFilter === null) }
    });
    allBtn.addEventListener('click', () => {
      this.activeRingFilter = null;
      this.cosmosEngine?.setRingFilter(null);
      this.populateTier1CapsuleFilters(slot);
    });

    for (const ring of ds.paraRings) {
      if (!ring.visible) continue;
      const active = this.activeRingFilter === ring.id;
      const btn = slot.createEl('button', {
        cls: `op-cosmos-cap-btn ${active ? 'is-active' : ''}`,
        attr: { type: 'button', 'aria-pressed': String(active) }
      });
      btn.createSpan({ cls: 'op-cosmos-ring-dot', attr: { 'aria-hidden': 'true' } }).setCssProps({
        '--op-dot-color': ring.color
      });
      btn.createSpan({ text: ring.label });
      btn.addEventListener('click', () => {
        const next = this.activeRingFilter === ring.id ? null : ring.id;
        this.activeRingFilter = next;
        this.cosmosEngine?.setRingFilter(next);
        this.populateTier1CapsuleFilters(slot);
      });
    }

    slot.createSpan({ cls: 'op-cosmos-cap-sep', attr: { 'aria-hidden': 'true' } });

    const lensName =
      this.lens === 'default'
        ? t.lensDefault
        : this.lens === 'vitality'
          ? t.lensVitality
          : t.lensCode;
    const lensBtn = slot.createEl('button', {
      cls: `op-cosmos-cap-btn ${this.lens !== 'default' ? 'is-active' : ''}`,
      text: t.lensCycleLabel(lensName),
      attr: { type: 'button' }
    });
    lensBtn.addEventListener('click', () => {
      const idx = LENS_CYCLE.indexOf(this.lens);
      const next = LENS_CYCLE[(idx + 1) % LENS_CYCLE.length];
      this.lens = next;
      this.cosmosEngine?.setLens(next);
      this.populateTier1CapsuleFilters(slot);
    });
  }

  private renderEmptyOverlay(): void {
    const overlay = this.emptyOverlayEl;
    if (!overlay) return;
    if (!this.isEmptyVault) {
      overlay.hidden = true;
      overlay.empty();
      return;
    }

    overlay.hidden = false;
    overlay.empty();
    const doc = this.getOwnerDoc();
    const t = this.copy;

    const card = overlay.createDiv({ cls: 'op-cosmos-empty-card' });
    card.appendChild(createBrandOrbitEmblem(doc, 46));
    card.createEl('h2', { cls: 'op-cosmos-empty-title', text: t.emptyVaultTitle });
    card.createEl('p', { cls: 'op-cosmos-insp-prose', text: t.emptyVaultDesc });

    const actions = card.createDiv({ cls: 'op-cosmos-empty-actions' });
    const showcaseBtn = actions.createEl('button', {
      cls: 'op-cosmos-cta-ivory',
      text: t.emptyVaultShowcaseBtn,
      attr: { type: 'button' }
    });
    showcaseBtn.addEventListener('click', () => this.setSourceMode('showcase'));

    const configBtn = actions.createEl('button', {
      cls: 'op-cosmos-cta-subtle',
      text: t.configureOrbitsBtn,
      attr: { type: 'button' }
    });
    configBtn.addEventListener('click', () => this.plugin.openCosmosSettings());
  }

  private clampTooltipPoint(px: number, py: number): { x: number; y: number } {
    const shell = this.shellEl;
    const maxW = shell ? Math.max(16, shell.clientWidth - 290) : 900;
    const maxH = shell ? Math.max(64, shell.clientHeight - 108) : 640;
    return {
      x: Math.min(Math.max(16, px + 14), maxW),
      y: Math.min(Math.max(64, py + 14), maxH)
    };
  }

  private showCosmosTooltip(note: CosmosNote, px: number, py: number): void {
    const tip = this.tooltipEl;
    if (!tip) return;
    const doc = this.getOwnerDoc();
    const t = this.copy;
    const role = classifySectorNodeRole(note);
    const pt = this.clampTooltipPoint(px, py);

    tip.empty();
    const head = tip.createDiv({ cls: 'op-cosmos-tooltip-head' });
    head.appendChild(createRoleGlyphSvg(doc, role));
    head.createSpan({ cls: 'op-cosmos-tooltip-title', text: note.title });
    head.createSpan({ cls: roleCueClass(role), text: t.sectorRoles[role].short });
    tip.createDiv({
      cls: 'op-cosmos-tooltip-meta',
      text: formatNoteOwner(note, this.activeDataset, t)
    });
    tip.createDiv({
      cls: 'op-cosmos-tooltip-links',
      text: formatDisplayPath(note.relPath)
    });

    tip.setCssProps({ left: `${Math.round(pt.x)}px`, top: `${Math.round(pt.y)}px` });
    tip.hidden = false;
  }

  private showSectorTooltip(node: SectorGraphNode, px: number, py: number): void {
    const tip = this.tooltipEl;
    if (!tip) return;
    const doc = this.getOwnerDoc();
    const t = this.copy;
    const pt = this.clampTooltipPoint(px, py);

    tip.empty();
    const head = tip.createDiv({ cls: 'op-cosmos-tooltip-head' });
    head.appendChild(createRoleGlyphSvg(doc, node.role));
    head.createSpan({
      cls: 'op-cosmos-tooltip-title',
      text: formatSectorNodeTitle(node.note)
    });
    head.createSpan({ cls: roleCueClass(node.role), text: t.sectorRoles[node.role].short });
    tip.createDiv({
      cls: 'op-cosmos-tooltip-meta',
      text: formatNoteOwner(node.note, this.activeDataset, t)
    });
    tip.createDiv({
      cls: 'op-cosmos-tooltip-links',
      text: t.sectorTooltipLinks(node.inIds.length, node.outIds.length, node.tier <= 1)
    });

    tip.setCssProps({ left: `${Math.round(pt.x)}px`, top: `${Math.round(pt.y)}px` });
    tip.hidden = false;
  }

  private hideTooltip(): void {
    if (this.tooltipEl) {
      this.tooltipEl.hidden = true;
    }
  }
}
