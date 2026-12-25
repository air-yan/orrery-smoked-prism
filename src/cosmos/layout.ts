import {
  createSeededRng,
  type CosmosDataset,
  type CosmosDomain,
  type CosmosProject
} from './types';

const GOLDEN_INV = 0.61803398875;
const RING_ROLE_BOOST = [0.72, 1.32, 1.08, 0.72, 0.96] as const;
const DEFAULT_TWIST = 0.44;
const DEFAULT_SPREAD = 1.0;
const DEFAULT_GRAVITY = 0.58;

export interface OrbitalRingBand {
  rIn: number;
  rOut: number;
  r: number;
}

export interface SpiralLayoutOptions {
  twist?: number;
  spread?: number;
  gravity?: number;
}

export interface SpiralOrderPoint {
  ox: number;
  oy: number;
  oz: number;
  theta: number;
}

export interface SpiralAfterPoint {
  ax: number;
  ay: number;
  az: number;
}

export interface SpiralProjectAnchor {
  id: number;
  name: string;
  short: string;
  x: number;
  z: number;
  r: number;
  baseAngle: number;
  count: number;
}

export interface SpiralAreaAnchor {
  id: number;
  code: string;
  name: string;
  short: string;
  color: string;
  x: number;
  z: number;
  r: number;
  midAngle: number;
  count: number;
}

export interface SpiralNebulaCloud {
  x: number;
  y: number;
  z: number;
  r: number;
  color: string;
  alpha: number;
}

