export const TIER_ENTER_DURATION_MS = 680;

export const TIER_EXIT_DURATION_MS = 520;

export type TierTransitionPhase = 'idle' | 'entering' | 'exiting';

export interface CosmosDivePose {
  alpha: number;
  offsetFactor: number;
  zoomAdd: number;
  pitchAdd: number;
  yawAdd: number;
  nonTargetDim: number;
  labelAlpha: number;
  focusPulse: number;
}

export interface SectorRevealPose {
  alpha: number;
  zoomMul: number;
  yawOffset: number;
  pitchOffset: number;
  ringProgress: number;
  coreNodeProgress: number;
  edgeProgress: number;
  outerNodeProgress: number;
  labelAlpha: number;
  labelLiftPx: number;
}

function clamp(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.max(lo, Math.min(hi, v));
}

function easeOutCubic(x: number): number {
  const c = clamp(x, 0, 1);
  return 1 - Math.pow(1 - c, 3);
}

function easeOutQuint(x: number): number {
  const c = clamp(x, 0, 1);
  return 1 - Math.pow(1 - c, 5);
}

function easeInOutCubic(x: number): number {
  const c = clamp(x, 0, 1);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const u = clamp((x - edge0) / Math.max(1e-5, edge1 - edge0), 0, 1);
  return u * u * (3 - 2 * u);
}

export function computeCosmosDivePose(progress: number): CosmosDivePose {
  const t = clamp(progress, 0, 1);
  const dive = easeInOutCubic(clamp(t / 0.56, 0, 1));
  const alpha = 1 - smoothstep(0.28, 0.54, t);
  const nonTargetDim = smoothstep(0.02, 0.24, t) * 0.8;
  const labelAlpha = 1 - smoothstep(0.04, 0.26, t);
  const focusPulse = t > 0.005 && t < 0.46 ? smoothstep(0, 0.42, t) : 0;
  return {
    alpha,
    offsetFactor: dive * 0.92,
    zoomAdd: dive * 1.38,
    pitchAdd: dive * 0.24,
    yawAdd: dive * 0.14,
    nonTargetDim,
    labelAlpha,
    focusPulse
  };
}

export function computeSectorRevealPose(progress: number): SectorRevealPose {
  const t = clamp(progress, 0, 1);
  const alpha = smoothstep(0.28, 0.56, t);
  const settle = easeOutQuint(clamp((t - 0.28) / 0.72, 0, 1));
  const invSettle = 1 - settle;
  const zoomMul = 0.72 + settle * 0.28;
  const yawOffset = invSettle === 0 ? 0 : -invSettle * 0.24;
  const pitchOffset = invSettle === 0 ? 0 : -invSettle * 0.12;
  const ringProgress = easeOutCubic(clamp((t - 0.3) / 0.42, 0, 1));
  const coreNodeProgress = easeOutCubic(clamp((t - 0.34) / 0.32, 0, 1));
  const edgeProgress = easeOutCubic(clamp((t - 0.46) / 0.36, 0, 1));
  const outerNodeProgress = easeOutCubic(clamp((t - 0.54) / 0.36, 0, 1));
  const labelAlpha = smoothstep(0.68, 0.96, t);
  const labelLiftPx = (1 - labelAlpha) * 6;
  return {
    alpha,
    zoomMul,
    yawOffset,
    pitchOffset,
    ringProgress,
    coreNodeProgress,
    edgeProgress,
    outerNodeProgress,
    labelAlpha,
    labelLiftPx
  };
}

export function shouldShowVoyageChrome(progress: number): boolean {
  return clamp(progress, 0, 1) >= 0.45;
}
