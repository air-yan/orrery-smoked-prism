export type StartLanguage = 'zh' | 'en';

export type EmptyTabMode = 'start-page' | 'quick-button' | 'off';

export type StartGreetingPeriod = 'late-night' | 'morning' | 'afternoon' | 'evening';

export interface StartNoteCandidate {
  path: string;
  title: string;
  folder: string;
  words: number;
  activeAt: number;
  createdAt: number;
  outLinks: number;
  inLinks: number;
}

export interface StartDraftItem {
  path: string;
  title: string;
  folder: string;
  words: number;
  activeAt: number;
  relativeLabel: string;
}

export interface StartRediscoverPick {
  path: string;
  title: string;
  folder: string;
  ageLabel: string;
  isAnniversary: boolean;
  words: number;
}

export interface StartPageModel {
  period: StartGreetingPeriod;
  totalNotes: number;
  streakDays: number;
  recentDrafts: StartDraftItem[];
  rediscoverPool: StartRediscoverPick[];
}

const MINUTE_MS = 60_000;
const DAY_MS = 86_400_000;
const REDISCOVER_MIN_AGE_DAYS = 45;
const REDISCOVER_MIN_WORDS = 40;
const MAX_REDISCOVER_POOL = 24;
const MAX_RECENT_DRAFTS = 3;

export function normalizeEmptyTabMode(rawMode: unknown, legacyShowBtn?: unknown): EmptyTabMode {
  if (rawMode === 'start-page' || rawMode === 'quick-button' || rawMode === 'off') {
    return rawMode;
  }
  if (legacyShowBtn === false) {
    return 'off';
  }
  return 'start-page';
}

