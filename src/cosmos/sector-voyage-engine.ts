import { COSMOS_COPY } from './copy';
import {
  SECTOR_ROLE_COLORS,
  buildSectorGraph,
  formatSectorNodeTitle,
  type SectorGraph,
  type SectorGraphNode
} from './sector-graph';
import { computeSectorRevealPose } from './transition';
import type { CosmosDataset, CosmosLanguage, SectorNodeRole } from './types';

export interface SectorVoyageCallbacks {
  onSectorBuilt?: (graph: SectorGraph) => void;
  onSelectNode?: (node: SectorGraphNode | null) => void;
  onHoverNode?: (node: SectorGraphNode | null, px: number, py: number) => void;
}

interface ProjectedSectorNode {
  node: SectorGraphNode;
  sx: number;
  sy: number;
  r: number;
  depth: number;
  reveal: number;
}

type VoyageCursor = 'grab' | 'grabbing' | 'pointer';

const DEFAULT_YAW = 0.08;
const DEFAULT_PITCH = 1.08;
const DEFAULT_ZOOM = 0.88;
const IDLE_YAW_RATE = 0.0025;
const RING_TRACKS = [
  { r: 160, key: 'sectorRingCore' as const, dashed: false },
  { r: 320, key: 'sectorRingNotes' as const, dashed: false },
  { r: 432, key: 'sectorRingOuter' as const, dashed: true }
] as const;

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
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

