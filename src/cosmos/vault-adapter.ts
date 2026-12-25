import { COSMOS_COPY } from './copy';
import { computeOrbitalRingBands, computeProjectBarycenters } from './layout';
import {
  buildExplicitFolderRules,
  getRingDisplayLabel,
  getVisibleRingFlags,
  hasAnyExplicitFolderMapping,
  matchExplicitFolderRule,
  normalizeCosmosOrbitSettings,
  type ExplicitFolderRule
} from './orbit-config';
import {
  COSMOS_FLAGS,
  COSMOS_MINERAL_PALETTE,
  COSMOS_RING_ORDER,
  classifyPlanetSpecies,
  computeNoteVitality,
  hashCosmosString,
  type CosmosArchiveCluster,
  type CosmosBrokenPair,
  type CosmosDataset,
  type CosmosDomain,
  type CosmosGraphInput,
  type CosmosLanguage,
  type CosmosNote,
  type CosmosNoteKind,
  type CosmosOrbitSettings,
  type CosmosParaRing,
  type CosmosProject,
  type CosmosProjectAreaLink,
  type CosmosSlotId
} from './types';

const PARA_RING_CODES = [
  'P · PROJECT',
  'A · AREA',
  'R · RESOURCE',
  'I · INBOX',
  'ARC · ARCHIVE'
] as const;
const PARA_RING_COLORS = ['#DFC088', '#6EC7CE', '#779FC9', '#DFB26A', '#6E8199'] as const;
const DOMAIN_TILTS = [0.06, -0.04, 0.08, -0.05, 0.05, -0.06, 0.04] as const;

const PARA_ROOT_RE =
  /^(?:0?[0-4][.\-_\s]*)?(inbox|收件箱|灵感|闪念|projects?|项目|areas?|领域|resources?|资源|资料|素材|archives?|归档)$/i;
const WIKI_ROOT_RE = /^(?:[0-9]+[.\-_\s]*)?(wiki|evergreen|knowledge|知识库|常青笔记)$/i;

const HEURISTIC_ARCHIVE_RE = /(^|\/)(0?4[.\-_\s]*(archives?|归档)|archives?|归档)(\/|$)/i;
const HEURISTIC_INBOX_RE =
  /(^|\/)(0?0[.\-_\s]*(inbox|收件箱|灵感|闪念)|inbox|_?fleeting[\s_-]*notes?|daily[\s_-]*notes?|daily|journal|temp|drafts|收件箱|灵感|闪念|未分类)(\/|$)/i;
const HEURISTIC_PROJECT_RE = /(^|\/)(0?1[.\-_\s]*(projects?|项目)|projects?|项目)(\/|$)/i;
const HEURISTIC_AREA_RE = /(^|\/)(0?2[.\-_\s]*(areas?|领域)|areas?|领域)(\/|$)/i;
const HEURISTIC_RESOURCE_RE =
  /(^|\/)(0?3[.\-_\s]*(resources?|资源|资料|素材)|resources?|clippings?|sources?|references?|literature|deep[\s_-]*research|reports|资源|资料|素材)(\/|$)/i;
const HEURISTIC_RESOURCE_WIKI_RE =
  /(^|\/)(.*wiki.*|concepts?|evergreen|02-knowledge|knowledge|知识库|常青笔记)(\/|$)/i;
const HEURISTIC_WIKI_RE =
  /(^|\/)(?:[0-9]+[.\-_\s]*)?(wiki|concepts?|evergreen|knowledge|知识库|知识|概念|常青笔记)(\/|$)/i;

interface ClassifiedNote {
  paraRing: number;
  targetPara: number;
  kind: CosmosNoteKind;
  missingDomain: boolean;
  matchedSlot: CosmosSlotId | null;
  matchedRule: ExplicitFolderRule | null;
}

interface FolderCandidates {
  domain: string;
  sub: string;
  deeperDomain: string | null;
  deeperSub: string | null;
}

export function buildParaRings(
  language: CosmosLanguage,
  ringCounts: readonly number[] = [1, 1, 1, 1, 1],
  orbitSettings?: CosmosOrbitSettings
): CosmosParaRing[] {
  const normalized = orbitSettings ? normalizeCosmosOrbitSettings(orbitSettings) : null;
  const visibleFlags = normalized
    ? getVisibleRingFlags(normalized)
    : ([true, true, true, true, true] as const);
  const defaultNames = COSMOS_COPY[language].paraRingNames;
  const bands = computeOrbitalRingBands(ringCounts, 64, 550, visibleFlags);
  return bands.map((band, id) => {
    const ringKey = COSMOS_RING_ORDER[id];
    const label = normalized
      ? getRingDisplayLabel(normalized, ringKey, defaultNames[id])
      : defaultNames[id];
    return {
      id,
      ringKey,
      code: PARA_RING_CODES[id],
      label,
      rIn: band.rIn,
      rOut: band.rOut,
      r: band.r,
      color: PARA_RING_COLORS[id],
      visible: visibleFlags[id],
      isBuffer: id === 3
    };
  });
}

