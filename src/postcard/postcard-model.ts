import {
  createSeededRng,
  hashCosmosString,
  type CosmosDataset
} from '../cosmos/types';

export type PostcardLanguage = 'zh' | 'en';
export type PostcardStyle = 'observatory' | 'ticket' | 'gallery';
export type PostcardContentMode = 'astrolabe' | 'hybrid' | 'heatmap' | 'receipt';
export type PostcardRatio = '16:9' | '3:4' | '1:1';
export type PostcardPrivacy = 'pure' | 'structure' | 'full';
export type PostcardThemeId = 'obsidian' | 'warm' | 'daylight' | 'alabaster';

export interface PostcardHealthSnapshot {
  healthScore?: number;
  orphanCount?: number;
  orphanRate?: number;
  brokenLinkCount?: number;
  staleRate?: number;
  duplicateCount?: number;
  inboxCount?: number;
  recoveredDatesCount?: number;
}

export interface PostcardStats {
  vaultName: string;
  totalNotes: number;
  totalWords: number;
  linkedRate: number;
  currentStreak: number;
  dateLabel: string;
  heatmap: Array<[string, number]>;
  health?: PostcardHealthSnapshot;
}

export interface VaultCheckupRow {
  label: string;
  value: string;
  detail: string;
  tone: 'good' | 'warn' | 'neutral';
}

