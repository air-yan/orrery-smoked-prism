import { createSeededRng } from '../cosmos/types';
import {
  POSTCARD_RING_RATIOS,
  formatCompactCount,
  formatCompactWords,
  getPostcardDimensions,
  redactPostcardText,
  type PostcardRenderOptions,
  type PostcardSceneData,
  type PostcardThemeId,
  type RedactedPostcardText
} from './postcard-model';

interface PostcardPalette {
  isLight: boolean;
  bg0: string;
  bg1: string;
  frameBg: string;
  artBg0: string;
  artBg1: string;
  stubBg: string;
  aurora1: string;
  aurora2: string;
  aurora3: string;
  fg: string;
  muted: string;
  faint: string;
  border: string;
  subtleLine: string;
  tickColor: string;
  glass: string;
  glassShadow: string;
  accent: string;
  coreStroke: string;
  coreFill: string;
  coreAura: string;
  labelHalo: string;
  domainColors: readonly string[];
  prismStops: readonly string[];
  heat: readonly [string, string, string, string, string];
}

const POSTCARD_PALETTES: Record<PostcardThemeId, PostcardPalette> = {
  obsidian: {
    isLight: false,
    bg0: '#07080C',
    bg1: '#0D0F16',
    frameBg: '#12141B',
    artBg0: '#07080C',
    artBg1: '#0E1018',
    stubBg: 'rgba(14,16,23,0.78)',
    aurora1: 'rgba(66,133,244,0.34)',
    aurora2: 'rgba(155,114,203,0.25)',
    aurora3: 'rgba(110,199,206,0.18)',
    fg: '#F2F2F5',
    muted: '#8A8A98',
    faint: '#5E6070',
    border: 'rgba(218,228,255,0.14)',
    subtleLine: 'rgba(218,228,255,0.075)',
    tickColor: 'rgba(218,228,255,0.18)',
    glass: 'rgba(14,16,23,0.80)',
    glassShadow: 'rgba(0,0,0,0.48)',
    accent: '#669DF6',
    coreStroke: '#DFC088',
    coreFill: '#FFF8E8',
    coreAura: 'rgba(223,192,136,0.36)',
    labelHalo: 'rgba(14,16,23,0.72)',
    domainColors: ['#6EC7CE', '#779FC9', '#D88A76', '#DFC088', '#B8A0DC', '#7EB896', '#D6CCB8'],
    prismStops: ['#FFFFFF', '#4285F4', '#9B72CB', '#EA4335', '#FBBC04'],
    heat: [
      'rgba(218,228,255,0.06)',
      'rgba(102,157,246,0.26)',
      'rgba(102,157,246,0.52)',
      'rgba(155,114,203,0.78)',
      '#6EC7CE'
    ]
  },
  warm: {
    isLight: false,
    bg0: '#100F0D',
    bg1: '#171512',
    frameBg: '#1D1B17',
    artBg0: '#100F0D',
    artBg1: '#181512',
    stubBg: 'rgba(24,22,19,0.78)',
    aurora1: 'rgba(217,119,87,0.34)',
    aurora2: 'rgba(246,189,96,0.22)',
    aurora3: 'rgba(184,160,220,0.14)',
    fg: '#F4EFE6',
    muted: '#9A9082',
    faint: '#6A6257',
    border: 'rgba(245,240,230,0.14)',
    subtleLine: 'rgba(245,240,230,0.08)',
    tickColor: 'rgba(245,240,230,0.18)',
    glass: 'rgba(24,22,19,0.80)',
    glassShadow: 'rgba(0,0,0,0.45)',
    accent: '#F0A37E',
    coreStroke: '#DFC088',
    coreFill: '#FFF4DC',
    coreAura: 'rgba(223,192,136,0.38)',
    labelHalo: 'rgba(24,22,19,0.72)',
    domainColors: ['#DFC088', '#D88A76', '#E59866', '#B8A0DC', '#7EB896', '#6EC7CE', '#D6CCB8'],
    prismStops: ['#FFF6EE', '#F6BD60', '#F0A37E', '#D97757', '#DFC088'],
    heat: [
      'rgba(245,240,230,0.06)',
      'rgba(240,163,126,0.28)',
      'rgba(240,163,126,0.52)',
      'rgba(246,189,96,0.78)',
      '#F6BD60'
    ]
  },
  daylight: {
    isLight: true,
    bg0: '#F5F8FE',
    bg1: '#E8F0FC',
    frameBg: '#FFFFFF',
    artBg0: '#E5EEFA',
    artBg1: '#F4F8FE',
    stubBg: 'rgba(255,255,255,0.92)',
    aurora1: 'rgba(56,189,248,0.28)',
    aurora2: 'rgba(129,140,248,0.22)',
    aurora3: 'rgba(244,114,182,0.16)',
    fg: '#0B1324',
    muted: '#52647F',
    faint: '#7B8DA8',
    border: 'rgba(30,58,138,0.16)',
    subtleLine: 'rgba(30,58,138,0.10)',
    tickColor: 'rgba(30,58,138,0.22)',
    glass: 'rgba(255,255,255,0.88)',
    glassShadow: 'rgba(30,64,175,0.12)',
    accent: '#1D4ED8',
    coreStroke: '#1D4ED8',
    coreFill: '#FFFFFF',
    coreAura: 'rgba(29,78,216,0.12)',
    labelHalo: 'rgba(255,255,255,0.80)',
    domainColors: ['#0D9488', '#1D4ED8', '#BE123C', '#B45309', '#6D28D9', '#0369A1', '#475569'],
    prismStops: ['#0EA5E9', '#2563EB', '#7C3AED', '#EC4899', '#F59E0B'],
    heat: [
      'rgba(30,58,138,0.07)',
      'rgba(56,189,248,0.34)',
      'rgba(37,99,235,0.56)',
      'rgba(109,40,217,0.78)',
      '#1D4ED8'
    ]
  },
  alabaster: {
    isLight: true,
    bg0: '#FAF6EE',
    bg1: '#EFE7D8',
    frameBg: '#FFFDF9',
    artBg0: '#ECE3D3',
    artBg1: '#F8F4EB',
    stubBg: 'rgba(255,253,249,0.94)',
    aurora1: 'rgba(234,146,94,0.26)',
    aurora2: 'rgba(245,194,107,0.24)',
    aurora3: 'rgba(166,120,162,0.14)',
    fg: '#1F1914',
    muted: '#6F6356',
    faint: '#938575',
    border: 'rgba(74,52,32,0.17)',
    subtleLine: 'rgba(74,52,32,0.105)',
    tickColor: 'rgba(122,82,42,0.24)',
    glass: 'rgba(255,253,249,0.88)',
    glassShadow: 'rgba(102,68,36,0.11)',
    accent: '#B84D27',
    coreStroke: '#9A6B2F',
    coreFill: '#FFFDF9',
    coreAura: 'rgba(154,107,47,0.12)',
    labelHalo: 'rgba(255,253,249,0.84)',
    domainColors: ['#1E6B5C', '#334B7E', '#B84D27', '#A16207', '#7E3B6B', '#854D0E', '#57534E'],
    prismStops: ['#9A3412', '#C25934', '#D97757', '#C98212', '#7E5A9B'],
    heat: [
      'rgba(74,52,32,0.07)',
      'rgba(217,119,87,0.30)',
      'rgba(194,89,52,0.54)',
      'rgba(154,52,18,0.78)',
      '#9A3412'
    ]
  }
};