export function resolveGreetingPeriod(hour: number): StartGreetingPeriod {
  const safeHour = Number.isFinite(hour) ? ((Math.floor(hour) % 24) + 24) % 24 : 12;
  if (safeHour >= 22 || safeHour <= 4) {
    return 'late-night';
  }
  if (safeHour <= 11) {
    return 'morning';
  }
  if (safeHour <= 17) {
    return 'afternoon';
  }
  return 'evening';
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatClockTime(date: Date): string {
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

function formatIsoDate(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function startOfLocalDayMs(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

export function formatRelativeTime(ts: number, now: number, lang: StartLanguage): string {
  if (!Number.isFinite(ts) || ts <= 0 || !Number.isFinite(now)) {
    return '';
  }

  const diffMs = Math.max(0, now - ts);
  const diffMin = Math.floor(diffMs / MINUTE_MS);

  if (diffMin < 1) {
    return lang === 'zh' ? '刚刚' : 'Just now';
  }
  if (diffMin < 60) {
    return lang === 'zh' ? `${diffMin} 分钟前` : `${diffMin}m ago`;
  }

  const tsDate = new Date(ts);
  const nowDate = new Date(now);
  const calendarDayDiff = Math.round((startOfLocalDayMs(nowDate) - startOfLocalDayMs(tsDate)) / DAY_MS);
  const hhmm = formatClockTime(tsDate);

  if (calendarDayDiff === 0) {
    return lang === 'zh' ? `今天 ${hhmm}` : `Today ${hhmm}`;
  }
  if (calendarDayDiff === 1) {
    const hour = tsDate.getHours();
    if (hour >= 18 || hour < 5) {
      return lang === 'zh' ? `昨晚 ${hhmm}` : `Last night ${hhmm}`;
    }
    return lang === 'zh' ? `昨天 ${hhmm}` : `Yesterday ${hhmm}`;
  }
  if (calendarDayDiff > 1 && calendarDayDiff < 30) {
    return lang === 'zh' ? `${calendarDayDiff} 天前` : `${calendarDayDiff}d ago`;
  }
  return formatIsoDate(tsDate);
}

function stripFencedCodeLines(raw: string): string {
  const lines = raw.split(/\r?\n/);
  const kept: string[] = [];
  let fenceChar = '';
  let fenceLen = 0;

  for (const line of lines) {
    const trimmed = line.trimStart();
    if (fenceChar) {
      const closeMatch = trimmed.match(/^(`{3,}|~{3,})[ \t]*$/);
      if (closeMatch && closeMatch[1][0] === fenceChar && closeMatch[1].length >= fenceLen) {
        fenceChar = '';
        fenceLen = 0;
      }
      continue;
    }

    const openMatch = trimmed.match(/^(`{3,}|~{3,})/);
    if (openMatch) {
      fenceChar = openMatch[1][0];
      fenceLen = openMatch[1].length;
      continue;
    }

    kept.push(line);
  }

  return kept.join('\n');
}

export function extractCleanExcerpt(markdown: string, maxChars = 110): string {
  if (typeof markdown !== 'string' || markdown.length === 0) {
    return '';
  }

  const limit = Number.isFinite(maxChars) && maxChars > 0 ? Math.floor(maxChars) : 110;

  // Strip YAML frontmatter and HTML comments first.
  let text = markdown.replace(/^\uFEFF?---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/, '');
  text = text.replace(/<!--[\s\S]*?-->/g, ' ');
  text = stripFencedCodeLines(text);

  const lines = text.split(/\r?\n/);
  const contentLines: string[] = [];

  for (const line of lines) {
    // Drop callout header lines like `> [!NOTE] Title`.
    if (/^\s*(?:>\s*)+\[![^\]]+\][+-]?.*$/.test(line)) {
      continue;
    }
    // Drop horizontal rules.
    if (/^\s*(?:[-*_][ \t]*){3,}$/.test(line)) {
      continue;
    }
    // Drop markdown heading lines so the preview doesn't echo the card title.
    if (/^\s*#{1,6}[ \t]+/.test(line)) {
      continue;
    }
    // Unwrap blockquote prefixes and basic list/checkbox prefixes.
    let cleanedLine = line.replace(/^\s*(?:>[ \t]*)+/, '');
    cleanedLine = cleanedLine.replace(/^\s*(?:[-*+]|\d+\.)[ \t]+(?:\[[ xX]\][ \t]+)?/, '');
    contentLines.push(cleanedLine);
  }

  let body = contentLines.join(' ');

  // Remove image embeds before wikilinks and markdown links.
  body = body.replace(/!\[\[[^\]]*\]\]/g, ' ');
  body = body.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');

  // Convert wikilinks and standard markdown links to display text.
  body = body.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2');
  body = body.replace(/\[\[([^\]]+)\]\]/g, '$1');
  body = body.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');

  // Strip inline emphasis, highlight, strikethrough, and code markers.
  body = body.replace(/\*\*|\*|==|`|~~/g, '');

  // Collapse whitespace.
  body = body.replace(/\s+/g, ' ').trim();

  if (body.length <= limit) {
    return body;
  }
  return `${body.slice(0, Math.max(1, limit - 1)).trimEnd()}…`;
}

function hashDateSeed(seedStr: string): number {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i += 1) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(items: readonly T[], rng: () => number): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

function getReferenceTimestamp(note: StartNoteCandidate): number {
  if (Number.isFinite(note.createdAt) && note.createdAt > 0) {
    return note.createdAt;
  }
  if (Number.isFinite(note.activeAt) && note.activeAt > 0) {
    return note.activeAt;
  }
  return 0;
}

function formatAgeLabel(ageDays: number, refTs: number, now: number, lang: StartLanguage): string {
  if (ageDays >= 365) {
    const years = Math.floor(ageDays / 365);
    return lang === 'zh' ? `${years} 年前` : `${years}y ago`;
  }
  if (ageDays >= 1) {
    return lang === 'zh' ? `${ageDays} 天前` : `${ageDays}d ago`;
  }
  return formatRelativeTime(refTs, now, lang);
}

function formatAnniversaryLabel(yearsAgo: number, lang: StartLanguage): string {
  if (lang === 'zh') {
    return yearsAgo <= 1 ? '去年今日' : `${yearsAgo} 年前今日`;
  }
  return `On this day · ${yearsAgo} yr ago`;
}

function compareByActiveDesc(a: StartNoteCandidate, b: StartNoteCandidate): number {
  if (b.activeAt !== a.activeAt) {
    return b.activeAt - a.activeAt;
  }
  return a.path.localeCompare(b.path);
}

export function buildStartPageModel(
  records: readonly StartNoteCandidate[],
  opts: { now: number; lang: StartLanguage; streakDays: number }
): StartPageModel {
  const nowDate = new Date(opts.now);
  const period = resolveGreetingPeriod(nowDate.getHours());
  const streakDays = Number.isFinite(opts.streakDays) ? Math.max(0, Math.floor(opts.streakDays)) : 0;

  const sortedByActive = records.slice().sort(compareByActiveDesc);
  const orderedForRecent =
    sortedByActive.length > MAX_RECENT_DRAFTS
      ? [
          ...sortedByActive.filter((n) => n.words > 0),
          ...sortedByActive.filter((n) => n.words <= 0)
        ]
      : sortedByActive;

  const recentRecords = orderedForRecent.slice(0, MAX_RECENT_DRAFTS);
  const recentPaths = new Set(recentRecords.map((n) => n.path));

  const recentDrafts: StartDraftItem[] = recentRecords.map((n) => ({
    path: n.path,
    title: n.title,
    folder: n.folder,
    words: n.words,
    activeAt: n.activeAt,
    relativeLabel: formatRelativeTime(n.activeAt, opts.now, opts.lang)
  }));

  const remaining = records.filter((n) => !recentPaths.has(n.path));
  const nowYear = nowDate.getFullYear();
  const nowMonth = nowDate.getMonth();
  const nowDay = nowDate.getDate();

  const anniversaryItems: Array<{ note: StartNoteCandidate; yearsAgo: number }> = [];
  const oldSubstantial: StartNoteCandidate[] = [];
  const youngSubstantial: StartNoteCandidate[] = [];
  const fallbackSmall: StartNoteCandidate[] = [];

  for (const note of remaining) {
    const refTs = getReferenceTimestamp(note);
    if (refTs > 0) {
      const refDate = new Date(refTs);
      const yearsAgo = nowYear - refDate.getFullYear();
      if (yearsAgo >= 1 && refDate.getMonth() === nowMonth && refDate.getDate() === nowDay) {
        anniversaryItems.push({ note, yearsAgo });
        continue;
      }
      const ageDays = Math.max(0, Math.floor((opts.now - refTs) / DAY_MS));
      if (note.words >= REDISCOVER_MIN_WORDS) {
        if (ageDays >= REDISCOVER_MIN_AGE_DAYS) {
          oldSubstantial.push(note);
        } else {
          youngSubstantial.push(note);
        }
        continue;
      }
    } else if (note.words >= REDISCOVER_MIN_WORDS) {
      youngSubstantial.push(note);
      continue;
    }
    fallbackSmall.push(note);
  }

  const rng = createSeededRng(hashDateSeed(formatIsoDate(nowDate)));

  const sortedAnniversaries = seededShuffle(anniversaryItems, rng).map(({ note, yearsAgo }) => ({
    path: note.path,
    title: note.title,
    folder: note.folder,
    ageLabel: formatAnniversaryLabel(yearsAgo, opts.lang),
    isAnniversary: true,
    words: note.words
  }));

  const toRegularPick = (note: StartNoteCandidate): StartRediscoverPick => {
    const refTs = getReferenceTimestamp(note);
    const ageDays = refTs > 0 ? Math.max(0, Math.floor((opts.now - refTs) / DAY_MS)) : 0;
    return {
      path: note.path,
      title: note.title,
      folder: note.folder,
      ageLabel: refTs > 0 ? formatAgeLabel(ageDays, refTs, opts.now, opts.lang) : '',
      isAnniversary: false,
      words: note.words
    };
  };

  const orderedRegulars: StartRediscoverPick[] = [
    ...seededShuffle(oldSubstantial, rng),
    ...seededShuffle(youngSubstantial, rng),
    ...seededShuffle(fallbackSmall, rng)
  ].map(toRegularPick);

  const rediscoverPool = [...sortedAnniversaries, ...orderedRegulars].slice(0, MAX_REDISCOVER_POOL);

  return {
    period,
    totalNotes: records.length,
    streakDays,
    recentDrafts,
    rediscoverPool
  };
}
