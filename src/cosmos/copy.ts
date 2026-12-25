import type { CosmosLanguage, CosmosRingId, CosmosSlotId, SectorNodeRole } from './types';

export interface CosmosUiCopy {
  canvasTitleCosmos: string;
  canvasTitleSector: string;
  collapseLeftLabel: string;
  expandLeftLabel: string;
  crumbVaultTitle: string;
  crumbShowcaseTitle: string;
  crumbNoteCount: (count: number) => string;
  crumbDomainSelectLabel: string;
  sourceVault: (count: number) => string;
  sourceShowcase: string;
  resetCam: string;
  scrubBefore: string;
  scrubAfter: string;
  lensCycleLabel: (name: string) => string;
  lensDefault: string;
  lensVitality: string;
  lensCode: string;
  ringAll: string;
  paraRingShortNames: [string, string, string, string, string];
  paraRingNames: [string, string, string, string, string];
  voyageCometBtn: string;
  voyageCometTitle: string;
  postcardBtn: string;
  orbitSettingsBtn: string;
  unmappedHint: string;
  configureOrbitsBtn: string;
  showcaseCardTitle: string;
  showcaseCardBody: string;
  showcaseCardBodyStandalone: string;
  showcaseCardCta: string;
  showcaseCompareHint: (showcaseLinkedPct: number, vaultLinkedPct: number) => string;
  showcaseExampleBadge: string;
  mobileGuardTitle: string;
  mobileGuardDesc: string;
  mobileGuardBtn: string;
  sectorRoles: Record<SectorNodeRole, { label: string; short: string }>;
  sectorLegendCoreEdge: string;
  sectorLegendRegularEdge: string;
  sectorLegendDirection: string;
  sectorLabelModeCore: string;
  sectorLabelModeAll: string;
  sectorCoreSectionTitle: string;
  sectorRingCore: string;
  sectorRingNotes: string;
  sectorRingOuter: string;
  sectorTooltipLinks: (inCount: number, outCount: number, isCore: boolean) => string;
  leftTitleBefore: string;
  leftTitleAfter: string;
  linkedLabel: string;
  sectorNotesSummary: (count: number) => string;
  cosmosAreasSummary: (count: number) => string;
  statOrphans: string;
  statBroken: string;
  statDuplicates: string;
  statMoc: string;
  pathologySectionTitle: string;
  filterAll: string;
  filterOrphan: string;
  filterBroken: string;
  filterDuplicate: string;
  filterMissingDomain: string;
  projectSectionTitle: string;
  projectMultiDomainBadge: (areas: number) => string;
  projectUnlinkedBadge: string;
  areaSectionTitle: string;
  archiveFooter: (groups: number, notes: number) => string;
  flyInBtn: string;
  closeInspectorLabel: string;
  inspInLinksLabel: string;
  inspOutLinksLabel: string;
  inspOutSectionTitle: string;
  inspInSectionTitle: string;
  reconProjectRole: string;
  reconProjectDesc: (notes: number, areas: number, resources: number) => string;
  reconProjectUnlinkedDesc: (notes: number) => string;
  reconProjectLinkedAreasTitle: string;
  reconProjectLinksUnit: (count: number) => string;
  reconAreaRole: string;
  reconAreaDesc: (notes: number, callers: number) => string;
  reconAreaNoCallers: (notes: number) => string;
  reconAreaCallersTitle: string;
  reconAreaCallerUnit: (count: number) => string;
  reconOpenSectorBtn: string;
  reconOwnerProject: (name: string) => string;
  reconOwnerArea: (name: string) => string;
  reconOwnerResourceLinked: (name: string) => string;
  reconOwnerResourceBelt: string;
  reconOwnerInbox: string;
  reconOwnerArchive: (name: string) => string;
  reconOpenNote: string;
  reconNoNeighbors: string;
  emptyVaultTitle: string;
  emptyVaultDesc: string;
  emptyVaultShowcaseBtn: string;
}

