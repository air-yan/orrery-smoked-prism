export {
  buildStartPageModel,
  extractCleanExcerpt,
  formatCompactStartWords,
  formatRelativeTime,
  normalizeEmptyTabMode,
  resolveGreetingPeriod,
  sliceRecentHeatmap,
  type EmptyTabMode,
  type StartCalendarGrid,
  type StartDraftItem,
  type StartGreetingPeriod,
  type StartHeatmapCell,
  type StartLanguage,
  type StartNoteCandidate,
  type StartPageModel,
  type StartRediscoverPick,
  type StartRhythmSnapshot
} from './start-model';

export { START_COPY, type StartCopy } from './copy';

export {
  mountStartSurface,
  unmountStartSurface,
  type StartSurfaceHostPlugin
} from './start-surface';
