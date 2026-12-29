export const ORRERY_URL = 'https://www.orrery-ai.com/?ref=smoked-prism';
export const ORRERY_GROUP_URL = 'https://www.orrery-ai.com/group';
export const GITHUB_ISSUES_URL = 'https://github.com/air-yan/orrery-smoked-prism/issues';

export const DASHBOARD_RIM_SELECTOR = '.op-dash-card,.op-stage-prism-card,.op-start-prism-card';

const RIM_SELECTORS_CORE = [
  '.prompt',
  '.modal:not(.mod-settings)',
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

export type OpticalUiMode = 'auto' | 'always' | 'dashboard-only';

export type OpticalUiStatusKind =
  | 'dashboard-only'
  | 'yielding'
  | 'forced-third-party'
  | 'active-always'
  | 'active-auto';

export type ToggleOpticalUiNoticeKind =
  | 'on'
  | 'off'
  | 'yield-restored'
  | 'third-party-guard';

export interface ToggleOpticalUiResolution {
  nextUiMode: 'auto' | 'dashboard-only';
  noticeKind: ToggleOpticalUiNoticeKind;
}

export function isThirdPartyThemeName(themeName?: string | null): boolean {
  const trimmed = typeof themeName === 'string' ? themeName.trim() : '';
  return Boolean(trimmed && !/orrery/i.test(trimmed));
}

export function shouldEnableOpticalUi(
  uiMode?: string,
  themeName?: string | null
): boolean {
  const mode = uiMode || 'auto';
  if (mode === 'dashboard-only') return false;
  if (mode === 'always') return true;
  return !isThirdPartyThemeName(themeName);
}

export function resolveToggleOpticalUiAction(state: {
  uiActive: boolean;
  uiMode?: string;
  themeName?: string | null;
}): ToggleOpticalUiResolution {
  const thirdParty = isThirdPartyThemeName(state.themeName);
  if (state.uiActive) {
    if (thirdParty && state.uiMode === 'always') {
      return { nextUiMode: 'auto', noticeKind: 'yield-restored' };
    }
    return { nextUiMode: 'dashboard-only', noticeKind: 'off' };
  }
  if (thirdParty) {
    return { nextUiMode: 'auto', noticeKind: 'third-party-guard' };
  }
  return { nextUiMode: 'auto', noticeKind: 'on' };
}

export function resolveOpticalUiStatusKind(state: {
  uiActive: boolean;
  uiMode?: string;
  themeName?: string | null;
}): OpticalUiStatusKind {
  const mode = state.uiMode || 'auto';
  if (mode === 'dashboard-only') return 'dashboard-only';
  if (!state.uiActive) return 'yielding';
  const thirdParty = isThirdPartyThemeName(state.themeName);
  if (mode === 'always') {
    return thirdParty ? 'forced-third-party' : 'active-always';
  }
  return 'active-auto';
}

export function shouldShowCommunityLinks(pureStandaloneMode?: boolean): boolean {
  return !pureStandaloneMode;
}

export function getRimSelectorForTheme(
  uiActive: boolean,
  themeName?: string | null
): string {
  if (!uiActive) return DASHBOARD_RIM_SELECTOR;
  return isThirdPartyThemeName(themeName) ? RIM_SELECTORS_THIRD_PARTY : RIM_SELECTORS_DEFAULT;
}