export interface CosmosSettingsSlotCopy {
  label: string;
  ringHint: string;
  desc: string;
  placeholder: string;
}

export interface CosmosSettingsRingCopy {
  defaultLabel: string;
  code: string;
}

export interface CosmosSettingsCopy {
  sectionTitle: string;
  sectionDesc: string;
  showRibbonName: string;
  showRibbonDesc: string;
  defaultSourceName: string;
  defaultSourceDesc: string;
  defaultSourceVault: string;
  defaultSourceShowcase: string;
  autoDetectFallbackName: string;
  autoDetectFallbackDesc: string;
  autoDetectBtn: string;
  resetDefaultsBtn: string;
  openCosmosBtn: string;
  foldersGroupTitle: string;
  foldersGroupDesc: string;
  addFolderBtn: string;
  removeFolderLabel: string;
  noFoldersMapped: string;
  suggestedFoldersLabel: string;
  foldSummaryMapped: (visible: number, total: number, mappedSlots: number) => string;
  foldSummaryAuto: (visible: number, total: number) => string;
  detectedSummary: (count: number) => string;
  detectedNone: string;
  ringsGroupTitle: string;
  ringsGroupDesc: string;
  ringVisibleLabel: string;
  ringRenamePlaceholder: string;
  ringLastVisibleGuard: string;
  slots: Record<CosmosSlotId, CosmosSettingsSlotCopy>;
  rings: Record<CosmosRingId, CosmosSettingsRingCopy>;
}

