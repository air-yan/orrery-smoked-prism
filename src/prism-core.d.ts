import type { Plugin } from 'obsidian';

declare const PrismCorePlugin: typeof Plugin & {
  VaultAnalyticsEngine: unknown;
  OrrerySvgCharts: unknown;
  OrreryDashboardView: unknown;
  OrreryCosmosView: unknown;
};

export default PrismCorePlugin;
