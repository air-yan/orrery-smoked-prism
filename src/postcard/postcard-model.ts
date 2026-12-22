import {
  createSeededRng,
  hashCosmosString,
  type CosmosDataset
} from '../cosmos/types';

export type PostcardLanguage = 'zh' | 'en';
export type PostcardStyle = 'observatory' | 'ticket' | 'gallery';
export type PostcardContentMode = 'astrolabe' | 'hybrid' | 'heatmap';
export type PostcardRatio = '16:9' | '3:4' | '1:1';
export type PostcardPrivacy = 'pure' | 'structure' | 'full';
export type PostcardThemeId = 'obsidian' | 'warm' | 'daylight' | 'alabaster';

export interface PostcardStats {
  vaultName: string;
  totalNotes: number;
  totalWords: number;
  linkedRate: number;
  currentStreak: number;
  dateLabel: string;
  heatmap: Array<[string, number]>;
}

export interface PostcardOrbitPoint {
  nx: number;
  ny: number;
  ringIdx: number;
  domainIdx: number;
  size: number;
}

export interface PostcardDomainAnchor {
  name: string;
  genericName: string;
  angle: number;
  count: number;
  colorIdx: number;
}

export interface PostcardLinkCurve {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  domainIdx: number;
}

export interface PostcardSceneData {
  stats: PostcardStats;
  points: PostcardOrbitPoint[];
  anchors: PostcardDomainAnchor[];
  links: PostcardLinkCurve[];
  ringLabels: [string, string, string, string, string];
  personaLabel: string;
}

export interface PostcardRenderOptions {
  style: PostcardStyle;
  content: PostcardContentMode;
  ratio: PostcardRatio;
  privacy: PostcardPrivacy;
  theme: PostcardThemeId;
  caption: string;
  showWatermark: boolean;
  lang: PostcardLanguage;
}

export interface RedactedPostcardText {
  title: string;
  subtitle: string;
  ringLabels: [string, string, string, string, string] | null;
  anchorLabels: string[] | null;
}

export const POSTCARD_RING_RATIOS: readonly [number, number, number, number, number] = [
  0.22, 0.44, 0.65, 0.8, 0.94
];

const GENERIC_RING_LABELS: Record<PostcardLanguage, [string, string, string, string, string]> = {
  zh: ['项目', '领域', '资料', '闪念', '归档'],
  en: ['Project', 'Area', 'Resource', 'Inbox', 'Archive']
};

const MAX_PROJECTED_POINTS = 900;
const MAX_DOMAINS = 7;
const MAX_LINK_CURVES = 80;
const MAX_NORM_RADIUS = 0.985;

function clamp(value: number, lo: number, hi: number): number {
  if (!Number.isFinite(value)) return lo;
  return Math.max(lo, Math.min(hi, value));
}

export function getPostcardDimensions(ratio: PostcardRatio): { width: number; height: number } {
  if (ratio === '3:4') return { width: 1080, height: 1440 };
  if (ratio === '1:1') return { width: 1200, height: 1200 };
  return { width: 1600, height: 900 };
}

export function resolvePostcardTheme(isDark: boolean, palette?: string): PostcardThemeId {
  const isWarm = (palette ?? '').trim().toLowerCase() === 'warm';
  if (isDark) return isWarm ? 'warm' : 'obsidian';
  return isWarm ? 'alabaster' : 'daylight';
}

export function formatCompactCount(n: number): string {
  const safe = Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0;
  return safe.toLocaleString('en-US');
}

export function formatCompactWords(n: number): string {
  const safe = Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0;
  if (safe >= 1_000_000) {
    return `${(safe / 1_000_000).toFixed(1)}M`;
  }
  if (safe >= 10_000) {
    return `${Math.round(safe / 1_000)}K`;
  }
  return safe.toLocaleString('en-US');
}