export const COSMOS_COPY: Record<CosmosLanguage, CosmosUiCopy> = {
  zh: {
    canvasTitleCosmos: 'Orrery 知识星系',
    canvasTitleSector: '星域双链图谱',
    collapseLeftLabel: '收起侧栏',
    expandLeftLabel: '展开侧栏',
    crumbVaultTitle: '我的星系',
    crumbShowcaseTitle: '示例星海',
    crumbNoteCount: (count) => `${count.toLocaleString()} 篇`,
    crumbDomainSelectLabel: '切换星域',
    sourceVault: (count) => `我的星系 ${count.toLocaleString()}`,
    sourceShowcase: '整理后示例 (3,000)',
    resetCam: '复位',
    scrubBefore: '散落',
    scrubAfter: '星盘',
    lensCycleLabel: (name) => `光学：${name}`,
    lensDefault: '星盘',
    lensVitality: '生机',
    lensCode: '流向',
    ringAll: '全部',
    paraRingShortNames: ['项目', '领域', '资料', '闪念', '归档'],
    paraRingNames: ['活跃项目', '长期领域', '参考资料', '待整理闪念', '历史归档'],
    voyageCometBtn: '闪念',
    voyageCometTitle: '聚焦待整理闪念',
    postcardBtn: '明信片',
    orbitSettingsBtn: '轨道配置',
    unmappedHint: '尚未映射 PARA 目录：当前按默认启发式排布，可在轨道配置中指定目录。',
    configureOrbitsBtn: '配置轨道目录',
    showcaseCardTitle: '一个整理好的知识库长什么样？',
    showcaseCardBody:
      '这里展示了一座 3,000 篇笔记的 PARA 与 Wiki 星盘范本：项目、领域、常青概念与资料彼此建链。无需迁移数据，Orrery Desktop 直接兼容你的本地标准 Markdown 文件夹，由本地 AI 协助归类、建链与沉淀。',
    showcaseCardBodyStandalone:
      '这里展示了一座 3,000 篇笔记的 PARA 与 Wiki 星盘结构范本：项目、领域、常青概念与资料按轨道分层并彼此建链，可作为整理本地知识库的参考对照。',
    showcaseCardCta: '了解 Orrery Desktop ↗',
    showcaseCompareHint: (showcaseLinkedPct, vaultLinkedPct) =>
      `示例建链率 ${showcaseLinkedPct}% · 你的库 ${vaultLinkedPct}%`,
    showcaseExampleBadge: '示例星海预览 · 仅展示知识结构',
    mobileGuardTitle: '知识星盘为桌面端画布打造',
    mobileGuardDesc:
      '为保障高密度星盘交互与星域双链航行的清晰体验，知识星盘目前仅在 Obsidian 桌面端启用。你仍可在移动端使用 Vault 仪表盘查看本地洞察。',
    mobileGuardBtn: '打开 Vault 仪表盘',
    sectorRoles: {
      moc: { label: 'MOC 星核', short: 'MOC' },
      wiki: { label: 'Wiki 概念', short: 'Wiki' },
      project: { label: '活跃项目', short: '项目' },
      note: { label: '普通笔记', short: '笔记' },
      resource: { label: '参考资料', short: '资料' },
      inbox: { label: '待整理闪念', short: '闪念' }
    },
    sectorLegendCoreEdge: '主干',
    sectorLegendRegularEdge: '引用',
    sectorLegendDirection: '青入 · 金出',
    sectorLabelModeCore: '核心标签',
    sectorLabelModeAll: '全部标签',
    sectorCoreSectionTitle: '核心枢纽',
    sectorRingCore: '核心主干',
    sectorRingNotes: '领域笔记',
    sectorRingOuter: '资料与闪念',
    sectorTooltipLinks: (inCount, outCount, isCore) =>
      `被引用 ${inCount} · 引用 ${outCount} · ${isCore ? '核心枢纽' : '笔记'}`,
    leftTitleBefore: '整理前现状',
    leftTitleAfter: '知识星系',
    linkedLabel: '已建链',
    sectorNotesSummary: (count) => `${count.toLocaleString()} 篇笔记`,
    cosmosAreasSummary: (count) => `${count} 个长期领域`,
    statOrphans: '孤岛',
    statBroken: '断链',
    statDuplicates: '重名',
    statMoc: '星核覆盖',
    pathologySectionTitle: '问题筛选',
    filterAll: '全部笔记',
    filterOrphan: '零连接孤岛',
    filterBroken: '含断裂死链',
    filterDuplicate: '跨目录重名',
    filterMissingDomain: '待归类笔记',
    projectSectionTitle: '活跃项目',
    projectMultiDomainBadge: (areas) => `跨${areas}域`,
    projectUnlinkedBadge: '待建链',
    areaSectionTitle: '长期领域',
    archiveFooter: (groups, notes) =>
      `另有 ${groups} 组历史归档（${notes.toLocaleString()} 篇）收纳于外环`,
    flyInBtn: '进入',
    closeInspectorLabel: '关闭详情',
    inspInLinksLabel: '被引用 · 青色',
    inspOutLinksLabel: '引用了 · 暖金',
    inspOutSectionTitle: '它引用了谁',
    inspInSectionTitle: '谁引用了它',
    reconProjectRole: '活跃项目',
    reconProjectDesc: (notes, areas, resources) =>
      `包含 ${notes.toLocaleString()} 篇笔记，关联 ${areas} 个长期领域与 ${resources.toLocaleString()} 篇资料。`,
    reconProjectUnlinkedDesc: (notes) =>
      `包含 ${notes.toLocaleString()} 篇笔记，尚未与长期领域建立双链。`,
    reconProjectLinkedAreasTitle: '关联领域',
    reconProjectLinksUnit: (count) => `${count} 链`,
    reconAreaRole: '长期领域',
    reconAreaDesc: (notes, callers) =>
      `沉淀 ${notes.toLocaleString()} 篇笔记，正被 ${callers} 个活跃项目引用。`,
    reconAreaNoCallers: (notes) =>
      `沉淀 ${notes.toLocaleString()} 篇笔记，暂无活跃项目直接引用。`,
    reconAreaCallersTitle: '引用此领域的项目',
    reconAreaCallerUnit: (count) => `${count} 链`,
    reconOpenSectorBtn: '进入星域',
    reconOwnerProject: (name) => `活跃项目 · ${name}`,
    reconOwnerArea: (name) => `长期领域 · ${name}`,
    reconOwnerResourceLinked: (name) => `参考资料 · ${name}`,
    reconOwnerResourceBelt: '参考资料',
    reconOwnerInbox: '待整理闪念',
    reconOwnerArchive: (name) => `历史归档 · ${name}`,
    reconOpenNote: '打开笔记',
    reconNoNeighbors: '当前暂无双向链接。',
    emptyVaultTitle: '你的本地星系正在等待第一颗星体',
    emptyVaultDesc:
      '当前 Obsidian 库里还没有笔记。可以先新建第一篇 Markdown 笔记，或切换到示例星海预览 3,000 篇笔记的星盘结构。',
    emptyVaultShowcaseBtn: '预览示例星海'
  },
  en: {
    canvasTitleCosmos: 'Orrery knowledge galaxy',
    canvasTitleSector: 'Sector link graph',
    collapseLeftLabel: 'Collapse sidebar',
    expandLeftLabel: 'Expand sidebar',
    crumbVaultTitle: 'My galaxy',
    crumbShowcaseTitle: 'Organized example',
    crumbNoteCount: (count) => `${count.toLocaleString()} notes`,
    crumbDomainSelectLabel: 'Switch sector',
    sourceVault: (count) => `My galaxy ${count.toLocaleString()}`,
    sourceShowcase: 'Organized example (3,000)',
    resetCam: 'Reset',
    scrubBefore: 'Scattered',
    scrubAfter: 'Astrolabe',
    lensCycleLabel: (name) => `Lens: ${name}`,
    lensDefault: 'Astrolabe',
    lensVitality: 'Vitality',
    lensCode: 'Flow',
    ringAll: 'All',
    paraRingShortNames: ['Project', 'Area', 'Resource', 'Inbox', 'Archive'],
    paraRingNames: ['Active projects', 'Evergreen areas', 'Resources', 'Inbox', 'Archive'],
    voyageCometBtn: 'Fleeting',
    voyageCometTitle: 'Focus fleeting note',
    postcardBtn: 'Postcard',
    orbitSettingsBtn: 'Orbit settings',
    unmappedHint:
      'No PARA folders mapped yet. Using heuristic layout; map your folders in orbit settings.',
    configureOrbitsBtn: 'Configure orbits',
    showcaseCardTitle: 'How does a vault get this organized?',
    showcaseCardBody:
      'This 3,000-note PARA and Wiki example links projects, areas, concepts, and resources with zero migration. Orrery Desktop works directly on standard local markdown folders with local AI filing and linking.',
    showcaseCardBodyStandalone:
      'This 3,000-note PARA and Wiki example illustrates how projects, areas, evergreen concepts, and resources can be structured and linked across orbital rings.',
    showcaseCardCta: 'Explore Orrery Desktop ↗',
    showcaseCompareHint: (showcaseLinkedPct, vaultLinkedPct) =>
      `Example linked ${showcaseLinkedPct}% · your vault ${vaultLinkedPct}%`,
    showcaseExampleBadge: 'Example preview only',
    mobileGuardTitle: 'Knowledge Astrolabe is built for desktop',
    mobileGuardDesc:
      'The interactive Knowledge Astrolabe canvas is built for Obsidian desktop. You can continue exploring your local vault analytics in the dashboard on mobile.',
    mobileGuardBtn: 'Open vault dashboard',
    sectorRoles: {
      moc: { label: 'MOC hub', short: 'MOC' },
      wiki: { label: 'Wiki concept', short: 'Wiki' },
      project: { label: 'Active project', short: 'Project' },
      note: { label: 'Area note', short: 'Note' },
      resource: { label: 'Resource', short: 'Resource' },
      inbox: { label: 'Fleeting note', short: 'Inbox' }
    },
    sectorLegendCoreEdge: 'Backbone',
    sectorLegendRegularEdge: 'Citation',
    sectorLegendDirection: 'Cyan in · gold out',
    sectorLabelModeCore: 'Core labels',
    sectorLabelModeAll: 'All labels',
    sectorCoreSectionTitle: 'Core hubs',
    sectorRingCore: 'Core skeleton',
    sectorRingNotes: 'Area notes',
    sectorRingOuter: 'Resources and inbox',
    sectorTooltipLinks: (inCount, outCount, isCore) =>
      `In ${inCount} · out ${outCount} · ${isCore ? 'core hub' : 'note'}`,
    leftTitleBefore: 'Before organization',
    leftTitleAfter: 'Knowledge galaxy',
    linkedLabel: 'Linked',
    sectorNotesSummary: (count) => `${count.toLocaleString()} notes`,
    cosmosAreasSummary: (count) => `${count} areas`,
    statOrphans: 'Orphans',
    statBroken: 'Broken',
    statDuplicates: 'Duplicates',
    statMoc: 'MOC cover',
    pathologySectionTitle: 'Filter issues',
    filterAll: 'All notes',
    filterOrphan: 'Orphan notes',
    filterBroken: 'Broken links',
    filterDuplicate: 'Duplicates',
    filterMissingDomain: 'Unclassified',
    projectSectionTitle: 'Active projects',
    projectMultiDomainBadge: (areas) => `${areas} areas`,
    projectUnlinkedBadge: 'Unlinked',
    areaSectionTitle: 'Evergreen areas',
    archiveFooter: (groups, notes) =>
      `${groups} archive groups (${notes.toLocaleString()} notes) in outer ring`,
    flyInBtn: 'Enter',
    closeInspectorLabel: 'Close inspector',
    inspInLinksLabel: 'Referenced by · cyan',
    inspOutLinksLabel: 'Links to · gold',
    inspOutSectionTitle: 'Links to',
    inspInSectionTitle: 'Referenced by',
    reconProjectRole: 'Active project',
    reconProjectDesc: (notes, areas, resources) =>
      `${notes.toLocaleString()} notes linked across ${areas} areas and ${resources.toLocaleString()} resources.`,
    reconProjectUnlinkedDesc: (notes) =>
      `${notes.toLocaleString()} notes with no linked areas yet.`,
    reconProjectLinkedAreasTitle: 'Linked areas',
    reconProjectLinksUnit: (count) => `${count}`,
    reconAreaRole: 'Evergreen area',
    reconAreaDesc: (notes, callers) =>
      `${notes.toLocaleString()} notes referenced by ${callers} active projects.`,
    reconAreaNoCallers: (notes) =>
      `${notes.toLocaleString()} notes with no active projects linking in yet.`,
    reconAreaCallersTitle: 'Calling projects',
    reconAreaCallerUnit: (count) => `${count}`,
    reconOpenSectorBtn: 'Enter sector',
    reconOwnerProject: (name) => `Project · ${name}`,
    reconOwnerArea: (name) => `Area · ${name}`,
    reconOwnerResourceLinked: (name) => `Resource · ${name}`,
    reconOwnerResourceBelt: 'Resource',
    reconOwnerInbox: 'Fleeting notes',
    reconOwnerArchive: (name) => `Archive · ${name}`,
    reconOpenNote: 'Open note',
    reconNoNeighbors: 'No wikilinks yet.',
    emptyVaultTitle: 'Your local galaxy awaits its first star',
    emptyVaultDesc:
      'No notes exist in this vault yet. Create your first note in Obsidian, or explore the organized 3,000-note example.',
    emptyVaultShowcaseBtn: 'Explore organized example'
  }
};