export interface VaultCheckupDiagnosis {
  archetype: string;
  subtitle: string;
  gradeLabel: string;
  healthScore: number;
  rows: [VaultCheckupRow, VaultCheckupRow, VaultCheckupRow, VaultCheckupRow];
  rxLines: [string, string];
  recoveredBadge: string | null;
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
  checkup: VaultCheckupDiagnosis;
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

function safeNonNeg(n: number | undefined, fallback = 0): number {
  return typeof n === 'number' && Number.isFinite(n) ? Math.max(0, Math.round(n)) : fallback;
}

export function computeVaultCheckup(
  stats: PostcardStats,
  lang: PostcardLanguage,
  fallbackHealth?: PostcardHealthSnapshot
): VaultCheckupDiagnosis {
  const isZh = lang === 'zh';
  const notes = safeNonNeg(stats.totalNotes);
  const words = safeNonNeg(stats.totalWords);
  const linkedRate = clamp(Number.isFinite(stats.linkedRate) ? Math.round(stats.linkedRate) : 0, 0, 100);
  const h = stats.health ?? {};
  const fb = fallbackHealth ?? {};

  const orphanCount = safeNonNeg(h.orphanCount ?? fb.orphanCount, Math.round((notes * (100 - linkedRate)) / 100));
  const orphanRate = clamp(
    safeNonNeg(h.orphanRate ?? fb.orphanRate, notes > 0 ? Math.round((orphanCount / notes) * 100) : 0),
    0,
    100
  );
  const brokenLinkCount = safeNonNeg(h.brokenLinkCount ?? fb.brokenLinkCount);
  const staleRate = clamp(safeNonNeg(h.staleRate ?? fb.staleRate), 0, 100);
  const duplicateCount = safeNonNeg(h.duplicateCount ?? fb.duplicateCount);
  const inboxCount = safeNonNeg(h.inboxCount ?? fb.inboxCount);
  const recoveredDatesCount = safeNonNeg(h.recoveredDatesCount ?? fb.recoveredDatesCount);

  const fallbackScore =
    notes === 0
      ? 0
      : clamp(
          Math.round(
            (linkedRate * 0.55) +
              ((100 - staleRate) * 0.25) +
              Math.max(0, 20 - Math.min(20, (brokenLinkCount / Math.max(1, notes)) * 45))
          ),
          0,
          100
        );
  const healthScore = clamp(
    typeof h.healthScore === 'number' && Number.isFinite(h.healthScore)
      ? Math.round(h.healthScore)
      : typeof fb.healthScore === 'number' && Number.isFinite(fb.healthScore)
        ? Math.round(fb.healthScore)
        : fallbackScore,
    0,
    100
  );

  const gradeLabel =
    notes === 0
      ? isZh ? '待启航' : 'Standby'
      : healthScore >= 82
        ? isZh ? '星网通透' : 'Clear orbit'
        : healthScore >= 58
          ? isZh ? '稳态巡航' : 'Steady drift'
          : isZh ? '微淤待疏' : 'Ready to tidy';

  let archetype: string;
  let subtitle: string;
  if (notes === 0) {
    archetype = isZh ? '初醒观测站' : 'Blank-slate observatory';
    subtitle = isZh ? '第一颗星体正在等待点亮' : 'Waiting for your first note to enter orbit';
  } else if (brokenLinkCount >= 12 || (notes >= 20 && brokenLinkCount / notes >= 0.08)) {
    archetype = isZh ? '平行宇宙建筑师' : 'Multiverse architect';
    subtitle = isZh ? '脑洞比建页快，先立牌坊再填坑' : 'Ideas outrun new pages; red links everywhere';
  } else if (orphanRate >= 45 && notes >= 25) {
    archetype = isZh ? '赛博仓鼠症' : 'Digital hamster syndrome';
    subtitle = isZh ? '只囤不连的收藏家，每篇都是秘密宝藏' : 'Collected plenty of gems, still mostly unlinked';
  } else if (inboxCount >= 15) {
    archetype = isZh ? '深夜闪念收藏家' : 'Midnight thought collector';
    subtitle = isZh ? '灵感来得比归档快，缓冲带已满载' : 'Captures arrive faster than sorting nights';
  } else if (duplicateCount >= 4) {
    archetype = isZh ? '重名分身爱好者' : 'Doppelganger archivist';
    subtitle = isZh ? '同一个念头，在不同角落各写了一遍' : 'Same concept planted across multiple folders';
  } else if (healthScore >= 82 && linkedRate >= 65) {
    archetype = isZh ? '双链永动机' : 'Perpetual link weaver';
    subtitle = isZh ? '脉络通透紧实，思想自带引力场' : 'Tightly woven web with strong recall gravity';
  } else if (words >= 200_000 || (notes >= 15 && words / notes >= 650)) {
    archetype = isZh ? '深海长文潜水员' : 'Deep-water essayist';
    subtitle = isZh ? '写得沉静扎实，偏爱长篇慢思考' : 'Long-form thinker favoring depth over fragments';
  } else {
    archetype = isZh ? '自由生长星海' : 'Organic drift galaxy';
    subtitle = isZh ? '留白与连接并存，按自己的呼吸节奏生长' : 'Balanced space and links growing at its own pace';
  }

  const rows: [VaultCheckupRow, VaultCheckupRow, VaultCheckupRow, VaultCheckupRow] = [
    {
      label: isZh ? '双向建链率' : 'Link coverage',
      value: `${linkedRate}%`,
      detail: isZh ? `${formatCompactCount(notes)} 篇笔记` : `${formatCompactCount(notes)} notes`,
      tone: linkedRate >= 65 ? 'good' : linkedRate < 35 && notes > 0 ? 'warn' : 'neutral'
    },
    {
      label: isZh ? '未解析断链' : 'Broken links',
      value: formatCompactCount(brokenLinkCount),
      detail: brokenLinkCount === 0
        ? (isZh ? '链路洁净' : 'All clear')
        : (isZh ? '待点亮或重连' : 'Pending links'),
      tone: brokenLinkCount === 0 ? 'good' : brokenLinkCount >= 10 ? 'warn' : 'neutral'
    },
    {
      label: isZh ? '孤立笔记' : 'Orphan notes',
      value: formatCompactCount(orphanCount),
      detail: `${orphanRate}%`,
      tone: orphanRate <= 20 ? 'good' : orphanRate >= 45 ? 'warn' : 'neutral'
    },
    recoveredDatesCount > 0
      ? {
          label: isZh ? '同步日期纠偏' : 'Sync dates recovered',
          value: formatCompactCount(recoveredDatesCount),
          detail: isZh ? '已还原真实时间线' : 'True timeline restored',
          tone: 'good'
        }
      : {
          label: isZh ? '静置沉淀占比' : 'Quiet archive (>180d)',
          value: `${staleRate}%`,
          detail: inboxCount > 0
            ? (isZh ? `缓冲闪念 ${formatCompactCount(inboxCount)} 篇` : `${formatCompactCount(inboxCount)} in inbox`)
            : (isZh ? '常青与旧知并存' : 'Evergreen & past notes'),
          tone: 'neutral'
        }
  ];

  const rxPool: string[] = [];
  if (brokenLinkCount > 0) {
    rxPool.push(
      isZh
        ? `点亮或重连 ${formatCompactCount(brokenLinkCount)} 处未解析红链`
        : `Link or create pages for ${formatCompactCount(brokenLinkCount)} broken links`
    );
  }
  if (orphanCount > 0) {
    const sampleN = Math.min(orphanCount, 3);
    rxPool.push(
      isZh
        ? `从 ${formatCompactCount(orphanCount)} 篇孤岛中挑 ${sampleN} 篇补上双链`
        : `Weave ${sampleN} of ${formatCompactCount(orphanCount)} orphan notes back into orbit`
    );
  }
  if (inboxCount >= 5) {
    rxPool.push(
      isZh
        ? `花 5 分钟替 ${formatCompactCount(inboxCount)} 篇闪念选个落脚目录`
        : `Take 5 minutes to file ${formatCompactCount(inboxCount)} inbox captures`
    );
  }
  if (duplicateCount >= 2) {
    rxPool.push(
      isZh
        ? `对照整理 ${formatCompactCount(duplicateCount)} 组同名笔记，保留主档案`
        : `Review ${formatCompactCount(duplicateCount)} duplicate title groups into one canonical note`
    );
  }
  if (rxPool.length === 0) {
    rxPool.push(
      isZh
        ? '保持当下写作节律，偶尔回访一篇沉睡旧知'
        : 'Keep your steady cadence and revisit one older note this week'
    );
  }
  if (rxPool.length === 1) {
    rxPool.push(
      isZh
        ? '把本周反复提到的一个概念沉淀成常青卡片'
        : 'Distill one recurring idea from this week into an evergreen note'
    );
  }

  const rxLines: [string, string] = [
    `Rx 01 · ${rxPool[0]}`,
    `Rx 02 · ${rxPool[1]}`
  ];

  const recoveredBadge =
    recoveredDatesCount > 0
      ? isZh
        ? `已纠偏 ${formatCompactCount(recoveredDatesCount)} 篇同步日期`
        : `${formatCompactCount(recoveredDatesCount)} sync dates recovered`
      : null;

  return {
    archetype,
    subtitle,
    gradeLabel,
    healthScore,
    rows,
    rxLines,
    recoveredBadge
  };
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

  const fallbackHealth: PostcardHealthSnapshot = {
    orphanCount: dataset.summary.orphanCount,
    brokenLinkCount: dataset.summary.brokenLinks,
    duplicateCount: dataset.summary.duplicateGroupCount,
    inboxCount: dataset.summary.bufferCount
  };

  return {
    stats,
    points,
    anchors,
    links,
    ringLabels,
    personaLabel: computeVaultPersona(stats, lang),
    checkup: computeVaultCheckup(stats, lang, fallbackHealth)
  };
}

export function redactPostcardText(
  scene: PostcardSceneData,
  opts: PostcardRenderOptions
): RedactedPostcardText {
  const isZh = opts.lang === 'zh';
  const trimmedCaption = opts.caption.trim();
  const ym = formatYearMonth(scene.stats.dateLabel);
  const isReceipt = opts.content === 'receipt';

  if (opts.privacy === 'pure') {
    return {
      title:
        trimmedCaption ||
        (isReceipt
          ? isZh ? '知识库体检处方单' : 'Vault health checkup'
          : isZh ? '我的知识星海' : 'My knowledge galaxy'),
      subtitle: isReceipt
        ? isZh ? `${ym} · 纯本地脱敏体检` : `${ym} · Local redacted checkup`
        : isZh ? `${ym} · 纯本地知识星轨` : `${ym} · Local knowledge orbit`,
      ringLabels: null,
      anchorLabels: null
    };
  }

  if (opts.privacy === 'structure') {
    return {
      title:
        trimmedCaption ||
        (isReceipt
          ? isZh ? '知识库体检处方单' : 'Vault health checkup'
          : isZh ? '我的知识星海' : 'My knowledge galaxy'),
      subtitle: isReceipt
        ? isZh ? `${ym} · 结构脱敏体检` : `${ym} · Structure-only checkup`
        : isZh ? `${ym} · 结构脱敏星轨` : `${ym} · Structure-only orbit`,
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
      (isReceipt
        ? isZh ? `${scene.stats.dateLabel.trim() || ym} · 本地知识库体检档案` : `${scene.stats.dateLabel.trim() || ym} · Local vault checkup`
        : isZh ? `${scene.stats.dateLabel.trim() || ym} · 本地知识库档案` : `${scene.stats.dateLabel.trim() || ym} · Local vault chart`),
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
  const prefix = opts.content === 'receipt' ? 'orrery-checkup' : 'orrery-postcard';
  return `${prefix}-${stylePart}-${ratioPart}-${datePart}.png`;
}