const SANS_FONT = 'Inter, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
const MONO_FONT = '"JetBrains Mono", "SFMono-Regular", Menlo, Consolas, monospace';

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

function buildHeatmapLevels(
  heatmap: ReadonlyArray<[string, number]>,
  totalCells: number
): number[] {
  const levels = new Array<number>(totalCells).fill(0);
  if (heatmap.length === 0 || totalCells <= 0) return levels;

  const slice = heatmap.slice(-totalCells);
  const offset = Math.max(0, totalCells - slice.length);
  let maxVal = 0;
  for (let i = 0; i < slice.length; i++) {
    const val = Number.isFinite(slice[i][1]) ? Math.max(0, slice[i][1]) : 0;
    if (val > maxVal) maxVal = val;
  }
  if (maxVal <= 0) return levels;

  for (let i = 0; i < slice.length; i++) {
    const val = Number.isFinite(slice[i][1]) ? Math.max(0, slice[i][1]) : 0;
    if (val <= 0) {
      levels[offset + i] = 0;
      continue;
    }
    const ratio = val / maxVal;
    levels[offset + i] = ratio < 0.25 ? 1 : ratio < 0.52 ? 2 : ratio < 0.78 ? 3 : 4;
  }
  return levels;
}

function drawHeatmapBlock(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  pal: PostcardPalette,
  heatmap: ReadonlyArray<[string, number]>,
  cols: number,
  rows: number,
  alignLeft = false
): void {
  const safeCols = Math.max(1, cols);
  const safeRows = Math.max(1, rows);
  const gap = Math.max(2, Math.floor(Math.min(w / safeCols, h / safeRows) * 0.24));
  const cellW = (w - gap * (safeCols - 1)) / safeCols;
  const cellH = (h - gap * (safeRows - 1)) / safeRows;
  const cell = Math.max(2, Math.min(cellW, cellH));
  const totalW = safeCols * cell + (safeCols - 1) * gap;
  const totalH = safeRows * cell + (safeRows - 1) * gap;
  const ox = alignLeft ? x : x + (w - totalW) / 2;
  const oy = y + (h - totalH) / 2;

  const levels = buildHeatmapLevels(heatmap, safeCols * safeRows);
  for (let c = 0; c < safeCols; c++) {
    for (let r = 0; r < safeRows; r++) {
      const idx = c * safeRows + r;
      const lv = levels[idx] ?? 0;
      ctx.fillStyle = pal.heat[lv];
      drawRoundedRectPath(
        ctx,
        ox + c * (cell + gap),
        oy + r * (cell + gap),
        cell,
        cell,
        Math.max(1.5, cell * 0.24)
      );
      ctx.fill();
    }
  }
}

