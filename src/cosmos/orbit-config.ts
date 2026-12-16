import {
  COSMOS_RING_ORDER,
  COSMOS_SLOT_ORDER,
  type CosmosOrbitSettings,
  type CosmosRingDisplayConfig,
  type CosmosRingId,
  type CosmosSlotId
} from './types';

export interface ExplicitFolderRule {
  slot: CosmosSlotId;
  prefix: string;
  prefixLower: string;
}

const SLOT_TOP_PATTERNS: Record<CosmosSlotId, RegExp> = {
  project: /^(?:0?1[.\-_\s]*)?(projects?|项目)$/i,
  area: /^(?:0?2[.\-_\s]*)?(areas?|领域)$/i,
  wiki: /^(?:[0-9]+[.\-_\s]*)?(wiki|evergreen|concepts?|knowledge|知识库|常青笔记)$/i,
  resource:
    /^(?:0?3[.\-_\s]*)?(resources?|clippings?|sources?|references?|literature|deep[\s_-]*research|reports|资源|资料|素材)$/i,
  inbox:
    /^(?:0?0[.\-_\s]*)?(inbox|_?fleeting[\s_-]*notes?|daily[\s_-]*notes?|daily|journal|temp|drafts|收件箱|灵感|闪念|未分类)$/i,
  archive: /^(?:0?4[.\-_\s]*)?(archives?|归档)$/i
};

const NESTED_WIKI_SEGMENT_RE = /(^|[\s._-])(wiki|evergreen|knowledge|知识库)([\s._-]|$)/i;

export function normalizeVaultFolderPath(raw: string): string {
  const unified = raw.replace(/\\/g, '/').trim().replace(/^\.\/+/, '');
  const collapsed = unified.replace(/\/+/g, '/').replace(/^\/+|\/+$/g, '');
  return collapsed;
}

export function createDefaultCosmosOrbitSettings(): CosmosOrbitSettings {
  return {
    folders: {
      project: [],
      area: [],
      wiki: [],
      resource: [],
      inbox: [],
      archive: []
    },
    autoDetectFallback: true,
    rings: {
      project: { visible: true, label: '' },
      area: { visible: true, label: '' },
      resource: { visible: true, label: '' },
      inbox: { visible: true, label: '' },
      archive: { visible: true, label: '' }
    },
    showCosmosRibbon: true,
    defaultSource: 'vault'
  };
}

function normalizeFolderList(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of input) {
    if (typeof item !== 'string') continue;
    const norm = normalizeVaultFolderPath(item);
    if (!norm) continue;
    const key = norm.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(norm);
  }
  return out;
}

function normalizeRingDisplay(input: unknown): CosmosRingDisplayConfig {
  const rec = input && typeof input === 'object' ? (input as Record<string, unknown>) : {};
  return {
    visible: rec.visible === undefined ? true : Boolean(rec.visible),
    label: typeof rec.label === 'string' ? rec.label.trim().slice(0, 24) : ''
  };
}

export function normalizeCosmosOrbitSettings(raw: unknown): CosmosOrbitSettings {
  const defaults = createDefaultCosmosOrbitSettings();
  if (!raw || typeof raw !== 'object') return defaults;
  const obj = raw as Record<string, unknown>;
  const rawFolders =
    obj.folders && typeof obj.folders === 'object' ? (obj.folders as Record<string, unknown>) : {};
  const rawRings =
    obj.rings && typeof obj.rings === 'object' ? (obj.rings as Record<string, unknown>) : {};

  const folders = { ...defaults.folders };
  for (const slot of COSMOS_SLOT_ORDER) {
    folders[slot] = normalizeFolderList(rawFolders[slot]);
  }

  const rings = { ...defaults.rings };
  for (const ringId of COSMOS_RING_ORDER) {
    rings[ringId] = normalizeRingDisplay(rawRings[ringId]);
  }

  const anyVisible = COSMOS_RING_ORDER.some((id) => rings[id].visible);
  if (!anyVisible) {
    rings.area = { ...rings.area, visible: true };
  }

  return {
    folders,
    autoDetectFallback:
      obj.autoDetectFallback === undefined ? defaults.autoDetectFallback : Boolean(obj.autoDetectFallback),
    rings,
    showCosmosRibbon:
      obj.showCosmosRibbon === undefined ? defaults.showCosmosRibbon : Boolean(obj.showCosmosRibbon),
    defaultSource: obj.defaultSource === 'showcase' ? 'showcase' : 'vault'
  };
}