function drawArrowHead(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  padEnd: number,
  size: number,
  color: string,
  alpha: number
): void {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < padEnd + size + 4) return;
  const ux = dx / len;
  const uy = dy / len;
  const tipX = x2 - ux * padEnd;
  const tipY = y2 - uy * padEnd;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(tipX - ux * size - uy * size * 0.52, tipY - uy * size + ux * size * 0.52);
  ctx.lineTo(tipX - ux * size + uy * size * 0.52, tipY - uy * size - ux * size * 0.52);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export class OrrerySectorVoyageEngine {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private data: CosmosDataset;
  private readonly callbacks: SectorVoyageCallbacks;
  private language: CosmosLanguage;

  private width = 1280;
  private height = 800;
  private dpr = 1;
  private active = false;
  private animationsEnabled = true;
  private insetLeft = 0;
  private insetRight = 0;
  private targetInsetLeft = 0;
  private targetInsetRight = 0;

  private domainId = 0;
  private roleFilter: SectorNodeRole | null = null;
  private labelMode: 'core' | 'all' = 'core';
  private revealProgress = 1;
  private activeRevealZoomMul = 1;

  private yaw = DEFAULT_YAW;
  private pitch = DEFAULT_PITCH;
  private zoom = DEFAULT_ZOOM;
  private targetYaw = DEFAULT_YAW;
  private targetPitch = DEFAULT_PITCH;
  private targetZoom = DEFAULT_ZOOM;
  private camOffsetX = 0;
  private camOffsetY = 0;
  private camOffsetZ = 0;
  private targetOffsetX = 0;
  private targetOffsetY = 0;
  private targetOffsetZ = 0;

  private simTime = 0;
  private rafId: number | null = null;
  private rafWin: Window | null = null;
  private boundWin: Window | null = null;

  private graph: SectorGraph | null = null;
  private nodeById = new Map<number, SectorGraphNode>();
  private edgeKeySet = new Set<string>();
  private cometCursor = 0;

  private selectedNodeId: number | null = null;
  private canvasHoverId: number | null = null;
  private sidebarHoverId: number | null = null;
  private lastReportedHoverId: number | null = null;
  private lastReportedHoverX = -9999;
  private lastReportedHoverY = -9999;

  private isDragging = false;
  private dragMoved = false;
  private downPointer = { x: 0, y: 0 };
  private lastPointer = { x: 0, y: 0 };
  private pointerX = -9999;
  private pointerY = -9999;
  private projectedNodes: ProjectedSectorNode[] = [];

  private resizeObserver: ResizeObserver | null = null;

  constructor(
    canvas: HTMLCanvasElement,
    data: CosmosDataset,
    callbacks: SectorVoyageCallbacks = {},
    language: CosmosLanguage = 'en'
  ) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D context for OrrerySectorVoyageEngine');
    }
    this.ctx = ctx;
    this.data = data;
    this.callbacks = callbacks;
    this.language = language;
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

  private setCursor(mode: VoyageCursor): void {
    if (this.canvas.dataset.cursor === mode) return;
    this.canvas.dataset.cursor = mode;
    this.canvas.style.cursor = mode;
  }

  setLanguage(language: CosmosLanguage): void {
    this.language = language;
    if (this.active) {
      this.render();
    }
  }

  setData(next: CosmosDataset): void {
    this.data = next;
    this.selectedNodeId = null;
    this.canvasHoverId = null;
    this.sidebarHoverId = null;
    this.cometCursor = 0;
    if (this.active && this.data.domains.length > 0) {
      this.enterDomain(Math.min(this.domainId, this.data.domains.length - 1));
    } else {
      this.graph = null;
      this.nodeById.clear();
      this.edgeKeySet.clear();
    }
  }

  setActive(active: boolean): void {
    this.active = active;
    if (!active) {
      this.clearCanvasHover();
      this.cancelLoop();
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
  }

  enterDomain(domainId: number): void {
    if (this.data.domains.length === 0) return;
    this.domainId = clamp(domainId, 0, this.data.domains.length - 1);
    this.selectedNodeId = null;
    this.sidebarHoverId = null;
    this.clearCanvasHover();
    this.cometCursor = 0;
    this.rebuildGraph();
    this.resetCamera();
    this.yaw = DEFAULT_YAW;
    this.pitch = DEFAULT_PITCH;
    this.zoom = DEFAULT_ZOOM;
    this.camOffsetX = 0;
    this.camOffsetY = 0;
    this.camOffsetZ = 0;
    this.callbacks.onSelectNode?.(null);
  }

  setRevealProgress(progress: number): void {
    this.revealProgress = clamp(progress, 0, 1);
  }

  setRoleFilter(role: SectorNodeRole | null): void {
    this.roleFilter = role;
  }

  setLabelMode(mode: 'core' | 'all'): void {
    this.labelMode = mode;
  }

  setHoveredNode(noteId: number | null): void {
    this.sidebarHoverId = noteId !== null && this.nodeById.has(noteId) ? noteId : null;
  }

  selectNode(noteId: number | null): void {
    if (noteId === null) {
      this.selectedNodeId = null;
      this.callbacks.onSelectNode?.(null);
      return;
    }
    const node = this.nodeById.get(noteId) ?? null;
    this.selectedNodeId = node ? node.id : null;
    this.callbacks.onSelectNode?.(node);
  }

  focusComet(): SectorGraphNode | null {
    if (!this.graph || this.graph.cometIds.length === 0) return null;
    const cometId = this.graph.cometIds[this.cometCursor % this.graph.cometIds.length];
    this.cometCursor += 1;
    const node = this.nodeById.get(cometId) ?? null;
    if (!node) return null;
    this.selectedNodeId = node.id;
    this.targetOffsetX = -node.wx * 0.42;
    this.targetOffsetY = -node.wy * 0.42;
    this.targetOffsetZ = -node.wz * 0.42;
    this.targetZoom = 1.15;
    this.callbacks.onSelectNode?.(node);
    return node;
  }

  focusNextComet(): SectorGraphNode | null {
    return this.focusComet();
  }

  resetCamera(): void {
    this.targetYaw = DEFAULT_YAW;
    this.targetPitch = DEFAULT_PITCH;
    this.targetZoom = DEFAULT_ZOOM;
    this.targetOffsetX = 0;
    this.targetOffsetY = 0;
    this.targetOffsetZ = 0;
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
      if (this.animationsEnabled && !this.isDragging && this.selectedNodeId === null) {
        this.targetYaw += dt * IDLE_YAW_RATE;
      }
      const lerp = Math.min(1, dt * 7);
      this.yaw += (this.targetYaw - this.yaw) * lerp;
      this.pitch += (this.targetPitch - this.pitch) * lerp;
      this.zoom += (this.targetZoom - this.zoom) * lerp;
      this.camOffsetX += (this.targetOffsetX - this.camOffsetX) * lerp;
      this.camOffsetY += (this.targetOffsetY - this.camOffsetY) * lerp;
      this.camOffsetZ += (this.targetOffsetZ - this.camOffsetZ) * lerp;
      this.insetLeft += (this.targetInsetLeft - this.insetLeft) * lerp;
      this.insetRight += (this.targetInsetRight - this.insetRight) * lerp;
      this.render();
      this.rafId = win.requestAnimationFrame(tick);
    };
    this.rafId = win.requestAnimationFrame(tick);
  }

  dispose(): void {
    this.active = false;
    this.cancelLoop();
    this.isDragging = false;
    this.dragMoved = false;
    this.clearCanvasHover();
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerleave', this.onPointerLeave);
    this.canvas.removeEventListener('pointercancel', this.onPointerCancel);
    this.boundWin?.removeEventListener('pointerup', this.onPointerUp);
    this.boundWin = null;
    this.canvas.removeEventListener('wheel', this.onWheel);
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    delete this.canvas.dataset.cursor;
    this.canvas.style.cursor = '';
  }

  destroy(): void {
    this.dispose();
  }

  private rebuildGraph(): void {
    const built = buildSectorGraph(this.data, this.domainId);
    this.graph = built;
    this.nodeById.clear();
    for (const node of built.nodes) {
      this.nodeById.set(node.id, node);
    }
    this.edgeKeySet.clear();
    for (const edge of built.edges) {
      this.edgeKeySet.add(`${edge.sourceId}->${edge.targetId}`);
    }
    this.callbacks.onSectorBuilt?.(built);
  }

  private clearCanvasHover(): void {
    this.pointerX = -9999;
    this.pointerY = -9999;
    this.canvasHoverId = null;
    if (this.lastReportedHoverId !== null) {
      this.lastReportedHoverId = null;
      this.lastReportedHoverX = -9999;
      this.lastReportedHoverY = -9999;
      this.callbacks.onHoverNode?.(null, 0, 0);
    }
  }

  private reportHover(node: SectorGraphNode | null, px: number, py: number): void {
    const nextId = node ? node.id : null;
    if (
      nextId === this.lastReportedHoverId &&
      (nextId === null ||
        (Math.abs(px - this.lastReportedHoverX) < 1 && Math.abs(py - this.lastReportedHoverY) < 1))
    ) {
      return;
    }
    this.lastReportedHoverId = nextId;
    this.lastReportedHoverX = px;
    this.lastReportedHoverY = py;
    this.callbacks.onHoverNode?.(node, px, py);
  }

  private hitTest(px: number, py: number): SectorGraphNode | null {
    let bestDist = 18;
    let hit: SectorGraphNode | null = null;
    for (let i = this.projectedNodes.length - 1; i >= 0; i--) {
      const item = this.projectedNodes[i];
      const dist = Math.hypot(item.sx - px, item.sy - py);
      const threshold = Math.max(bestDist, item.r + 7);
      if (dist < threshold) {
        bestDist = dist;
        hit = item.node;
      }
    }
    return hit;
  }

  private project(
    wx: number,
    wy: number,
    wz: number,
    cosY: number,
    sinY: number,
    cosP: number,
    sinP: number,
    cx: number,
    cy: number
  ): { sx: number; sy: number; scale: number; depth: number } | null {
    const x0 = wx + this.camOffsetX;
    const y0 = wy + this.camOffsetY;
    const z0 = wz + this.camOffsetZ;
    const rx = x0 * cosY - z0 * sinY;
    const rz0 = x0 * sinY + z0 * cosY;
    const ry = y0 * cosP - rz0 * sinP;
    const rz = y0 * sinP + rz0 * cosP;
    const fov = 1150;
    const depth = fov + rz;
    if (depth < 80) return null;
    const scale = (fov / depth) * (this.zoom * this.activeRevealZoomMul);
    return {
      sx: cx + rx * scale,
      sy: cy + ry * scale,
      scale,
      depth: rz
    };
  }

  private readonly onPointerDown = (e: PointerEvent): void => {
    if (this.revealProgress < 0.999) return;
    this.isDragging = true;
    this.dragMoved = false;
    this.downPointer = { x: e.clientX, y: e.clientY };
    this.lastPointer = { x: e.clientX, y: e.clientY };
    this.setCursor('grabbing');
  };

  private readonly onPointerMove = (e: PointerEvent): void => {
    if (this.revealProgress < 0.999) return;
    const rect = this.canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    this.pointerX = px;
    this.pointerY = py;

    if (this.isDragging) {
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      if (Math.hypot(e.clientX - this.downPointer.x, e.clientY - this.downPointer.y) >= 5) {
        this.dragMoved = true;
      }
      this.targetYaw += dx * 0.005;
      this.targetPitch = clamp(this.targetPitch + dy * 0.0045, 0.25, 1.48);
      this.lastPointer = { x: e.clientX, y: e.clientY };
      this.reportHover(null, 0, 0);
      return;
    }

    const hit = this.hitTest(px, py);
    this.canvasHoverId = hit ? hit.id : null;
    this.setCursor(hit ? 'pointer' : 'grab');
    this.reportHover(hit, px, py);
  };

  private readonly onPointerUp = (e: PointerEvent): void => {
    if (!this.isDragging) return;
    const wasClick =
      !this.dragMoved &&
      Math.hypot(e.clientX - this.downPointer.x, e.clientY - this.downPointer.y) < 5;
    this.isDragging = false;
    if (wasClick) {
      const rect = this.canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const hit = this.hitTest(px, py);
      const nextId = hit ? (this.selectedNodeId === hit.id ? null : hit.id) : null;
      this.selectNode(nextId);
      this.setCursor(hit ? 'pointer' : 'grab');
    } else {
      this.setCursor(this.canvasHoverId !== null ? 'pointer' : 'grab');
    }
  };

  private readonly onPointerCancel = (): void => {
    this.isDragging = false;
    this.dragMoved = false;
    this.setCursor('grab');
  };

  private readonly onPointerLeave = (): void => {
    this.clearCanvasHover();
    if (!this.isDragging) {
      this.setCursor('grab');
    }
  };

  private readonly onWheel = (e: WheelEvent): void => {
    if (this.revealProgress < 0.999) return;
    e.preventDefault();
    const factor = e.deltaY > 0 ? 0.92 : 1.09;
    this.targetZoom = clamp(this.targetZoom * factor, 0.5, 2.4);
  };

  private bindEvents(): void {
    this.canvas.addEventListener('pointerdown', this.onPointerDown);
    this.canvas.addEventListener('pointermove', this.onPointerMove);
    this.canvas.addEventListener('pointerleave', this.onPointerLeave);
    this.canvas.addEventListener('pointercancel', this.onPointerCancel);
    const win = this.getOwnerWindow();
    this.boundWin = win;
    win?.addEventListener('pointerup', this.onPointerUp);
    this.canvas.addEventListener('wheel', this.onWheel, { passive: false });
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.canvas);
    }
  }

  private drawNodeGlyph(
    ctx: CanvasRenderingContext2D,
    node: SectorGraphNode,
    sx: number,
    sy: number,
    r: number,
    alpha: number,
    isNeighbor: boolean
  ): void {
    const color = SECTOR_ROLE_COLORS[node.role];
    ctx.save();
    ctx.globalAlpha = alpha;

    if (node.role === 'moc') {
      const halo = ctx.createRadialGradient(sx, sy, 1, sx, sy, r * 2.8);
      halo.addColorStop(0, 'rgba(255, 245, 214, 0.38)');
      halo.addColorStop(0.5, 'rgba(223, 192, 136, 0.12)');
      halo.addColorStop(1, 'rgba(223, 192, 136, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(sx, sy, r * 2.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(223, 192, 136, 0.78)';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(sx, sy, r * 1.45, 0, Math.PI * 2);
      ctx.stroke();

      const tickPhase = this.animationsEnabled ? this.simTime * 0.08 : 0;
      for (let q = 0; q < 4; q++) {
        const a = q * Math.PI * 0.5 + tickPhase;
        ctx.beginPath();
        ctx.moveTo(sx + Math.cos(a) * (r * 1.3), sy + Math.sin(a) * (r * 1.3));
        ctx.lineTo(sx + Math.cos(a) * (r * 1.85), sy + Math.sin(a) * (r * 1.85));
        ctx.stroke();
      }

      ctx.fillStyle = '#FFF9EA';
      ctx.beginPath();
      ctx.arc(sx, sy, r * 0.68, 0, Math.PI * 2);
      ctx.fill();
    } else if (node.role === 'wiki') {
      ctx.fillStyle = 'rgba(110, 199, 206, 0.16)';
      ctx.beginPath();
      ctx.arc(sx, sy, r * 1.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = color;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#E8FCFF';
      ctx.beginPath();
      ctx.arc(sx, sy, r * 0.44, 0, Math.PI * 2);
      ctx.fill();
    } else if (node.role === 'project') {
      ctx.fillStyle = 'rgba(242, 201, 125, 0.22)';
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(sx, sy - r * 1.28);
      ctx.lineTo(sx + r * 1.28, sy);
      ctx.lineTo(sx, sy + r * 1.28);
      ctx.lineTo(sx - r * 1.28, sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFF6DE';
      ctx.beginPath();
      ctx.arc(sx, sy, r * 0.38, 0, Math.PI * 2);
      ctx.fill();
    } else if (node.role === 'resource') {
      ctx.strokeStyle = color;
      ctx.fillStyle = 'rgba(119, 159, 201, 0.2)';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(sx, sy - r * 1.1);
      ctx.lineTo(sx + r * 1.1, sy);
      ctx.lineTo(sx, sy + r * 1.1);
      ctx.lineTo(sx - r * 1.1, sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (node.role === 'inbox') {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.0;
      ctx.setLineDash([2.2, 2.2]);
      ctx.beginPath();
      ctx.arc(sx, sy, r * 1.25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(sx, sy, r * 0.45, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = isNeighbor ? '#E2ECF8' : color;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  render(): void {
    const ctx = this.ctx;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);

    const graph = this.graph;
    if (!graph) return;

    const revealing = this.revealProgress < 0.999;
    const revealPose = revealing ? computeSectorRevealPose(this.revealProgress) : null;
    if (revealPose && revealPose.alpha <= 0.004) {
      this.projectedNodes = [];
      this.activeRevealZoomMul = 1;
      return;
    }

    const revealAlpha = revealPose ? revealPose.alpha : 1;
    const effYaw = this.yaw + (revealPose?.yawOffset ?? 0);
    const effPitch = clamp(this.pitch + (revealPose?.pitchOffset ?? 0), 0.25, 1.48);
    this.activeRevealZoomMul = revealPose?.zoomMul ?? 1;

    try {
      const copy = COSMOS_COPY[this.language];
      const cx = this.insetLeft + Math.max(120, this.width - this.insetLeft - this.insetRight) * 0.5;
      const cy = this.height * 0.5;
      const cosY = Math.cos(effYaw);
      const sinY = Math.sin(effYaw);
      const cosP = Math.cos(effPitch);
      const sinP = Math.sin(effPitch);

      const ringProg = revealPose ? revealPose.ringProgress : 1;
      const trackLabelAlpha = revealPose ? revealPose.labelAlpha : 1;

      if (!revealPose || ringProg > 0.005) {
        const maxSeg = revealPose ? Math.max(2, Math.floor(90 * ringProg)) : 90;
        ctx.save();
        ctx.globalAlpha = revealAlpha;
        for (const track of RING_TRACKS) {
          const trackR = revealPose ? track.r * (0.86 + 0.14 * ringProg) : track.r;
          ctx.strokeStyle = 'rgba(223, 192, 136, 0.11)';
          ctx.lineWidth = 0.8;
          ctx.setLineDash(track.dashed ? [4, 5] : []);
          ctx.beginPath();
          let started = false;
          for (let s = 0; s <= maxSeg; s++) {
            const a = -Math.PI * 0.5 + (s / 90) * Math.PI * 2;
            const pt = this.project(
              Math.cos(a) * trackR,
              0,
              Math.sin(a) * trackR,
              cosY,
              sinY,
              cosP,
              sinP,
              cx,
              cy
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

          if (track.r === 432) {
            for (let tick = 0; tick < 48; tick++) {
              if (revealPose && tick / 48 > ringProg) break;
              const a = -Math.PI * 0.5 + (tick / 48) * Math.PI * 2;
              const len = tick % 4 === 0 ? 7 : 3;
              const p1 = this.project(
                Math.cos(a) * trackR,
                0,
                Math.sin(a) * trackR,
                cosY,
                sinY,
                cosP,
                sinP,
                cx,
                cy
              );
              const p2 = this.project(
                Math.cos(a) * (trackR + len),
                0,
                Math.sin(a) * (trackR + len),
                cosY,
                sinY,
                cosP,
                sinP,
                cx,
                cy
              );
              if (p1 && p2) {
                ctx.strokeStyle = `rgba(223, 192, 136, ${tick % 4 === 0 ? 0.24 : 0.1})`;
                ctx.beginPath();
                ctx.moveTo(p1.sx, p1.sy);
                ctx.lineTo(p2.sx, p2.sy);
                ctx.stroke();
              }
            }
          }

          if (trackLabelAlpha > 0.02) {
            const captionPt = this.project(0, 0, trackR, cosY, sinY, cosP, sinP, cx, cy);
            if (captionPt) {
              ctx.font = '500 10px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif';
              ctx.fillStyle = `rgba(155, 165, 185, ${0.36 * trackLabelAlpha})`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'alphabetic';
              ctx.fillText(copy[track.key], captionPt.sx, captionPt.sy + 12);
            }
          }
        }
        ctx.restore();
      }

      const projected: ProjectedSectorNode[] = [];
      const projById = new Map<number, ProjectedSectorNode>();
      for (const node of graph.nodes) {
        const nodeRev = !revealPose
          ? 1
          : node.tier <= 1
            ? revealPose.coreNodeProgress
            : revealPose.outerNodeProgress;
        const radScale = !revealPose || node.tier === 0 ? 1 : 0.74 + 0.26 * nodeRev;
        const pt = this.project(
          node.wx * radScale,
          node.wy,
          node.wz * radScale,
          cosY,
          sinY,
          cosP,
          sinP,
          cx,
          cy
        );
        if (!pt) continue;
        const deg = node.inIds.length + node.outIds.length;
        const baseR =
          node.role === 'moc'
            ? 9.5
            : node.role === 'wiki'
              ? 6.2
              : node.role === 'project'
                ? 6.4
                : node.role === 'resource'
                  ? 3.8
                  : node.role === 'inbox'
                    ? 3.6
                    : clamp(2.8 + Math.log1p(deg) * 1.15, 2.8, 4.9);
        const r = clamp(baseR * clamp(pt.scale, 0.65, 1.55), 2.3, 16);
        const entry: ProjectedSectorNode = {
          node,
          sx: pt.sx,
          sy: pt.sy,
          r,
          depth: pt.depth,
          reveal: nodeRev
        };
        projected.push(entry);
        projById.set(node.id, entry);
      }
      projected.sort((a, b) => b.depth - a.depth);
      this.projectedNodes = revealing ? [] : projected;

      const activeHoverId = this.sidebarHoverId !== null ? this.sidebarHoverId : this.canvasHoverId;
      const focusId = activeHoverId !== null ? activeHoverId : this.selectedNodeId;
      const focusNode = focusId !== null ? (this.nodeById.get(focusId) ?? null) : null;
      const inSet = focusNode ? new Set(focusNode.inIds) : null;
      const outSet = focusNode ? new Set(focusNode.outIds) : null;

      if (!revealPose || revealPose.edgeProgress > 0.01) {
        ctx.save();
        for (const edge of graph.edges) {
          const a = projById.get(edge.sourceId);
          const b = projById.get(edge.targetId);
          if (!a || !b) continue;
          const isOut = focusId !== null && edge.sourceId === focusId;
          const isIn = focusId !== null && edge.targetId === focusId;
          const isActiveEdge = isOut || isIn;
          const focusDimmed = focusId !== null && !isActiveEdge;
          const roleDimmed =
            this.roleFilter !== null &&
            a.node.role !== this.roleFilter &&
            b.node.role !== this.roleFilter;

          if (revealPose) {
            const ep = edge.isCore
              ? revealPose.edgeProgress
              : clamp((revealPose.edgeProgress - 0.22) / 0.78, 0, 1);
            if (ep <= 0.01) continue;
            const inner = a.node.tier <= b.node.tier ? a : b;
            const outer = inner === a ? b : a;
            const ex = inner.sx + (outer.sx - inner.sx) * ep;
            const ey = inner.sy + (outer.sy - inner.sy) * ep;
            if (isActiveEdge) {
              const edgeColor = isOut ? '#DFC088' : '#6EC7CE';
              ctx.strokeStyle = edgeColor;
              ctx.globalAlpha = 0.88 * revealAlpha;
              ctx.lineWidth = edge.isCore ? 1.85 : 1.3;
              ctx.beginPath();
              ctx.moveTo(inner.sx, inner.sy);
              ctx.lineTo(ex, ey);
              ctx.stroke();
            } else if (edge.isCore) {
              const grad = ctx.createLinearGradient(inner.sx, inner.sy, outer.sx, outer.sy);
              grad.addColorStop(0, SECTOR_ROLE_COLORS[inner.node.role]);
              grad.addColorStop(1, SECTOR_ROLE_COLORS[outer.node.role]);
              ctx.strokeStyle = grad;
              ctx.globalAlpha = (focusDimmed ? 0.025 : roleDimmed ? 0.04 : 0.34) * revealAlpha;
              ctx.lineWidth = 1.25;
              ctx.beginPath();
              ctx.moveTo(inner.sx, inner.sy);
              ctx.lineTo(ex, ey);
              ctx.stroke();
            } else {
              ctx.strokeStyle = '#94A6BE';
              ctx.globalAlpha = (focusDimmed || roleDimmed ? 0.025 : 0.13) * revealAlpha;
              ctx.lineWidth = 0.65;
              ctx.beginPath();
              ctx.moveTo(inner.sx, inner.sy);
              ctx.lineTo(ex, ey);
              ctx.stroke();
            }
            continue;
          }

          if (isActiveEdge) {
            const edgeColor = isOut ? '#DFC088' : '#6EC7CE';
            const hasReverse = this.edgeKeySet.has(`${edge.targetId}->${edge.sourceId}`);
            ctx.strokeStyle = edgeColor;
            ctx.globalAlpha = 0.88;
            ctx.lineWidth = edge.isCore ? 1.85 : 1.3;
            ctx.beginPath();
            if (hasReverse) {
              const dx = b.sx - a.sx;
              const dy = b.sy - a.sy;
              const len = Math.hypot(dx, dy) || 1;
              const nx = (-dy / len) * 10;
              const ny = (dx / len) * 10;
              const mx = (a.sx + b.sx) * 0.5 + nx;
              const my = (a.sy + b.sy) * 0.5 + ny;
              ctx.moveTo(a.sx, a.sy);
              ctx.quadraticCurveTo(mx, my, b.sx, b.sy);
              ctx.stroke();
              drawArrowHead(ctx, mx, my, b.sx, b.sy, b.r + 4, 6.2, edgeColor, 0.92);
            } else {
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
              drawArrowHead(ctx, a.sx, a.sy, b.sx, b.sy, b.r + 4, 6.2, edgeColor, 0.92);
            }
          } else if (edge.isCore) {
            const grad = ctx.createLinearGradient(a.sx, a.sy, b.sx, b.sy);
            grad.addColorStop(0, SECTOR_ROLE_COLORS[a.node.role]);
            grad.addColorStop(1, SECTOR_ROLE_COLORS[b.node.role]);
            ctx.strokeStyle = grad;
            ctx.globalAlpha = focusDimmed ? 0.025 : roleDimmed ? 0.04 : 0.34;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          } else {
            ctx.strokeStyle = '#94A6BE';
            ctx.globalAlpha = focusDimmed || roleDimmed ? 0.025 : 0.13;
            ctx.lineWidth = 0.65;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      for (const item of projected) {
        if (item.reveal <= 0.02) continue;
        const { node, sx, sy, r } = item;
        const isFocus = focusId === node.id;
        const isNeighbor = focusId !== null && Boolean(inSet?.has(node.id) || outSet?.has(node.id));
        const matchesRole = this.roleFilter === null || node.role === this.roleFilter;
        const dimmed = (focusId !== null && !isFocus && !isNeighbor) || !matchesRole;
        const baseAlpha = dimmed
          ? 0.14
          : isFocus
            ? 1.0
            : isNeighbor
              ? 0.96
              : node.role === 'note'
                ? 0.72
                : 0.92;
        const alpha = baseAlpha * revealAlpha * item.reveal;

        this.drawNodeGlyph(ctx, node, sx, sy, r, alpha, isNeighbor);

        if (isFocus) {
          ctx.save();
          ctx.globalAlpha = revealAlpha * item.reveal;
          ctx.strokeStyle = '#22D3EE';
          ctx.lineWidth = 1.35;
          ctx.beginPath();
          ctx.arc(sx, sy, r + 5.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      if (!revealPose || revealPose.labelAlpha > 0.02) {
        const leftSafeX = Math.max(24, this.insetLeft + 16);
        const rightSafeX = this.width - Math.max(24, this.insetRight + 16);
        const topSafeY = 68;
        const bottomSafeY = this.height - 76;

        interface PlannedLabel {
          item: ProjectedSectorNode;
          bx: number;
          by: number;
          bw: number;
          bh: number;
          padX: number;
          tag: string;
          tagW: number;
          text: string;
          isFocus: boolean;
          isNeighbor: boolean;
          isCore: boolean;
          dimmed: boolean;
          roleColor: string;
        }

        const candidates: Array<{
          item: ProjectedSectorNode;
          priority: number;
          degree: number;
          isFocus: boolean;
          isNeighbor: boolean;
          isCore: boolean;
          dimmed: boolean;
        }> = [];

        for (const item of projected) {
          if (item.reveal <= 0.02) continue;
          const { node, sx, sy } = item;
          const isFocus = focusId === node.id;
          const isNeighbor = focusId !== null && Boolean(inSet?.has(node.id) || outSet?.has(node.id));
          const matchesRole = this.roleFilter === null || node.role === this.roleFilter;
          const isCore = node.tier <= 1;
          const showLabel =
            isFocus ||
            isNeighbor ||
            isCore ||
            this.labelMode === 'all' ||
            this.zoom >= 1.48 ||
            (this.roleFilter !== null && node.role === this.roleFilter);
          if (!showLabel) continue;
          if (sx < leftSafeX || sx > rightSafeX || sy < topSafeY || sy > bottomSafeY) {
            continue;
          }
          const dimmed = (focusId !== null && !isFocus && !isNeighbor) || !matchesRole;
          const priority = isFocus ? 0 : isNeighbor ? 1 : isCore ? 2 : 3;
          candidates.push({
            item,
            priority,
            degree: node.inIds.length + node.outIds.length,
            isFocus,
            isNeighbor,
            isCore,
            dimmed
          });
        }

        candidates.sort((a, b) => {
          if (a.priority !== b.priority) return a.priority - b.priority;
          if (a.item.node.tier !== b.item.node.tier) return a.item.node.tier - b.item.node.tier;
          return b.degree - a.degree;
        });

        const placedBoxes: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
        const overlapsPlaced = (bx: number, by: number, bw: number, bh: number): boolean => {
          const pad = 4;
          const x1 = bx - pad;
          const y1 = by - pad;
          const x2 = bx + bw + pad;
          const y2 = by + bh + pad;
          for (const box of placedBoxes) {
            if (x1 < box.x2 && x2 > box.x1 && y1 < box.y2 && y2 > box.y1) return true;
          }
          return false;
        };

        const planned: PlannedLabel[] = [];
        for (const cand of candidates) {
          const { item, isFocus, isNeighbor, isCore, dimmed } = cand;
          const { node, sx, sy, r } = item;
          const title = formatSectorNodeTitle(node.note);
          const text = title.length > 18 ? `${title.slice(0, 17)}…` : title;
          const roleColor = SECTOR_ROLE_COLORS[node.role];

          ctx.font =
            isCore || isFocus
              ? '500 11.5px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif'
              : '400 10.5px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif';
          const tw = ctx.measureText(text).width;
          const tag = isCore ? copy.sectorRoles[node.role].short : '';
          let tagW = 0;
          if (tag) {
            ctx.font = '600 9.5px "Geist Mono", ui-monospace, monospace';
            tagW = ctx.measureText(tag).width + 10;
          }
          const padX = isCore ? 7 : 5;
          const bw = tw + tagW + padX * 2 + (tag ? 4 : 0);
          const bh = isCore ? 20 : 17;
          const maxBx = Math.max(leftSafeX + 4, rightSafeX - bw - 4);
          const bx = clamp(sx - bw * 0.5, leftSafeX + 4, maxBx);
          const gap = node.role === 'moc' ? 10 : 7;
          const slotBelow = sy + r + gap;
          const slotAbove = sy - r - bh - gap;
          const slots =
            isCore || isNeighbor
              ? [slotBelow, slotAbove, slotBelow + bh + 4, slotAbove - bh - 4]
              : [slotBelow, slotAbove];

          let chosenY: number | null = null;
          for (const candidateY of slots) {
            if (candidateY < topSafeY - 6 || candidateY + bh > bottomSafeY + 6) continue;
            if (!overlapsPlaced(bx, candidateY, bw, bh)) {
              chosenY = candidateY;
              break;
            }
          }

          if (chosenY === null) {
            if (!isFocus) continue;
            chosenY = slotBelow;
          }

          placedBoxes.push({ x1: bx, y1: chosenY, x2: bx + bw, y2: chosenY + bh });
          planned.push({
            item,
            bx,
            by: chosenY,
            bw,
            bh,
            padX,
            tag,
            tagW,
            text,
            isFocus,
            isNeighbor,
            isCore,
            dimmed,
            roleColor
          });
        }

        const labelFade = revealPose ? revealAlpha * revealPose.labelAlpha : 1;
        const labelLift = revealPose ? revealPose.labelLiftPx : 0;

        ctx.save();
        for (let i = planned.length - 1; i >= 0; i--) {
          const label = planned[i];
          const { bx, by, bw, bh, padX, tag, tagW, text, isFocus, isNeighbor, isCore, dimmed, roleColor } =
            label;
          const drawY = by + labelLift;
          ctx.globalAlpha =
            (dimmed ? 0.14 : isFocus ? 1.0 : isCore || isNeighbor ? 0.95 : 0.78) * labelFade;
          ctx.fillStyle = isFocus ? 'rgba(13, 25, 36, 0.94)' : 'rgba(7, 10, 18, 0.82)';
          drawRoundedRectPath(ctx, bx, drawY, bw, bh, 4);
          ctx.fill();
          if (isCore || isFocus) {
            ctx.strokeStyle = isFocus ? 'rgba(110, 199, 206, 0.72)' : `${roleColor}44`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }

          let tx = bx + padX;
          if (tag) {
            ctx.fillStyle = `${roleColor}22`;
            drawRoundedRectPath(ctx, tx, drawY + 3, tagW - 2, bh - 6, 3);
            ctx.fill();
            ctx.fillStyle = roleColor;
            ctx.font = '600 9.5px "Geist Mono", ui-monospace, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(tag, tx + (tagW - 2) * 0.5, drawY + bh * 0.5 + 0.5);
            tx += tagW + 3;
          }
          ctx.font =
            isCore || isFocus
              ? '500 11.5px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif'
              : '400 10.5px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif';
          ctx.fillStyle = isFocus ? '#FFFFFF' : isCore ? '#F1F5FA' : '#CBD5E1';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(text, tx, drawY + bh * 0.5 + 0.5);
        }
        ctx.restore();
      }

      if (!revealing && !this.isDragging && this.pointerX >= 0 && this.pointerY >= 0) {
        const hit = this.hitTest(this.pointerX, this.pointerY);
        this.canvasHoverId = hit ? hit.id : null;
        this.setCursor(hit ? 'pointer' : 'grab');
        this.reportHover(hit, this.pointerX, this.pointerY);
      }
    } finally {
      this.activeRevealZoomMul = 1;
    }
  }
}
