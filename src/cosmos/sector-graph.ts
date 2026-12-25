import {
  COSMOS_MINERAL_PALETTE,
  createSeededRng,
  type CosmosDataset,
  type CosmosNote,
  type SectorNodeRole
} from './types';

export type { SectorNodeRole } from './types';

export const SECTOR_ROLE_ORDER: readonly SectorNodeRole[] = [
  'moc',
  'wiki',
  'project',
  'note',
  'resource',
  'inbox'
];

export const SECTOR_ROLE_COLORS: Record<SectorNodeRole, string> = {
  moc: '#DFC088',
  wiki: '#6EC7CE',
  project: '#F2C97D',
  note: '#94A6BE',
  resource: '#779FC9',
  inbox: '#DFB26A'
};

export interface SectorGraphNode {
  id: number;
  note: CosmosNote;
  role: SectorNodeRole;
  tier: 0 | 1 | 2 | 3;
  wx: number;
  wy: number;
  wz: number;
  inIds: number[];
  outIds: number[];
  isComet: boolean;
}

export interface SectorGraphEdge {
  sourceId: number;
  targetId: number;
  isCore: boolean;
}

export interface SectorGraph {
  domainId: number;
  domainName: string;
  domainColor: string;
  vitalityPct: number;
  nodes: SectorGraphNode[];
  coreNodes: SectorGraphNode[];
  edges: SectorGraphEdge[];
  roleCounts: Record<SectorNodeRole, number>;
  cometIds: number[];
}

export interface BuildSectorGraphOptions {
  maxNodes?: number;
  dockedLinks?: ReadonlyMap<number, number>;
}

const GOLDEN_ANGLE = 2.399963229728653;
const MAX_CALLING_PROJECT_NOTES = 18;
const MAX_TIER1_CORE_NODES = 14;
const RELAXATION_PASSES = 28;
const GENERIC_SECTOR_TITLES = /^(readme|index|moc)$/i;

const TIER_RADIAL_BOUNDS: Record<1 | 2 | 3, readonly [number, number]> = {
  1: [136, 224],
  2: [238, 356],
  3: [364, 444]
};

const CORE_ROLE_RANK: Record<SectorNodeRole, number> = {
  moc: 0,
  wiki: 1,
  project: 2,
  note: 3,
  resource: 4,
  inbox: 5
};

export function formatSectorNodeTitle(note: Pick<CosmosNote, 'title' | 'relPath'>): string {
  const trimmed = note.title.trim();
  if (!GENERIC_SECTOR_TITLES.test(trimmed)) return trimmed;
  const parts = note.relPath.replace(/\\/g, '/').split('/').filter(Boolean);
  if (parts.length < 2) return trimmed;
  const rawParent = parts[parts.length - 2];
  const cleanParent = rawParent.replace(/^\d+[.\-_ ]+/, '').trim() || rawParent;
  if (cleanParent.toLowerCase() === trimmed.toLowerCase()) return trimmed;
  return `${cleanParent} / ${trimmed}`;
}

export function classifySectorNodeRole(
  note: Pick<CosmosNote, 'paraRing' | 'celestialKind'>
): SectorNodeRole {
  if (note.paraRing === 0) return 'project';
  if (note.paraRing === 1 && note.celestialKind === 3) return 'moc';
  if (note.paraRing === 1 && note.celestialKind === 1) return 'wiki';
  if (note.paraRing === 2 || note.celestialKind === 2) return 'resource';
  if (note.paraRing === 3) return 'inbox';
  if (note.celestialKind === 3) return 'moc';
  return 'note';
}

function createEmptyRoleCounts(): Record<SectorNodeRole, number> {
  return {
    moc: 0,
    wiki: 0,
    project: 0,
    note: 0,
    resource: 0,
    inbox: 0
  };
}

function compareByDegreeAndVitality(a: CosmosNote, b: CosmosNote): number {
  const degDiff = b.inDeg + b.outDeg - (a.inDeg + a.outDeg);
  if (degDiff !== 0) return degDiff;
  const vitDiff = b.vitality - a.vitality;
  if (Math.abs(vitDiff) > 1e-6) return vitDiff;
  return a.id - b.id;
}

