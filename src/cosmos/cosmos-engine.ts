import { COSMOS_COPY } from './copy';
import {
  computeSpiralCosmosLayout,
  type SpiralAreaAnchor,
  type SpiralCosmosLayout
} from './layout';
import { computeCosmosDivePose } from './transition';
import {
  COSMOS_FLAGS,
  COSMOS_MINERAL_PALETTE,
  createSeededRng,
  hashCosmosString,
  type CosmosDataset,
  type CosmosLanguage,
  type CosmosLens,
  type CosmosNote,
  type CosmosPathologyFilter,
  type CosmosProject,
  type CosmosViewMode
} from './types';

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1e-5, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mixHex(hexA: string, hexB: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const u = clamp(t, 0, 1);
  const r = Math.round(r1 + (r2 - r1) * u);
  const g = Math.round(g1 + (g2 - g1) * u);
  const b = Math.round(b1 + (b2 - b1) * u);
  return `rgb(${r},${g},${b})`;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number
): void {
  if (typeof ctx.roundRect === 'function') {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    return;
  }
  const r = Math.min(radius, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function makeGlowSprite(doc: Document, hex: string, coreAlpha = 0.65): HTMLCanvasElement {
  const c = doc.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  if (!g) return c;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, hex);
  grad.addColorStop(0.28, `${hex}66`);
  grad.addColorStop(0.65, `${hex}18`);
  grad.addColorStop(1, `${hex}00`);
  g.globalAlpha = coreAlpha;
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
}

interface CosmosParticle {
  note: CosmosNote;
  theta: number;
  cx: number;
  cy: number;
  cz: number;
  ox: number;
  oy: number;
  oz: number;
  phase: number;
  driftSpeed: number;
  size: number;
  sx: number;
  sy: number;
  sr: number;
  visible: boolean;
}

interface OpticalStar {
  domIdx: number;
  projectId: number | null;
  ringIdx: number;
  wx: number;
  wy: number;
  wz: number;
  count: number;
  color: string;
}

interface BrokenArc {
  pIdx: number;
  gx: number;
  gy: number;
  gz: number;
  phase: number;
}

export interface CosmosEngineCallbacks {
  onHover?: (note: CosmosNote | null, px: number, py: number) => void;
  onSelectNote?: (note: CosmosNote | null) => void;
  onSelectDomain?: (domId: number | null) => void;
  onSelectProject?: (projectId: number | null) => void;
  onEnterVoyage?: (domId: number) => void;
  onZoomChange?: (zoom: number) => void;
}

const PROJECT_GOLD = '#DFC088';
const RESOURCE_STEEL = '#779FC9';
const INBOX_AMBER = '#DFB26A';
const ARCHIVE_SLATE = '#5f7088';

export class OrreryCosmosEngine {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private data: CosmosDataset;
  private readonly callbacks: CosmosEngineCallbacks;
  private language: CosmosLanguage;

  private width = 1280;
  private height = 800;
  private dpr = 1;
  private insetLeft = 0;
  private insetRight = 0;
  private targetInsetLeft = 0;
  private targetInsetRight = 0;

  private morph = 0;
  private prevMorph = 0;
  private mode: CosmosViewMode = 'cosmos';
  private lens: CosmosLens = 'default';
  private active = true;
  private animationsEnabled = true;

  private activeFilter: CosmosPathologyFilter = 'all';
  private focusedDomain: number | null = null;
  private focusedProject: number | null = null;
  private hoveredDomain: number | null = null;
  private hoveredProject: number | null = null;
  private activeRingFilter: number | null = null;
  private spotlightSectors = new Set<number>();
  private spotlightActive = false;

  private diveDomainId: number | null = null;
  private diveProgress = 0;
  private diveOffsetX = 0;
  private diveOffsetZ = 0;
  private activeDiveZoomAdd = 0;

  private yaw = 0.16;
  private pitch = 0.62;
  private zoom = 0.54;
  private targetYaw = 0.16;
  private targetPitch = 0.62;
  private targetZoom = 0.54;
  private lastReportedZoom = 0.54;

  private camOffsetX = 0;
  private camOffsetY = 0;
  private camOffsetZ = 0;
  private targetOffsetX = 0;
  private targetOffsetY = 0;
  private targetOffsetZ = 0;

  private isDragging = false;
  private dragMoved = false;
  private lastPointer = { x: 0, y: 0 };
  private pointer = { x: -9999, y: -9999, inside: false };
  private hoveredNote: CosmosNote | null = null;
  private selectedNoteId: number | null = null;

  private simTime = 0;
  private rafId: number | null = null;
  private rafWin: Window | null = null;

  private readonly domainSprites: HTMLCanvasElement[];
  private readonly dangerSprite: HTMLCanvasElement;
  private readonly brassSprite: HTMLCanvasElement;
  private readonly tealSprite: HTMLCanvasElement;

  private layout: SpiralCosmosLayout = {
    twist: 0.44,
    rRef: 64,
    orderBefore: [],
    orderAfter: [],
    projectAnchors: [],
    areaAnchors: [],
    nebulae: []
  };

  private particles: CosmosParticle[] = [];
  private particleById = new Map<number, CosmosParticle>();
  private adjacency = new Map<number, number[]>();
  private projectLinkedAreas = new Map<number, Set<number>>();
  private areaCallingProjects = new Map<number, Set<number>>();
  private areaAnchorById = new Map<number, SpiralAreaAnchor>();
  private projectById = new Map<number, CosmosProject>();
  private screenCache: CosmosParticle[] = [];
  private domainScreenCache: Array<{ id: number; sx: number; sy: number; hitR: number }> = [];
  private projectScreenCache: Array<{ id: number; sx: number; sy: number; hitW: number; hitH: number }> = [];
  private opticalStars: OpticalStar[] = [];
  private brokenArcs: BrokenArc[] = [];
  private clusterFilaments: Array<{ a: number; b: number; domIdx: number; projectId: number | null }> = [];
  private codeConduits: Array<{ a: CosmosParticle; b: CosmosParticle; stage: 'R→W' | 'W→P' }> = [];

  private resizeObserver: ResizeObserver | null = null;

  constructor(
    canvas: HTMLCanvasElement,
    data: CosmosDataset,
    callbacks: CosmosEngineCallbacks = {},
    language: CosmosLanguage = 'en'
  ) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D context for OrreryCosmosEngine');
    }
    this.ctx = ctx;
    this.data = data;
    this.callbacks = callbacks;
    this.language = language;

    const doc = canvas.ownerDocument;
    this.domainSprites = COSMOS_MINERAL_PALETTE.map((hex) => makeGlowSprite(doc, hex, 0.65));
    this.dangerSprite = makeGlowSprite(doc, '#e56b6b', 0.78);
    this.brassSprite = makeGlowSprite(doc, PROJECT_GOLD, 0.75);
    this.tealSprite = makeGlowSprite(doc, '#6EC7CE', 0.78);

    this.prepareParticles();
    this.bindEvents();
    this.resize();
  }

  private getOwnerWindow(): Window | null {
    return this.canvas.ownerDocument.defaultView;
  }

  private cancelLoop(): void {
    if (this.rafId !== null) {
      this.rafWin?.cancelAnimationFrame(this.rafId);
      this.rafId = null;
      this.rafWin = null;
    }
  }

  private isRingVisible(ringIdx: number): boolean {
    const ring = this.data.paraRings[ringIdx];
    return Boolean(ring && ring.visible && ring.rOut - ring.rIn > 1);
  }

  private getSectorRadialSpan(): { startR: number; endR: number } | null {
    const areaRing = this.data.paraRings[1];
    const resourceRing = this.data.paraRings[2];
    const areaVisible = this.isRingVisible(1);
    const resVisible = this.isRingVisible(2);
    if (!areaVisible && !resVisible) return null;
    const startR = areaVisible ? areaRing.rIn : resourceRing.rIn;
    const endR = resVisible ? resourceRing.rOut : areaRing.rOut;
    if (endR - startR <= 1) return null;
    return { startR, endR };
  }

  private domainColor(domIdx: number): string {
    if (domIdx < 0) return RESOURCE_STEEL;
    return this.data.domains[domIdx]?.color ?? COSMOS_MINERAL_PALETTE[domIdx % COSMOS_MINERAL_PALETTE.length];
  }

  private noteRingColor(note: CosmosNote, ringIdx: number): string {
    if (ringIdx === 0) return PROJECT_GOLD;
    if (ringIdx === 1) return note.domainIdx >= 0 ? this.domainColor(note.domainIdx) : '#6EC7CE';
    if (ringIdx === 2) return note.domainIdx >= 0 ? this.domainColor(note.domainIdx) : RESOURCE_STEEL;
    if (ringIdx === 3) return INBOX_AMBER;
    return ARCHIVE_SLATE;
  }

  private spiralAngle(rawAngle: number, radius: number): number {
    return rawAngle + this.layout.twist * Math.log(Math.max(this.layout.rRef * 0.5, radius) / this.layout.rRef);
  }

  setLanguage(language: CosmosLanguage): void {
    this.language = language;
    if (this.active && this.mode === 'cosmos') {
      this.render();
    }
  }

  setData(next: CosmosDataset): void {
    this.data = next;
    this.focusedDomain = null;
    this.focusedProject = null;
    this.hoveredDomain = null;
    this.hoveredProject = null;
    this.selectedNoteId = null;
    this.hoveredNote = null;
    this.prepareParticles();
    this.targetZoom = this.defaultZoom();
    if (this.active && this.mode === 'cosmos') {
      this.render();
    }
  }

  setActive(active: boolean): void {
    this.active = active;
    if (!active) {
      this.cancelLoop();
      this.pointer.inside = false;
      if (this.hoveredNote) {
        this.hoveredNote = null;
        this.callbacks.onHover?.(null, 0, 0);
      }
      return;
    }
    this.resize();
    if (this.rafId === null) {
      this.start();
    }
  }

  setAnimationsEnabled(enabled: boolean): void {
    this.animationsEnabled = enabled;
  }

  setViewportInsets(left: number, right: number): void {
    this.targetInsetLeft = Math.max(0, left);
    this.targetInsetRight = Math.max(0, right);
    if (this.simTime < 0.05) {
      this.insetLeft = this.targetInsetLeft;
      this.insetRight = this.targetInsetRight;
    }
    if (this.focusedDomain === null && this.focusedProject === null) {
      this.targetZoom = this.defaultZoom();
    }
  }

  setSelectedNoteId(id: number | null): void {
    this.selectedNoteId = id;
  }

  setMorph(v: number): void {
    this.prevMorph = this.morph;
    this.morph = clamp(v, 0, 1);
  }

  setMode(mode: CosmosViewMode): void {
    this.mode = mode;
    if (this.focusedDomain === null && this.focusedProject === null) {
      this.targetZoom = this.defaultZoom();
    }
  }

  setTierTransition(domainId: number | null, progress: number): void {
    this.diveDomainId = domainId;
    this.diveProgress = clamp(progress, 0, 1);
  }

  setLens(lens: CosmosLens): void {
    this.lens = lens;
  }

  setFilter(filter: CosmosPathologyFilter): void {
    this.activeFilter = filter;
  }

  setRingFilter(ringId: number | null): void {
    this.activeRingFilter = ringId;
  }

  setSpotlight(active: boolean, sectorSet: ReadonlySet<number>): void {
    this.spotlightActive = active;
    this.spotlightSectors = new Set(sectorSet);
  }

  setHoveredProject(projectId: number | null): void {
    this.hoveredProject = projectId;
  }

  setHoveredDomain(domainId: number | null): void {
    this.hoveredDomain = domainId;
  }

  setFocusedProject(projectId: number | null): void {
    this.focusedProject = projectId;
    if (projectId !== null) {
      this.focusedDomain = null;
    }
    if (projectId === null) {
      this.targetOffsetX = 0;
      this.targetOffsetY = 0;
      this.targetOffsetZ = 0;
      this.targetZoom = this.defaultZoom();
      this.targetPitch = 0.62;
      return;
    }
    const anchor = this.layout.projectAnchors.find((a) => a.id === projectId);
    if (!anchor) return;
    this.targetOffsetX = -anchor.x * 0.45;
    this.targetOffsetY = 0;
    this.targetOffsetZ = -anchor.z * 0.45;
    this.targetZoom = Math.max(this.defaultZoom() * 1.24, 0.72);
    this.targetPitch = 0.58;
  }

  setFocusedDomain(domainId: number | null): void {
    this.focusedDomain = domainId;
    if (domainId !== null) {
      this.focusedProject = null;
    }
    if (domainId === null || !this.data.domains[domainId]) {
      this.targetOffsetX = 0;
      this.targetOffsetY = 0;
      this.targetOffsetZ = 0;
      this.targetZoom = this.defaultZoom();
      this.targetPitch = 0.62;
      return;
    }
    const anchor = this.layout.areaAnchors.find((a) => a.id === domainId);
    if (anchor) {
      this.targetOffsetX = -anchor.x * 0.58;
      this.targetOffsetY = 0;
      this.targetOffsetZ = -anchor.z * 0.52;
    } else {
      const d = this.data.domains[domainId];
      const r = this.data.paraRings[1]?.r ?? 260;
      const th = this.spiralAngle(d.midAngle, r);
      this.targetOffsetX = -Math.cos(th) * r * 0.58;
      this.targetOffsetY = 0;
      this.targetOffsetZ = -Math.sin(th) * r * 0.52;
    }
    this.targetZoom = 0.86;
    this.targetPitch = 0.66;
  }

  resetCamera(): void {
    this.focusedDomain = null;
    this.focusedProject = null;
    this.hoveredDomain = null;
    this.hoveredProject = null;
    this.targetYaw = 0.16;
    this.targetPitch = 0.62;
    this.targetZoom = this.defaultZoom();
    this.targetOffsetX = 0;
    this.targetOffsetY = 0;
    this.targetOffsetZ = 0;
  }

  getZoom(): number {
    return this.zoom;
  }

  private defaultZoom(): number {
    const openW = Math.max(360, this.width - this.targetInsetLeft - this.targetInsetRight);
    const densityBoost = this.data.notes.length < 40 ? 1.18 : 1.0;
    return clamp((openW / 1320) * densityBoost, 0.48, 0.78);
  }

  private prepareParticles(): void {
    const { notes, domains, projects, links } = this.data;
    const n = notes.length;

    this.layout = computeSpiralCosmosLayout(this.data);

    this.areaAnchorById.clear();
    for (const anchor of this.layout.areaAnchors) {
      this.areaAnchorById.set(anchor.id, anchor);
    }
    this.projectById.clear();
    for (const proj of projects) {
      this.projectById.set(proj.id, proj);
    }

    this.projectLinkedAreas.clear();
    this.areaCallingProjects.clear();
    for (const proj of projects) {
      const areaSet = new Set<number>();
      for (const link of proj.areaLinks) {
        if (link.linkCount <= 0) continue;
        areaSet.add(link.domainIdx);
        let callers = this.areaCallingProjects.get(link.domainIdx);
        if (!callers) {
          callers = new Set<number>();
          this.areaCallingProjects.set(link.domainIdx, callers);
        }
        callers.add(proj.id);
      }
      this.projectLinkedAreas.set(proj.id, areaSet);
    }

    this.adjacency.clear();
    for (const [s, t] of links) {
      const sl = this.adjacency.get(s);
      if (sl) {
        if (sl.length < 24) sl.push(t);
      } else {
        this.adjacency.set(s, [t]);
      }
      const tl = this.adjacency.get(t);
      if (tl) {
        if (tl.length < 24) tl.push(s);
      } else {
        this.adjacency.set(t, [s]);
      }
    }

    this.opticalStars = [];
    for (const pa of this.layout.projectAnchors) {
      if (pa.count <= 0) continue;
      this.opticalStars.push({
        domIdx: -1,
        projectId: pa.id,
        ringIdx: 0,
        wx: pa.x,
        wy: 2,
        wz: pa.z,
        count: pa.count,
        color: PROJECT_GOLD
      });
    }
    for (const aa of this.layout.areaAnchors) {
      if (aa.count <= 0) continue;
      this.opticalStars.push({
        domIdx: aa.id,
        projectId: null,
        ringIdx: 1,
        wx: aa.x,
        wy: 2,
        wz: aa.z,
        count: aa.count,
        color: aa.color
      });
    }

    this.particles = new Array<CosmosParticle>(n);
    this.particleById.clear();
    this.brokenArcs = [];
    const folderAnchors = new Map<string, { x: number; y: number; z: number }>();
    const projectFilamentGroups = new Map<number, number[]>();
    const areaFilamentGroups = new Map<string, number[]>();

    for (let i = 0; i < n; i++) {
      const note = notes[i];
      const rng = createSeededRng(note.id * 2654435761 + 17);

      let anchor = folderAnchors.get(note.topFolder);
      if (!anchor) {
        const fr = createSeededRng(hashCosmosString(note.topFolder));
        const ang = fr() * Math.PI * 2;
        const rad = note.paraRing === 3 ? 470 : 95 + fr() * 340;
        anchor = {
          x: Math.cos(ang) * rad,
          y: (fr() - 0.5) * 240,
          z: Math.sin(ang) * rad
        };
        folderAnchors.set(note.topFolder, anchor);
      }

      const isOrphan = (note.flags & COSMOS_FLAGS.ORPHAN) !== 0;
      const spread = isOrphan ? 310 : 190;
      const cx = anchor.x * (isOrphan ? 1.24 : 0.88) + (rng() - 0.5) * spread * 2;
      const cy = anchor.y + (rng() - 0.5) * (isOrphan ? 280 : 175);
      const cz = anchor.z * (isOrphan ? 1.24 : 0.88) + (rng() - 0.5) * spread * 2;

      const ob = this.layout.orderBefore[i] ?? { ox: 0, oy: 0, oz: 0, theta: 0 };
      const size = Math.min(2.25, 0.92 + Math.log1p(note.inDeg + note.outDeg) * 0.28);

      const particle: CosmosParticle = {
        note,
        theta: ob.theta,
        cx,
        cy,
        cz,
        ox: ob.ox,
        oy: ob.oy,
        oz: ob.oz,
        phase: rng() * Math.PI * 2,
        driftSpeed: 0.35 + rng() * 0.75,
        size,
        sx: 0,
        sy: 0,
        sr: 0,
        visible: false
      };

      this.particles[i] = particle;
      this.particleById.set(note.id, particle);

      if (note.paraRing === 0 && note.projectId !== null) {
        const list = projectFilamentGroups.get(note.projectId);
        if (list) list.push(i);
        else projectFilamentGroups.set(note.projectId, [i]);
      } else if ((note.paraRing === 1 || note.paraRing === 2) && note.domainIdx >= 0) {
        const fk = `${note.domainIdx}:${note.paraRing}`;
        const list = areaFilamentGroups.get(fk);
        if (list) list.push(i);
        else areaFilamentGroups.set(fk, [i]);
      }

      if (note.brokenOut > 0 && this.brokenArcs.length < 78 && (n < 120 || rng() < 0.25)) {
        const rng2 = createSeededRng(note.id * 977 + 3);
        this.brokenArcs.push({
          pIdx: i,
          gx: cx + (rng2() - 0.5) * 260,
          gy: cy + (rng2() - 0.5) * 180,
          gz: cz + (rng2() - 0.5) * 260,
          phase: rng2() * Math.PI * 2
        });
      }
    }

    this.clusterFilaments = [];
    for (const [projectId, indices] of projectFilamentGroups.entries()) {
      if (indices.length < 2) continue;
      const picked = [...indices]
        .sort(
          (a, b) =>
            this.particles[b].note.inDeg +
            this.particles[b].note.outDeg -
            (this.particles[a].note.inDeg + this.particles[a].note.outDeg)
        )
        .slice(0, 9)
        .sort((a, b) => this.particles[a].theta - this.particles[b].theta);
      for (let k = 0; k < picked.length - 1; k++) {
        this.clusterFilaments.push({ a: picked[k], b: picked[k + 1], domIdx: -1, projectId });
      }
    }
    for (const [key, indices] of areaFilamentGroups.entries()) {
      if (indices.length < 2) continue;
      const domIdx = Number(key.split(':')[0]);
      const picked = [...indices]
        .sort(
          (a, b) =>
            this.particles[b].note.inDeg +
            this.particles[b].note.outDeg -
            (this.particles[a].note.inDeg + this.particles[a].note.outDeg)
        )
        .slice(0, 10)
        .sort((a, b) => this.particles[a].theta - this.particles[b].theta);
      for (let k = 0; k < picked.length - 1; k++) {
        this.clusterFilaments.push({ a: picked[k], b: picked[k + 1], domIdx, projectId: null });
      }
    }

    this.codeConduits = [];
    for (let d = 0; d < domains.length; d++) {
      const srcs = this.particles.filter((p) => p.note.domainIdx === d && p.note.paraRing === 2).slice(0, 2);
      const wiks = this.particles.filter((p) => p.note.domainIdx === d && p.note.paraRing === 1).slice(0, 2);
      const callers = this.areaCallingProjects.get(d);
      const prjs = this.particles
        .filter(
          (p) =>
            p.note.paraRing === 0 &&
            ((p.note.projectId !== null && callers?.has(p.note.projectId)) || p.note.domainIdx === d)
        )
        .slice(0, 2);
      for (let k = 0; k < Math.min(srcs.length, wiks.length); k++) {
        this.codeConduits.push({ a: srcs[k], b: wiks[k], stage: 'R→W' });
      }
      for (let k = 0; k < Math.min(wiks.length, prjs.length); k++) {
        this.codeConduits.push({ a: wiks[k], b: prjs[k], stage: 'W→P' });
      }
    }
  }

  private readonly onPointerDown = (e: PointerEvent): void => {
    if (this.diveProgress > 0.001) return;
    this.isDragging = true;
    this.dragMoved = false;
    this.lastPointer = { x: e.clientX, y: e.clientY };
    try {
      this.canvas.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic pointer events may not carry an active pointerId
    }
  };

  private readonly onPointerMove = (e: PointerEvent): void => {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = e.clientX - rect.left;
    this.pointer.y = e.clientY - rect.top;
    this.pointer.inside = true;
    if (this.isDragging) {
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) this.dragMoved = true;
      this.targetYaw += dx * 0.0055;
      this.targetPitch = clamp(this.targetPitch + dy * 0.005, -1.25, 1.28);
      this.lastPointer = { x: e.clientX, y: e.clientY };
    }
  };

  private readonly onPointerLeave = (): void => {
    this.pointer.inside = false;
    this.hoveredNote = null;
    this.callbacks.onHover?.(null, 0, 0);
  };

  private readonly onPointerUp = (e: PointerEvent): void => {
    if (!this.dragMoved) {
      const rect = this.canvas.getBoundingClientRect();
      this.handleClick(e.clientX - rect.left, e.clientY - rect.top);
    }
    this.isDragging = false;
  };

  private readonly onPointerCancel = (): void => {
    this.isDragging = false;
    this.dragMoved = false;
  };

  private readonly onDblClick = (e: MouseEvent): void => {
    if (this.mode !== 'cosmos' || this.morph < 0.65 || this.diveProgress > 0.001) return;
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    for (const ds of this.domainScreenCache) {
      if (Math.hypot(x - ds.sx, y - ds.sy) < ds.hitR + 10) {
        this.callbacks.onEnterVoyage?.(ds.id);
        return;
      }
    }
    for (const p of this.screenCache) {
      if (p.note.domainIdx >= 0 && Math.hypot(p.sx - x, p.sy - y) < 16) {
        this.callbacks.onEnterVoyage?.(p.note.domainIdx);
        return;
      }
    }
  };

  private readonly onWheel = (e: WheelEvent): void => {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 0.92 : 1.09;
    this.targetZoom = clamp(this.targetZoom * factor, 0.36, 2.05);
  };

  private bindEvents(): void {
    this.canvas.addEventListener('pointerdown', this.onPointerDown);
    this.canvas.addEventListener('pointermove', this.onPointerMove);
    this.canvas.addEventListener('pointerleave', this.onPointerLeave);
    this.canvas.addEventListener('pointerup', this.onPointerUp);
    this.canvas.addEventListener('pointercancel', this.onPointerCancel);
    this.canvas.addEventListener('dblclick', this.onDblClick);
    this.canvas.addEventListener('wheel', this.onWheel, { passive: false });

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.canvas);
    }
  }

  dispose(): void {
    this.active = false;
    this.cancelLoop();
    this.isDragging = false;
    this.dragMoved = false;
    this.pointer.inside = false;
    this.hoveredNote = null;
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerleave', this.onPointerLeave);
    this.canvas.removeEventListener('pointerup', this.onPointerUp);
    this.canvas.removeEventListener('pointercancel', this.onPointerCancel);
    this.canvas.removeEventListener('dblclick', this.onDblClick);
    this.canvas.removeEventListener('wheel', this.onWheel);
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
  }

  destroy(): void {
    this.dispose();
  }

  private handleClick(cx: number, cy: number): void {
    if (this.diveProgress > 0.001) return;
    if (this.morph >= 0.78) {
      for (const ps of this.projectScreenCache) {
        if (Math.abs(cx - ps.sx) <= ps.hitW * 0.5 + 4 && Math.abs(cy - ps.sy) <= ps.hitH * 0.5 + 4) {
          this.callbacks.onSelectProject?.(this.focusedProject === ps.id ? null : ps.id);
          return;
        }
      }
      for (const ds of this.domainScreenCache) {
        if (Math.hypot(cx - ds.sx, cy - ds.sy) < ds.hitR) {
          this.callbacks.onSelectDomain?.(this.focusedDomain === ds.id ? null : ds.id);
          return;
        }
      }
    }

    let best: CosmosParticle | null = null;
    let bestDist = 16;
    for (const p of this.screenCache) {
      const d = Math.hypot(p.sx - cx, p.sy - cy);
      if (d < bestDist) {
        bestDist = d;
        best = p;
      }
    }
    if (best) {
      this.selectedNoteId = best.note.id;
      this.callbacks.onSelectNote?.(best.note);
      return;
    }
    if (this.focusedProject !== null) {
      this.callbacks.onSelectProject?.(null);
    }
    if (this.focusedDomain !== null) {
      this.callbacks.onSelectDomain?.(null);
    }
  }

  resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const win = this.getOwnerWindow();
    this.dpr = Math.min(win?.devicePixelRatio || 1, 2);
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    if (this.focusedDomain === null && this.focusedProject === null) {
      this.targetZoom = this.defaultZoom();
      if (this.simTime < 0.05) this.zoom = this.targetZoom;
    }
  }

  private project(
    wx: number,
    wy: number,
    wz: number,
    cosY: number,
    sinY: number,
    cosP: number,
    sinP: number,
    fov: number,
    centerX: number,
    centerY: number
  ): { sx: number; sy: number; scale: number; depth: number } | null {
    const x0 = wx + this.camOffsetX + this.diveOffsetX;
    const y0 = wy + this.camOffsetY;
    const z0 = wz + this.camOffsetZ + this.diveOffsetZ;

    const rx = x0 * cosY - z0 * sinY;
    const rz0 = x0 * sinY + z0 * cosY;
    const ry = y0 * cosP - rz0 * sinP;
    const rz = y0 * sinP + rz0 * cosP;

    const depth = fov + rz;
    if (depth < 80) return null;
    const scale = (fov / depth) * (this.zoom + this.activeDiveZoomAdd);
    return {
      sx: centerX + rx * scale,
      sy: centerY + ry * scale,
      scale,
      depth: rz
    };
  }

  start(): void {
    if (this.rafId !== null) return;
    const win = this.getOwnerWindow();
    if (!win) return;
    this.rafWin = win;
    let lastTs = win.performance.now();
    const tick = (now: number): void => {
      if (!this.active) {
        this.rafId = null;
        this.rafWin = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      this.simTime += dt;
      if (this.mode === 'cosmos') {
        this.stepCamera(dt);
        this.render();
      }
      this.rafId = win.requestAnimationFrame(tick);
    };
    this.rafId = win.requestAnimationFrame(tick);
  }

  private stepCamera(dt: number): void {
    if (!this.isDragging && this.animationsEnabled && this.focusedDomain === null && this.focusedProject === null) {
      this.targetYaw += dt * 0.0045;
    }
    const lerp = Math.min(1, dt * 6.5);
    this.yaw += (this.targetYaw - this.yaw) * lerp;
    this.pitch += (this.targetPitch - this.pitch) * lerp;
    this.zoom += (this.targetZoom - this.zoom) * lerp;
    this.camOffsetX += (this.targetOffsetX - this.camOffsetX) * lerp;
    this.camOffsetY += (this.targetOffsetY - this.camOffsetY) * lerp;
    this.camOffsetZ += (this.targetOffsetZ - this.camOffsetZ) * lerp;
    this.insetLeft += (this.targetInsetLeft - this.insetLeft) * lerp;
    this.insetRight += (this.targetInsetRight - this.insetRight) * lerp;

    if (Math.abs(this.zoom - this.lastReportedZoom) > 0.02) {
      this.lastReportedZoom = this.zoom;
      this.callbacks.onZoomChange?.(this.zoom);
    }
  }

  render(): void {
    const ctx = this.ctx;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);

    if (this.mode === 'voyage') return;

    this.renderScene(this.morph);
    this.updateHover();
  }

  private matchesFilter(p: CosmosParticle): boolean {
    switch (this.activeFilter) {
      case 'orphan':
        return (p.note.flags & COSMOS_FLAGS.ORPHAN) !== 0;
      case 'broken':
        return (p.note.flags & COSMOS_FLAGS.BROKEN) !== 0;
      case 'duplicate':
        return (p.note.flags & COSMOS_FLAGS.DUPLICATE) !== 0;
      case 'missingDomain':
        return (p.note.flags & COSMOS_FLAGS.MISSING_DOMAIN) !== 0;
      default:
        return true;
    }
  }

  private isNoteHighlightedByFocus(
    note: CosmosNote,
    focusProject: number | null,
    focusDomain: number | null
  ): boolean {
    if (focusProject !== null) {
      if (note.paraRing === 0 && note.projectId === focusProject) return true;
      const linkedAreas = this.projectLinkedAreas.get(focusProject);
      if ((note.paraRing === 1 || note.paraRing === 2) && note.domainIdx >= 0 && linkedAreas?.has(note.domainIdx)) {
        return true;
      }
      return false;
    }
    if (focusDomain !== null) {
      if (note.domainIdx === focusDomain) return true;
      if (note.paraRing === 0 && note.projectId !== null) {
        const linkedAreas = this.projectLinkedAreas.get(note.projectId);
        if (linkedAreas?.has(focusDomain)) return true;
      }
      return false;
    }
    return true;
  }

  private renderScene(m: number): void {
    const ctx = this.ctx;
    const diving = this.diveProgress > 0.001 && this.diveDomainId !== null;
    const divePose = diving ? computeCosmosDivePose(this.diveProgress) : null;

    if (diving) {
      this.screenCache.length = 0;
      this.domainScreenCache.length = 0;
      this.projectScreenCache.length = 0;
    }

    if (divePose && divePose.alpha <= 0.004) {
      this.diveOffsetX = 0;
      this.diveOffsetZ = 0;
      this.activeDiveZoomAdd = 0;
      return;
    }

    let anchorX = 0;
    let anchorZ = 0;
    let diveColor = PROJECT_GOLD;
    if (divePose && this.diveDomainId !== null) {
      const areaAnchor = this.layout.areaAnchors.find((a) => a.id === this.diveDomainId);
      const dom = this.data.domains[this.diveDomainId];
      if (areaAnchor) {
        anchorX = areaAnchor.x;
        anchorZ = areaAnchor.z;
        diveColor = areaAnchor.color;
      } else if (dom) {
        const r1 = this.data.paraRings[1]?.r ?? 260;
        const th = this.spiralAngle(dom.midAngle, r1);
        anchorX = Math.cos(th) * r1;
        anchorZ = Math.sin(th) * r1;
        diveColor = dom.color;
      }
      this.diveOffsetX = -anchorX * divePose.offsetFactor;
      this.diveOffsetZ = -anchorZ * divePose.offsetFactor;
      this.activeDiveZoomAdd = divePose.zoomAdd;
    } else {
      this.diveOffsetX = 0;
      this.diveOffsetZ = 0;
      this.activeDiveZoomAdd = 0;
    }

    const centerX = this.insetLeft + Math.max(160, this.width - this.insetLeft - this.insetRight) * 0.5;
    const centerY = this.height * 0.5;
    const fov = 1080;
    const effYaw = divePose ? this.yaw + divePose.yawAdd : this.yaw;
    const effPitch = divePose ? Math.min(1.42, this.pitch + divePose.pitchAdd) : this.pitch;
    const cosY = Math.cos(effYaw);
    const sinY = Math.sin(effYaw);
    const cosP = Math.cos(effPitch);
    const sinP = Math.sin(effPitch);
    const diveAlpha = divePose ? divePose.alpha : 1;
    const diveLabelAlpha = divePose ? divePose.labelAlpha : 1;
    const allowHitTest = !diving;

    ctx.save();
    if (divePose) {
      ctx.globalAlpha = diveAlpha;
    }

    try {
      const pull = smoothstep(0.05, 0.84, m);
      const swirl = Math.sin(m * Math.PI) * 1.05;
      const cosSw = Math.cos(swirl);
      const sinSw = Math.sin(swirl);

      const brokenAlpha = 1 - smoothstep(0.0, 0.28, m);
      const ringsAlpha = smoothstep(0.46, 0.76, m);
      const coreGlowAlpha = smoothstep(0.64, 0.85, m);
      const ringTextAlpha = smoothstep(0.8, 0.95, m);
      const starsAlpha = smoothstep(0.66, 0.88, m);
      const networkAlpha = smoothstep(0.72, 0.94, m);
      const labelAlpha = smoothstep(0.84, 0.98, m);

      const panelFocusProject = this.focusedProject ?? this.hoveredProject;
      const panelFocusDomain = this.focusedDomain ?? this.hoveredDomain;
      const bridgeFocusProject =
        panelFocusProject ??
        (this.hoveredNote && this.hoveredNote.paraRing === 0 ? this.hoveredNote.projectId : null);
      const bridgeFocusDomain =
        panelFocusDomain ??
        (this.hoveredNote && this.hoveredNote.paraRing === 1 && this.hoveredNote.domainIdx >= 0
          ? this.hoveredNote.domainIdx
          : null);

      this.drawCosmicLightShafts(ctx, coreGlowAlpha, centerX);

      if (ringsAlpha > 0.01) {
        this.drawNebulaDust(
          ctx,
          ringsAlpha * diveAlpha,
          panelFocusProject,
          panelFocusDomain,
          cosY,
          sinY,
          cosP,
          sinP,
          fov,
          centerX,
          centerY
        );
        this.drawSpotlightWedges(ctx, cosY, sinY, cosP, sinP, fov, centerX, centerY);
        this.drawSpiralAstrolabeChassis(
          ctx,
          ringsAlpha,
          coreGlowAlpha,
          ringTextAlpha * diveLabelAlpha,
          diving ? this.diveDomainId : bridgeFocusDomain,
          cosY,
          sinY,
          cosP,
          sinP,
          fov,
          centerX,
          centerY,
          diveAlpha
        );
      }

      if (networkAlpha > 0.02) {
        this.drawProjectAreaBridges(
          ctx,
          networkAlpha * diveAlpha,
          bridgeFocusProject,
          bridgeFocusDomain,
          cosY,
          sinY,
          cosP,
          sinP,
          fov,
          centerX,
          centerY
        );
      }

      if (allowHitTest) {
        this.screenCache.length = 0;
        this.domainScreenCache.length = 0;
        this.projectScreenCache.length = 0;
      }

      const speedMotion = Math.abs(m - this.prevMorph) > 0.0005 && m > 0.04 && m < 0.92;
      const filterActive = this.activeFilter !== 'all' && m < 0.45;
      const ringFilterActive = this.activeRingFilter !== null && m >= 0.8;
      const focusActive = (panelFocusProject !== null || panelFocusDomain !== null) && m >= 0.75;

      if (brokenAlpha > 0.02 && this.brokenArcs.length > 0) {
        ctx.save();
        ctx.lineWidth = 0.8;
        for (const arc of this.brokenArcs) {
          const p = this.particles[arc.pIdx];
          if (!p) continue;
          const pRing = this.data.paraRings[p.note.paraRing];
          if (pRing && (!pRing.visible || pRing.rOut - pRing.rIn <= 1)) continue;
          if (filterActive && !this.matchesFilter(p)) continue;
          const p1 = this.project(p.cx, p.cy, p.cz, cosY, sinY, cosP, sinP, fov, centerX, centerY);
          const p2 = this.project(arc.gx, arc.gy, arc.gz, cosY, sinY, cosP, sinP, fov, centerX, centerY);
          if (!p1 || !p2) continue;
          const pulse = 0.42 + 0.35 * Math.sin(this.simTime * 1.15 + arc.phase);
          ctx.strokeStyle = `rgba(229, 107, 107, ${brokenAlpha * pulse * 0.42})`;
          ctx.beginPath();
          ctx.moveTo(p1.sx, p1.sy);
          ctx.lineTo(p2.sx, p2.sy);
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      const highlightQueue: Array<{
        sprite: HTMLCanvasElement;
        sx: number;
        sy: number;
        size: number;
        alpha: number;
      }> = [];
      const colorPhase = smoothstep(0.32, 0.72, m);
      const smallVaultBoost = this.particles.length < 60 ? 1.55 : 1.0;

      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        const note = p.note;
        const noteRing = this.data.paraRings[note.paraRing];
        if (noteRing && (!noteRing.visible || noteRing.rOut - noteRing.rIn <= 1)) {
          p.visible = false;
          continue;
        }

        const effectiveRing = note.paraRing;
        const driftAmp = (1 - pull) * (this.animationsEnabled ? 7 : 0);
        const bx = p.cx + Math.sin(this.simTime * p.driftSpeed + p.phase) * driftAmp;
        const by = p.cy + Math.cos(this.simTime * p.driftSpeed * 0.8 + p.phase) * driftAmp;
        const bz = p.cz + Math.sin(this.simTime * p.driftSpeed * 0.6 + p.phase * 1.3) * driftAmp;

        const lx = bx + (p.ox - bx) * pull;
        const ly = by + (p.oy - by) * pull;
        const lz = bz + (p.oz - bz) * pull;

        const wx = lx * cosSw - lz * sinSw;
        const wy = ly;
        const wz = lx * sinSw + lz * cosSw;

        const proj = this.project(wx, wy, wz, cosY, sinY, cosP, sinP, fov, centerX, centerY);
        if (!proj || proj.sx < -40 || proj.sx > this.width + 40 || proj.sy < -40 || proj.sy > this.height + 40) {
          p.visible = false;
          continue;
        }

        let color = '#8c99b0';
        let alpha = 0.5;
        let dotR = clamp(
          p.size * smallVaultBoost * clamp(proj.scale * 1.04, 0.58, 1.55),
          0.85,
          smallVaultBoost > 1 ? 3.8 : 2.8
        );
        let glowSprite: HTMLCanvasElement | null = null;

        if (colorPhase < 0.35) {
          if ((note.flags & COSMOS_FLAGS.BROKEN) !== 0) {
            color = '#e56b6b';
            alpha = 0.7;
            dotR *= 1.15;
          } else if ((note.flags & COSMOS_FLAGS.DUPLICATE) !== 0 && m > 0.06) {
            color = PROJECT_GOLD;
            alpha = 0.82;
            glowSprite = this.brassSprite;
          } else {
            color = effectiveRing === 4 ? '#556278' : '#8996ae';
            alpha = effectiveRing === 4 ? 0.3 : 0.54;
          }
        } else if (this.lens === 'vitality') {
          color =
            note.vitality >= 0.65
              ? mixHex('#5EEAD4', PROJECT_GOLD, (note.vitality - 0.65) / 0.35)
              : mixHex('#3D4759', '#6B7991', note.vitality / 0.65);
          alpha = effectiveRing === 4 ? 0.22 : note.vitality >= 0.65 ? 0.88 : 0.36;
          if (note.vitality >= 0.72) dotR *= 1.15;
        } else if (effectiveRing === 3) {
          color = INBOX_AMBER;
          alpha = 0.78;
          dotR *= 1.1;
        } else {
          color = note.celestialKind === 3 ? '#FFF7E2' : this.noteRingColor(note, effectiveRing);
          alpha =
            effectiveRing === 4
              ? 0.26
              : note.celestialKind === 3
                ? 0.94
                : note.celestialKind === 1
                  ? 0.82
                  : effectiveRing === 0
                    ? 0.68
                    : 0.52;
        }

        if (filterActive) {
          if (this.matchesFilter(p)) {
            const isDanger = this.activeFilter === 'orphan' || this.activeFilter === 'broken';
            color = isDanger ? '#e56b6b' : PROJECT_GOLD;
            alpha = 0.94;
            dotR *= 1.35;
            if (i % 4 === 0) glowSprite = isDanger ? this.dangerSprite : this.brassSprite;
          } else {
            alpha = 0.08;
          }
        }

        if (focusActive) {
          if (this.isNoteHighlightedByFocus(note, panelFocusProject, panelFocusDomain)) {
            alpha = Math.min(0.95, alpha * 1.48);
            dotR *= 1.15;
          } else {
            alpha *= 0.12;
          }
        }

        if (this.spotlightActive && this.spotlightSectors.size > 0 && m >= 0.75) {
          if (note.domainIdx >= 0 && this.spotlightSectors.has(note.domainIdx) && effectiveRing !== 4) {
            alpha = Math.min(0.88, alpha * 1.5);
          } else {
            alpha *= 0.14;
          }
        }

        if (ringFilterActive) {
          if (effectiveRing === this.activeRingFilter) {
            alpha = 0.92;
            dotR *= 1.22;
          } else {
            alpha *= 0.11;
          }
        }

        if (this.selectedNoteId === note.id) {
          color = PROJECT_GOLD;
          alpha = 1.0;
          dotR = Math.max(dotR, 3.8);
          glowSprite = this.brassSprite;
        }

        if (this.hoveredNote && this.hoveredNote.id === note.id) {
          color = '#6EC7CE';
          alpha = 1.0;
          dotR = Math.max(dotR, 4.1);
          glowSprite = this.tealSprite;
        }

        if (divePose) {
          if (note.domainIdx !== this.diveDomainId) {
            alpha *= 1 - divePose.nonTargetDim;
          } else {
            alpha = Math.min(1, alpha * 1.28);
          }
          alpha *= diveAlpha;
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        if (dotR <= 1.35) {
          const d = dotR * 1.7;
          ctx.fillRect(proj.sx - d * 0.5, proj.sy - d * 0.5, d, d);
        } else {
          ctx.beginPath();
          ctx.arc(proj.sx, proj.sy, dotR, 0, Math.PI * 2);
          ctx.fill();
        }

        if (glowSprite) {
          highlightQueue.push({
            sprite: glowSprite,
            sx: proj.sx,
            sy: proj.sy,
            size: dotR * 5.8,
            alpha: alpha * 0.7
          });
        }

        if (speedMotion && i % 4 === 0) {
          const tailX = proj.sx + (centerX - proj.sx) * 0.04;
          const tailY = proj.sy + (centerY - proj.sy) * 0.04;
          const tGrad = ctx.createLinearGradient(proj.sx, proj.sy, tailX, tailY);
          tGrad.addColorStop(0, m < 0.5 ? 'rgba(223, 192, 136, 0.24)' : 'rgba(103, 232, 249, 0.28)');
          tGrad.addColorStop(0.55, 'rgba(248, 250, 242, 0.14)');
          tGrad.addColorStop(1, 'rgba(223, 192, 136, 0)');
          ctx.strokeStyle = tGrad;
          ctx.lineWidth = 0.72;
          ctx.beginPath();
          ctx.moveTo(proj.sx, proj.sy);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
        }

        p.sx = proj.sx;
        p.sy = proj.sy;
        p.sr = Math.max(6, dotR * 2.5);
        p.visible = true;
        if (allowHitTest) {
          this.screenCache.push(p);
        }
      }

      if (highlightQueue.length > 0) {
        ctx.globalCompositeOperation = 'lighter';
        for (const h of highlightQueue) {
          ctx.globalAlpha = h.alpha;
          ctx.drawImage(h.sprite, h.sx - h.size * 0.5, h.sy - h.size * 0.5, h.size, h.size);
        }
      }
      ctx.restore();

      if (networkAlpha > 0.02) {
        this.drawClusterFilaments(ctx, networkAlpha * diveAlpha, panelFocusProject, panelFocusDomain);
        if (this.lens === 'code') {
          this.drawCodeConduits(ctx, networkAlpha * diveAlpha);
        } else {
          this.drawDistillBeams(ctx, networkAlpha, panelFocusProject, panelFocusDomain);
        }
      }

      if (starsAlpha > 0.02) {
        this.drawOpticalStars(
          ctx,
          starsAlpha * diveAlpha,
          panelFocusProject,
          panelFocusDomain,
          cosY,
          sinY,
          cosP,
          sinP,
          fov,
          centerX,
          centerY,
          diving ? this.diveDomainId : null,
          divePose ? divePose.nonTargetDim : 0
        );
      }

      if (!diving && m >= 0.65 && this.hoveredNote) {
        this.drawHoveredConstellation(ctx, this.hoveredNote);
      }

      const effLabelAlpha = labelAlpha * diveAlpha * diveLabelAlpha;
      if (effLabelAlpha > 0.02) {
        this.drawProjectAndAreaLabels(
          ctx,
          effLabelAlpha,
          bridgeFocusProject,
          bridgeFocusDomain,
          cosY,
          sinY,
          cosP,
          sinP,
          fov,
          centerX,
          centerY,
          allowHitTest
        );
      }

      if (divePose && divePose.focusPulse > 0) {
        const apPt = this.project(anchorX, 0, anchorZ, cosY, sinY, cosP, sinP, fov, centerX, centerY);
        if (apPt) {
          ctx.save();
          ctx.globalAlpha = (1 - divePose.focusPulse) * 0.82 * divePose.alpha;
          ctx.strokeStyle = diveColor;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(apPt.sx, apPt.sy, 18 + divePose.focusPulse * 124, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }
    } finally {
      ctx.restore();
      this.diveOffsetX = 0;
      this.diveOffsetZ = 0;
      this.activeDiveZoomAdd = 0;
    }
  }

  private drawNebulaDust(
    ctx: CanvasRenderingContext2D,
    ringsAlpha: number,
    focusProject: number | null,
    focusDomain: number | null,
    cosY: number,
    sinY: number,
    cosP: number,
    sinP: number,
    fov: number,
    centerX: number,
    centerY: number
  ): void {
    if (this.layout.nebulae.length === 0) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const dimFactor = focusProject !== null || focusDomain !== null ? 0.45 : 1.0;
    for (const neb of this.layout.nebulae) {
      const p = this.project(neb.x, neb.y, neb.z, cosY, sinY, cosP, sinP, fov, centerX, centerY);
      if (!p) continue;
      const rad = neb.r * p.scale;
      if (rad < 6) continue;
      const g = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, rad);
      g.addColorStop(0, `${neb.color}22`);
      g.addColorStop(0.48, `${neb.color}0c`);
      g.addColorStop(1, `${neb.color}00`);
      ctx.globalAlpha = ringsAlpha * neb.alpha * 10 * dimFactor;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawProjectAreaBridges(
    ctx: CanvasRenderingContext2D,
    alpha: number,
    focusProject: number | null,
    focusDomain: number | null,
    cosY: number,
    sinY: number,
    cosP: number,
    sinP: number,
    fov: number,
    centerX: number,
    centerY: number
  ): void {
    if (!this.isRingVisible(0) || !this.isRingVisible(1)) return;
    if (this.layout.projectAnchors.length === 0 || this.layout.areaAnchors.length === 0) return;

    ctx.save();
    for (const pAnchor of this.layout.projectAnchors) {
      const proj = this.projectById.get(pAnchor.id);
      if (!proj || proj.areaLinks.length === 0) continue;

      const pp = this.project(pAnchor.x, 4, pAnchor.z, cosY, sinY, cosP, sinP, fov, centerX, centerY);
      if (!pp) continue;

      for (const link of proj.areaLinks) {
        const aAnchor = this.areaAnchorById.get(link.domainIdx);
        if (!aAnchor || link.linkCount <= 0) continue;

        const isExplicit =
          (focusProject !== null && focusProject === pAnchor.id) ||
          (focusDomain !== null && focusDomain === aAnchor.id);
        const showWhisper = focusProject === null && focusDomain === null;
        if (!isExplicit && !showWhisper) continue;

        const pa = this.project(aAnchor.x, 4, aAnchor.z, cosY, sinY, cosP, sinP, fov, centerX, centerY);
        if (!pa) continue;

        const mx = (pp.sx + pa.sx) * 0.5;
        const my = (pp.sy + pa.sy) * 0.5 - 22;
        const grad = ctx.createLinearGradient(pp.sx, pp.sy, pa.sx, pa.sy);
        grad.addColorStop(0, PROJECT_GOLD);
        grad.addColorStop(1, aAnchor.color);
        ctx.strokeStyle = grad;
        ctx.globalAlpha =
          alpha * (isExplicit ? clamp(0.46 + link.linkCount * 0.015, 0.5, 0.92) : 0.08);
        ctx.lineWidth = isExplicit ? clamp(1.15 + link.linkCount * 0.04, 1.25, 2.8) : 0.7;
        ctx.beginPath();
        ctx.moveTo(pp.sx, pp.sy);
        ctx.quadraticCurveTo(mx, my, pa.sx, pa.sy);
        ctx.stroke();

        if (isExplicit && this.animationsEnabled) {
          const t = (this.simTime * 0.16 + (pAnchor.id * 0.23 + aAnchor.id * 0.17)) % 1;
          const u = 1 - t;
          const bx = u * u * pp.sx + 2 * u * t * mx + t * t * pa.sx;
          const by = u * u * pp.sy + 2 * u * t * my + t * t * pa.sy;
          ctx.globalAlpha = alpha * 0.85 * Math.sin(t * Math.PI);
          ctx.fillStyle = '#FFF9EC';
          ctx.beginPath();
          ctx.arc(bx, by, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  private drawHoveredConstellation(ctx: CanvasRenderingContext2D, hovered: CosmosNote): void {
    const pSrc = this.particleById.get(hovered.id);
    if (!pSrc || !pSrc.visible) return;
    const neighbors = this.adjacency.get(hovered.id);
    if (!neighbors || neighbors.length === 0) return;

    ctx.save();
    ctx.strokeStyle = this.noteRingColor(hovered, hovered.paraRing);
    ctx.lineWidth = 1.0;
    ctx.globalAlpha = 0.62;
    for (const nbId of neighbors) {
      const pNb = this.particleById.get(nbId);
      if (!pNb || !pNb.visible) continue;
      ctx.beginPath();
      ctx.moveTo(pSrc.sx, pSrc.sy);
      ctx.lineTo(pNb.sx, pNb.sy);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawCosmicLightShafts(ctx: CanvasRenderingContext2D, coreGlowAlpha: number, centerX: number): void {
    ctx.save();
    const w = this.width;
    const h = this.height;
    const boost = 0.35 + coreGlowAlpha * 0.65;

    const shafts = [
      {
        x0: w * 0.22,
        x1: w * 0.56,
        spread: 190,
        c0: `rgba(34, 211, 238, ${0.048 * boost})`,
        c1: `rgba(94, 234, 212, ${0.018 * boost})`
      },
      {
        x0: w * 0.32,
        x1: w * 0.68,
        spread: 130,
        c0: `rgba(223, 192, 136, ${0.032 * boost})`,
        c1: `rgba(223, 192, 136, ${0.01 * boost})`
      },
      {
        x0: w * 0.16,
        x1: w * 0.44,
        spread: 95,
        c0: `rgba(96, 165, 250, ${0.03 * boost})`,
        c1: 'rgba(34, 211, 238, 0)'
      }
    ];
    for (const s of shafts) {
      const grad = ctx.createLinearGradient(s.x0, -40, s.x1, h * 0.88);
      grad.addColorStop(0, s.c0);
      grad.addColorStop(0.52, s.c1);
      grad.addColorStop(1, 'rgba(7, 9, 14, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(s.x0 - 36, -40);
      ctx.lineTo(s.x0 + 44, -40);
      ctx.lineTo(s.x1 + s.spread, h * 0.92);
      ctx.lineTo(s.x1 - s.spread, h * 0.92);
      ctx.closePath();
      ctx.fill();
    }

    const hz = ctx.createRadialGradient(centerX, h * 1.04, 40, centerX, h * 1.04, w * 0.52);
    hz.addColorStop(0, `rgba(34, 168, 224, ${0.072 * boost})`);
    hz.addColorStop(0.45, `rgba(94, 234, 212, ${0.032 * boost})`);
    hz.addColorStop(1, 'rgba(7, 9, 14, 0)');
    ctx.fillStyle = hz;
    ctx.fillRect(0, h * 0.52, w, h * 0.48);
    ctx.restore();
  }

  private drawCodeConduits(ctx: CanvasRenderingContext2D, alpha: number): void {
    ctx.save();
    for (let i = 0; i < this.codeConduits.length; i++) {
      const c = this.codeConduits[i];
      if (!c.a.visible || !c.b.visible) continue;
      const mx = (c.a.sx + c.b.sx) * 0.5;
      const my = (c.a.sy + c.b.sy) * 0.5 - 16;
      ctx.strokeStyle = c.stage === 'R→W' ? '#6EC7CE' : PROJECT_GOLD;
      ctx.globalAlpha = alpha * 0.38;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(c.a.sx, c.a.sy);
      ctx.quadraticCurveTo(mx, my, c.b.sx, c.b.sy);
      ctx.stroke();
      if (this.animationsEnabled) {
        const cycle = (this.simTime * 0.13 + i * 0.31) % 1.45;
        if (cycle < 1.0) {
          const t = cycle;
          const u = 1 - t;
          const ease = Math.sin(t * Math.PI);
          const fx = u * u * c.a.sx + 2 * u * t * mx + t * t * c.b.sx;
          const fy = u * u * c.a.sy + 2 * u * t * my + t * t * c.b.sy;
          ctx.globalAlpha = alpha * 0.68 * ease;
          ctx.fillStyle = c.stage === 'R→W' ? '#8bf0fc' : '#FFF7E2';
          ctx.beginPath();
          ctx.arc(fx, fy, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  private drawOpticalStars(
    ctx: CanvasRenderingContext2D,
    alpha: number,
    focusProject: number | null,
    focusDomain: number | null,
    cosY: number,
    sinY: number,
    cosP: number,
    sinP: number,
    fov: number,
    centerX: number,
    centerY: number,
    diveDomainId: number | null = null,
    nonTargetDim = 0
  ): void {
    ctx.save();
    for (const st of this.opticalStars) {
      if (!this.isRingVisible(st.ringIdx)) continue;
      const p = this.project(st.wx, st.wy, st.wz, cosY, sinY, cosP, sinP, fov, centerX, centerY);
      if (!p) continue;

      let dimmed = this.activeRingFilter !== null && this.activeRingFilter !== st.ringIdx;
      if (focusProject !== null) {
        if (st.projectId !== null) {
          dimmed = dimmed || st.projectId !== focusProject;
        } else if (st.domIdx >= 0) {
          dimmed = dimmed || !this.projectLinkedAreas.get(focusProject)?.has(st.domIdx);
        }
      } else if (focusDomain !== null) {
        if (st.domIdx >= 0) {
          dimmed = dimmed || st.domIdx !== focusDomain;
        } else if (st.projectId !== null) {
          dimmed = dimmed || !this.projectLinkedAreas.get(st.projectId)?.has(focusDomain);
        }
      }
      if (this.spotlightActive && this.spotlightSectors.size > 0 && st.domIdx >= 0) {
        dimmed = dimmed || !this.spotlightSectors.has(st.domIdx);
      }

      const diveStarMul =
        diveDomainId !== null && st.domIdx !== diveDomainId ? 1 - nonTargetDim : 1;
      const sa = alpha * (dimmed ? 0.16 : 0.92) * diveStarMul;
      const scale = clamp(p.scale * 1.3, 0.7, 1.55);
      const spikeLen = Math.min(24, 8 + Math.log10(Math.max(2, st.count)) * 4.8) * scale;
      const coreR = Math.min(2.6, 1.4 + Math.log10(Math.max(2, st.count)) * 0.4) * Math.max(0.8, scale * 0.85);

      const sprite =
        st.projectId !== null
          ? this.brassSprite
          : this.domainSprites[Math.max(0, st.domIdx) % this.domainSprites.length];
      const haloSize = spikeLen * 2.0;
      ctx.globalAlpha = sa * 0.18;
      ctx.drawImage(sprite, p.sx - haloSize * 0.5, p.sy - haloSize * 0.5, haloSize, haloSize);

      const vLen = spikeLen * 0.82;
      const drawDispersion = (dx: number, dy: number, hex: string, aFactor: number): void => {
        ctx.globalAlpha = sa * aFactor;
        ctx.lineWidth = 0.65;
        ctx.strokeStyle = hex;
        ctx.beginPath();
        ctx.moveTo(p.sx - spikeLen * 0.8 + dx, p.sy + dy);
        ctx.lineTo(p.sx + spikeLen * 0.8 + dx, p.sy + dy);
        ctx.moveTo(p.sx + dx, p.sy - vLen * 0.8 + dy);
        ctx.lineTo(p.sx + dx, p.sy + vLen * 0.8 + dy);
        ctx.stroke();
      };
      drawDispersion(-1.0, -0.65, '#67E8F9', 0.3);
      drawDispersion(1.0, 0.65, PROJECT_GOLD, 0.24);

      ctx.globalAlpha = sa;
      ctx.lineWidth = 0.8;

      const hGrad = ctx.createLinearGradient(p.sx - spikeLen, p.sy, p.sx + spikeLen, p.sy);
      hGrad.addColorStop(0, `${st.color}00`);
      hGrad.addColorStop(0.35, `${st.color}bb`);
      hGrad.addColorStop(0.5, '#FFF9EC');
      hGrad.addColorStop(0.65, `${st.color}bb`);
      hGrad.addColorStop(1, `${st.color}00`);
      ctx.strokeStyle = hGrad;
      ctx.beginPath();
      ctx.moveTo(p.sx - spikeLen, p.sy);
      ctx.lineTo(p.sx + spikeLen, p.sy);
      ctx.stroke();

      const vGrad = ctx.createLinearGradient(p.sx, p.sy - vLen, p.sx, p.sy + vLen);
      vGrad.addColorStop(0, `${st.color}00`);
      vGrad.addColorStop(0.35, `${st.color}bb`);
      vGrad.addColorStop(0.5, '#FFF9EC');
      vGrad.addColorStop(0.65, `${st.color}bb`);
      vGrad.addColorStop(1, `${st.color}00`);
      ctx.strokeStyle = vGrad;
      ctx.beginPath();
      ctx.moveTo(p.sx, p.sy - vLen);
      ctx.lineTo(p.sx, p.sy + vLen);
      ctx.stroke();

      ctx.globalAlpha = sa;
      ctx.fillStyle = '#FFFBF2';
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, coreR, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawClusterFilaments(
    ctx: CanvasRenderingContext2D,
    alpha: number,
    focusProject: number | null,
    focusDomain: number | null
  ): void {
    ctx.save();
    ctx.lineWidth = 0.55;
    for (const f of this.clusterFilaments) {
      const pa = this.particles[f.a];
      const pb = this.particles[f.b];
      if (!pa || !pb || !pa.visible || !pb.visible) continue;
      if (focusProject !== null) {
        if (f.projectId !== focusProject && !(f.domIdx >= 0 && this.projectLinkedAreas.get(focusProject)?.has(f.domIdx))) {
          continue;
        }
      } else if (focusDomain !== null) {
        if (f.domIdx !== focusDomain && !(f.projectId !== null && this.projectLinkedAreas.get(f.projectId)?.has(focusDomain))) {
          continue;
        }
      }
      if (this.spotlightActive && this.spotlightSectors.size > 0 && f.domIdx >= 0 && !this.spotlightSectors.has(f.domIdx)) {
        continue;
      }
      ctx.strokeStyle = f.projectId !== null ? PROJECT_GOLD : this.domainColor(f.domIdx);
      ctx.globalAlpha = alpha * 0.16;
      ctx.beginPath();
      ctx.moveTo(pa.sx, pa.sy);
      ctx.lineTo(pb.sx, pb.sy);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawSpotlightWedges(
    ctx: CanvasRenderingContext2D,
    cosY: number,
    sinY: number,
    cosP: number,
    sinP: number,
    fov: number,
    centerX: number,
    centerY: number
  ): void {
    if (!this.spotlightActive || this.spotlightSectors.size === 0) return;
    const span = this.getSectorRadialSpan();
    if (!span) return;
    const { startR: innerR, endR: outerR } = span;

    ctx.save();
    for (const domId of this.spotlightSectors) {
      const d = this.data.domains[domId];
      if (!d) continue;
      const color = this.domainColor(domId);
      const steps = 18;

      ctx.beginPath();
      let started = false;
      for (let s = 0; s <= steps; s++) {
        const ang = this.spiralAngle(d.startAngle + (s / steps) * (d.endAngle - d.startAngle), outerR);
        const pt = this.project(
          Math.cos(ang) * outerR,
          0,
          Math.sin(ang) * outerR,
          cosY,
          sinY,
          cosP,
          sinP,
          fov,
          centerX,
          centerY
        );
        if (!pt) continue;
        if (!started) {
          ctx.moveTo(pt.sx, pt.sy);
          started = true;
        } else {
          ctx.lineTo(pt.sx, pt.sy);
        }
      }
      for (let s = steps; s >= 0; s--) {
        const ang = this.spiralAngle(d.startAngle + (s / steps) * (d.endAngle - d.startAngle), innerR);
        const pt = this.project(
          Math.cos(ang) * innerR,
          0,
          Math.sin(ang) * innerR,
          cosY,
          sinY,
          cosP,
          sinP,
          fov,
          centerX,
          centerY
        );
        if (!pt) continue;
        ctx.lineTo(pt.sx, pt.sy);
      }
      ctx.closePath();
      ctx.fillStyle = `${color}14`;
      ctx.strokeStyle = `${color}66`;
      ctx.lineWidth = 1.1;
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawSpiralAstrolabeChassis(
    ctx: CanvasRenderingContext2D,
    ringsAlpha: number,
    coreGlowAlpha: number,
    ringTextAlpha: number,
    focusedDomain: number | null,
    cosY: number,
    sinY: number,
    cosP: number,
    sinP: number,
    fov: number,
    centerX: number,
    centerY: number,
    diveAlpha = 1
  ): void {
    ctx.save();

    if (coreGlowAlpha > 0.01) {
      const core = this.project(0, 0, 0, cosY, sinY, cosP, sinP, fov, centerX, centerY);
      if (core) {
        ctx.save();
        const glowR = 20 * Math.min(1.6, core.scale);
        ctx.globalAlpha = coreGlowAlpha * 0.48 * diveAlpha;
        ctx.drawImage(this.brassSprite, core.sx - glowR, core.sy - glowR, glowR * 2, glowR * 2);

        ctx.globalAlpha = coreGlowAlpha * 0.85 * diveAlpha;
        ctx.strokeStyle = '#FFF7E2';
        ctx.lineWidth = 0.85;
        const sLen = 10 * clamp(core.scale, 0.75, 1.5);
        ctx.beginPath();
        ctx.moveTo(core.sx - sLen, core.sy);
        ctx.lineTo(core.sx + sLen, core.sy);
        ctx.moveTo(core.sx, core.sy - sLen);
        ctx.lineTo(core.sx, core.sy + sLen);
        ctx.stroke();

        ctx.fillStyle = '#FFFBF2';
        ctx.beginPath();
        ctx.arc(core.sx, core.sy, clamp(3.2 * core.scale, 2.2, 4.4), 0, Math.PI * 2);
        ctx.fill();

        if (ringTextAlpha > 0.01) {
          ctx.font = '600 9.5px "Geist Mono", ui-monospace, monospace';
          ctx.fillStyle = `rgba(223, 192, 136, ${ringTextAlpha * 0.82})`;
          ctx.textAlign = 'center';
          ctx.fillText('ROOT MOC', core.sx, core.sy + 14);
        }
        ctx.restore();
      }
    }

    const bezelR = 565;
    ctx.strokeStyle = `rgba(223, 192, 136, ${ringsAlpha * 0.16})`;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    let bezelStarted = false;
    for (let s = 0; s <= 96; s++) {
      const ang = (s / 96) * Math.PI * 2;
      const pt = this.project(
        Math.cos(ang) * bezelR,
        0,
        Math.sin(ang) * bezelR,
        cosY,
        sinY,
        cosP,
        sinP,
        fov,
        centerX,
        centerY
      );
      if (!pt) {
        bezelStarted = false;
        continue;
      }
      if (!bezelStarted) {
        ctx.moveTo(pt.sx, pt.sy);
        bezelStarted = true;
      } else {
        ctx.lineTo(pt.sx, pt.sy);
      }
    }
    ctx.stroke();

    for (let t = 0; t < 72; t++) {
      const ang = (t / 72) * Math.PI * 2;
      const tickLen = t % 6 === 0 ? 15 : t % 3 === 0 ? 10 : 5;
      const p1 = this.project(
        Math.cos(ang) * bezelR,
        0,
        Math.sin(ang) * bezelR,
        cosY,
        sinY,
        cosP,
        sinP,
        fov,
        centerX,
        centerY
      );
      const p2 = this.project(
        Math.cos(ang) * (bezelR + tickLen),
        0,
        Math.sin(ang) * (bezelR + tickLen),
        cosY,
        sinY,
        cosP,
        sinP,
        fov,
        centerX,
        centerY
      );
      if (p1 && p2) {
        ctx.strokeStyle = `rgba(223, 192, 136, ${ringsAlpha * (t % 6 === 0 ? 0.42 : t % 3 === 0 ? 0.26 : 0.13)})`;
        ctx.lineWidth = t % 6 === 0 ? 1.15 : t % 3 === 0 ? 0.85 : 0.55;
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
      }
    }

    const projectRing = this.data.paraRings[0];
    if (projectRing && projectRing.visible && projectRing.rOut - projectRing.rIn > 1 && projectRing.rOut > 40) {
      const seamR = projectRing.rOut;
      for (let t = 0; t < 48; t++) {
        const ang = (t / 48) * Math.PI * 2;
        const tickLen = t % 4 === 0 ? 7 : 3.5;
        const p1 = this.project(
          Math.cos(ang) * (seamR - tickLen),
          0,
          Math.sin(ang) * (seamR - tickLen),
          cosY,
          sinY,
          cosP,
          sinP,
          fov,
          centerX,
          centerY
        );
        const p2 = this.project(
          Math.cos(ang) * (seamR + 1.5),
          0,
          Math.sin(ang) * (seamR + 1.5),
          cosY,
          sinY,
          cosP,
          sinP,
          fov,
          centerX,
          centerY
        );
        if (p1 && p2) {
          ctx.strokeStyle = `rgba(223, 192, 136, ${ringsAlpha * (t % 4 === 0 ? 0.46 : 0.22)})`;
          ctx.lineWidth = t % 4 === 0 ? 1.0 : 0.6;
          ctx.beginPath();
          ctx.moveTo(p1.sx, p1.sy);
          ctx.lineTo(p2.sx, p2.sy);
          ctx.stroke();
        }
      }
    }

    const meridianSpan = this.getSectorRadialSpan();
    if (meridianSpan) {
      const { startR: meridianStartR, endR: meridianEndR } = meridianSpan;
      for (const d of this.data.domains) {
        const isHi = focusedDomain === d.id;
        ctx.strokeStyle = isHi ? `${d.color}75` : `rgba(223, 192, 136, ${ringsAlpha * 0.16})`;
        ctx.lineWidth = isHi ? 1.25 : 0.75;
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= 24; s++) {
          const rr = meridianStartR + (s / 24) * (meridianEndR - meridianStartR);
          const ang = this.spiralAngle(d.startAngle, rr);
          const pt = this.project(
            Math.cos(ang) * rr,
            0,
            Math.sin(ang) * rr,
            cosY,
            sinY,
            cosP,
            sinP,
            fov,
            centerX,
            centerY
          );
          if (!pt) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(pt.sx, pt.sy);
            started = true;
          } else {
            ctx.lineTo(pt.sx, pt.sy);
          }
        }
        ctx.stroke();
      }
    }

    const fallbackRingNames = COSMOS_COPY[this.language].paraRingNames;
    for (const ring of this.data.paraRings) {
      if (!ring.visible || ring.rOut - ring.rIn <= 1) continue;

      const isBuffer = Boolean(ring.isBuffer);
      const isHighlighted = this.activeRingFilter === ring.id;
      const trackR = ring.rOut;
      const steps = 84;

      ctx.strokeStyle = isBuffer
        ? `rgba(223, 178, 106, ${ringsAlpha * (isHighlighted ? 0.78 : 0.36)})`
        : isHighlighted
          ? `${ring.color}cc`
          : ring.id === 4
            ? `rgba(110, 129, 153, ${ringsAlpha * 0.19})`
            : `rgba(223, 192, 136, ${ringsAlpha * 0.22})`;
      ctx.lineWidth = isHighlighted ? 1.6 : isBuffer ? 1.0 : 0.8;
      ctx.setLineDash(isBuffer ? [5, 5] : []);

      ctx.beginPath();
      let started = false;
      for (let s = 0; s <= steps; s++) {
        const ang = (s / steps) * Math.PI * 2;
        const pt = this.project(
          Math.cos(ang) * trackR,
          0,
          Math.sin(ang) * trackR,
          cosY,
          sinY,
          cosP,
          sinP,
          fov,
          centerX,
          centerY
        );
        if (!pt) {
          started = false;
          continue;
        }
        if (!started) {
          ctx.moveTo(pt.sx, pt.sy);
          started = true;
        } else {
          ctx.lineTo(pt.sx, pt.sy);
        }
      }
      ctx.stroke();
      ctx.setLineDash([]);

      if (ring.id <= 2) {
        const sweepCenter = (this.animationsEnabled ? this.simTime * 0.05 : 0.4) + ring.id * 1.3;
        const arcSpan = 0.74;
        const arcSteps = 20;
        const pStart = this.project(
          Math.cos(sweepCenter - arcSpan * 0.5) * trackR,
          0,
          Math.sin(sweepCenter - arcSpan * 0.5) * trackR,
          cosY,
          sinY,
          cosP,
          sinP,
          fov,
          centerX,
          centerY
        );
        const pEnd = this.project(
          Math.cos(sweepCenter + arcSpan * 0.5) * trackR,
          0,
          Math.sin(sweepCenter + arcSpan * 0.5) * trackR,
          cosY,
          sinY,
          cosP,
          sinP,
          fov,
          centerX,
          centerY
        );
        if (pStart && pEnd) {
          const sg = ctx.createLinearGradient(pStart.sx, pStart.sy, pEnd.sx, pEnd.sy);
          sg.addColorStop(0, 'rgba(103, 232, 249, 0)');
          sg.addColorStop(0.28, `rgba(103, 232, 249, ${ringsAlpha * 0.22})`);
          sg.addColorStop(0.5, `rgba(248, 250, 242, ${ringsAlpha * 0.3})`);
          sg.addColorStop(0.72, `rgba(223, 192, 136, ${ringsAlpha * 0.16})`);
          sg.addColorStop(1, 'rgba(223, 192, 136, 0)');
          ctx.strokeStyle = sg;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          let arcStarted = false;
          for (let s = 0; s <= arcSteps; s++) {
            const ang = sweepCenter - arcSpan * 0.5 + (s / arcSteps) * arcSpan;
            const pt = this.project(
              Math.cos(ang) * trackR,
              0,
              Math.sin(ang) * trackR,
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY
            );
            if (!pt) {
              arcStarted = false;
              continue;
            }
            if (!arcStarted) {
              ctx.moveTo(pt.sx, pt.sy);
              arcStarted = true;
            } else {
              ctx.lineTo(pt.sx, pt.sy);
            }
          }
          ctx.stroke();
        }
      }

      if (ringTextAlpha > 0.01) {
        const lp = this.project(0, 0, -ring.r, cosY, sinY, cosP, sinP, fov, centerX, centerY);
        const leftSafe = Math.max(24, this.insetLeft + 16);
        const rightSafe = this.width - Math.max(24, this.insetRight + 16);
        if (lp && lp.sx > leftSafe && lp.sx < rightSafe && lp.sy > 68 && lp.sy < this.height - 74) {
          const ringLabel = ring.label.trim() || fallbackRingNames[ring.id] || ring.code;
          ctx.font = '600 9.5px "Geist Mono", "PingFang SC", "Microsoft YaHei UI", ui-monospace, sans-serif';
          const tw = ctx.measureText(ringLabel).width;
          const pillW = tw + 18;
          const pillH = 16;
          const px = lp.sx - pillW * 0.5;
          const py = lp.sy - pillH * 0.5;
          ctx.globalAlpha = ringTextAlpha * (isHighlighted ? 0.96 : 0.84) * diveAlpha;
          ctx.fillStyle = 'rgba(7, 10, 18, 0.82)';
          drawRoundedRectPath(ctx, px, py, pillW, pillH, 4);
          ctx.fill();
          ctx.strokeStyle = isHighlighted ? `${ring.color}cc` : `${ring.color}44`;
          ctx.lineWidth = 0.7;
          ctx.stroke();

          ctx.fillStyle = ring.color;
          ctx.beginPath();
          ctx.arc(px + 6.5, py + pillH * 0.5, 2.0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = isHighlighted ? '#F8FAFC' : isBuffer ? '#F3D299' : '#D2DCEB';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(ringLabel, px + 12, py + pillH * 0.5 + 0.5);
          ctx.globalAlpha = diveAlpha;
        }
      }
    }

    ctx.restore();
  }

  private drawDistillBeams(
    ctx: CanvasRenderingContext2D,
    alpha: number,
    focusProject: number | null,
    focusDomain: number | null
  ): void {
    const beams = this.data.distillBeams;
    const maxVisibleBeams = 24;
    const count = Math.min(beams.length, maxVisibleBeams);
    const onlySourceOrWiki =
      this.activeRingFilter === 2 || this.activeRingFilter === 1 || this.activeRingFilter === 0;
    const strength = onlySourceOrWiki ? 0.2 : 0.08;

    ctx.save();
    ctx.lineWidth = onlySourceOrWiki ? 0.9 : 0.65;
    for (let i = 0; i < count; i++) {
      const [srcId, dstId] = beams[i];
      const pa = this.particles[srcId];
      const pb = this.particles[dstId];
      if (!pa || !pb || !pa.visible || !pb.visible) continue;
      if (focusDomain !== null && pa.note.domainIdx !== focusDomain && pb.note.domainIdx !== focusDomain) continue;
      if (focusProject !== null && pb.note.projectId !== focusProject && pa.note.projectId !== focusProject) continue;

      ctx.strokeStyle = `rgba(110, 199, 206, ${alpha * strength})`;
      ctx.beginPath();
      ctx.moveTo(pa.sx, pa.sy);
      ctx.lineTo(pb.sx, pb.sy);
      ctx.stroke();

      if (this.animationsEnabled && i % 3 === 0) {
        const cycle = (this.simTime * 0.09 + i * 0.37) % 1.8;
        if (cycle < 1.0) {
          const ease = Math.sin(cycle * Math.PI);
          const fx = pa.sx + (pb.sx - pa.sx) * cycle;
          const fy = pa.sy + (pb.sy - pa.sy) * cycle;
          ctx.fillStyle = `rgba(223, 192, 136, ${alpha * 0.36 * ease})`;
          ctx.beginPath();
          ctx.arc(fx, fy, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  private drawProjectAndAreaLabels(
    ctx: CanvasRenderingContext2D,
    alpha: number,
    focusProject: number | null,
    focusDomain: number | null,
    cosY: number,
    sinY: number,
    cosP: number,
    sinP: number,
    fov: number,
    centerX: number,
    centerY: number,
    recordHitTest: boolean
  ): void {
    ctx.save();

    if (this.isRingVisible(0)) {
      ctx.font = '500 10.5px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif';
      const projectLeftSafe = Math.max(24, this.insetLeft + 20);
      const projectRightSafe = this.width - Math.max(24, this.insetRight + 20);
      for (const p of this.layout.projectAnchors) {
        if (p.count <= 0) continue;
        const pt = this.project(p.x, 12, p.z, cosY, sinY, cosP, sinP, fov, centerX, centerY);
        if (!pt) continue;
        if (pt.sx < projectLeftSafe || pt.sx > projectRightSafe || pt.sy < 68 || pt.sy > this.height - 76) {
          continue;
        }
        const linkedToFocusDomain =
          focusDomain !== null && Boolean(this.projectLinkedAreas.get(p.id)?.has(focusDomain));
        const dim =
          (focusProject !== null && focusProject !== p.id) ||
          (focusDomain !== null && !linkedToFocusDomain);
        const isSelected = this.focusedProject === p.id;
        const text = `◆ ${p.short}`;
        const tw = ctx.measureText(text).width;
        const bw = tw + 12;
        const bh = 17;
        const bx = pt.sx - bw * 0.5;
        const by = pt.sy - 20;

        ctx.globalAlpha = alpha * (dim ? 0.22 : isSelected ? 1.0 : 0.88);
        ctx.fillStyle = isSelected ? 'rgba(38, 30, 14, 0.92)' : 'rgba(10, 12, 20, 0.84)';
        drawRoundedRectPath(ctx, bx, by, bw, bh, 4);
        ctx.fill();
        ctx.strokeStyle = isSelected ? 'rgba(223, 192, 136, 0.88)' : 'rgba(223, 192, 136, 0.36)';
        ctx.lineWidth = isSelected ? 1.0 : 0.75;
        ctx.stroke();

        ctx.fillStyle = '#F6DFB0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, pt.sx, by + bh * 0.5 + 0.5);

        if (recordHitTest) {
          this.projectScreenCache.push({
            id: p.id,
            sx: bx + bw * 0.5,
            sy: by + bh * 0.5,
            hitW: bw,
            hitH: bh
          });
        }
      }
    }

    const sectorSpan = this.getSectorRadialSpan();
    if (sectorSpan) {
      const areaLabelR = (this.isRingVisible(1) ? this.data.paraRings[1].rOut : sectorSpan.endR) + 14;
      ctx.font = '500 11.5px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif';
      const areaLeftBound = Math.max(20, this.insetLeft + 18);
      for (let i = 0; i < this.data.domains.length; i++) {
        const d = this.data.domains[i];
        const color = this.domainColor(i);
        const ang = this.spiralAngle(d.midAngle, areaLabelR);
        const pt = this.project(
          Math.cos(ang) * areaLabelR,
          0,
          Math.sin(ang) * areaLabelR,
          cosY,
          sinY,
          cosP,
          sinP,
          fov,
          centerX,
          centerY
        );
        if (!pt) continue;

        const linkedToFocusProj =
          focusProject !== null && Boolean(this.projectLinkedAreas.get(focusProject)?.has(d.id));
        const dim =
          (focusDomain !== null && focusDomain !== d.id) ||
          (focusProject !== null && !linkedToFocusProj) ||
          (this.spotlightActive && this.spotlightSectors.size > 0 && !this.spotlightSectors.has(i));

        const text = `${d.code} · ${d.short} ▸`;
        const tw = ctx.measureText(text).width;
        const bw = tw + 20;
        const bh = 21;
        const areaRightBound = Math.max(areaLeftBound, this.width - Math.max(20, this.insetRight + 18) - bw);
        const bx = clamp(pt.sx - bw * 0.5, areaLeftBound, areaRightBound);
        const by = clamp(pt.sy - bh * 0.5, 68, Math.max(68, this.height - 82));

        ctx.globalAlpha = alpha * (dim ? 0.24 : 0.96);
        ctx.fillStyle = 'rgba(7, 10, 18, 0.86)';
        drawRoundedRectPath(ctx, bx, by, bw, bh, 5);
        ctx.fill();
        ctx.strokeStyle = this.focusedDomain === d.id ? `${color}cc` : `${color}48`;
        ctx.lineWidth = this.focusedDomain === d.id ? 1.05 : 0.8;
        ctx.stroke();

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(bx + 8, by + bh * 0.5, 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#EDF2FA';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, bx + 14, by + bh * 0.5 + 0.5);

        if (recordHitTest) {
          this.domainScreenCache.push({
            id: d.id,
            sx: bx + bw * 0.5,
            sy: by + bh * 0.5,
            hitR: Math.max(28, bw * 0.55)
          });
        }
      }
    }
    ctx.restore();
  }

  private updateHover(): void {
    if (!this.pointer.inside || this.isDragging || this.mode !== 'cosmos' || this.diveProgress > 0.001) {
      if (this.hoveredNote) {
        this.hoveredNote = null;
        this.callbacks.onHover?.(null, 0, 0);
      }
      return;
    }

    const px = this.pointer.x;
    const py = this.pointer.y;
    let best: CosmosParticle | null = null;
    let bestDist = 14;

    for (const p of this.screenCache) {
      const d = Math.hypot(p.sx - px, p.sy - py);
      if (d < bestDist) {
        bestDist = d;
        best = p;
      }
    }

    const bestNote = best?.note ?? null;
    if (bestNote !== this.hoveredNote) {
      this.hoveredNote = bestNote;
      this.callbacks.onHover?.(bestNote, px, py);
    } else if (bestNote) {
      this.callbacks.onHover?.(bestNote, px, py);
    }
  }
}
