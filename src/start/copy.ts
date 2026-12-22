import type { StartGreetingPeriod, StartLanguage } from './start-model';

export interface StartCopy {
  greetings: Record<StartGreetingPeriod, string>;
  streakLabel: (days: number) => string;
  totalNotesLabel: (count: number) => string;
  searchPlaceholder: string;
  searchAriaLabel: string;
  newNote: string;
  dailyNote: string;
  commandPalette: string;
  continueTitle: string;
  recentThreeBadge: string;
  wordsLabel: (words: number) => string;
  rootFolder: string;
  emptyDraftsTitle: string;
  emptyDraftsDesc: string;
  createFirstNote: string;
  rediscoverTitle: string;
  shuffle: string;
  shuffleAriaLabel: string;
  openNote: string;
  loadingExcerpt: string;
  emptyExcerpt: string;
  emptyRediscoverTitle: string;
  emptyRediscoverDesc: string;
  portalDashboard: string;
  portalAstrolabe: string;
  portalPostcard: string;
}

export const START_COPY: Record<StartLanguage, StartCopy> = {
  zh: {
    greetings: {
      'late-night': '夜深了，接着写点什么',
      morning: '早安，开启今天的思考',
      afternoon: '午后，继续你的记录',
      evening: '晚上好，整理今天的灵感'
    },
    streakLabel: (days) => `连续写作 ${days} 天`,
    totalNotesLabel: (count) => `${count.toLocaleString()} 篇笔记`,
    searchPlaceholder: '搜索或快速跳转笔记...',
    searchAriaLabel: '打开快速切换器搜索笔记',
    newNote: '新建笔记',
    dailyNote: '今日日记',
    commandPalette: '命令面板',
    continueTitle: '继续写作',
    recentThreeBadge: '最近 3 篇',
    wordsLabel: (words) => `${words.toLocaleString()} 字`,
    rootFolder: '根目录',
    emptyDraftsTitle: '还没有笔记',
    emptyDraftsDesc: '创建第一篇笔记后，这里会自动接住你最近在写的内容。',
    createFirstNote: '写下第一篇笔记',
    rediscoverTitle: '重逢一张旧笔记',
    shuffle: '换一张',
    shuffleAriaLabel: '换一张旧笔记',
    openNote: '打开重读',
    loadingExcerpt: '正在读取摘要...',
    emptyExcerpt: '这篇笔记暂时没有正文摘要。',
    emptyRediscoverTitle: '等待更多积累',
    emptyRediscoverDesc: '多写几篇笔记后，这里会每天为你翻出一张值得重读的旧卡片。',
    portalDashboard: '打开看板',
    portalAstrolabe: '知识星盘',
    portalPostcard: '导出明信片'
  },
  en: {
    greetings: {
      'late-night': 'Late night, keep writing',
      morning: 'Good morning, start writing',
      afternoon: 'Good afternoon, continue your notes',
      evening: 'Good evening, gather your thoughts'
    },
    streakLabel: (days) => `${days}-day streak`,
    totalNotesLabel: (count) => `${count.toLocaleString()} notes`,
    searchPlaceholder: 'Search or jump to a note...',
    searchAriaLabel: 'Open quick switcher to search notes',
    newNote: 'New note',
    dailyNote: 'Daily note',
    commandPalette: 'Command palette',
    continueTitle: 'Continue writing',
    recentThreeBadge: 'Recent 3',
    wordsLabel: (words) => `${words.toLocaleString()} words`,
    rootFolder: 'Vault root',
    emptyDraftsTitle: 'No notes yet',
    emptyDraftsDesc: 'Create your first note and your recent drafts will appear here.',
    createFirstNote: 'Create first note',
    rediscoverTitle: 'Rediscover a note',
    shuffle: 'Shuffle',
    shuffleAriaLabel: 'Show another note',
    openNote: 'Open note',
    loadingExcerpt: 'Loading excerpt...',
    emptyExcerpt: 'This note has no text preview yet.',
    emptyRediscoverTitle: 'More notes ahead',
    emptyRediscoverDesc: 'Write a few more notes and a past note will surface here each day.',
    portalDashboard: 'Open dashboard',
    portalAstrolabe: 'Knowledge Astrolabe',
    portalPostcard: 'Export postcard'
  }
};
