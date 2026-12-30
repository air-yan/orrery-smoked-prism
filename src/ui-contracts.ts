export const ORRERY_URL = 'https://www.orrery-ai.com/?ref=smoked-prism';
export const GITHUB_ISSUES_URL = 'https://github.com/air-yan/orrery-smoked-prism/issues';

export const DASHBOARD_RIM_SELECTOR = '.op-dash-card,.op-stage-prism-card,.op-start-prism-card';

const RIM_SELECTORS_CORE = [
  '.prompt',
  '.modal-container .modal:not(.mod-settings)',
  '.menu',
  '.popover.hover-popover',
  '.metadata-container',
  '.search-input-container',
  '.op-dash-card',
  '.op-stage-prism-card',
  '.op-start-prism-card'
];

export const RIM_SELECTORS_DEFAULT = [
  ...RIM_SELECTORS_CORE.slice(0, 5),
  '.callout',
  ...RIM_SELECTORS_CORE.slice(5)
].join(',');

export const RIM_SELECTORS_THIRD_PARTY = RIM_SELECTORS_CORE.join(',');

export type OpticalUiMode = 'auto' | 'dashboard-only';

export type OpticalUiStatusKind =
  | 'dashboard-only'
  | 'yielding'
  | 'active-auto';

export type ToggleOpticalUiNoticeKind =
  | 'on'
  | 'off'
  | 'third-party-guard';

export interface ToggleOpticalUiResolution {
  nextUiMode: OpticalUiMode;
  noticeKind: ToggleOpticalUiNoticeKind;
}

export function normalizeUiMode(uiMode?: string | null): OpticalUiMode {
  return uiMode === 'dashboard-only' ? 'dashboard-only' : 'auto';
}

export function isThirdPartyThemeName(themeName?: string | null): boolean {
  const trimmed = typeof themeName === 'string' ? themeName.trim() : '';
  return Boolean(trimmed && !/orrery/i.test(trimmed));
}

export function isRgbTripletValue(value?: string | null): boolean {
  const trimmed = typeof value === 'string' ? value.trim() : '';
  return /^\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}$/.test(trimmed);
}

export function shouldEnableOpticalUi(
  uiMode?: string,
  themeName?: string | null
): boolean {
  const mode = normalizeUiMode(uiMode);
  if (mode === 'dashboard-only') return false;
  return !isThirdPartyThemeName(themeName);
}

export function resolveToggleOpticalUiAction(state: {
  uiActive: boolean;
  uiMode?: string;
  themeName?: string | null;
}): ToggleOpticalUiResolution {
  if (isThirdPartyThemeName(state.themeName)) {
    return { nextUiMode: 'auto', noticeKind: 'third-party-guard' };
  }
  if (state.uiActive) {
    return { nextUiMode: 'dashboard-only', noticeKind: 'off' };
  }
  return { nextUiMode: 'auto', noticeKind: 'on' };
}

export function resolveOpticalUiStatusKind(state: {
  uiActive: boolean;
  uiMode?: string;
  themeName?: string | null;
}): OpticalUiStatusKind {
  const mode = normalizeUiMode(state.uiMode);
  if (mode === 'dashboard-only') return 'dashboard-only';
  if (!state.uiActive || isThirdPartyThemeName(state.themeName)) return 'yielding';
  return 'active-auto';
}

export function shouldShowCommunityLinks(pureStandaloneMode?: boolean): boolean {
  return !pureStandaloneMode;
}

export function shouldShowWeChatCommunity(
  pureStandaloneMode?: boolean,
  lang?: string | null
): boolean {
  return shouldShowCommunityLinks(pureStandaloneMode) && lang === 'zh';
}

export function getRimSelectorForTheme(
  uiActive: boolean,
  themeName?: string | null
): string {
  if (!uiActive) return DASHBOARD_RIM_SELECTOR;
  return isThirdPartyThemeName(themeName) ? RIM_SELECTORS_THIRD_PARTY : RIM_SELECTORS_DEFAULT;
}
