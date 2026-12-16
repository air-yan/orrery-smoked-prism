export type CosmosLanguage = 'zh' | 'en';

export type CosmosSlotId = 'project' | 'area' | 'wiki' | 'resource' | 'inbox' | 'archive';

export type CosmosRingId = 'project' | 'area' | 'resource' | 'inbox' | 'archive';

export type CosmosSourceMode = 'vault' | 'showcase';

export type CosmosViewMode = 'cosmos' | 'voyage';

export type CosmosLens = 'default' | 'vitality' | 'code';

export type CosmosPathologyFilter = 'all' | 'orphan' | 'broken' | 'duplicate' | 'missingDomain';

export type SectorNodeRole = 'moc' | 'wiki' | 'project' | 'note' | 'resource' | 'inbox';

export type PlanetSpecies =
  | 'solar'
  | 'gas_giant'
  | 'clockwork'
  | 'lush_gaia'
  | 'cratered_ice'
  | 'prism_crystal';

export type CosmosNoteKind = 0 | 1 | 2 | 3;

export const COSMOS_RING_ORDER: readonly CosmosRingId[] = [
  'project',
  'area',
  'resource',
  'inbox',
  'archive'
];

export const COSMOS_SLOT_ORDER: readonly CosmosSlotId[] = [
  'project',
  'area',
  'wiki',
  'resource',
  'inbox',
  'archive'
];

export const COSMOS_RING_INDEX: Record<CosmosRingId, number> = {
  project: 0,
  area: 1,
  resource: 2,
  inbox: 3,
  archive: 4
};

export const COSMOS_FLAGS = {
  ORPHAN: 1,
  BROKEN: 2,
  DUPLICATE: 4,
  MISSING_DOMAIN: 8
} as const;

export const COSMOS_MINERAL_PALETTE = [
  '#6EC7CE',
  '#D88A76',
  '#779FC9',
  '#7EB896',
  '#B8A0DC',
  '#DFC088',
  '#D6CCB8'
] as const;

export interface CosmosRingDisplayConfig {
  visible: boolean;
  label: string;
}

export interface CosmosOrbitSettings {
  folders: Record<CosmosSlotId, string[]>;
  autoDetectFallback: boolean;
  rings: Record<CosmosRingId, CosmosRingDisplayConfig>;
  showCosmosRibbon: boolean;
  defaultSource: CosmosSourceMode;
}

export interface CosmosGraphNodeInput {
  name: string;
  path: string;
  degree: number;
  kind?: string;
  mtime?: number;
  tags?: string[];
  color?: string;
}

export interface CosmosGraphLinkInput {
  source: string;
  target: string;
}

export interface CosmosGraphInput {
  nodes: CosmosGraphNodeInput[];
  links: CosmosGraphLinkInput[];
  directedLinks?: CosmosGraphLinkInput[];
  unresolvedLinks?: CosmosGraphLinkInput[];
}

export interface CosmosParaRing {
  id: number;
  ringKey: CosmosRingId;
  code: string;
  label: string;
  rIn: number;
  rOut: number;
  r: number;
  color: string;
  visible: boolean;
  isBuffer?: boolean;
}

export interface CosmosDomain {
  id: number;
  code: string;
  name: string;
  short: string;
  tagline: string;
  color: string;
  startAngle: number;
  endAngle: number;
  midAngle: number;
  tilt: number;
  count: number;
  subCount: number;
  subClusters: string[];
}

export interface CosmosProjectAreaLink {
  domainIdx: number;
  linkCount: number;
}

export interface CosmosProject {
  id: number;
  name: string;
  short: string;
  count: number;
  barycenterAngle: number;
  areaLinks: CosmosProjectAreaLink[];
  resourceLinkCount: number;
  isMultiDomain: boolean;
}

export interface CosmosArchiveCluster {
  id: number;
  name: string;
  short: string;
  count: number;
}

export interface CosmosNote {
  id: number;
  title: string;
  relPath: string;
  topFolder: string;
  domainIdx: number;
  projectId: number | null;
  archiveId: number | null;
  subIdx: number;
  flags: number;
  inDeg: number;
  outDeg: number;
  brokenOut: number;
  paraRing: number;
  targetPara: number;
  celestialKind: CosmosNoteKind;
  tags: string[];
  words: number;
  daysAgo: number;
  vitality: number;
  species: PlanetSpecies;
}

export interface CosmosBrokenPair {
  sourceId: number;
  targetName: string;
}

export interface CosmosDatasetSummary {
  totalNotes: number;
  totalLinks: number;
  orphanCount: number;
  brokenLinks: number;
  duplicateGroupCount: number;
  missingDomainCount: number;
  bufferCount: number;
  mocCoveragePct: number;
  vitalityPct: number;
  linkedPct: number;
}

export interface CosmosDataset {
  source: CosmosSourceMode;
  domains: CosmosDomain[];
  projects: CosmosProject[];
  archives: CosmosArchiveCluster[];
  paraRings: CosmosParaRing[];
  notes: CosmosNote[];
  links: Array<[number, number]>;
  distillBeams: Array<[number, number]>;
  brokenPairs: CosmosBrokenPair[];
  summary: CosmosDatasetSummary;
  matchedSlotCount: number;
  hasExplicitMapping: boolean;
}

export function classifyPlanetSpecies(note: {
  id: number;
  isCore?: boolean;
  celestialKind: CosmosNoteKind;
  inDeg: number;
  outDeg: number;
  words: number;
  paraRing: number;
  vitality: number;
}): PlanetSpecies {
  if (note.isCore || note.celestialKind === 3) return 'solar';
  if (note.celestialKind === 2) return 'prism_crystal';
  const deg = note.inDeg + note.outDeg;
  if (note.words >= 3200 || (deg >= 14 && note.id % 2 === 0)) {
    return 'gas_giant';
  }
  if (note.paraRing === 0) {
    return note.id % 3 === 0 ? 'gas_giant' : note.id % 3 === 1 ? 'clockwork' : 'lush_gaia';
  }
  if (note.vitality >= 0.58) {
    return note.id % 4 === 0 ? 'clockwork' : 'lush_gaia';
  }
  return 'cratered_ice';
}

export function computeNoteVitality(daysAgo: number, degree: number, isOrphan: boolean): number {
  let base: number;
  if (daysAgo <= 14) base = 0.96 - (daysAgo / 14) * 0.08;
  else if (daysAgo <= 45) base = 0.88 - ((daysAgo - 14) / 31) * 0.2;
  else if (daysAgo <= 120) base = 0.68 - ((daysAgo - 45) / 75) * 0.24;
  else base = Math.max(0.14, 0.44 - ((daysAgo - 120) / 300) * 0.28);
  if (isOrphan && daysAgo > 30) base *= 0.72;
  base += Math.min(0.18, degree * 0.025);
  return Math.max(0.12, Math.min(1.0, base));
}

export function hashCosmosString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