export const COSMOS_SETTINGS_COPY: Record<CosmosLanguage, CosmosSettingsCopy> = {
  zh: {
    sectionTitle: '知识星盘与轨道配置',
    sectionDesc:
      '将你的知识库目录映射到 5 条 PARA 语义轨道与 Wiki 常青核，并按需隐藏或重命名任意轨道。',
    showRibbonName: '显示左侧星盘图标',
    showRibbonDesc: '在 Obsidian 左侧功能栏提供知识星盘快捷入口。',
    defaultSourceName: '默认打开视图',
    defaultSourceDesc: '选择打开知识星盘时默认展示本地库还是示例星海。',
    defaultSourceVault: '我的星系',
    defaultSourceShowcase: '示例星海',
    autoDetectFallbackName: '未映射目录自动识别',
    autoDetectFallbackDesc:
      '未命中下方显式目录的笔记，按常见中英文 PARA 与 Wiki 目录名自动归轨。',
    autoDetectBtn: '自动扫描库目录',
    resetDefaultsBtn: '恢复默认配置',
    openCosmosBtn: '打开知识星盘',
    foldersGroupTitle: '目录槽位映射',
    foldersGroupDesc: '显式配置优先于自动识别，支持嵌套路径并按最长前缀匹配。',
    addFolderBtn: '添加目录',
    removeFolderLabel: '移除目录',
    noFoldersMapped: '未指定（走自动识别）',
    suggestedFoldersLabel: '扫描建议',
    foldSummaryMapped: (visible, total, mappedSlots) => `${visible}/${total} 轨道 · 已映射 ${mappedSlots} 层`,
    foldSummaryAuto: (visible, total) => `${visible}/${total} 轨道 · 自动识别`,
    detectedSummary: (count) => `已识别 ${count} 个目录映射`,
    detectedNone: '未扫描到常见 PARA 或 Wiki 目录，可手动添加。',
    ringsGroupTitle: '轨道显示与命名',
    ringsGroupDesc: '隐藏轨道后，其余可见轨道会按面积自动填满星盘；至少保留 1 条可见轨道。',
    ringVisibleLabel: '显示轨道',
    ringRenamePlaceholder: '自定义轨道名（留空用默认）',
    ringLastVisibleGuard: '至少需要保留 1 条可见轨道',
    slots: {
      project: {
        label: '活跃项目',
        ringHint: 'Ring 0 · 最内环',
        desc: '正在推进的短期目标、冲刺与交付物目录。',
        placeholder: '例如 1. Projects'
      },
      area: {
        label: '长期领域',
        ringHint: 'Ring 1 · 核心大陆',
        desc: '持续维护的长期责任领域与知识主题目录。',
        placeholder: '例如 2. Areas'
      },
      wiki: {
        label: 'Wiki 常青核',
        ringHint: 'Ring 1 · 内核青星',
        desc: '沉淀后的常青概念库，可嵌套在资料目录内并按最长前缀优先归位。',
        placeholder: '例如 Wiki 或 3. Resources/Wiki'
      },
      resource: {
        label: '参考资料',
        ringHint: 'Ring 2 · 资料带',
        desc: '文献、剪藏、调研报告与外部参考素材目录。',
        placeholder: '例如 3. Resources'
      },
      inbox: {
        label: '闪念缓冲',
        ringHint: 'Ring 3 · 缓冲轨',
        desc: '收件箱、日记、草稿与待归类的临时笔记目录。',
        placeholder: '例如 0. Inbox'
      },
      archive: {
        label: '历史归档',
        ringHint: 'Ring 4 · 深空外环',
        desc: '已完结项目与不再活跃的历史笔记归档目录。',
        placeholder: '例如 4. Archives'
      }
    },
    rings: {
      project: { defaultLabel: '活跃项目', code: 'P · PROJECT' },
      area: { defaultLabel: '长期领域', code: 'A · AREA' },
      resource: { defaultLabel: '参考资料', code: 'R · RESOURCE' },
      inbox: { defaultLabel: '待整理闪念', code: 'I · INBOX' },
      archive: { defaultLabel: '历史归档', code: 'ARC · ARCHIVE' }
    }
  },
  en: {
    sectionTitle: 'Orbit settings',
    sectionDesc:
      'Map vault folders to 5 semantic PARA rings and a Wiki core, and show, hide, or rename any ring.',
    showRibbonName: 'Show galaxy ribbon icon',
    showRibbonDesc: 'Add a shortcut in the Obsidian left ribbon to open the knowledge galaxy.',
    defaultSourceName: 'Default galaxy source',
    defaultSourceDesc: 'Choose whether the view opens on your vault or the organized example.',
    defaultSourceVault: 'My galaxy',
    defaultSourceShowcase: 'Organized example',
    autoDetectFallbackName: 'Auto-detect unmapped folders',
    autoDetectFallbackDesc:
      'Classify notes outside mapped folders using common PARA and Wiki folder names.',
    autoDetectBtn: 'Auto-detect folders',
    resetDefaultsBtn: 'Reset defaults',
    openCosmosBtn: 'Open knowledge galaxy',
    foldersGroupTitle: 'Folder mapping',
    foldersGroupDesc:
      'Explicit folders override heuristics and resolve nested paths by longest prefix.',
    addFolderBtn: 'Add folder',
    removeFolderLabel: 'Remove folder',
    noFoldersMapped: 'Not set (auto-detect)',
    suggestedFoldersLabel: 'Suggested',
    foldSummaryMapped: (visible, total, mappedSlots) => `${visible}/${total} rings · ${mappedSlots} mapped`,
    foldSummaryAuto: (visible, total) => `${visible}/${total} rings · auto-detect`,
    detectedSummary: (count) => `Detected ${count} folder mappings`,
    detectedNone: 'No common PARA or Wiki folders found. Add folders manually.',
    ringsGroupTitle: 'Ring visibility and labels',
    ringsGroupDesc:
      'Hidden rings collapse cleanly and visible rings expand by area. At least one ring stays visible.',
    ringVisibleLabel: 'Show ring',
    ringRenamePlaceholder: 'Custom label (optional)',
    ringLastVisibleGuard: 'At least one ring must stay visible',
    slots: {
      project: {
        label: 'Active projects',
        ringHint: 'Ring 0 · inner ring',
        desc: 'Short-term goals, sprints, and active deliverables.',
        placeholder: 'e.g. 1. projects'
      },
      area: {
        label: 'Evergreen areas',
        ringHint: 'Ring 1 · core ring',
        desc: 'Ongoing responsibilities and long-term knowledge domains.',
        placeholder: 'e.g. 2. areas'
      },
      wiki: {
        label: 'Wiki core',
        ringHint: 'Ring 1 · teal core',
        desc: 'Distilled evergreen concepts anchored in the area ring. Nested folders under resources match by longest prefix.',
        placeholder: 'e.g. Wiki or 3. resources/Wiki'
      },
      resource: {
        label: 'Resources',
        ringHint: 'Ring 2 · resource belt',
        desc: 'Clippings, literature notes, research reports, and references.',
        placeholder: 'e.g. 3. resources'
      },
      inbox: {
        label: 'Inbox',
        ringHint: 'Ring 3 · buffer ring',
        desc: 'Fleeting notes, daily captures, and drafts awaiting filing.',
        placeholder: 'e.g. 0. inbox'
      },
      archive: {
        label: 'Archive',
        ringHint: 'Ring 4 · outer ring',
        desc: 'Completed projects and inactive reference material.',
        placeholder: 'e.g. 4. archives'
      }
    },
    rings: {
      project: { defaultLabel: 'Active projects', code: 'P · PROJECT' },
      area: { defaultLabel: 'Evergreen areas', code: 'A · AREA' },
      resource: { defaultLabel: 'Resources', code: 'R · RESOURCE' },
      inbox: { defaultLabel: 'Inbox', code: 'I · INBOX' },
      archive: { defaultLabel: 'Archive', code: 'ARC · ARCHIVE' }
    }
  }
};