export interface SpiralCosmosLayout {
  twist: number;
  rRef: number;
  orderBefore: SpiralOrderPoint[];
  orderAfter: SpiralAfterPoint[];
  projectAnchors: SpiralProjectAnchor[];
  areaAnchors: SpiralAreaAnchor[];
  nebulae: SpiralNebulaCloud[];
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function reflectIntoRange(value: number, lo: number, hi: number): number {
  const span = hi - lo;
  if (span <= 1e-6) return (lo + hi) * 0.5;
  const period = span * 2;
  const offset = (((value - lo) % period) + period) % period;
  return offset <= span ? lo + offset : hi - (offset - span);
}

function boxMuller(rng: () => number): [number, number] {
  const u1 = Math.max(1e-6, rng());
  const u2 = rng();
  const mag = Math.sqrt(-2 * Math.log(u1));
  return [mag * Math.cos(Math.PI * 2 * u2), mag * Math.sin(Math.PI * 2 * u2)];
}

function normalizeAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function pickLargestGapMidpoint(occupied: readonly number[], fallbackAngle: number): number {
  if (occupied.length === 0) return fallbackAngle;
  const sorted = occupied.map(normalizeAngle).sort((a, b) => a - b);
  let bestGap = -1;
  let bestMid = fallbackAngle;
  for (let i = 0; i < sorted.length; i++) {
    const a = sorted[i];
    const b = i + 1 < sorted.length ? sorted[i + 1] : sorted[0] + Math.PI * 2;
    const gap = b - a;
    if (gap > bestGap) {
      bestGap = gap;
      bestMid = normalizeAngle(a + gap * 0.5);
    }
  }
  return bestMid;
}

export function computeOrbitalRingBands(
  ringCounts: readonly number[],
  rMin = 64,
  rMax = 550,
  visibleFlags?: readonly boolean[]
): OrbitalRingBand[] {
  const flags: boolean[] = [0, 1, 2, 3, 4].map((k) =>
    visibleFlags ? visibleFlags[k] !== false : true
  );
  if (!flags.some(Boolean)) {
    flags[1] = true;
  }

  const weights: number[] = [];
  let sumW = 0;
  let lastVisible = 1;
  for (let k = 0; k < 5; k++) {
    if (!flags[k]) {
      weights.push(0);
      continue;
    }
    const count = Math.max(0, ringCounts[k] ?? 0);
    const base = k === 3 ? 0.22 : 0.34;
    const w = (base + Math.sqrt(Math.max(1, count))) * RING_ROLE_BOOST[k];
    weights.push(w);
    sumW += w;
    lastVisible = k;
  }

  const safeRMax = Math.max(rMin, rMax);
  const totalArea = safeRMax * safeRMax - rMin * rMin;
  const bands: OrbitalRingBand[] = [];
  let cur = rMin;
  for (let k = 0; k < 5; k++) {
    if (!flags[k]) {
      bands.push({ rIn: cur, rOut: cur, r: cur });
      continue;
    }
    const next =
      k === lastVisible
        ? safeRMax
        : Math.sqrt(cur * cur + (weights[k] / Math.max(1e-6, sumW)) * totalArea);
    bands.push({ rIn: cur, rOut: next, r: (cur + next) * 0.5 });
    cur = next;
  }
  return bands;
}

export function computeProjectBarycenters(
  projects: readonly CosmosProject[],
  domains: readonly CosmosDomain[]
): number[] {
  if (projects.length === 0) return [];

  const angles = new Array<number>(projects.length);
  const linkedAngles: number[] = [];
  const unlinkedIndices: number[] = [];

  for (let idx = 0; idx < projects.length; idx++) {
    const proj = projects[idx];
    let sx = 0;
    let sz = 0;
    let total = 0;
    for (const link of proj.areaLinks) {
      const dom = domains[link.domainIdx];
      if (!dom || link.linkCount <= 0) continue;
      sx += Math.cos(dom.midAngle) * link.linkCount;
      sz += Math.sin(dom.midAngle) * link.linkCount;
      total += link.linkCount;
    }
    if (total > 0 && Math.hypot(sx, sz) > 0.1) {
      const angle = Math.atan2(sz, sx);
      angles[idx] = angle;
      linkedAngles.push(angle);
    } else {
      unlinkedIndices.push(idx);
    }
  }

  const placed = [...linkedAngles];
  for (const idx of unlinkedIndices) {
    const fallback = normalizeAngle(
      -Math.PI * 0.5 + idx * ((Math.PI * 2) / Math.max(1, projects.length))
    );
    const slot = pickLargestGapMidpoint(placed, fallback);
    angles[idx] = slot;
    placed.push(slot);
  }

  const minSep = Math.min(0.72, ((Math.PI * 2) / Math.max(1, projects.length)) * 0.68);
  for (let pass = 0; pass < 20; pass++) {
    for (let i = 0; i < angles.length; i++) {
      for (let j = i + 1; j < angles.length; j++) {
        let diff = angles[j] - angles[i];
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        if (Math.abs(diff) < minSep) {
          const dir = diff >= 0 ? 1 : -1;
          const push = (minSep - Math.abs(diff)) * 0.35 * dir;
          angles[i] -= push;
          angles[j] += push;
        }
      }
    }
  }

  return angles.map(normalizeAngle);
}

export function computeSpiralCosmosLayout(
  dataset: CosmosDataset,
  opts?: SpiralLayoutOptions
): SpiralCosmosLayout {
  const twist = opts?.twist ?? DEFAULT_TWIST;
  const spread = opts?.spread ?? DEFAULT_SPREAD;
  const gravity = opts?.gravity ?? DEFAULT_GRAVITY;

  const { notes, domains, projects, archives, paraRings, links } = dataset;
  const n = notes.length;
  const bands: OrbitalRingBand[] =
    paraRings.length === 5
      ? paraRings.map((ring) => ({ rIn: ring.rIn, rOut: ring.rOut, r: ring.r }))
      : computeOrbitalRingBands([1, 1, 1, 1, 1]);

  const firstVisibleBand = bands.find((b) => b.rOut > b.rIn);
  const rRef = Math.max(1, firstVisibleBand?.rIn ?? 64);
  const spiralOffset = (r: number): number =>
    twist * Math.log(Math.max(rRef * 0.5, r) / rRef);

  const nebulae: SpiralNebulaCloud[] = [];
  const pBand = bands[0];
  const pBandW = Math.max(0, pBand.rOut - pBand.rIn);
  const pBandVisible = pBandW > 1e-6;
  const pMargin = Math.min(4, pBandW * 0.25);

  const projectAnchorById = new Map<number, SpiralProjectAnchor>();
  const projectAnchors: SpiralProjectAnchor[] = pBandVisible
    ? projects.map((proj, idx) => {
        const baseAngle = Number.isFinite(proj.barycenterAngle)
          ? proj.barycenterAngle
          : normalizeAngle(
              -Math.PI * 0.5 + (idx / Math.max(1, projects.length)) * Math.PI * 2
            );
        const rad = clamp(
          pBand.r + (idx % 2 === 0 ? -1 : 1) * pBandW * 0.12,
          pBand.rIn + pMargin,
          pBand.rOut - pMargin
        );
        const th = baseAngle + spiralOffset(rad);
        const x = Math.cos(th) * rad;
        const z = Math.sin(th) * rad;
        nebulae.push({
          x,
          y: 0,
          z,
          r: (32 + Math.sqrt(Math.max(1, proj.count)) * 1.85) * spread,
          color: '#DFC088',
          alpha: 0.068
        });
        const anchor: SpiralProjectAnchor = {
          id: proj.id,
          name: proj.name,
          short: proj.short,
          x,
          z,
          r: rad,
          baseAngle,
          count: proj.count
        };
        projectAnchorById.set(proj.id, anchor);
        return anchor;
      })
    : [];

  const aBand = bands[1];
  const aBandW = Math.max(0, aBand.rOut - aBand.rIn);
  const aBandVisible = aBandW > 1e-6;
  const areaAnchors: SpiralAreaAnchor[] = aBandVisible
    ? domains.map((area) => {
        const th = area.midAngle + spiralOffset(aBand.r);
        const x = Math.cos(th) * aBand.r;
        const z = Math.sin(th) * aBand.r;
        nebulae.push({
          x,
          y: 0,
          z,
          r: Math.min(118, 56 + Math.sqrt(Math.max(1, area.count)) * 2.8) * spread,
          color: area.color,
          alpha: 0.075
        });
        return {
          id: area.id,
          code: area.code,
          name: area.name,
          short: area.short,
          color: area.color,
          x,
          z,
          r: aBand.r,
          midAngle: area.midAngle,
          count: area.count
        };
      })
    : [];

  const areaSubCounts = new Map<string, number>();
  const areaRing1Totals = new Int32Array(Math.max(1, domains.length));
  for (let i = 0; i < n; i++) {
    const note = notes[i];
    if (note.paraRing === 1 && note.domainIdx >= 0 && note.domainIdx < domains.length) {
      const subCount = Math.max(1, domains[note.domainIdx].subCount);
      const safeSub = ((note.subIdx % subCount) + subCount) % subCount;
      const key = `${note.domainIdx}:${safeSub}`;
      areaSubCounts.set(key, (areaSubCounts.get(key) ?? 0) + 1);
      areaRing1Totals[note.domainIdx] += 1;
    }
  }

  const areaSubCenters = new Map<
    string,
    { cr: number; baseTh: number; usableSpan: number; edgePad: number; area: CosmosDomain }
  >();
  if (aBandVisible) {
    for (const area of domains) {
      const span = area.endAngle - area.startAngle;
      const pad = Math.min(0.055, span * 0.09);
      const usableSpan = Math.max(0.08, span - pad * 2);
      const edgePad = Math.min(0.025, span * 0.04);
      const subCount = Math.max(1, area.subCount);
      for (let s = 0; s < subCount; s++) {
        const u = (s + 0.5) / subCount;
        const cr = aBand.rIn + (0.14 + 0.72 * Math.sqrt(u)) * aBandW;
        const aFrac = (s * GOLDEN_INV + area.id * 0.23) % 1;
        const baseTh = area.startAngle + pad + aFrac * usableSpan;
        areaSubCenters.set(`${area.id}:${s}`, { cr, baseTh, usableSpan, edgePad, area });
      }
    }
  }

  const inboxLinkedDomain = new Int32Array(n).fill(-1);
  for (let e = 0; e < links.length; e++) {
    const [a, b] = links[e];
    const na = notes[a];
    const nb = notes[b];
    if (!na || !nb) continue;
    if (na.paraRing === 3 && inboxLinkedDomain[a] < 0 && nb.domainIdx >= 0) {
      inboxLinkedDomain[a] = nb.domainIdx;
    }
    if (nb.paraRing === 3 && inboxLinkedDomain[b] < 0 && na.domainIdx >= 0) {
      inboxLinkedDomain[b] = na.domainIdx;
    }
  }

  const homeX = new Float32Array(n);
  const homeZ = new Float32Array(n);
  const posX = new Float32Array(n);
  const posY = new Float32Array(n);
  const posZ = new Float32Array(n);
  const rawThetas = new Float32Array(n);

  const archiveCount = Math.max(1, archives.length);

  for (let i = 0; i < n; i++) {
    const note = notes[i];
    const rng = createSeededRng(note.id * 2654435761 + 43);
    const [gx, gz] = boxMuller(rng);
    const ringIdx = clamp(note.paraRing, 0, 4);
    const band = bands[ringIdx];
    const bandW = Math.max(0, band.rOut - band.rIn);
    const margin = Math.min(4, bandW * 0.25);
    const loR = band.rIn + margin;
    const hiR = band.rOut - margin;

    let r = band.r;
    let rawTh = rng() * Math.PI * 2;

    if (ringIdx === 0) {
      const pa = note.projectId !== null ? projectAnchorById.get(note.projectId) : undefined;
      if (pa) {
        const isCore = note.celestialKind === 3;
        const isHub = isCore || note.inDeg + note.outDeg >= 6;
        const hubFactor = isCore ? 0.08 : isHub ? 0.38 : 0.92;
        const sigR =
          Math.min(bandW * 0.34, 14 + Math.sqrt(Math.max(1, pa.count)) * 1.15) *
          spread *
          hubFactor;
        const sigA = 0.22 * spread * hubFactor;
        r = reflectIntoRange(pa.r + gx * sigR, loR, hiR);
        rawTh = pa.baseAngle + gz * sigA;
      } else {
        r = reflectIntoRange(band.r + gx * bandW * 0.24 * spread, loR, hiR);
        rawTh = ((i * GOLDEN_INV) % 1) * Math.PI * 2 + gz * 0.18 * spread;
      }
    } else if (ringIdx === 1) {
      const area = note.domainIdx >= 0 ? domains[note.domainIdx] : undefined;
      if (area) {
        const subCount = Math.max(1, area.subCount);
        const safeSub = ((note.subIdx % subCount) + subCount) % subCount;
        const subKey = `${area.id}:${safeSub}`;
        const sc = areaSubCenters.get(subKey);
        if (sc) {
          const totalInArea = Math.max(1, areaRing1Totals[area.id]);
          const subShare = (areaSubCounts.get(subKey) ?? 1) / totalInArea;
          const isCore = note.celestialKind === 3;
          const isWiki = note.celestialKind === 1;
          const hubFactor = isCore ? 0.06 : isWiki ? 0.56 : 0.96;
          const maxSigR = Math.max(0, bandW * 0.36);
          const minSigR = Math.min(10, maxSigR);
          const sigR =
            clamp(Math.max(14, Math.sqrt(subShare) * bandW * 0.34), minSigR, maxSigR) *
            spread *
            hubFactor;
          const maxSigA = Math.max(0, sc.usableSpan * 0.32);
          const minSigA = Math.min(0.055, maxSigA);
          const sigA =
            clamp(Math.max(0.065, subShare * sc.usableSpan * 0.44), minSigA, maxSigA) *
            spread *
            hubFactor;
          r = reflectIntoRange(sc.cr + gx * sigR, loR, hiR);
          rawTh = reflectIntoRange(
            sc.baseTh + gz * sigA,
            area.startAngle + sc.edgePad,
            area.endAngle - sc.edgePad
          );
        }
      } else {
        r = reflectIntoRange(band.r + gx * bandW * 0.28 * spread, loR, hiR);
        rawTh = ((i * GOLDEN_INV) % 1) * Math.PI * 2 + gz * 0.2 * spread;
      }
    } else if (ringIdx === 2) {
      r = reflectIntoRange(band.rIn + (0.12 + 0.76 * rng()) * bandW, loR, hiR);
      const area = note.domainIdx >= 0 ? domains[note.domainIdx] : undefined;
      if (area) {
        const span = area.endAngle - area.startAngle;
        const edgePad = Math.min(0.02, span * 0.04);
        rawTh = reflectIntoRange(
          area.midAngle + gx * span * 0.32 * spread,
          area.startAngle + edgePad,
          area.endAngle - edgePad
        );
      } else {
        const subAngle = ((Math.max(0, note.subIdx) * GOLDEN_INV) % 1) * Math.PI * 2;
        rawTh = subAngle + gx * 0.22 * spread;
      }
    } else if (ringIdx === 3) {
      r = reflectIntoRange(band.r + gx * (bandW * 0.28) * spread, loR, hiR);
      const linkedDomIdx = note.domainIdx >= 0 ? note.domainIdx : inboxLinkedDomain[i];
      const linkedArea = linkedDomIdx >= 0 ? domains[linkedDomIdx] : undefined;
      if (linkedArea) {
        rawTh = linkedArea.midAngle + gz * 0.28;
      } else {
        rawTh = rng() * Math.PI * 2;
      }
    } else {
      const arcIdx =
        note.archiveId !== null && note.archiveId >= 0
          ? note.archiveId
          : Math.abs(note.subIdx) % archiveCount;
      const arcAngle = -Math.PI * 0.5 + (arcIdx / archiveCount) * Math.PI * 2;
      r = reflectIntoRange(band.rIn + (0.14 + 0.72 * Math.sqrt(rng())) * bandW, loR, hiR);
      rawTh = arcAngle + gx * 0.34 * spread;
    }

    const th = rawTh + spiralOffset(r);
    const x = Math.cos(th) * r;
    const z = Math.sin(th) * r;
    homeX[i] = x;
    homeZ[i] = z;
    posX[i] = x;
    posZ[i] = z;
    posY[i] = (rng() - 0.5) * 16 + (note.vitality - 0.5) * 14;
    rawThetas[i] = rawTh;
  }

  if (gravity > 0.01 && links.length > 0) {
    const fx = new Float32Array(n);
    const fz = new Float32Array(n);
    const ws = new Float32Array(n);
    const pull = 0.32 * gravity;

    for (let iter = 0; iter < 3; iter++) {
      fx.fill(0);
      fz.fill(0);
      ws.fill(0);
      for (let e = 0; e < links.length; e++) {
        const [a, b] = links[e];
        const na = notes[a];
        const nb = notes[b];
        if (!na || !nb) continue;
        const w = na.paraRing === nb.paraRing ? 1.0 : 0.16;
        fx[a] += posX[b] * w;
        fz[a] += posZ[b] * w;
        ws[a] += w;
        fx[b] += posX[a] * w;
        fz[b] += posZ[a] * w;
        ws[b] += w;
      }

      for (let i = 0; i < n; i++) {
        if (ws[i] > 0) {
          posX[i] = posX[i] * (1 - pull) + (fx[i] / ws[i]) * pull;
          posZ[i] = posZ[i] * (1 - pull) + (fz[i] / ws[i]) * pull;
        }
        posX[i] = posX[i] * 0.72 + homeX[i] * 0.28;
        posZ[i] = posZ[i] * 0.72 + homeZ[i] * 0.28;

        const band = bands[clamp(notes[i].paraRing, 0, 4)];
        const bandW = Math.max(0, band.rOut - band.rIn);
        const margin = Math.min(4, bandW * 0.25);
        const loR = band.rIn + margin;
        const hiR = band.rOut - margin;
        const curR = Math.hypot(posX[i], posZ[i]);
        if (curR < 1e-4) {
          posX[i] = homeX[i];
          posZ[i] = homeZ[i];
        } else if (curR < loR || curR > hiR) {
          const clampedR = clamp(curR, loR, hiR);
          const scale = clampedR / curR;
          posX[i] *= scale;
          posZ[i] *= scale;
        }
      }
    }
  }

  const orderBefore = new Array<SpiralOrderPoint>(n);
  const orderAfter = new Array<SpiralAfterPoint>(n);

  for (let i = 0; i < n; i++) {
    const ox = posX[i];
    const oy = posY[i];
    const oz = posZ[i];
    orderBefore[i] = { ox, oy, oz, theta: Math.atan2(oz, ox) };

    const note = notes[i];
    if (note.paraRing !== 3) {
      orderAfter[i] = { ax: ox, ay: oy, az: oz };
      continue;
    }

    const rngAfter = createSeededRng(note.id * 1103515245 + 91);
    const [gx, gz] = boxMuller(rngAfter);
    const targetRing = clamp(note.targetPara, 0, 4);
    const rawTargetBand = bands[targetRing];
    const tBand =
      rawTargetBand.rOut - rawTargetBand.rIn > 1e-6
        ? rawTargetBand
        : (firstVisibleBand ?? rawTargetBand);
    const tBandW = Math.max(0, tBand.rOut - tBand.rIn);
    const tMargin = Math.min(4, tBandW * 0.25);
    const tLo = tBand.rIn + tMargin;
    const tHi = tBand.rOut - tMargin;
    const tr = reflectIntoRange(tBand.r + gx * tBandW * 0.26 * spread, tLo, tHi);

    let targetRawTh = rawThetas[i];
    if (targetRing === 0 && projectAnchors.length > 0) {
      const targetProj = projectAnchors[note.id % projectAnchors.length];
      targetRawTh = targetProj.baseAngle + gz * 0.18;
    } else {
      const domIdx = note.domainIdx >= 0 ? note.domainIdx : inboxLinkedDomain[i];
      const dom = domIdx >= 0 ? domains[domIdx] : undefined;
      if (dom) {
        const span = dom.endAngle - dom.startAngle;
        const edgePad = Math.min(0.025, span * 0.04);
        targetRawTh = reflectIntoRange(
          dom.midAngle + gz * span * 0.26,
          dom.startAngle + edgePad,
          dom.endAngle - edgePad
        );
      }
    }
    const thAfter = targetRawTh + spiralOffset(tr);
    orderAfter[i] = {
      ax: Math.cos(thAfter) * tr,
      ay: oy,
      az: Math.sin(thAfter) * tr
    };
  }

  return {
    twist,
    rRef,
    orderBefore,
    orderAfter,
    projectAnchors,
    areaAnchors,
    nebulae
  };
}