function normalizePosix(value: string): string {
  return value.replace(/\\/g, '/').trim().replace(/^\.\/+/, '').replace(/^\/+/, '');
}

function normalizeFolderKey(raw: string): string {
  return raw
    .replace(/^[0-9]+[-._\s]+/, '')
    .trim()
    .toLowerCase();
}

function classifyExplicitSlot(slot: CosmosSlotId, isMoc: boolean): Omit<ClassifiedNote, 'matchedRule'> {
  switch (slot) {
    case 'project':
      return { paraRing: 0, targetPara: 0, kind: isMoc ? 3 : 0, missingDomain: false, matchedSlot: 'project' };
    case 'area':
      return { paraRing: 1, targetPara: 1, kind: isMoc ? 3 : 0, missingDomain: false, matchedSlot: 'area' };
    case 'wiki':
      return { paraRing: 1, targetPara: 1, kind: isMoc ? 3 : 1, missingDomain: false, matchedSlot: 'wiki' };
    case 'resource':
      return { paraRing: 2, targetPara: 2, kind: isMoc ? 3 : 2, missingDomain: false, matchedSlot: 'resource' };
    case 'inbox':
      return { paraRing: 3, targetPara: 1, kind: 0, missingDomain: true, matchedSlot: 'inbox' };
    case 'archive':
      return { paraRing: 4, targetPara: 4, kind: isMoc ? 3 : 0, missingDomain: false, matchedSlot: 'archive' };
  }
}

function classifyNoteOrbit(
  relPath: string,
  title: string,
  explicitRules: readonly ExplicitFolderRule[],
  autoDetectFallback: boolean
): ClassifiedNote {
  const lower = relPath.toLowerCase();
  const baseLower = title.replace(/\.md$/i, '').toLowerCase().trim();
  const isMoc =
    /^(moc|index|readme|home|contents|00[-_ ]|总览|目录)/i.test(baseLower) ||
    lower.endsWith('/moc.md');

  const rule = matchExplicitFolderRule(relPath, explicitRules);
  if (rule) {
    return {
      ...classifyExplicitSlot(rule.slot, isMoc),
      matchedRule: rule
    };
  }

  const parts = relPath.split('/').filter(Boolean);
  const dirs = parts.slice(0, -1);

  if (autoDetectFallback) {
    const dirLower = dirs.join('/').toLowerCase();
    if (dirLower) {
      if (HEURISTIC_ARCHIVE_RE.test(dirLower)) {
        return {
          paraRing: 4,
          targetPara: 4,
          kind: isMoc ? 3 : 0,
          missingDomain: false,
          matchedSlot: 'archive',
          matchedRule: null
        };
      }
      if (HEURISTIC_INBOX_RE.test(dirLower)) {
        return {
          paraRing: 3,
          targetPara: 1,
          kind: 0,
          missingDomain: true,
          matchedSlot: 'inbox',
          matchedRule: null
        };
      }
      if (HEURISTIC_PROJECT_RE.test(dirLower)) {
        return {
          paraRing: 0,
          targetPara: 0,
          kind: isMoc ? 3 : 0,
          missingDomain: false,
          matchedSlot: 'project',
          matchedRule: null
        };
      }
      if (HEURISTIC_AREA_RE.test(dirLower)) {
        return {
          paraRing: 1,
          targetPara: 1,
          kind: isMoc ? 3 : 0,
          missingDomain: false,
          matchedSlot: 'area',
          matchedRule: null
        };
      }
      if (HEURISTIC_RESOURCE_RE.test(dirLower)) {
        const isWikiSub = HEURISTIC_RESOURCE_WIKI_RE.test(dirLower);
        return {
          paraRing: isWikiSub ? 1 : 2,
          targetPara: isWikiSub ? 1 : 2,
          kind: isMoc ? 3 : isWikiSub ? 1 : 2,
          missingDomain: false,
          matchedSlot: isWikiSub ? 'wiki' : 'resource',
          matchedRule: null
        };
      }
      if (HEURISTIC_WIKI_RE.test(dirLower)) {
        return {
          paraRing: 1,
          targetPara: 1,
          kind: isMoc ? 3 : 1,
          missingDomain: false,
          matchedSlot: 'wiki',
          matchedRule: null
        };
      }
    }
  }

  if (parts.length <= 1) {
    return {
      paraRing: 3,
      targetPara: isMoc ? 0 : 1,
      kind: isMoc ? 3 : 0,
      missingDomain: true,
      matchedSlot: null,
      matchedRule: null
    };
  }
  return {
    paraRing: 1,
    targetPara: 1,
    kind: isMoc ? 3 : 0,
    missingDomain: false,
    matchedSlot: null,
    matchedRule: null
  };
}