export function computeVaultPersona(stats: PostcardStats, lang: PostcardLanguage): string {
  const notes = Number.isFinite(stats.totalNotes) ? Math.max(0, stats.totalNotes) : 0;
  const words = Number.isFinite(stats.totalWords) ? Math.max(0, stats.totalWords) : 0;
  const linked = Number.isFinite(stats.linkedRate) ? clamp(stats.linkedRate, 0, 100) : 0;
  const streak = Number.isFinite(stats.currentStreak) ? Math.max(0, stats.currentStreak) : 0;
  const isZh = lang === 'zh';

  if (notes === 0) return isZh ? '初醒观测者' : 'First-light observer';
  if (streak >= 30 && linked >= 70) return isZh ? '恒星织网人' : 'Stellar weaver';
  if (linked >= 75 && notes >= 500) return isZh ? '星图建筑师' : 'Star-chart architect';
  if (words >= 300_000) return isZh ? '长夜著述者' : 'Long-night chronicler';
  if (streak >= 14) return isZh ? '守望轨迹者' : 'Orbit keeper';
  if (linked >= 60) return isZh ? '引力引航员' : 'Gravity navigator';
  if (streak >= 7) return isZh ? '深夜造星师' : 'Midnight star-smith';
  if (notes >= 300) return isZh ? '星云采集者' : 'Nebula collector';
  return isZh ? '微光探索者' : 'Starlight explorer';
}

function formatYearMonth(dateLabel: string): string {
  const trimmed = dateLabel.trim();
  const match = trimmed.match(/^(\d{4})[-./](\d{1,2})/);
  if (match) {
    return `${match[1]}.${match[2].padStart(2, '0')}`;
  }
  return trimmed || '2026.12';
}

function genericAreaLabel(index: number, lang: PostcardLanguage): string {
  const letter = String.fromCharCode(65 + (index % 26));
  return lang === 'zh' ? `领域 ${letter}` : `Area ${letter}`;
}

export function buildPostcardSceneFromCosmos(
  dataset: CosmosDataset,
  stats: PostcardStats,
  lang: PostcardLanguage
): PostcardSceneData {
  const fallbackRings = GENERIC_RING_LABELS[lang];
  const ringLabels: [string, string, string, string, string] = [
    fallbackRings[0],
    fallbackRings[1],
    fallbackRings[2],
    fallbackRings[3],
    fallbackRings[4]
  ];
  for (const ring of dataset.paraRings) {
    if (ring.id >= 0 && ring.id < 5 && ring.label.trim().length > 0) {
      ringLabels[ring.id] = ring.label.trim();
    }
  }

  // Pick up to 7 top domains and offset them away from 12 o'clock (-PI/2)
  // so domain anchor labels never collide with ring labels stacked at top center.
  const sortedDomains = [...dataset.domains]
    .sort((a, b) => b.count - a.count || a.id - b.id)
    .slice(0, MAX_DOMAINS);

  const domainIdToAnchorIdx = new Map<number, number>();
  const anchors: PostcardDomainAnchor[] = sortedDomains.map((dom, idx) => {
    domainIdToAnchorIdx.set(dom.id, idx);
    const angle = -Math.PI * 0.5 + ((idx + 0.5) / Math.max(1, sortedDomains.length)) * Math.PI * 2;
    const rawName = (dom.short || dom.name || '').trim();
    return {
      name: rawName || genericAreaLabel(idx, lang),
      genericName: genericAreaLabel(idx, lang),
      angle,
      count: dom.count,
      colorIdx: idx
    };
  });

  // Deterministic representative sampling for large vaults (> 900 notes)
  let selectedNotes = dataset.notes;
  if (selectedNotes.length > MAX_PROJECTED_POINTS) {
    selectedNotes = [...selectedNotes]
      .sort((a, b) => {
        const degA = a.inDeg + a.outDeg;
        const degB = b.inDeg + b.outDeg;
        const scoreA = Math.min(degA, 20) * 0.03 + (hashCosmosString(`pc:${a.id}:${a.relPath}`) / 0xffffffff);
        const scoreB = Math.min(degB, 20) * 0.03 + (hashCosmosString(`pc:${b.id}:${b.relPath}`) / 0xffffffff);
        return scoreB - scoreA || a.id - b.id;
      })
      .slice(0, MAX_PROJECTED_POINTS);
  }

  const anchorSpread =
    anchors.length > 0 ? Math.min(1.05, (Math.PI * 2) / anchors.length * 0.86) : Math.PI * 2;

  const coordByNoteId = new Map<number, { nx: number; ny: number; domainIdx: number }>();
  const points: PostcardOrbitPoint[] = selectedNotes.map((note) => {
    const ringIdx = clamp(Math.floor(note.paraRing), 0, 4);
    const rng = createSeededRng(hashCosmosString(`pt:${note.id}:${note.relPath}`));

    let domainIdx = 0;
    let baseAngle: number;
    if (anchors.length > 0) {
      const mapped = domainIdToAnchorIdx.get(note.domainIdx);
      domainIdx = mapped !== undefined ? mapped : hashCosmosString(note.relPath) % anchors.length;
      const spreadFactor = ringIdx === 4 ? 1.15 : ringIdx === 3 ? 0.95 : 0.78;
      baseAngle = anchors[domainIdx].angle + (rng() - 0.5) * anchorSpread * spreadFactor;
    } else {
      baseAngle = rng() * Math.PI * 2;
    }

    const baseR = POSTCARD_RING_RATIOS[ringIdx];
    const bandHalf = ringIdx === 1 ? 0.07 : ringIdx === 0 ? 0.045 : 0.042;
    const r = clamp(baseR + (rng() - 0.5) * 2 * bandHalf, 0.08, MAX_NORM_RADIUS);
    const nx = clamp(Math.cos(baseAngle) * r, -1, 1);
    const ny = clamp(Math.sin(baseAngle) * r, -1, 1);

    const deg = Math.max(0, note.inDeg + note.outDeg);
    const baseSize = ringIdx === 0 ? 2.0 : ringIdx === 4 ? 1.15 : 1.35;
    const size = clamp(baseSize + Math.min(2.2, deg * 0.14) + rng() * 0.8, 1.0, 4.5);

    coordByNoteId.set(note.id, { nx, ny, domainIdx });
    return { nx, ny, ringIdx, domainIdx, size };
  });

  // Project up to 80 real wiki-links into normalized chord curves
  const links: PostcardLinkCurve[] = [];
  const step = Math.max(1, Math.floor(dataset.links.length / Math.max(1, MAX_LINK_CURVES * 2)));
  for (let i = 0; i < dataset.links.length && links.length < MAX_LINK_CURVES; i += step) {
    const [srcId, dstId] = dataset.links[i];
    if (srcId === dstId) continue;
    const p1 = coordByNoteId.get(srcId);
    const p2 = coordByNoteId.get(dstId);
    if (!p1 || !p2) continue;
    links.push({
      x1: p1.nx,
      y1: p1.ny,
      x2: p2.nx,
      y2: p2.ny,
      domainIdx: p1.domainIdx
    });
  }

  return {
    stats,
    points,
    anchors,
    links,
    ringLabels,
    personaLabel: computeVaultPersona(stats, lang)
  };
}

