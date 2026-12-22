export {
  buildStartPageModel,
  extractCleanExcerpt,
  formatRelativeTime,
  normalizeEmptyTabMode,
  resolveGreetingPeriod,
  type EmptyTabMode,
  type StartDraftItem,
  type StartGreetingPeriod,
  type StartLanguage,
  type StartNoteCandidate,
  type StartPageModel,
  type StartRediscoverPick
} from './start-model';

export { START_COPY, type StartCopy } from './copy';

export {
  mountStartSurface,
  unmountStartSurface,
  type StartSurfaceHostPlugin
} from './start-surface';