export function buildExplicitFolderRules(settings: CosmosOrbitSettings): ExplicitFolderRule[] {
  const rules: ExplicitFolderRule[] = [];
  for (const slot of COSMOS_SLOT_ORDER) {
    for (const folder of settings.folders[slot]) {
      const prefix = normalizeVaultFolderPath(folder);
      if (!prefix) continue;
      rules.push({
        slot,
        prefix,
        prefixLower: prefix.toLowerCase()
      });
    }
  }
  rules.sort((a, b) => b.prefixLower.length - a.prefixLower.length || a.prefixLower.localeCompare(b.prefixLower));
  return rules;
}

export function matchExplicitFolderRule(
  relPath: string,
  rules: readonly ExplicitFolderRule[]
): ExplicitFolderRule | null {
  const lower = relPath.toLowerCase();
  for (const rule of rules) {
    if (lower === rule.prefixLower || lower.startsWith(`${rule.prefixLower}/`)) {
      return rule;
    }
  }
  return null;
}

export function hasAnyExplicitFolderMapping(settings: CosmosOrbitSettings): boolean {
  return COSMOS_SLOT_ORDER.some((slot) => settings.folders[slot].length > 0);
}

export function getVisibleRingFlags(settings: CosmosOrbitSettings): [boolean, boolean, boolean, boolean, boolean] {
  const flags: [boolean, boolean, boolean, boolean, boolean] = [
    settings.rings.project.visible,
    settings.rings.area.visible,
    settings.rings.resource.visible,
    settings.rings.inbox.visible,
    settings.rings.archive.visible
  ];
  if (!flags.some(Boolean)) {
    flags[1] = true;
  }
  return flags;
}

export function detectVaultParaFolders(folderPaths: readonly string[]): Record<CosmosSlotId, string[]> {
  const detected: Record<CosmosSlotId, string[]> = {
    project: [],
    area: [],
    wiki: [],
    resource: [],
    inbox: [],
    archive: []
  };
  const normalized = normalizeFolderList([...folderPaths]).filter((p) => !p.startsWith('.'));
  normalized.sort((a, b) => a.split('/').length - b.split('/').length || a.localeCompare(b));

  const addUnique = (slot: CosmosSlotId, folder: string): void => {
    const lower = folder.toLowerCase();
    const alreadyCovered = detected[slot].some(
      (existing) => lower === existing.toLowerCase() || lower.startsWith(`${existing.toLowerCase()}/`)
    );
    if (!alreadyCovered) {
      detected[slot].push(folder);
    }
  };

  for (const folder of normalized) {
    const parts = folder.split('/');
    if (parts.length === 1) {
      const seg = parts[0];
      for (const slot of COSMOS_SLOT_ORDER) {
        if (SLOT_TOP_PATTERNS[slot].test(seg)) {
          addUnique(slot, folder);
          break;
        }
      }
      continue;
    }
    if (parts.length === 2) {
      const parent = parts[0];
      const child = parts[1];
      if (SLOT_TOP_PATTERNS.resource.test(parent) && NESTED_WIKI_SEGMENT_RE.test(child)) {
        addUnique('wiki', folder);
      }
    }
  }

  return detected;
}

export function getRingDisplayLabel(
  settings: CosmosOrbitSettings,
  ringId: CosmosRingId,
  fallback: string
): string {
  const custom = settings.rings[ringId]?.label?.trim();
  return custom ? custom : fallback;
}