export function redactPostcardText(
  scene: PostcardSceneData,
  opts: PostcardRenderOptions
): RedactedPostcardText {
  const isZh = opts.lang === 'zh';
  const trimmedCaption = opts.caption.trim();
  const ym = formatYearMonth(scene.stats.dateLabel);

  if (opts.privacy === 'pure') {
    return {
      title: trimmedCaption || (isZh ? '我的知识星海' : 'My knowledge galaxy'),
      subtitle: isZh ? `${ym} · 纯本地知识星轨` : `${ym} · Local knowledge orbit`,
      ringLabels: null,
      anchorLabels: null
    };
  }

  if (opts.privacy === 'structure') {
    return {
      title: trimmedCaption || (isZh ? '我的知识星海' : 'My knowledge galaxy'),
      subtitle: isZh ? `${ym} · 结构脱敏星轨` : `${ym} · Structure-only orbit`,
      ringLabels: [...GENERIC_RING_LABELS[opts.lang]] as [string, string, string, string, string],
      anchorLabels: scene.anchors.map((anchor) => anchor.genericName)
    };
  }

  // privacy === 'full'
  const vaultTitle = scene.stats.vaultName.trim();
  return {
    title: vaultTitle || trimmedCaption || (isZh ? '我的知识库' : 'My vault'),
    subtitle:
      trimmedCaption ||
      (isZh ? `${scene.stats.dateLabel.trim() || ym} · 本地知识库档案` : `${scene.stats.dateLabel.trim() || ym} · Local vault chart`),
    ringLabels: [...scene.ringLabels] as [string, string, string, string, string],
    anchorLabels: scene.anchors.map((anchor) => anchor.name)
  };
}

function sanitizeFilenameSegment(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function buildPostcardFilename(opts: PostcardRenderOptions, dateLabel: string): string {
  const stylePart = sanitizeFilenameSegment(opts.style) || 'observatory';
  const ratioPart = sanitizeFilenameSegment(opts.ratio.replace(':', 'x')) || '16x9';
  const datePart = sanitizeFilenameSegment(dateLabel.replace(/[./]/g, '-')) || 'today';
  return `orrery-postcard-${stylePart}-${ratioPart}-${datePart}.png`;
}