export function buildSectorGraph(
  dataset: CosmosDataset,
  domainId: number,
  opts?: BuildSectorGraphOptions
): SectorGraph {
  if (dataset.domains.length === 0) {
    return {
      domainId,
      domainName: '',
      domainColor: COSMOS_MINERAL_PALETTE[0],
      vitalityPct: 0,
      nodes: [],
      coreNodes: [],
      edges: [],
      roleCounts: createEmptyRoleCounts(),
      cometIds: []
    };
  }

  const safeDomainId = Number.isFinite(domainId)
    ? Math.max(0, Math.min(dataset.domains.length - 1, Math.trunc(domainId)))
    : 0;
  const dom = dataset.domains[safeDomainId];
  const maxNodes = Math.max(1, opts?.maxNodes ?? 140);

  const callingProjectWeights = new Map<number, number>();
  for (const proj of dataset.projects) {
    const hit = proj.areaLinks.find(
      (link) => link.domainIdx === safeDomainId && link.linkCount > 0
    );
    if (hit) callingProjectWeights.set(proj.id, hit.linkCount);
  }

  const ring1Notes: CosmosNote[] = [];
  const ring2Notes: CosmosNote[] = [];
  const ring3Notes: CosmosNote[] = [];
  const ring0Candidates: CosmosNote[] = [];
  const domainCoreIdSet = new Set<number>();

  for (const note of dataset.notes) {
    if (note.paraRing === 1 && note.domainIdx === safeDomainId) {
      ring1Notes.push(note);
      domainCoreIdSet.add(note.id);
    } else if (note.paraRing === 2 && note.domainIdx === safeDomainId) {
      ring2Notes.push(note);
      domainCoreIdSet.add(note.id);
    } else if (note.paraRing === 3 && note.domainIdx === safeDomainId) {
      ring3Notes.push(note);
    } else if (
      note.paraRing === 0 &&
      ((note.projectId !== null && callingProjectWeights.has(note.projectId)) ||
        note.domainIdx === safeDomainId)
    ) {
      ring0Candidates.push(note);
    }
  }

  const ring0CandidateSet = new Set<number>(ring0Candidates.map((n) => n.id));
  const ring2Set = new Set<number>(ring2Notes.map((n) => n.id));
  const ring3Set = new Set<number>(ring3Notes.map((n) => n.id));
  const directDomainLinks = new Map<number, number>();

  for (const [s, t] of dataset.links) {
    const sInDomain = domainCoreIdSet.has(s);
    const tInDomain = domainCoreIdSet.has(t);
    if (ring0CandidateSet.has(s) && tInDomain) {
      directDomainLinks.set(s, (directDomainLinks.get(s) ?? 0) + 1);
    }
    if (ring0CandidateSet.has(t) && sInDomain) {
      directDomainLinks.set(t, (directDomainLinks.get(t) ?? 0) + 1);
    }
    if (ring2Set.has(s) && tInDomain) {
      directDomainLinks.set(s, (directDomainLinks.get(s) ?? 0) + 1);
    }
    if (ring2Set.has(t) && sInDomain) {
      directDomainLinks.set(t, (directDomainLinks.get(t) ?? 0) + 1);
    }
    if (ring3Set.has(s) && tInDomain) {
      directDomainLinks.set(s, (directDomainLinks.get(s) ?? 0) + 1);
    }
    if (ring3Set.has(t) && sInDomain) {
      directDomainLinks.set(t, (directDomainLinks.get(t) ?? 0) + 1);
    }
  }

  const compareProjectNote = (a: CosmosNote, b: CosmosNote): number => {
    const aDirect = directDomainLinks.get(a.id) ?? 0;
    const bDirect = directDomainLinks.get(b.id) ?? 0;
    if ((bDirect > 0 ? 1 : 0) !== (aDirect > 0 ? 1 : 0)) {
      return (bDirect > 0 ? 1 : 0) - (aDirect > 0 ? 1 : 0);
    }
    if (bDirect !== aDirect) return bDirect - aDirect;
    const mocDiff = (b.celestialKind === 3 ? 1 : 0) - (a.celestialKind === 3 ? 1 : 0);
    if (mocDiff !== 0) return mocDiff;
    return compareByDegreeAndVitality(a, b);
  };

  const projectGroups = new Map<number, CosmosNote[]>();
  for (const note of ring0Candidates) {
    const key = note.projectId ?? -1;
    const group = projectGroups.get(key);
    if (group) group.push(note);
    else projectGroups.set(key, [note]);
  }
  for (const group of projectGroups.values()) {
    group.sort(compareProjectNote);
  }

  const orderedProjectIds = [...projectGroups.keys()].sort((a, b) => {
    const wa = callingProjectWeights.get(a) ?? 0;
    const wb = callingProjectWeights.get(b) ?? 0;
    if (wb !== wa) return wb - wa;
    return a - b;
  });

  const cappedProjectNotes: CosmosNote[] = [];
  const pickedProjectIds = new Set<number>();
  for (const pId of orderedProjectIds) {
    const top = projectGroups.get(pId)?.[0];
    if (top && cappedProjectNotes.length < MAX_CALLING_PROJECT_NOTES) {
      cappedProjectNotes.push(top);
      pickedProjectIds.add(top.id);
    }
  }
  const remainingProjectCandidates = ring0Candidates
    .filter((n) => !pickedProjectIds.has(n.id))
    .sort(compareProjectNote);
  for (const note of remainingProjectCandidates) {
    if (cappedProjectNotes.length >= MAX_CALLING_PROJECT_NOTES) break;
    cappedProjectNotes.push(note);
  }

  const ring1MocWiki = ring1Notes
    .filter((n) => {
      const r = classifySectorNodeRole(n);
      return r === 'moc' || r === 'wiki';
    })
    .sort((a, b) => {
      const aMoc = a.celestialKind === 3 ? 1 : 0;
      const bMoc = b.celestialKind === 3 ? 1 : 0;
      if (bMoc !== aMoc) return bMoc - aMoc;
      return compareByDegreeAndVitality(a, b);
    });

  const ring1Ordinary = ring1Notes
    .filter((n) => classifySectorNodeRole(n) === 'note')
    .sort(compareByDegreeAndVitality);

  const ring2Sorted = [...ring2Notes].sort((a, b) => {
    const diff = (directDomainLinks.get(b.id) ?? 0) - (directDomainLinks.get(a.id) ?? 0);
    if (diff !== 0) return diff;
    return compareByDegreeAndVitality(a, b);
  });

  const ring3Sorted = [...ring3Notes].sort((a, b) => {
    const diff = (directDomainLinks.get(b.id) ?? 0) - (directDomainLinks.get(a.id) ?? 0);
    if (diff !== 0) return diff;
    return compareByDegreeAndVitality(a, b);
  });

  const allCandidatesCount =
    ring1Notes.length + cappedProjectNotes.length + ring2Notes.length + ring3Notes.length;

  const selectedNotes: CosmosNote[] = [];
  const selectedIdSet = new Set<number>();
  const pickNote = (note: CosmosNote): boolean => {
    if (selectedNotes.length >= maxNodes || selectedIdSet.has(note.id)) return false;
    selectedIdSet.add(note.id);
    selectedNotes.push(note);
    return true;
  };

  if (allCandidatesCount <= maxNodes) {
    for (const note of ring1MocWiki) pickNote(note);
    for (const note of cappedProjectNotes) pickNote(note);
    for (const note of ring1Ordinary) pickNote(note);
    for (const note of ring2Sorted) pickNote(note);
    for (const note of ring3Sorted) pickNote(note);
  } else {
    const coreHubBudget = Math.min(12, maxNodes);
    for (let i = 0; i < ring1MocWiki.length && selectedNotes.length < coreHubBudget; i++) {
      pickNote(ring1MocWiki[i]);
    }

    const projectBudget = Math.min(
      cappedProjectNotes.length,
      Math.max(
        orderedProjectIds.length,
        Math.min(MAX_CALLING_PROJECT_NOTES, Math.floor(maxNodes * 0.14))
      )
    );
    let pickedProjects = 0;
    for (const note of cappedProjectNotes) {
      if (pickedProjects >= projectBudget) break;
      if (pickNote(note)) pickedProjects += 1;
    }

    const inboxBudget = Math.min(10, Math.max(1, Math.ceil(maxNodes * 0.08)));
    let pickedInbox = 0;
    for (const note of ring3Sorted) {
      if (pickedInbox >= inboxBudget) break;
      if (pickNote(note)) pickedInbox += 1;
    }
    if (pickedInbox < Math.min(4, inboxBudget)) {
      for (const note of ring1Ordinary) {
        if (pickedInbox >= Math.min(4, inboxBudget)) break;
        if (note.inDeg + note.outDeg === 0 && pickNote(note)) pickedInbox += 1;
      }
    }

    const resourceBudget = Math.min(24, Math.floor(maxNodes * 0.18));
    let pickedResources = 0;
    for (const note of ring2Sorted) {
      if (pickedResources >= resourceBudget) break;
      if (pickNote(note)) pickedResources += 1;
    }

    for (const note of ring1MocWiki) pickNote(note);
    for (const note of ring1Ordinary) pickNote(note);
    for (const note of ring2Sorted) pickNote(note);
    for (const note of cappedProjectNotes) pickNote(note);
    for (const note of ring3Sorted) pickNote(note);
  }

  const vitalityPool =
    ring1Notes.length + ring2Notes.length + ring3Notes.length > 0
      ? [...ring1Notes, ...ring2Notes, ...ring3Notes]
      : selectedNotes;
  let vitalitySum = 0;
  for (const note of vitalityPool) vitalitySum += note.vitality;
  const vitalityPct =
    vitalityPool.length > 0 ? Math.round((vitalitySum / vitalityPool.length) * 100) : 0;

  if (selectedNotes.length === 0) {
    return {
      domainId: dom.id,
      domainName: dom.name,
      domainColor: dom.color,
      vitalityPct,
      nodes: [],
      coreNodes: [],
      edges: [],
      roleCounts: createEmptyRoleCounts(),
      cometIds: []
    };
  }

  const inMap = new Map<number, number[]>();
  const outMap = new Map<number, number[]>();
  const roleById = new Map<number, SectorNodeRole>();
  for (const note of selectedNotes) {
    inMap.set(note.id, []);
    outMap.set(note.id, []);
    roleById.set(note.id, classifySectorNodeRole(note));
  }

  const rawEdges: Array<{ sourceId: number; targetId: number }> = [];
  const edgeDedup = new Set<string>();
  const registerEdge = (sourceId: number, targetId: number): void => {
    if (sourceId === targetId) return;
    if (!selectedIdSet.has(sourceId) || !selectedIdSet.has(targetId)) return;
    const key = `${sourceId}->${targetId}`;
    if (edgeDedup.has(key)) return;
    edgeDedup.add(key);
    rawEdges.push({ sourceId, targetId });
    outMap.get(sourceId)?.push(targetId);
    inMap.get(targetId)?.push(sourceId);
  };

  for (const [sourceId, targetId] of dataset.links) {
    registerEdge(sourceId, targetId);
  }
  if (opts?.dockedLinks) {
    for (const [cometId, parentId] of opts.dockedLinks.entries()) {
      registerEdge(cometId, parentId);
    }
  }

  const sectorDegree = (id: number): number =>
    (inMap.get(id)?.length ?? 0) + (outMap.get(id)?.length ?? 0);

  const anchorCandidates = selectedNotes.filter((n) => n.paraRing === 1);
  const anchorPool = anchorCandidates.length > 0 ? anchorCandidates : selectedNotes;
  const sortedAnchors = [...anchorPool].sort((a, b) => {
    const aMoc = roleById.get(a.id) === 'moc' ? 1 : 0;
    const bMoc = roleById.get(b.id) === 'moc' ? 1 : 0;
    if (bMoc !== aMoc) return bMoc - aMoc;
    const sDegDiff = sectorDegree(b.id) - sectorDegree(a.id);
    if (sDegDiff !== 0) return sDegDiff;
    return compareByDegreeAndVitality(a, b);
  });
  const tier0Note = sortedAnchors[0];
  const tierById = new Map<number, 0 | 1 | 2 | 3>();
  tierById.set(tier0Note.id, 0);

  const tier1Ids: number[] = [];
  const addTier1 = (id: number): void => {
    if (tier1Ids.length >= MAX_TIER1_CORE_NODES || tierById.has(id)) return;
    tierById.set(id, 1);
    tier1Ids.push(id);
  };

  const remainingRing1Mocs = selectedNotes
    .filter((n) => n.id !== tier0Note.id && n.paraRing === 1 && roleById.get(n.id) === 'moc')
    .sort((a, b) => sectorDegree(b.id) - sectorDegree(a.id) || compareByDegreeAndVitality(a, b));
  for (const moc of remainingRing1Mocs) addTier1(moc.id);

  const selectedProjectsByGroup = new Map<number, CosmosNote[]>();
  for (const note of selectedNotes) {
    if (roleById.get(note.id) !== 'project' || tierById.has(note.id)) continue;
    const key = note.projectId ?? -1;
    const list = selectedProjectsByGroup.get(key);
    if (list) list.push(note);
    else selectedProjectsByGroup.set(key, [note]);
  }
  for (const list of selectedProjectsByGroup.values()) {
    list.sort((a, b) => sectorDegree(b.id) - sectorDegree(a.id) || compareProjectNote(a, b));
  }

  const selectedProjectKeys = [...selectedProjectsByGroup.keys()].sort((a, b) => {
    const wa = callingProjectWeights.get(a) ?? 0;
    const wb = callingProjectWeights.get(b) ?? 0;
    if (wb !== wa) return wb - wa;
    return a - b;
  });

  const ring1Wikis = selectedNotes
    .filter((n) => !tierById.has(n.id) && n.paraRing === 1 && roleById.get(n.id) === 'wiki')
    .sort((a, b) => sectorDegree(b.id) - sectorDegree(a.id) || compareByDegreeAndVitality(a, b));

  const projectTier1Limit =
    ring1Wikis.length >= 8
      ? Math.min(
          MAX_TIER1_CORE_NODES,
          Math.max(selectedProjectKeys.length, Math.min(6, selectedProjectKeys.length * 2))
        )
      : Math.min(MAX_TIER1_CORE_NODES, selectedProjectKeys.length * 2);

  let projectTier1Count = 0;
  for (let pass = 0; pass < 2; pass++) {
    for (const pKey of selectedProjectKeys) {
      if (projectTier1Count >= projectTier1Limit || tier1Ids.length >= MAX_TIER1_CORE_NODES) {
        break;
      }
      const candidate = selectedProjectsByGroup.get(pKey)?.[pass];
      if (candidate && !tierById.has(candidate.id)) {
        addTier1(candidate.id);
        projectTier1Count += 1;
      }
    }
  }

  for (const wiki of ring1Wikis) {
    if (tier1Ids.length >= MAX_TIER1_CORE_NODES) break;
    addTier1(wiki.id);
  }

  if (tier1Ids.length === 0) {
    const fallbackHubs = selectedNotes
      .filter((n) => !tierById.has(n.id) && n.paraRing === 1 && sectorDegree(n.id) > 0)
      .sort((a, b) => sectorDegree(b.id) - sectorDegree(a.id) || compareByDegreeAndVitality(a, b));
    for (const hub of fallbackHubs.slice(0, 8)) {
      addTier1(hub.id);
    }
  }

  for (const note of selectedNotes) {
    if (tierById.has(note.id)) continue;
    const role = roleById.get(note.id) ?? 'note';
    const deg = sectorDegree(note.id);
    if (role === 'resource' || role === 'inbox' || deg === 0) {
      tierById.set(note.id, 3);
    } else {
      tierById.set(note.id, 2);
    }
  }

  const edges: SectorGraphEdge[] = rawEdges.map(({ sourceId, targetId }) => ({
    sourceId,
    targetId,
    isCore: (tierById.get(sourceId) ?? 3) <= 1 && (tierById.get(targetId) ?? 3) <= 1
  }));

  const rng = createSeededRng((safeDomainId + 1) * 9973 + selectedNotes.length * 37);
  const angleById = new Map<number, number>();
  angleById.set(tier0Note.id, 0);

  const tier1Sorted = [...tier1Ids].sort((a, b) => {
    const ra = CORE_ROLE_RANK[roleById.get(a) ?? 'note'];
    const rb = CORE_ROLE_RANK[roleById.get(b) ?? 'note'];
    if (ra !== rb) return ra - rb;
    return a - b;
  });

  const nodes: SectorGraphNode[] = [];
  const nodeById = new Map<number, SectorGraphNode>();

  const makeNode = (
    note: CosmosNote,
    tier: 0 | 1 | 2 | 3,
    wx: number,
    wy: number,
    wz: number
  ): SectorGraphNode => {
    const role = roleById.get(note.id) ?? 'note';
    const inIds = inMap.get(note.id) ?? [];
    const outIds = outMap.get(note.id) ?? [];
    const isComet = role === 'inbox' || inIds.length + outIds.length === 0;
    const node: SectorGraphNode = {
      id: note.id,
      note,
      role,
      tier,
      wx,
      wy,
      wz,
      inIds,
      outIds,
      isComet
    };
    nodes.push(node);
    nodeById.set(note.id, node);
    return node;
  };

  makeNode(tier0Note, 0, 0, 0, 0);

  const noteById = new Map<number, CosmosNote>(selectedNotes.map((n) => [n.id, n]));
  tier1Sorted.forEach((id, idx) => {
    const note = noteById.get(id);
    if (!note) return;
    const role = roleById.get(id) ?? 'note';
    const angle = -Math.PI * 0.5 + (idx / Math.max(1, tier1Sorted.length)) * Math.PI * 2;
    const radius = role === 'project' ? 192 : 150 + (idx % 2) * 26;
    angleById.set(id, angle);
    makeNode(note, 1, Math.cos(angle) * radius, (rng() - 0.5) * 18, Math.sin(angle) * radius);
  });

  const findConnectedAngle = (id: number, allowedMaxTier: number): number | null => {
    const outIds = outMap.get(id) ?? [];
    for (const nb of outIds) {
      if ((tierById.get(nb) ?? 3) <= allowedMaxTier && angleById.has(nb) && nb !== tier0Note.id) {
        return angleById.get(nb) ?? null;
      }
    }
    const inIds = inMap.get(id) ?? [];
    for (const nb of inIds) {
      if ((tierById.get(nb) ?? 3) <= allowedMaxTier && angleById.has(nb) && nb !== tier0Note.id) {
        return angleById.get(nb) ?? null;
      }
    }
    return null;
  };

  let tier2Index = 0;
  for (const note of selectedNotes) {
    if (tierById.get(note.id) !== 2) continue;
    const hubAngle = findConnectedAngle(note.id, 1);
    const angle =
      hubAngle !== null
        ? hubAngle + (rng() - 0.5) * 0.54
        : -Math.PI * 0.5 + tier2Index * GOLDEN_ANGLE;
    const radius = 245 + rng() * 100;
    angleById.set(note.id, angle);
    makeNode(note, 2, Math.cos(angle) * radius, (rng() - 0.5) * 28, Math.sin(angle) * radius);
    tier2Index += 1;
  }

  const tier3Resources = selectedNotes.filter(
    (n) => tierById.get(n.id) === 3 && roleById.get(n.id) === 'resource'
  );
  const tier3Comets = selectedNotes.filter(
    (n) => tierById.get(n.id) === 3 && roleById.get(n.id) !== 'resource'
  );

  tier3Resources.forEach((note, idx) => {
    const anchorAngle = findConnectedAngle(note.id, 2);
    const angle =
      anchorAngle !== null
        ? anchorAngle + (rng() - 0.5) * 0.58
        : -Math.PI * 0.5 + idx * GOLDEN_ANGLE + 0.31;
    const radius = 355 + rng() * 55;
    angleById.set(note.id, angle);
    makeNode(note, 3, Math.cos(angle) * radius, (rng() - 0.5) * 30, Math.sin(angle) * radius);
  });

  tier3Comets.forEach((note, idx) => {
    const anchorAngle = findConnectedAngle(note.id, 2);
    const angle =
      anchorAngle !== null
        ? anchorAngle + (rng() - 0.5) * 0.38
        : -Math.PI * 0.5 + (idx / Math.max(1, tier3Comets.length)) * Math.PI * 2 + 0.19;
    const radius = 420 + rng() * 25;
    angleById.set(note.id, angle);
    makeNode(note, 3, Math.cos(angle) * radius, (rng() - 0.5) * 26, Math.sin(angle) * radius);
  });

  const homeX = nodes.map((n) => n.wx);
  const homeZ = nodes.map((n) => n.wz);

  for (let pass = 0; pass < RELAXATION_PASSES; pass++) {
    for (const edge of edges) {
      const a = nodeById.get(edge.sourceId);
      const b = nodeById.get(edge.targetId);
      if (!a || !b) continue;
      const dx = b.wx - a.wx;
      const dz = b.wz - a.wz;
      const dist = Math.hypot(dx, dz) || 1;
      const touchesCenter = a.tier === 0 || b.tier === 0;
      const ideal = edge.isCore ? 182 : touchesCenter ? 245 : 115;
      const springK = edge.isCore || touchesCenter ? 0.012 : 0.02;
      const pull = ((dist - ideal) / dist) * springK;
      if (a.tier > 0) {
        a.wx += dx * pull;
        a.wz += dz * pull;
      }
      if (b.tier > 0) {
        b.wx -= dx * pull;
        b.wz -= dz * pull;
      }
    }

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const minD =
          a.tier <= 1 && b.tier <= 1 ? 126 : a.tier <= 1 || b.tier <= 1 ? 72 : 54;
        let dx = b.wx - a.wx;
        let dz = b.wz - a.wz;
        let d2 = dx * dx + dz * dz;
        if (d2 >= minD * minD) continue;
        if (d2 <= 0.01) {
          const fallbackAngle = (i + j + 1) * GOLDEN_ANGLE;
          dx = Math.cos(fallbackAngle) * 0.2;
          dz = Math.sin(fallbackAngle) * 0.2;
          d2 = dx * dx + dz * dz;
        }
        const d = Math.sqrt(d2);
        const push = ((minD - d) / d) * 0.28;
        if (a.tier > 0) {
          a.wx -= dx * push;
          a.wz -= dz * push;
        }
        if (b.tier > 0) {
          b.wx += dx * push;
          b.wz += dz * push;
        }
      }
    }

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (n.tier === 0) {
        n.wx = 0;
        n.wz = 0;
        continue;
      }
      const anchorPull = n.tier === 1 ? 0.14 : 0.06;
      n.wx = n.wx * (1 - anchorPull) + homeX[i] * anchorPull;
      n.wz = n.wz * (1 - anchorPull) + homeZ[i] * anchorPull;

      const [rMin, rMax] = TIER_RADIAL_BOUNDS[n.tier];
      let rad = Math.hypot(n.wx, n.wz);
      if (rad < 0.01) {
        const homeRad = Math.hypot(homeX[i], homeZ[i]) || 1;
        n.wx = (homeX[i] / homeRad) * rMin;
        n.wz = (homeZ[i] / homeRad) * rMin;
        rad = rMin;
      }
      if (rad < rMin || rad > rMax) {
        const clamped = Math.max(rMin, Math.min(rMax, rad));
        const scale = clamped / rad;
        n.wx *= scale;
        n.wz *= scale;
      }
    }
  }

  const roleCounts = createEmptyRoleCounts();
  const cometIds: number[] = [];
  for (const node of nodes) {
    roleCounts[node.role] += 1;
    if (node.isComet) cometIds.push(node.id);
  }

  const coreNodes = nodes
    .filter((n) => n.tier <= 1)
    .sort((a, b) => {
      if (a.tier !== b.tier) return a.tier - b.tier;
      const rDiff = CORE_ROLE_RANK[a.role] - CORE_ROLE_RANK[b.role];
      if (rDiff !== 0) return rDiff;
      const dDiff = b.inIds.length + b.outIds.length - (a.inIds.length + a.outIds.length);
      if (dDiff !== 0) return dDiff;
      return a.id - b.id;
    });

  return {
    domainId: dom.id,
    domainName: dom.name,
    domainColor: dom.color,
    vitalityPct,
    nodes,
    coreNodes,
    edges,
    roleCounts,
    cometIds
  };
}