function extractFolderCandidates(
  relPath: string,
  tags: string[] | undefined,
  matchedRule: ExplicitFolderRule | null,
  autoDetectFallback: boolean
): FolderCandidates {
  const parts = relPath.split('/').filter(Boolean);
  const dirs = parts.slice(0, -1);

  if (matchedRule) {
    const prefixParts = matchedRule.prefix.split('/').filter(Boolean);
    const remaining = dirs.slice(prefixParts.length);
    if (remaining.length >= 2) {
      return {
        domain: remaining[0],
        sub: remaining[1],
        deeperDomain: remaining[1],
        deeperSub: remaining[2] ?? remaining[1]
      };
    }
    if (remaining.length === 1) {
      return {
        domain: remaining[0],
        sub: remaining[0],
        deeperDomain: null,
        deeperSub: null
      };
    }
    const baseFolder = prefixParts[prefixParts.length - 1] ?? '__root__';
    return {
      domain: baseFolder,
      sub: baseFolder,
      deeperDomain: null,
      deeperSub: null
    };
  }

  let effectiveDirs = dirs;
  if (autoDetectFallback) {
    if (effectiveDirs.length > 0 && PARA_ROOT_RE.test(effectiveDirs[0])) {
      effectiveDirs = effectiveDirs.slice(1);
    }
    if (effectiveDirs.length >= 2 && WIKI_ROOT_RE.test(effectiveDirs[0])) {
      effectiveDirs = effectiveDirs.slice(1);
    }
  }

  if (effectiveDirs.length >= 2) {
    return {
      domain: effectiveDirs[0],
      sub: effectiveDirs[1],
      deeperDomain: effectiveDirs[1],
      deeperSub: effectiveDirs[2] ?? effectiveDirs[1]
    };
  }
  if (effectiveDirs.length === 1) {
    return {
      domain: effectiveDirs[0],
      sub: effectiveDirs[0],
      deeperDomain: null,
      deeperSub: null
    };
  }
  if (tags && tags.length > 0) {
    const cleanTag = tags[0].replace(/^#/, '').split('/')[0];
    if (cleanTag) {
      return { domain: cleanTag, sub: cleanTag, deeperDomain: null, deeperSub: null };
    }
  }
  if (dirs.length === 1) {
    return { domain: dirs[0], sub: dirs[0], deeperDomain: null, deeperSub: null };
  }
  return { domain: '__root__', sub: '__root__', deeperDomain: null, deeperSub: null };
}

function formatShortName(raw: string, fallback: string): string {
  const clean =
    raw === '__root__' ? fallback : raw.replace(/^[0-9]+[-._\s]+/, '').trim() || raw;
  return clean.length > 12 ? `${clean.slice(0, 11)}…` : clean;
}

function sortEntriesByCount(entries: Iterable<[string, number]>): Array<[string, number]> {
  return [...entries].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

function createEmptyDataset(
  language: CosmosLanguage,
  settings: CosmosOrbitSettings,
  matchedSlotCount: number,
  hasExplicitMapping: boolean
): CosmosDataset {
  return {
    source: 'vault',
    domains: [],
    projects: [],
    archives: [],
    paraRings: buildParaRings(language, [1, 1, 1, 1, 1], settings),
    notes: [],
    links: [],
    distillBeams: [],
    brokenPairs: [],
    summary: {
      totalNotes: 0,
      totalLinks: 0,
      orphanCount: 0,
      brokenLinks: 0,
      duplicateGroupCount: 0,
      missingDomainCount: 0,
      bufferCount: 0,
      mocCoveragePct: 0,
      vitalityPct: 0,
      linkedPct: 0
    },
    matchedSlotCount,
    hasExplicitMapping
  };
}

export function buildCosmosDatasetFromNoteGraph(
  graph: CosmosGraphInput | null,
  nowMs: number,
  language: CosmosLanguage,
  orbitSettings?: CosmosOrbitSettings
): CosmosDataset {
  const settings = normalizeCosmosOrbitSettings(orbitSettings);
  const explicitRules = buildExplicitFolderRules(settings);
  const hasExplicitMapping = hasAnyExplicitFolderMapping(settings);
  const visibleFlags = getVisibleRingFlags(settings);

  const rawNotes = (graph?.nodes ?? []).filter((n) => !n.kind || n.kind === 'note');
  if (rawNotes.length === 0) {
    return createEmptyDataset(language, settings, 0, hasExplicitMapping);
  }

  const matchedSlots = new Set<CosmosSlotId>();
  const classifiedAll = rawNotes.map((node) => {
    const relPath = normalizePosix(node.path);
    const orbit = classifyNoteOrbit(relPath, node.name, explicitRules, settings.autoDetectFallback);
    if (orbit.matchedSlot) {
      matchedSlots.add(orbit.matchedSlot);
    }
    const folders = extractFolderCandidates(
      relPath,
      node.tags,
      orbit.matchedRule,
      settings.autoDetectFallback
    );
    return { node, relPath, ...orbit, ...folders };
  });

  const classified = classifiedAll.filter((entry) => visibleFlags[entry.paraRing]);
  if (classified.length === 0) {
    return createEmptyDataset(language, settings, matchedSlots.size, hasExplicitMapping);
  }

  const isZh = language === 'zh';
  const rootFallback = isZh ? '根目录星簇' : 'Root cluster';
  const otherDomainLabel = isZh ? '其他领域' : 'Other areas';
  const otherProjectLabel = isZh ? '其他活跃项目' : 'Other projects';
  const otherArchiveLabel = isZh ? '其他历史归档' : 'Other archives';

  const ring1Indices: number[] = [];
  const ring2Indices: number[] = [];
  const ring0Indices: number[] = [];
  const ring4Indices: number[] = [];

  for (let i = 0; i < classified.length; i++) {
    const r = classified[i].paraRing;
    if (r === 1) ring1Indices.push(i);
    else if (r === 2) ring2Indices.push(i);
    else if (r === 0) ring0Indices.push(i);
    else if (r === 4) ring4Indices.push(i);
  }

  let domainSourceRing: 1 | 2 | 0 | -1 = 1;
  let domainPoolIndices: number[] = ring1Indices;
  if (domainPoolIndices.length === 0) {
    if (ring2Indices.length > 0) {
      domainPoolIndices = ring2Indices;
      domainSourceRing = 2;
    } else if (ring0Indices.length > 0) {
      domainPoolIndices = ring0Indices;
      domainSourceRing = 0;
    } else {
      domainPoolIndices = classified.map((_, idx) => idx);
      domainSourceRing = -1;
    }
  }

  const poolTopCounts = new Map<string, number>();
  for (const idx of domainPoolIndices) {
    const d = classified[idx].domain;
    poolTopCounts.set(d, (poolTopCounts.get(d) ?? 0) + 1);
  }
  const sortedPoolTop = sortEntriesByCount(poolTopCounts.entries());
  let unwrapDomain: string | null = null;
  if (sortedPoolTop.length > 0 && sortedPoolTop[0][1] / domainPoolIndices.length >= 0.8) {
    const dominant = sortedPoolTop[0][0];
    const deeperSet = new Set<string>();
    for (const idx of domainPoolIndices) {
      const item = classified[idx];
      if (item.domain === dominant && item.deeperDomain) deeperSet.add(item.deeperDomain);
    }
    if (deeperSet.size >= 2) unwrapDomain = dominant;
  }

  const effectiveDomainFor = (idx: number): { domain: string; sub: string } => {
    const item = classified[idx];
    if (unwrapDomain && item.domain === unwrapDomain) {
      return { domain: item.deeperDomain ?? item.domain, sub: item.deeperSub ?? item.sub };
    }
    return { domain: item.domain, sub: item.sub };
  };

  const domainPoolFreq = new Map<string, number>();
  for (const idx of domainPoolIndices) {
    const eff = effectiveDomainFor(idx);
    domainPoolFreq.set(eff.domain, (domainPoolFreq.get(eff.domain) ?? 0) + 1);
  }

  const sortedDomains = sortEntriesByCount(domainPoolFreq.entries());
  const maxDomains = 7;
  const selectedDomainKeys =
    sortedDomains.length <= maxDomains
      ? sortedDomains.map(([k]) => k)
      : [...sortedDomains.slice(0, maxDomains - 1).map(([k]) => k), '__other__'];

  const domainIndexByKey = new Map<string, number>();
  const domainIndexByNorm = new Map<string, number>();
  selectedDomainKeys.forEach((k, idx) => {
    domainIndexByKey.set(k, idx);
    if (k !== '__other__' && k !== '__root__') {
      domainIndexByNorm.set(normalizeFolderKey(k), idx);
    }
  });
  const otherDomainIdx = domainIndexByKey.get('__other__') ?? -1;

  const projectFreq = new Map<string, number>();
  for (const idx of ring0Indices) {
    const key = classified[idx].domain;
    projectFreq.set(key, (projectFreq.get(key) ?? 0) + 1);
  }
  const sortedProjects = sortEntriesByCount(projectFreq.entries());
  const selectedProjectKeys =
    sortedProjects.length <= 8
      ? sortedProjects.map(([k]) => k)
      : [...sortedProjects.slice(0, 8).map(([k]) => k), '__other_projects__'];
  const projectIndexByKey = new Map<string, number>();
  selectedProjectKeys.forEach((k, idx) => projectIndexByKey.set(k, idx));
  const otherProjectIdx = projectIndexByKey.get('__other_projects__') ?? -1;

  const archiveFreq = new Map<string, number>();
  for (const idx of ring4Indices) {
    const key = classified[idx].domain;
    archiveFreq.set(key, (archiveFreq.get(key) ?? 0) + 1);
  }
  const sortedArchives = sortEntriesByCount(archiveFreq.entries());
  const selectedArchiveKeys =
    sortedArchives.length <= 8
      ? sortedArchives.map(([k]) => k)
      : [...sortedArchives.slice(0, 8).map(([k]) => k), '__other_archives__'];
  const archiveIndexByKey = new Map<string, number>();
  selectedArchiveKeys.forEach((k, idx) => archiveIndexByKey.set(k, idx));
  const otherArchiveIdx = archiveIndexByKey.get('__other_archives__') ?? -1;

  const idByPath = new Map<string, number>();
  const basenameCounts = new Map<string, number>();
  classified.forEach((entry, idx) => {
    idByPath.set(entry.relPath, idx);
    idByPath.set(entry.node.path, idx);
    const base = entry.node.name.trim().toLowerCase();
    basenameCounts.set(base, (basenameCounts.get(base) ?? 0) + 1);
  });

  const rawLinks =
    graph?.directedLinks && graph.directedLinks.length > 0
      ? graph.directedLinks
      : (graph?.links ?? []);
  const inDeg = new Int32Array(classified.length);
  const outDeg = new Int32Array(classified.length);
  const adj: number[][] = Array.from({ length: classified.length }, () => []);
  const links: Array<[number, number]> = [];
  const edgeDedup = new Set<string>();

  for (const link of rawLinks) {
    const s = idByPath.get(normalizePosix(link.source)) ?? idByPath.get(link.source);
    const t = idByPath.get(normalizePosix(link.target)) ?? idByPath.get(link.target);
    if (s === undefined || t === undefined || s === t) continue;
    const key = `${s}:${t}`;
    if (edgeDedup.has(key)) continue;
    edgeDedup.add(key);
    links.push([s, t]);
    outDeg[s] += 1;
    inDeg[t] += 1;
    adj[s].push(t);
    adj[t].push(s);
  }

  const brokenOut = new Int32Array(classified.length);
  const brokenPairs: CosmosBrokenPair[] = [];
  let totalBroken = 0;
  for (const uLink of graph?.unresolvedLinks ?? []) {
    const s = idByPath.get(normalizePosix(uLink.source)) ?? idByPath.get(uLink.source);
    if (s === undefined) continue;
    brokenOut[s] += 1;
    totalBroken += 1;
    if (brokenPairs.length < 240) {
      brokenPairs.push({ sourceId: s, targetName: uLink.target });
    }
  }

  const noteDomainIdx = new Int32Array(classified.length).fill(-1);
  const noteSubIdx = new Int32Array(classified.length);
  const noteProjectId: Array<number | null> = new Array<number | null>(classified.length).fill(null);
  const noteArchiveId: Array<number | null> = new Array<number | null>(classified.length).fill(null);

  const domainSubIndexMaps = selectedDomainKeys.map(() => new Map<string, number>());
  const domainCounts = selectedDomainKeys.map(() => 0);
  const projectCounts = selectedProjectKeys.map(() => 0);
  const archiveCounts = selectedArchiveKeys.map(() => 0);

  const domainPoolSet = new Set<number>(domainPoolIndices);
  for (const idx of domainPoolIndices) {
    const eff = effectiveDomainFor(idx);
    const exactDom = domainIndexByKey.get(eff.domain);
    const domIdx = exactDom !== undefined ? exactDom : otherDomainIdx >= 0 ? otherDomainIdx : 0;
    noteDomainIdx[idx] = domIdx;
    domainCounts[domIdx] += 1;

    const subRaw =
      exactDom === undefined && otherDomainIdx >= 0
        ? eff.domain === eff.sub
          ? eff.domain
          : `${eff.domain}/${eff.sub}`
        : eff.sub;
    const subLabel = subRaw === '__root__' ? rootFallback : subRaw;
    const subMap = domainSubIndexMaps[domIdx];
    let subId = subMap.get(subLabel);
    if (subId === undefined) {
      subId = subMap.size;
      subMap.set(subLabel, subId);
    }
    noteSubIdx[idx] = subId;
  }

  for (const idx of ring0Indices) {
    const key = classified[idx].domain;
    const pId = projectIndexByKey.get(key) ?? (otherProjectIdx >= 0 ? otherProjectIdx : 0);
    noteProjectId[idx] = pId;
    projectCounts[pId] += 1;
    if (!domainPoolSet.has(idx)) {
      noteSubIdx[idx] = hashCosmosString(classified[idx].sub) % 16;
    }
  }

  for (const idx of ring4Indices) {
    const key = classified[idx].domain;
    const aId = archiveIndexByKey.get(key) ?? (otherArchiveIdx >= 0 ? otherArchiveIdx : 0);
    noteArchiveId[idx] = aId;
    archiveCounts[aId] += 1;
    if (!domainPoolSet.has(idx)) {
      noteSubIdx[idx] = hashCosmosString(classified[idx].sub) % 16;
    }
  }

  const resourceSubMap = new Map<string, number>();
  for (const idx of ring2Indices) {
    if (domainPoolSet.has(idx)) continue;
    let bestArea = -1;
    if (selectedDomainKeys.length > 0) {
      const counts = new Map<number, number>();
      for (const nb of adj[idx]) {
        if (classified[nb].paraRing === 1 && noteDomainIdx[nb] >= 0) {
          counts.set(noteDomainIdx[nb], (counts.get(noteDomainIdx[nb]) ?? 0) + 1);
        }
      }
      let bestCount = 0;
      for (const [aIdx, c] of counts.entries()) {
        if (c > bestCount || (c === bestCount && (bestArea < 0 || aIdx < bestArea))) {
          bestCount = c;
          bestArea = aIdx;
        }
      }
      if (bestArea < 0) {
        const byName = domainIndexByNorm.get(normalizeFolderKey(classified[idx].domain));
        if (byName !== undefined) bestArea = byName;
      }
    }
    noteDomainIdx[idx] = bestArea;
    const rKey = classified[idx].domain;
    let rSub = resourceSubMap.get(rKey);
    if (rSub === undefined) {
      rSub = resourceSubMap.size;
      resourceSubMap.set(rKey, rSub);
    }
    noteSubIdx[idx] = rSub;
  }

  const projectAreaMatrix = selectedProjectKeys.map(
    () => new Int32Array(selectedDomainKeys.length)
  );
  const projectResourceCounts = new Int32Array(selectedProjectKeys.length);
  const ring0DirectArea = new Int32Array(classified.length).fill(-1);

  for (const idx of ring0Indices) {
    const pId = noteProjectId[idx];
    if (pId === null) continue;
    const perNoteAreas = new Map<number, number>();
    for (const nb of adj[idx]) {
      const nbRing = classified[nb].paraRing;
      const nbDom = noteDomainIdx[nb];
      if (nbRing === 1 && nbDom >= 0) {
        projectAreaMatrix[pId][nbDom] += 1;
        perNoteAreas.set(nbDom, (perNoteAreas.get(nbDom) ?? 0) + 1);
      } else if (nbRing === 2) {
        projectResourceCounts[pId] += 1;
        if (nbDom >= 0) {
          projectAreaMatrix[pId][nbDom] += 1;
          perNoteAreas.set(nbDom, (perNoteAreas.get(nbDom) ?? 0) + 1);
        }
      }
    }
    let bestArea = -1;
    let bestCount = 0;
    for (const [aIdx, c] of perNoteAreas.entries()) {
      if (c > bestCount || (c === bestCount && (bestArea < 0 || aIdx < bestArea))) {
        bestCount = c;
        bestArea = aIdx;
      }
    }
    ring0DirectArea[idx] = bestArea;
  }

  const projects: CosmosProject[] = selectedProjectKeys.map((key, id) => {
    const areaLinks: CosmosProjectAreaLink[] = [];
    const row = projectAreaMatrix[id];
    for (let d = 0; d < row.length; d++) {
      if (row[d] > 0) areaLinks.push({ domainIdx: d, linkCount: row[d] });
    }
    areaLinks.sort((a, b) => b.linkCount - a.linkCount || a.domainIdx - b.domainIdx);
    const displayName =
      key === '__other_projects__'
        ? otherProjectLabel
        : key === '__root__'
          ? rootFallback
          : key;
    return {
      id,
      name: displayName,
      short: formatShortName(displayName, rootFallback),
      count: projectCounts[id],
      barycenterAngle: -Math.PI * 0.5,
      areaLinks,
      resourceLinkCount: projectResourceCounts[id],
      isMultiDomain: areaLinks.length >= 2
    };
  });

  for (const idx of ring0Indices) {
    if (domainPoolSet.has(idx)) continue;
    const pId = noteProjectId[idx];
    const directArea = ring0DirectArea[idx];
    if (directArea >= 0) {
      noteDomainIdx[idx] = directArea;
    } else if (pId !== null && projects[pId]?.areaLinks.length > 0) {
      noteDomainIdx[idx] = projects[pId].areaLinks[0].domainIdx;
    } else {
      noteDomainIdx[idx] = -1;
    }
  }

  for (let idx = 0; idx < classified.length; idx++) {
    if (classified[idx].paraRing !== 3 || domainPoolSet.has(idx)) continue;
    let bestArea = -1;
    let bestScore = 0;
    const counts = new Map<number, number>();
    for (const nb of adj[idx]) {
      const nbDom = noteDomainIdx[nb];
      if (nbDom >= 0) {
        const w = classified[nb].paraRing === 1 ? 2 : 1;
        counts.set(nbDom, (counts.get(nbDom) ?? 0) + w);
      }
    }
    for (const [aIdx, score] of counts.entries()) {
      if (score > bestScore || (score === bestScore && (bestArea < 0 || aIdx < bestArea))) {
        bestScore = score;
        bestArea = aIdx;
      }
    }
    noteDomainIdx[idx] = bestArea;
  }

  const domainTotalNotes = Math.max(
    1,
    domainCounts.reduce((acc, c) => acc + c, 0)
  );
  const minSpan = Math.min(0.45, ((Math.PI * 2) / Math.max(1, selectedDomainKeys.length)) * 0.55);
  const rawWeights = domainCounts.map((c) =>
    Math.max(minSpan, (c / domainTotalNotes) * Math.PI * 2)
  );
  const weightSum = rawWeights.reduce((acc, v) => acc + v, 0);
  const angleScale = (Math.PI * 2) / Math.max(0.001, weightSum);

  let cursor = -Math.PI * 0.5;
  const domains: CosmosDomain[] = selectedDomainKeys.map((key, id) => {
    const span = rawWeights[id] * angleScale;
    const startAngle = cursor;
    const endAngle = cursor + span;
    cursor = endAngle;
    const displayName =
      key === '__other__' ? otherDomainLabel : key === '__root__' ? rootFallback : key;
    const subNames = [...domainSubIndexMaps[id].keys()];
    return {
      id,
      code: `AR-${String(id + 1).padStart(2, '0')}`,
      name: displayName,
      short: formatShortName(displayName, rootFallback),
      tagline: isZh
        ? `${domainCounts[id].toLocaleString()} 篇长期笔记汇聚于此知识大陆`
        : `${domainCounts[id].toLocaleString()} evergreen notes anchored in this area`,
      color: COSMOS_MINERAL_PALETTE[id % COSMOS_MINERAL_PALETTE.length],
      startAngle,
      endAngle,
      midAngle: (startAngle + endAngle) * 0.5,
      tilt: DOMAIN_TILTS[id % DOMAIN_TILTS.length],
      count: domainCounts[id],
      subCount: Math.max(1, subNames.length),
      subClusters: subNames
    };
  });

  const projectAngles = computeProjectBarycenters(projects, domains);
  projects.forEach((proj, idx) => {
    proj.barycenterAngle = projectAngles[idx] ?? -Math.PI * 0.5;
  });

  const archives: CosmosArchiveCluster[] = selectedArchiveKeys.map((key, id) => {
    const displayName =
      key === '__other_archives__'
        ? otherArchiveLabel
        : key === '__root__'
          ? rootFallback
          : key;
    return {
      id,
      name: displayName,
      short: formatShortName(displayName, rootFallback),
      count: archiveCounts[id]
    };
  });

  const ringCounts = [0, 0, 0, 0, 0];
  let orphanCount = 0;
  let missingDomainCount = 0;
  let bufferCount = 0;
  let mocCount = 0;
  let vitalitySum = 0;
  let vitalityCount = 0;

  const notes: CosmosNote[] = classified.map((entry, idx) => {
    const base = entry.node.name.trim().toLowerCase();
    const isDuplicate = (basenameCounts.get(base) ?? 0) > 1;
    const deg = rawLinks.length > 0 ? inDeg[idx] + outDeg[idx] : entry.node.degree || 0;
    const isOrphan = deg === 0;
    const hasBroken = brokenOut[idx] > 0;
    const { paraRing, targetPara, kind, missingDomain } = entry;

    ringCounts[paraRing] += 1;

    let flags = 0;
    if (isOrphan) {
      flags |= COSMOS_FLAGS.ORPHAN;
      orphanCount += 1;
    }
    if (hasBroken) flags |= COSMOS_FLAGS.BROKEN;
    if (isDuplicate) flags |= COSMOS_FLAGS.DUPLICATE;
    if (missingDomain) {
      flags |= COSMOS_FLAGS.MISSING_DOMAIN;
      missingDomainCount += 1;
    }
    if (paraRing === 3) bufferCount += 1;
    if (kind === 3 || deg >= 5) mocCount += 1;

    const mtimeMs = entry.node.mtime ?? nowMs - 45 * 86_400_000;
    const daysAgo = Math.max(0, Math.round((nowMs - mtimeMs) / 86_400_000));
    const vitality = computeNoteVitality(daysAgo, deg, isOrphan);
    if (paraRing !== 4) {
      vitalitySum += vitality;
      vitalityCount += 1;
    }

    const pseudoWords = 240 + (hashCosmosString(entry.relPath) % 1600) + deg * 180;
    const topFolder = entry.relPath.includes('/') ? entry.relPath.split('/')[0] : rootFallback;
    const species = classifyPlanetSpecies({
      id: idx,
      isCore: kind === 3,
      celestialKind: kind,
      inDeg: inDeg[idx],
      outDeg: outDeg[idx],
      words: pseudoWords,
      paraRing,
      vitality
    });

    return {
      id: idx,
      title: entry.node.name.replace(/\.md$/i, ''),
      relPath: entry.relPath,
      topFolder,
      domainIdx: domainSourceRing === -1 && noteDomainIdx[idx] < 0 ? 0 : noteDomainIdx[idx],
      projectId: noteProjectId[idx],
      archiveId: noteArchiveId[idx],
      subIdx: noteSubIdx[idx],
      flags,
      inDeg: inDeg[idx],
      outDeg: outDeg[idx],
      brokenOut: brokenOut[idx],
      paraRing,
      targetPara,
      celestialKind: kind,
      tags: entry.node.tags ?? [],
      words: pseudoWords,
      daysAgo,
      vitality,
      species
    };
  });

  const paraRings = buildParaRings(language, ringCounts, settings);

  const distillBeams: Array<[number, number]> = [];
  const beamsPerDomain = new Int32Array(Math.max(1, domains.length));
  const maxBeamsPerDomain = Math.max(4, Math.ceil(36 / Math.max(1, domains.length)));
  for (const [s, t] of links) {
    if (distillBeams.length >= 42) break;
    const ns = notes[s];
    const nt = notes[t];
    const bucket = ns.domainIdx >= 0 ? ns.domainIdx : nt.domainIdx >= 0 ? nt.domainIdx : 0;
    if (
      ns.paraRing > nt.paraRing &&
      nt.paraRing <= 1 &&
      beamsPerDomain[bucket] < maxBeamsPerDomain
    ) {
      beamsPerDomain[bucket] += 1;
      distillBeams.push([s, t]);
    }
  }

  let duplicateGroupCount = 0;
  for (const c of basenameCounts.values()) {
    if (c > 1) duplicateGroupCount += 1;
  }

  const totalCount = Math.max(1, notes.length);
  const linkedPct =
    notes.length > 0 ? Math.round(((notes.length - orphanCount) / notes.length) * 100) : 0;

  return {
    source: 'vault',
    domains,
    projects,
    archives,
    paraRings,
    notes,
    links,
    distillBeams,
    brokenPairs,
    summary: {
      totalNotes: notes.length,
      totalLinks: links.length,
      orphanCount,
      brokenLinks: totalBroken,
      duplicateGroupCount,
      missingDomainCount,
      bufferCount,
      mocCoveragePct: Number(((mocCount * 100) / totalCount).toFixed(1)),
      vitalityPct: vitalityCount > 0 ? Math.round((vitalitySum / vitalityCount) * 100) : 0,
      linkedPct
    },
    matchedSlotCount: matchedSlots.size,
    hasExplicitMapping
  };
}