function drawAstrolabeScene(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  pal: PostcardPalette,
  scene: PostcardSceneData,
  redacted: RedactedPostcardText
): void {
  // Subtle galactic halo (soft luminous nebula in dark; clean porcelain aura in light)
  if (pal.isLight) {
    const halo = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius * 1.08);
    halo.addColorStop(0, 'rgba(255,255,255,0.72)');
    halo.addColorStop(0.52, 'rgba(255,255,255,0.22)');
    halo.addColorStop(1, 'transparent');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.08, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const halo = ctx.createRadialGradient(cx, cy, radius * 0.05, cx, cy, radius * 1.15);
    halo.addColorStop(0, 'rgba(102,157,246,0.16)');
    halo.addColorStop(0.55, 'rgba(155,114,203,0.07)');
    halo.addColorStop(1, 'transparent');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.15, 0, Math.PI * 2);
    ctx.fill();
  }

  // Engraved 5° / 15° / 30° compass degree ticks around outer ring
  ctx.save();
  const outerR = radius * 0.985;
  for (let deg = 0; deg < 360; deg += 5) {
    const rad = (deg * Math.PI) / 180;
    const major = deg % 30 === 0;
    const mid = deg % 15 === 0;
    const len = major ? 9 : mid ? 5.5 : 3;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * (outerR - len), cy + Math.sin(rad) * (outerR - len));
    ctx.lineTo(cx + Math.cos(rad) * outerR, cy + Math.sin(rad) * outerR);
    ctx.strokeStyle = major ? pal.border : pal.tickColor;
    ctx.lineWidth = major ? 1.2 : 0.8;
    ctx.stroke();
  }
  ctx.restore();

  // 5 PARA concentric orbital rings
  POSTCARD_RING_RATIOS.forEach((rr, idx) => {
    const r = radius * rr;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = idx === 1 ? pal.border : pal.subtleLine;
    ctx.lineWidth = idx === 1 ? (pal.isLight ? 1.5 : 1.4) : pal.isLight ? 1.1 : 1;
    if (idx === 3) ctx.setLineDash([4, 6]);
    ctx.stroke();
    ctx.restore();

    if (redacted.ringLabels) {
      const label = redacted.ringLabels[idx] ?? '';
      if (label) {
        ctx.save();
        ctx.font = `600 ${Math.max(11, Math.round(radius * 0.036))}px ${SANS_FONT}`;
        ctx.fillStyle = pal.isLight ? pal.muted : pal.faint;
        ctx.textAlign = 'center';
        ctx.fillText(label, cx, cy - r - 7, radius * 0.44);
        ctx.restore();
      }
    }
  });

  // Real link curves between notes
  if (scene.links.length > 0) {
    const curveRng = createSeededRng(20261222);
    ctx.save();
    for (const link of scene.links) {
      const color = pal.domainColors[Math.abs(link.domainIdx) % pal.domainColors.length];
      const x1 = cx + link.x1 * radius;
      const y1 = cy + link.y1 * radius;
      const x2 = cx + link.x2 * radius;
      const y2 = cy + link.y2 * radius;
      const ctrlX = cx + (curveRng() - 0.5) * radius * 0.16;
      const ctrlY = cy + (curveRng() - 0.5) * radius * 0.16;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(ctrlX, ctrlY, x2, y2);
      ctx.strokeStyle = color;
      ctx.globalAlpha = pal.isLight ? 0.22 : 0.13;
      ctx.lineWidth = pal.isLight ? 1.05 : 0.9;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Real note star particles (subtle ambient dust if vault has 0 notes)
  if (scene.points.length > 0) {
    ctx.save();
    for (const pt of scene.points) {
      const color = pal.domainColors[Math.abs(pt.domainIdx) % pal.domainColors.length];
      const x = cx + pt.nx * radius;
      const y = cy + pt.ny * radius;
      ctx.beginPath();
      ctx.arc(x, y, pt.size, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = pt.ringIdx === 4 ? (pal.isLight ? 0.38 : 0.28) : pal.isLight ? 0.82 : 0.78;
      ctx.fill();
    }
    ctx.restore();
  } else {
    const emptyRng = createSeededRng(4041222);
    ctx.save();
    for (let i = 0; i < 36; i++) {
      const rr = POSTCARD_RING_RATIOS[i % POSTCARD_RING_RATIOS.length];
      const ang = emptyRng() * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(
        cx + Math.cos(ang) * radius * rr,
        cy + Math.sin(ang) * radius * rr,
        1.1 + emptyRng() * 1.2,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = pal.faint;
      ctx.globalAlpha = pal.isLight ? 0.24 : 0.28;
      ctx.fill();
    }
    ctx.restore();
  }

  // Domain anchor planets + privacy-gated labels
  scene.anchors.forEach((anchor, idx) => {
    const color = pal.domainColors[anchor.colorIdx % pal.domainColors.length];
    const ax = cx + Math.cos(anchor.angle) * radius * 0.44;
    const ay = cy + Math.sin(anchor.angle) * radius * 0.44;

    if (pal.isLight) {
      // Crisp mineral medallion: tinted halo ring + solid jewel dot + white rim
      ctx.beginPath();
      ctx.arc(ax, ay, Math.max(9, radius * 0.03), 0, Math.PI * 2);
      ctx.fillStyle = `${color}1E`;
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = `${color}66`;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(ax, ay, Math.max(4.8, radius * 0.017), 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();
    } else {
      const glow = ctx.createRadialGradient(ax, ay, 1, ax, ay, radius * 0.075);
      glow.addColorStop(0, color);
      glow.addColorStop(0.4, `${color}55`);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(ax, ay, radius * 0.075, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(ax, ay, Math.max(4.5, radius * 0.017), 0, Math.PI * 2);
      ctx.fillStyle = '#FFF9EB';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = color;
      ctx.stroke();
    }

    if (redacted.anchorLabels) {
      const label = redacted.anchorLabels[idx] ?? '';
      if (label) {
        const fontSize = Math.max(12, Math.round(radius * 0.042));
        const maxLabelW = radius * 0.42;
        ctx.save();
        ctx.font = `600 ${fontSize}px ${SANS_FONT}`;
        ctx.textAlign = 'center';
        const ly = ay + radius * 0.074;
        if (pal.isLight) {
          const measured = Math.min(maxLabelW, ctx.measureText(label).width);
          drawRoundedRectPath(
            ctx,
            ax - measured / 2 - 7,
            ly - fontSize + 1,
            measured + 14,
            fontSize + 6,
            6
          );
          ctx.fillStyle = pal.labelHalo;
          ctx.fill();
        }
        ctx.fillStyle = pal.fg;
        ctx.fillText(label, ax, ly, maxLabelW);
        ctx.restore();
      }
    }
  });

  // Central Astrolabe core
  if (pal.isLight) {
    // Crisp double-ring engraved optical lens core (no blurry smudge)
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(14, radius * 0.056), 0, Math.PI * 2);
    ctx.fillStyle = pal.labelHalo;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = pal.coreStroke;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(20, radius * 0.082), -0.6, 2.2);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = `${pal.coreStroke}88`;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(5.5, radius * 0.022), 0, Math.PI * 2);
    ctx.fillStyle = pal.coreStroke;
    ctx.fill();
  } else {
    const cg = ctx.createRadialGradient(cx, cy, 2, cx, cy, radius * 0.13);
    cg.addColorStop(0, pal.coreFill);
    cg.addColorStop(0.38, pal.coreAura);
    cg.addColorStop(1, 'transparent');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.13, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(6, radius * 0.022), 0, Math.PI * 2);
    ctx.fillStyle = pal.coreFill;
    ctx.fill();
  }
}

function drawReceiptScene(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  pal: PostcardPalette,
  scene: PostcardSceneData,
  redacted: RedactedPostcardText,
  isZh: boolean,
  showBottomHeatmap: boolean
): void {
  const c = scene.checkup;
  const compact = h < 500 || w / Math.max(1, h) > 1.48;
  const padX = Math.max(22, Math.min(48, Math.round(w * 0.045)));
  const padY = Math.max(16, Math.min(38, Math.round(h * 0.04)));
  const bx = x + padX;
  const by = y + padY;
  const bw = Math.max(220, w - padX * 2);
  const bh = Math.max(220, h - padY * 2);

  // Subtle specimen sheet panel
  ctx.save();
  ctx.shadowColor = pal.glassShadow;
  ctx.shadowBlur = pal.isLight ? 22 : 16;
  ctx.shadowOffsetY = pal.isLight ? 6 : 4;
  drawRoundedRectPath(ctx, bx, by, bw, bh, 16);
  ctx.fillStyle = pal.glass;
  ctx.fill();
  ctx.restore();

  drawRoundedRectPath(ctx, bx, by, bw, bh, 16);
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Top prism hairline accent
  const topLineGrad = ctx.createLinearGradient(bx, by, bx + bw, by);
  topLineGrad.addColorStop(0, 'transparent');
  topLineGrad.addColorStop(0.2, pal.prismStops[1]);
  topLineGrad.addColorStop(0.55, pal.prismStops[2]);
  topLineGrad.addColorStop(0.82, pal.prismStops[3]);
  topLineGrad.addColorStop(1, 'transparent');
  ctx.save();
  ctx.fillStyle = topLineGrad;
  ctx.globalAlpha = pal.isLight ? 0.68 : 0.5;
  ctx.fillRect(bx + 20, by, bw - 40, 2);
  ctx.restore();

  const innerPadX = Math.max(24, Math.min(48, Math.round(bw * 0.06)));
  const innerPadY = Math.max(20, Math.min(40, Math.round(bh * 0.055)));
  const ix = bx + innerPadX;
  const iw = bw - innerPadX * 2;
  let curY = by + innerPadY;

  // Header metadata row (zero brand words — strictly privacy-redacted)
  const serial = `NO. ${String(Math.max(0, Math.round(scene.stats.totalNotes))).padStart(4, '0')}`;
  const headerTag = `${isZh ? '观测档案' : 'CHECKUP LOG'} · ${serial} · ${c.gradeLabel}`;
  ctx.font = `600 ${compact ? 12 : 14}px ${MONO_FONT}`;
  ctx.fillStyle = pal.accent;
  ctx.textAlign = 'left';
  ctx.fillText(headerTag, ix, curY + 12, iw * (c.recoveredBadge ? 0.64 : 1));

  if (c.recoveredBadge) {
    ctx.font = `500 ${compact ? 11.5 : 13}px ${MONO_FONT}`;
    ctx.fillStyle = pal.muted;
    ctx.textAlign = 'right';
    ctx.fillText(c.recoveredBadge, ix + iw, curY + 12, iw * 0.36);
  }
  curY += compact ? 28 : 42;

  // Hero diagnosis block + circular health score dial
  const dialR = compact
    ? Math.max(32, Math.min(42, Math.round(bh * 0.115)))
    : Math.max(46, Math.min(62, Math.round(Math.min(bw, bh) * 0.1)));
  const dialCx = ix + iw - dialR - 4;
  const dialCy = curY + dialR + 4;
  const heroTextW = Math.max(140, iw - dialR * 2 - 30);

  ctx.textAlign = 'left';
  const archFontSize = compact
    ? Math.max(25, Math.min(34, Math.round(bw * 0.036)))
    : Math.max(36, Math.min(48, Math.round(bw * 0.058)));
  ctx.font = `700 ${archFontSize}px ${SANS_FONT}`;
  ctx.fillStyle = pal.fg;
  ctx.fillText(c.archetype, ix, curY + archFontSize, heroTextW);

  const subFontSize = compact ? 14.5 : 18;
  ctx.font = `500 ${subFontSize}px ${SANS_FONT}`;
  ctx.fillStyle = pal.muted;
  ctx.fillText(c.subtitle, ix, curY + archFontSize + (compact ? 25 : 34), heroTextW);

  if (!compact && redacted.subtitle) {
    ctx.font = `500 13.5px ${MONO_FONT}`;
    ctx.fillStyle = pal.faint;
    ctx.fillText(redacted.subtitle, ix, curY + archFontSize + 62, heroTextW);
  }

  // Score dial (precision observatory gauge)
  const scoreFrac = Math.max(0, Math.min(1, c.healthScore / 100));
  ctx.save();
  ctx.beginPath();
  ctx.arc(dialCx, dialCy, dialR, 0, Math.PI * 2);
  ctx.strokeStyle = pal.subtleLine;
  ctx.lineWidth = compact ? 5.5 : 7;
  ctx.stroke();

  if (scoreFrac > 0) {
    ctx.beginPath();
    ctx.arc(dialCx, dialCy, dialR, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * scoreFrac);
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = compact ? 5.5 : 7;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(dialCx, dialCy, dialR - 10, 0, Math.PI * 2);
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.font = `700 ${compact ? 24 : 32}px ${MONO_FONT}`;
  ctx.fillStyle = pal.fg;
  ctx.fillText(String(c.healthScore), dialCx, dialCy + (compact ? 6 : 8));
  ctx.font = `500 ${compact ? 10.5 : 12}px ${MONO_FONT}`;
  ctx.fillStyle = pal.muted;
  ctx.fillText('/ 100', dialCx, dialCy + (compact ? 20 : 27));
  ctx.restore();

  curY += Math.max(dialR * 2 + 16, archFontSize + (compact ? 42 : 82));

  // Dashed clinical divider helper
  const drawDashRule = (ry: number) => {
    ctx.save();
    ctx.setLineDash([5, 6]);
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(ix, ry);
    ctx.lineTo(ix + iw, ry);
    ctx.stroke();
    ctx.restore();
  };
  drawDashRule(curY);
  curY += compact ? 18 : 26;

  // Anchor Rx footer cleanly near bottom of specimen card so tall/square cards have zero dead space
  const hmStripH = !compact && showBottomHeatmap ? 46 : 0;
  const rxBlockH = (compact ? 86 : 112) + hmStripH;
  const rxTopY = by + bh - innerPadY - rxBlockH;
  const rowsZoneH = Math.max(108, rxTopY - curY - 12);

  const toneColor = (tone: 'good' | 'warn' | 'neutral') => {
    if (tone === 'good') return pal.domainColors[0];
    if (tone === 'warn') return pal.domainColors[2];
    return pal.accent;
  };

  // Compute proportional bar fill (0.08..1.0) per checkup row for precision gauge balance
  const rowRatios = [
    Math.max(0.06, Math.min(1, scene.stats.linkedRate / 100)),
    c.rows[1].tone === 'good' ? 1 : Math.max(0.14, Math.min(1, 1 - Math.min(20, scene.stats.health?.brokenLinkCount ?? 0) / 22)),
    Math.max(0.08, Math.min(1, 1 - (scene.stats.health?.orphanRate ?? (100 - scene.stats.linkedRate)) / 100)),
    c.rows[3].tone === 'good' ? 0.92 : Math.max(0.12, Math.min(1, 1 - (scene.stats.health?.staleRate ?? 25) / 100))
  ];

  const drawGaugeBar = (gx: number, gy: number, gw: number, frac: number, color: string) => {
    ctx.save();
    drawRoundedRectPath(ctx, gx, gy, gw, 4, 2);
    ctx.fillStyle = pal.subtleLine;
    ctx.fill();
    drawRoundedRectPath(ctx, gx, gy, Math.max(10, gw * frac), 4, 2);
    ctx.fillStyle = color;
    ctx.globalAlpha = pal.isLight ? 0.78 : 0.72;
    ctx.fill();
    ctx.restore();
  };

  if (compact) {
    // 2x2 grid for wide/compact boxes
    const colGap = 32;
    const colW = (iw - colGap) / 2;
    const rowStep = Math.max(52, Math.floor(rowsZoneH / 2));
    c.rows.forEach((r, idx) => {
      const col = idx % 2;
      const rowIdx = Math.floor(idx / 2);
      const rx = ix + col * (colW + colGap);
      const ry = curY + rowIdx * rowStep;
      const colTone = toneColor(r.tone);

      ctx.save();
      ctx.beginPath();
      ctx.arc(rx + 4, ry + 12, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = colTone;
      ctx.fill();
      ctx.restore();

      ctx.textAlign = 'left';
      ctx.font = `600 15px ${SANS_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.fillText(r.label, rx + 16, ry + 17, colW * 0.58);

      ctx.textAlign = 'right';
      ctx.font = `700 21px ${MONO_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.fillText(r.value, rx + colW, ry + 18, colW * 0.36);

      ctx.textAlign = 'left';
      ctx.font = `500 12.5px ${SANS_FONT}`;
      ctx.fillStyle = pal.muted;
      ctx.fillText(r.detail, rx + 16, ry + 37, colW - 18);

      drawGaugeBar(rx + 16, ry + 48, colW - 16, rowRatios[idx] ?? 0.5, colTone);
    });
  } else {
    // Tall/square precision receipt rows — fill full middle zone smoothly
    const rowStep = Math.max(64, Math.min(134, Math.floor(rowsZoneH / 4)));
    const startOffset = Math.max(0, Math.floor((rowsZoneH - rowStep * 4) * 0.35));
    c.rows.forEach((r, idx) => {
      const ry = curY + startOffset + idx * rowStep;
      const midY = ry + Math.round(rowStep * 0.34);
      const colTone = toneColor(r.tone);

      ctx.save();
      ctx.beginPath();
      ctx.arc(ix + 6, midY - 5, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = colTone;
      ctx.fill();
      ctx.restore();

      ctx.textAlign = 'left';
      ctx.font = `600 20px ${SANS_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.fillText(r.label, ix + 22, midY, iw * 0.54);

      ctx.font = `500 14.5px ${SANS_FONT}`;
      ctx.fillStyle = pal.muted;
      ctx.fillText(r.detail, ix + 22, midY + 25, iw * 0.62);

      ctx.textAlign = 'right';
      ctx.font = `700 29px ${MONO_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.fillText(r.value, ix + iw, midY + 8, iw * 0.34);

      drawGaugeBar(ix + 22, midY + 40, iw - 22, rowRatios[idx] ?? 0.5, colTone);

      if (idx < c.rows.length - 1) {
        ctx.save();
        ctx.strokeStyle = pal.subtleLine;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(ix, ry + rowStep - 6);
        ctx.lineTo(ix + iw, ry + rowStep - 6);
        ctx.stroke();
        ctx.restore();
      }
    });
  }

  // Dashed clinical divider 2 + Rx notes anchored cleanly at bottom
  let rxY = rxTopY;
  drawDashRule(rxY);
  rxY += compact ? 22 : 30;

  ctx.textAlign = 'left';
  ctx.font = `600 ${compact ? 11.5 : 13}px ${MONO_FONT}`;
  ctx.fillStyle = pal.accent;
  ctx.fillText(isZh ? '观测建议 · PURE LOCAL RX' : 'OBSERVATORY NOTES · PURE LOCAL RX', ix, rxY, iw);
  rxY += compact ? 24 : 32;

  ctx.font = `500 ${compact ? 14 : 17}px ${SANS_FONT}`;
  ctx.fillStyle = pal.fg;
  ctx.fillText(c.rxLines[0], ix, rxY, iw);
  rxY += compact ? 22 : 28;
  ctx.fillStyle = pal.muted;
  ctx.fillText(c.rxLines[1], ix, rxY, iw);

  if (!compact && showBottomHeatmap) {
    drawHeatmapBlock(
      ctx,
      ix,
      rxY + 18,
      iw,
      30,
      pal,
      scene.stats.heatmap,
      38,
      3,
      true
    );
  }
}

export function renderPostcardCanvas(
  canvas: HTMLCanvasElement,
  scene: PostcardSceneData,
  opts: PostcardRenderOptions
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { width: W, height: H } = getPostcardDimensions(opts.ratio);
  canvas.width = W;
  canvas.height = H;

  const pal = POSTCARD_PALETTES[opts.theme];
  const redacted = redactPostcardText(scene, opts);
  const isTall = H > W;
  const isSquare = W === H;
  const isZh = opts.lang === 'zh';

  const countStr = formatCompactCount(scene.stats.totalNotes);
  const wordsStr = formatCompactWords(scene.stats.totalWords);
  const linkedStr = `${Math.max(0, Math.min(100, Math.round(scene.stats.linkedRate)))}%`;
  const streakStr = isZh
    ? `${Math.max(0, Math.round(scene.stats.currentStreak))} 天`
    : `${Math.max(0, Math.round(scene.stats.currentStreak))}d`;
  const inlineSummary = isZh
    ? `${countStr} 篇笔记  ·  ${wordsStr} 字  ·  ${linkedStr} 建链  ·  连击 ${streakStr}`
    : `${countStr} NOTES  ·  ${wordsStr} WORDS  ·  ${linkedStr} LINKED  ·  ${streakStr} STREAK`;
  const safeDate = scene.stats.dateLabel.trim() || '2026.12.22';

  // Base background
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, pal.bg0);
  bgGrad.addColorStop(1, pal.bg1);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Bottom cosmic horizon aurora wash
  const aur1 = ctx.createRadialGradient(W * 0.48, H * 1.02, 10, W * 0.48, H * 1.02, W * 0.65);
  aur1.addColorStop(0, pal.aurora1);
  aur1.addColorStop(0.55, pal.aurora2);
  aur1.addColorStop(1, 'transparent');
  ctx.fillStyle = aur1;
  ctx.fillRect(0, 0, W, H);

  const aur2 = ctx.createRadialGradient(W * 0.78, H * 0.96, 10, W * 0.78, H * 0.96, W * 0.42);
  aur2.addColorStop(0, pal.aurora3);
  aur2.addColorStop(1, 'transparent');
  ctx.fillStyle = aur2;
  ctx.fillRect(0, 0, W, H);

  // Subtle ambient starfield
  const bgRng = createSeededRng(771);
  ctx.save();
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = pal.faint;
    ctx.globalAlpha = 0.2 + bgRng() * 0.4;
    ctx.beginPath();
    ctx.arc(bgRng() * W, bgRng() * H, 0.8 + bgRng() * 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // ---- STYLE 3: Gallery Frame (Matte Outer Frame + Debossed Fine-Art Mat) ----
  if (opts.style === 'gallery') {
    const pad = Math.round(Math.min(W, H) * 0.055);
    const footH = Math.round(Math.min(W, H) * 0.13);
    ctx.fillStyle = pal.frameBg;
    ctx.fillRect(0, 0, W, H);

    const artX = pad;
    const artY = pad;
    const artW = W - pad * 2;
    const artH = H - pad - footH;
    const artGrad = ctx.createLinearGradient(artX, artY, artX + artW, artY + artH);
    artGrad.addColorStop(0, pal.artBg0);
    artGrad.addColorStop(1, pal.artBg1);

    ctx.save();
    drawRoundedRectPath(ctx, artX, artY, artW, artH, 14);
    ctx.clip();
    ctx.fillStyle = artGrad;
    ctx.fillRect(artX, artY, artW, artH);
    ctx.fillStyle = aur1;
    ctx.fillRect(artX, artY, artW, artH);
    ctx.fillStyle = aur2;
    ctx.fillRect(artX, artY, artW, artH);

    if (opts.content === 'receipt') {
      drawReceiptScene(ctx, artX, artY, artW, artH, pal, scene, redacted, isZh, true);
    } else if (opts.content === 'heatmap') {
      drawHeatmapBlock(
        ctx,
        artX + artW * 0.08,
        artY + artH * 0.28,
        artW * 0.84,
        artH * 0.44,
        pal,
        scene.stats.heatmap,
        isTall ? 26 : 52,
        7
      );
    } else if (opts.content === 'hybrid') {
      const rad = Math.min(artW * 0.32, artH * 0.3);
      drawAstrolabeScene(ctx, artX + artW * 0.5, artY + artH * 0.4, rad, pal, scene, redacted);
      drawHeatmapBlock(
        ctx,
        artX + artW * 0.12,
        artY + artH * 0.77,
        artW * 0.76,
        artH * 0.15,
        pal,
        scene.stats.heatmap,
        isTall ? 30 : 52,
        7
      );
    } else {
      const rad = Math.min(artW, artH) * 0.42;
      drawAstrolabeScene(ctx, artX + artW * 0.5, artY + artH * 0.5, rad, pal, scene, redacted);
    }
    ctx.restore();

    // Debossed double museum mat bevel
    drawRoundedRectPath(ctx, artX, artY, artW, artH, 14);
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    drawRoundedRectPath(ctx, artX + 5, artY + 5, artW - 10, artH - 10, 10);
    ctx.strokeStyle = pal.subtleLine;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Gallery margin typography outside artwork
    if (isTall || isSquare) {
      const fy1 = artY + artH + footH * 0.4;
      const fy2 = artY + artH + footH * 0.74;
      ctx.font = `600 ${Math.round(Math.min(W, H) * 0.026)}px ${SANS_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.textAlign = 'left';
      ctx.fillText(redacted.title, artX + 4, fy1, artW * (opts.showWatermark ? 0.64 : 0.96));

      if (opts.showWatermark) {
        ctx.font = `500 ${Math.round(Math.min(W, H) * 0.015)}px ${MONO_FONT}`;
        ctx.fillStyle = pal.faint;
        ctx.textAlign = 'right';
        ctx.fillText('ORRERY SMOKED PRISM', W - artX - 4, fy1, artW * 0.34);
      }

      ctx.font = `500 ${Math.round(Math.min(W, H) * 0.016)}px ${MONO_FONT}`;
      ctx.fillStyle = pal.muted;
      ctx.textAlign = 'left';
      ctx.fillText(inlineSummary, artX + 4, fy2, artW - 8);
    } else {
      const fy = artY + artH + footH * 0.56;
      ctx.font = `600 ${Math.round(Math.min(W, H) * 0.025)}px ${SANS_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.textAlign = 'left';
      ctx.fillText(redacted.title, artX + 4, fy, artW * 0.3);

      ctx.font = `500 ${Math.round(Math.min(W, H) * 0.0165)}px ${MONO_FONT}`;
      ctx.fillStyle = pal.muted;
      ctx.textAlign = 'center';
      ctx.fillText(inlineSummary, W / 2, fy, artW * 0.44);

      if (opts.showWatermark) {
        ctx.font = `500 ${Math.round(Math.min(W, H) * 0.0145)}px ${MONO_FONT}`;
        ctx.fillStyle = pal.faint;
        ctx.textAlign = 'right';
        ctx.fillText('ORRERY SMOKED PRISM', W - artX - 4, fy, artW * 0.24);
      }
    }
    return;
  }

  // ---- STYLE 2: Prism Collector Ticket ----
  if (opts.style === 'ticket') {
    const m = Math.round(Math.min(W, H) * 0.04);
    const cardX = m;
    const cardY = m;
    const cardW = W - m * 2;
    const cardH = H - m * 2;
    const radCorner = 24;

    ctx.save();
    drawRoundedRectPath(ctx, cardX, cardY, cardW, cardH, radCorner);
    ctx.fillStyle = pal.isLight ? pal.artBg0 : 'rgba(13,15,22,0.72)';
    ctx.fill();
    ctx.clip();

    const splitVert = isTall || isSquare;
    const artBox = splitVert
      ? { x: cardX, y: cardY, w: cardW, h: cardH * 0.62 }
      : { x: cardX, y: cardY, w: cardW * 0.62, h: cardH };
    const infoBox = splitVert
      ? { x: cardX, y: cardY + cardH * 0.62, w: cardW, h: cardH * 0.38 }
      : { x: cardX + cardW * 0.62, y: cardY, w: cardW * 0.38, h: cardH };

    if (pal.isLight) {
      ctx.fillStyle = pal.stubBg;
      ctx.fillRect(infoBox.x, infoBox.y, infoBox.w, infoBox.h);
    }

    if (opts.content === 'receipt') {
      drawReceiptScene(ctx, artBox.x, artBox.y, artBox.w, artBox.h, pal, scene, redacted, isZh, false);
    } else if (opts.content === 'heatmap') {
      drawHeatmapBlock(
        ctx,
        artBox.x + artBox.w * 0.08,
        artBox.y + artBox.h * 0.3,
        artBox.w * 0.84,
        artBox.h * 0.42,
        pal,
        scene.stats.heatmap,
        isTall ? 26 : 44,
        7
      );
    } else if (opts.content === 'hybrid') {
      const r = Math.min(artBox.w * 0.36, artBox.h * 0.34);
      drawAstrolabeScene(
        ctx,
        artBox.x + artBox.w * 0.5,
        artBox.y + artBox.h * 0.42,
        r,
        pal,
        scene,
        redacted
      );
      drawHeatmapBlock(
        ctx,
        artBox.x + artBox.w * 0.1,
        artBox.y + artBox.h * 0.78,
        artBox.w * 0.8,
        artBox.h * 0.15,
        pal,
        scene.stats.heatmap,
        isTall ? 30 : 44,
        5
      );
    } else {
      const r = Math.min(artBox.w, artBox.h) * 0.42;
      drawAstrolabeScene(
        ctx,
        artBox.x + artBox.w * 0.5,
        artBox.y + artBox.h * 0.5,
        r,
        pal,
        scene,
        redacted
      );
    }

    // Dashed perforation divider
    ctx.save();
    ctx.setLineDash([6, 8]);
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (splitVert) {
      ctx.moveTo(cardX + 24, infoBox.y);
      ctx.lineTo(cardX + cardW - 24, infoBox.y);
    } else {
      ctx.moveTo(infoBox.x, cardY + 24);
      ctx.lineTo(infoBox.x, cardY + cardH - 24);
    }
    ctx.stroke();
    ctx.restore();

    // Ticket info stub
    const ix = infoBox.x + 40;
    const iy = infoBox.y + 42;
    const iw = infoBox.w - 80;

    ctx.font = `600 14px ${MONO_FONT}`;
    ctx.fillStyle = pal.accent;
    ctx.textAlign = 'left';
    ctx.fillText(`VAULT SPECIMEN · NO. ${String(scene.stats.totalNotes).padStart(4, '0')}`, ix, iy, iw);

    ctx.font = `700 ${splitVert ? 32 : 34}px ${SANS_FONT}`;
    ctx.fillStyle = pal.fg;
    ctx.fillText(redacted.title, ix, iy + 48, iw);

    ctx.font = `500 17px ${SANS_FONT}`;
    ctx.fillStyle = pal.muted;
    const ticketSub = opts.content === 'receipt'
      ? (isZh ? `体检画像 · ${scene.checkup.archetype}` : `Checkup · ${scene.checkup.archetype}`)
      : (isZh ? `星象画像 · ${scene.personaLabel}` : `Archetype · ${scene.personaLabel}`);
    ctx.fillText(ticketSub, ix, iy + 82, iw);

    const statsGrid: Array<[string, string]> = isZh
      ? [
          [countStr, '知识星体'],
          [wordsStr, '累计字数'],
          [linkedStr, '双链建链率'],
          [streakStr, '当前连击']
        ]
      : [
          [countStr, 'Notes'],
          [wordsStr, 'Words'],
          [linkedStr, 'Linked'],
          [streakStr, 'Streak']
        ];

    const gridY = iy + (splitVert ? 136 : 148);
    const colW = iw / 2;
    const rowH = splitVert ? 82 : 96;
    statsGrid.forEach((st, idx) => {
      const sx = ix + (idx % 2) * colW;
      const sy = gridY + Math.floor(idx / 2) * rowH;
      ctx.font = `700 ${splitVert ? 32 : 36}px ${MONO_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.fillText(st[0], sx, sy, colW - 12);
      ctx.font = `500 15px ${SANS_FONT}`;
      ctx.fillStyle = pal.muted;
      ctx.fillText(st[1], sx, sy + 24, colW - 12);
    });

    // Flush-left compact heatmap strip in stub
    const hmY = infoBox.y + infoBox.h - (opts.showWatermark ? 116 : 92);
    drawHeatmapBlock(
      ctx,
      ix,
      hmY,
      iw,
      58,
      pal,
      scene.stats.heatmap,
      splitVert ? 42 : 28,
      4,
      true
    );

    if (opts.showWatermark) {
      ctx.font = `500 13px ${MONO_FONT}`;
      ctx.fillStyle = pal.faint;
      ctx.textAlign = 'left';
      ctx.fillText('ORRERY SMOKED PRISM · PURE LOCAL', ix, infoBox.y + infoBox.h - 26, iw);
    }
    ctx.restore();

    // Prismatic gradient border
    const pGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
    pal.prismStops.forEach((c, i) => pGrad.addColorStop(i / (pal.prismStops.length - 1), c));
    drawRoundedRectPath(ctx, cardX, cardY, cardW, cardH, radCorner);
    ctx.strokeStyle = pGrad;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    return;
  }

  // ---- STYLE 1: Observatory Specimen ----
  const pad = Math.round(Math.min(W, H) * 0.045);
  drawRoundedRectPath(ctx, pad, pad, W - pad * 2, H - pad * 2, 18);
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.font = `500 14px ${MONO_FONT}`;
  ctx.fillStyle = pal.faint;
  ctx.textAlign = 'left';
  const topLeftMark = opts.showWatermark
    ? (opts.content === 'receipt'
        ? 'ORRERY OBSERVATORY · VAULT CHECKUP'
        : 'ORRERY OBSERVATORY · LOCAL VAULT CHART')
    : (opts.content === 'receipt'
        ? 'LOCAL VAULT CHECKUP'
        : 'LOCAL VAULT CHART');
  ctx.fillText(topLeftMark, pad + 26, pad + 34, W * 0.6);
  ctx.textAlign = 'right';
  ctx.fillText(safeDate, W - pad - 26, pad + 34, W * 0.25);

  const dockH = isTall ? 236 : isSquare ? 204 : 168;
  const artTop = pad + 48;
  const artBottom = H - pad - dockH - 18;
  const artH = artBottom - artTop;
  const artW = W - pad * 2;

  if (opts.content === 'receipt') {
    drawReceiptScene(ctx, pad, artTop, artW, artH, pal, scene, redacted, isZh, false);
  } else if (opts.content === 'heatmap') {
    drawHeatmapBlock(
      ctx,
      pad + artW * 0.07,
      artTop + artH * 0.24,
      artW * 0.86,
      artH * 0.5,
      pal,
      scene.stats.heatmap,
      isTall ? 26 : 52,
      7
    );
  } else if (opts.content === 'hybrid') {
    const r = Math.min(artW * 0.36, artH * 0.35);
    drawAstrolabeScene(ctx, W / 2, artTop + artH * 0.42, r, pal, scene, redacted);
    drawHeatmapBlock(
      ctx,
      pad + artW * 0.14,
      artTop + artH * 0.8,
      artW * 0.72,
      artH * 0.16,
      pal,
      scene.stats.heatmap,
      isTall ? 30 : 52,
      7
    );
  } else {
    const r = Math.min(artW, artH) * 0.46;
    drawAstrolabeScene(ctx, W / 2, artTop + artH * 0.5, r, pal, scene, redacted);
  }

  // Bottom smoked glass specimen bar
  const dockX = pad + 20;
  const dockY = H - pad - dockH - 16;
  const dockW = W - (pad + 20) * 2;
  ctx.save();
  ctx.shadowColor = pal.glassShadow;
  ctx.shadowBlur = pal.isLight ? 26 : 18;
  ctx.shadowOffsetY = pal.isLight ? 8 : 6;
  drawRoundedRectPath(ctx, dockX, dockY, dockW, dockH, 14);
  ctx.fillStyle = pal.glass;
  ctx.fill();
  ctx.restore();
  drawRoundedRectPath(ctx, dockX, dockY, dockW, dockH, 14);
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Subtle prism top sheen line on dock
  const sheenGrad = ctx.createLinearGradient(dockX, dockY, dockX + dockW, dockY);
  sheenGrad.addColorStop(0, 'transparent');
  sheenGrad.addColorStop(0.22, pal.prismStops[1]);
  sheenGrad.addColorStop(0.52, pal.prismStops[2]);
  sheenGrad.addColorStop(0.78, pal.prismStops[3]);
  sheenGrad.addColorStop(1, 'transparent');
  ctx.save();
  ctx.fillStyle = sheenGrad;
  ctx.globalAlpha = pal.isLight ? 0.68 : 0.48;
  ctx.fillRect(dockX + 20, dockY, dockW - 40, 2);
  ctx.restore();

  const metrics: Array<{ v: string; l: string }> = isZh
    ? [
        { v: countStr, l: '笔记总数' },
        { v: wordsStr, l: '总字数' },
        { v: linkedStr, l: '双链覆盖' },
        { v: streakStr, l: '连续写作' }
      ]
    : [
        { v: countStr, l: 'Notes' },
        { v: wordsStr, l: 'Words' },
        { v: linkedStr, l: 'Linked' },
        { v: streakStr, l: 'Streak' }
      ];

  if (isTall) {
    ctx.textAlign = 'left';
    ctx.font = `700 32px ${SANS_FONT}`;
    ctx.fillStyle = pal.fg;
    ctx.fillText(redacted.title, dockX + 28, dockY + 52, dockW * (opts.showWatermark ? 0.62 : 0.9));

    ctx.font = `500 16px ${SANS_FONT}`;
    ctx.fillStyle = pal.muted;
    ctx.fillText(redacted.subtitle, dockX + 28, dockY + 82, dockW - 56);

    const mStep = (dockW - 56) / 4;
    metrics.forEach((m, i) => {
      const mx = dockX + 28 + i * mStep;
      ctx.font = `700 28px ${MONO_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.fillText(m.v, mx, dockY + 140, mStep - 10);
      ctx.font = `500 14px ${SANS_FONT}`;
      ctx.fillStyle = pal.muted;
      ctx.fillText(m.l, mx, dockY + 164, mStep - 10);
    });

    drawHeatmapBlock(
      ctx,
      dockX + 28,
      dockY + 184,
      dockW - 56,
      26,
      pal,
      scene.stats.heatmap,
      46,
      3,
      true
    );

    if (opts.showWatermark) {
      ctx.textAlign = 'right';
      ctx.font = `500 13px ${MONO_FONT}`;
      ctx.fillStyle = pal.faint;
      ctx.fillText('Orrery Smoked Prism', dockX + dockW - 28, dockY + 50, dockW * 0.32);
    }
  } else {
    ctx.textAlign = 'left';
    ctx.font = `700 ${isSquare ? 28 : 32}px ${SANS_FONT}`;
    ctx.fillStyle = pal.fg;
    ctx.fillText(redacted.title, dockX + 32, dockY + 56, dockW * 0.44);

    ctx.font = `500 16px ${SANS_FONT}`;
    ctx.fillStyle = pal.muted;
    ctx.fillText(redacted.subtitle, dockX + 32, dockY + 86, dockW * 0.44);

    // Flush-left compact heatmap strip along bottom-left of dock
    drawHeatmapBlock(
      ctx,
      dockX + 32,
      dockY + 108,
      dockW * 0.42,
      34,
      pal,
      scene.stats.heatmap,
      38,
      3,
      true
    );

    const rightStart = dockX + dockW * 0.5;
    const mStep = (dockW * 0.48) / 4;
    metrics.forEach((m, i) => {
      const mx = rightStart + i * mStep;
      ctx.textAlign = 'left';
      ctx.font = `700 ${isSquare ? 24 : 30}px ${MONO_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.fillText(m.v, mx, dockY + 68, mStep - 10);
      ctx.font = `500 14px ${SANS_FONT}`;
      ctx.fillStyle = pal.muted;
      ctx.fillText(m.l, mx, dockY + 94, mStep - 10);
    });

    if (opts.showWatermark) {
      ctx.textAlign = 'right';
      ctx.font = `500 13px ${MONO_FONT}`;
      ctx.fillStyle = pal.faint;
      ctx.fillText(
        'Orrery Smoked Prism · Pure Local',
        dockX + dockW - 28,
        dockY + dockH - 22,
        dockW * 0.44
      );
    }
  }
}
