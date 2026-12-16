import { computeProjectBarycenters } from './layout';
import {
  COSMOS_FLAGS,
  COSMOS_MINERAL_PALETTE,
  classifyPlanetSpecies,
  computeNoteVitality,
  createSeededRng,
  type CosmosArchiveCluster,
  type CosmosBrokenPair,
  type CosmosDataset,
  type CosmosDomain,
  type CosmosLanguage,
  type CosmosNote,
  type CosmosNoteKind,
  type CosmosProject,
  type CosmosProjectAreaLink
} from './types';
import { buildParaRings } from './vault-adapter';

interface DomainBlueprint {
  code: string;
  zhName: string;
  enName: string;
  zhShort: string;
  enShort: string;
  zhTagline: string;
  enTagline: string;
  weight: number;
  tilt: number;
  zhTopics: string[];
  enTopics: string[];
  zhSubs: string[];
  enSubs: string[];
}

interface ProjectBlueprint {
  zhName: string;
  enName: string;
  zhShort: string;
  enShort: string;
  weight: number;
  areaWeights: Array<[number, number]>;
}

interface ArchiveBlueprint {
  zhName: string;
  enName: string;
  zhShort: string;
  enShort: string;
  weight: number;
}

const SHOWCASE_DOMAINS: DomainBlueprint[] = [
  {
    code: 'AR-01',
    zhName: '第二大脑与知识管理',
    enName: 'Second brain and knowledge management',
    zhShort: '知识管理',
    enShort: 'Second brain',
    zhTagline: '卡片盒复利、分层 PARA 结构、MOC 航图与常青 Wiki 提炼',
    enTagline: 'Evergreen Wiki synthesis, PARA structure, and MOC navigation',
    weight: 0.165,
    tilt: 0.06,
    zhTopics: [
      'PARA 目录结构设计',
      '常青 Wiki 提炼法则',
      'MOC 导航页规范',
      '断链体检与治理',
      '渐进式总结实践',
      '卡片盒复利机制',
      '标签体系收敛',
      '双向链接密度',
      '个人术语词典',
      '每周知识库巡检'
    ],
    enTopics: [
      'PARA folder design',
      'Evergreen Wiki synthesis',
      'MOC navigation charter',
      'Broken link hygiene',
      'Progressive summarization',
      'Zettelkasten compounding',
      'Tag taxonomy cleanup',
      'Backlink density',
      'Personal glossary',
      'Weekly vault audit'
    ],
    zhSubs: ['目录结构', 'Wiki 提炼', 'MOC 导航', '图谱治理', '标签收敛', '术语词典', '回链维护', '周巡检'],
    enSubs: ['Taxonomy', 'Wiki craft', 'MOC maps', 'Graph care', 'Tag cleanup', 'Glossary', 'Backlinks', 'Weekly audit']
  },
  {
    code: 'AR-02',
    zhName: '人工智能与工具链',
    enName: 'AI systems and tooling',
    zhShort: 'AI 工具链',
    enShort: 'AI tooling',
    zhTagline: '混合检索、上下文预算、工具协议、评测基准与多步工作流',
    enTagline: 'Hybrid retrieval, context budgets, tool protocols, evaluations, and workflows',
    weight: 0.175,
    tilt: -0.04,
    zhTopics: [
      '混合检索与重排',
      '长期记忆分层模型',
      '上下文预算压缩',
      '工具调用权限边界',
      '开放连接器协议',
      '多步任务编排模式',
      '本地优先推理栈',
      '流式输出交互节拍',
      '结构化知识写回',
      '评测集与回归基准'
    ],
    enTopics: [
      'Hybrid search and reranking',
      'Layered memory models',
      'Context budget compaction',
      'Tool permission boundaries',
      'Open connector protocols',
      'Multi-step workflow design',
      'Local-first inference stack',
      'Streaming response pacing',
      'Structured note writeback',
      'Evaluation suites'
    ],
    zhSubs: ['混合检索', '工具边界', '上下文工程', '任务编排', '连接协议', '提示词库', '评测基准', '状态机'],
    enSubs: ['Retrieval', 'Tool policy', 'Context', 'Workflows', 'Protocols', 'Prompt library', 'Evaluations', 'State']
  },
  {
    code: 'AR-03',
    zhName: '产品设计与交互',
    enName: 'Product design and interaction',
    zhShort: '产品交互',
    enShort: 'Product design',
    zhTagline: '信息架构、视觉层级、渐进披露、无打断编辑与动效节奏',
    enTagline: 'Information architecture, visual hierarchy, progressive disclosure, and motion',
    weight: 0.145,
    tilt: 0.08,
    zhTopics: [
      '设计系统色阶规范',
      '三栏信息架构平衡',
      '渐进式披露模式',
      '零打断写作体验',
      '空间过渡动效曲线',
      '高对比暗色可读性',
      '空状态引导设计',
      '键盘优先快捷键流',
      '图谱标签防遮挡',
      '桌面端微交互细节'
    ],
    enTopics: [
      'Design token scales',
      'Three-pane layout balance',
      'Progressive disclosure',
      'Focused writing flow',
      'Spatial transition curves',
      'Dark mode contrast',
      'Empty state guidance',
      'Keyboard-first navigation',
      'Graph label decluttering',
      'Desktop micro-interactions'
    ],
    zhSubs: ['设计系统', '交互动线', '信息架构', '新手引导', '排版层级', '动效曲线', '组件规范', '无障碍'],
    enSubs: ['Tokens', 'Interaction', 'Info arch', 'Onboarding', 'Typography', 'Motion', 'Components', 'Accessibility']
  },
  {
    code: 'AR-04',
    zhName: '分布式系统与工程',
    enName: 'Distributed systems and engineering',
    zhShort: '系统工程',
    enShort: 'Systems eng',
    zhTagline: '状态机建模、本地存储索引、高性能图形渲染与自动化测试',
    enTagline: 'State machines, local indexing, batched graphics rendering, and automated tests',
    weight: 0.145,
    tilt: -0.05,
    zhTopics: [
      '并发锁边界纪律',
      '对数旋臂空间布局',
      '60fps 画布批处理',
      '增量索引与物化视图',
      '事件总线防竞态',
      '纯函数领域状态机',
      '确定性回归测试',
      '分支与工作树协作',
      '零卡顿帧率调优',
      '跨平台路径规范化'
    ],
    enTopics: [
      'Concurrency lock boundaries',
      'Logarithmic spiral layout',
      'Batched canvas rendering',
      'Incremental local indexing',
      'Event ordering guarantees',
      'Pure domain state machines',
      'Deterministic test suites',
      'Branch isolation habits',
      'Frame budget profiling',
      'Cross-platform path handling'
    ],
    zhSubs: ['并发控制', '渲染引擎', '测试门禁', '本地索引', '几何求解', '协作流程', '性能剖析', '协议边界'],
    enSubs: ['Concurrency', 'Rendering', 'Testing', 'Indexing', 'Geometry', 'Git flow', 'Profiling', 'Boundaries']
  },
  {
    code: 'AR-05',
    zhName: '写作与内容方法',
    enName: 'Writing and editorial craft',
    zhShort: '写作方法',
    enShort: 'Writing craft',
    zhTagline: '技术叙事结构、清晰表达检查、案例拆解与长期专栏复盘',
    enTagline: 'Technical narrative structure, clarity checks, teardowns, and editorial retros',
    weight: 0.13,
    tilt: 0.05,
    zhTopics: [
      '开篇钩子与问题定义',
      '破除知识的诅咒',
      '标题与封面分工',
      '技术图解分镜草稿',
      '真实工程案例拆解',
      '发布后数据复盘',
      '长文节奏与留白',
      '选题灵感蓄水池',
      '口语化改写清单',
      '校对与发布流水线'
    ],
    enTopics: [
      'Opening hooks and framing',
      'Avoiding the curse of knowledge',
      'Title and visual pairing',
      'Technical diagram drafts',
      'Engineering case teardowns',
      'Post-publish retrospectives',
      'Long-form pacing',
      'Editorial topic backlog',
      'Plain-language editing',
      'Publication checklist'
    ],
    zhSubs: ['结构大纲', '开篇技巧', '发布复盘', '图解表达', '标题打磨', '语言精炼', '案例拆解', '选题池'],
    enSubs: ['Outlines', 'Hooks', 'Retros', 'Diagrams', 'Headlines', 'Editing', 'Teardowns', 'Backlog']
  },
  {
    code: 'AR-06',
    zhName: '战略与市场研究',
    enName: 'Strategy and market research',
    zhShort: '战略研究',
    enShort: 'Strategy',
    zhTagline: '独立软件定位、留存机制、用户访谈归纳与开源社区生态',
    enTagline: 'Independent software positioning, retention loops, user interviews, and community',
    weight: 0.12,
    tilt: -0.06,
    zhTopics: [
      '独立软件定价模型',
      '核心价值时刻提炼',
      '重度知识工作者画像',
      '本地优先信任优势',
      '细分场景差异定位',
      '内测反馈收集闭环',
      '自然口碑传播路径',
      '新手转化漏斗诊断',
      '开源插件生态协作',
      '长期留存指标拆解'
    ],
    enTopics: [
      'Independent software pricing',
      'Core value activation',
      'Knowledge worker personas',
      'Local-first trust advantage',
      'Category positioning',
      'Beta feedback cycles',
      'Organic word of mouth',
      'Onboarding funnel review',
      'Open-source plugin ecosystems',
      'Retention cohort analysis'
    ],
    zhSubs: ['产品定位', '留存机制', '定价策略', '用户访谈', '竞品观察', '内测运营', '社区生态', '转化分析'],
    enSubs: ['Positioning', 'Retention', 'Pricing', 'Interviews', 'Competitors', 'Beta ops', 'Community', 'Funnels']
  },
  {
    code: 'AR-07',
    zhName: '认知模型与阅读',
    enName: 'Mental models and reading',
    zhShort: '认知阅读',
    enShort: 'Mental models',
    zhTagline: '第一性原理、认知负荷管理、系统思维与跨学科深读笔记',
    enTagline: 'First principles, cognitive load budgeting, systems thinking, and deep reading',
    weight: 0.12,
    tilt: 0.04,
    zhTopics: [
      '第一性原理推演',
      '人类视觉负荷上限',
      '反直觉假设证伪',
      '长期复利曲线观察',
      '系统正负反馈回路',
      '跨学科类比迁移',
      '经典著作深读摘录',
      '决策备忘录模板',
      '心智模型索引卡',
      '慢思考写作练习'
    ],
    enTopics: [
      'First principles reasoning',
      'Visual load ceilings',
      'Falsifying assumptions',
      'Compounding curves',
      'System feedback loops',
      'Cross-domain analogies',
      'Deep reading extracts',
      'Decision memo templates',
      'Mental model index',
      'Slow thinking notes'
    ],
    zhSubs: ['思维模型', '深度阅读', '决策框架', '系统论', '认知负荷', '类比迁移', '复盘日志', '随笔札记'],
    enSubs: ['Models', 'Reading', 'Decisions', 'Systems', 'Cog load', 'Analogies', 'Journals', 'Essays']
  }
];

const SHOWCASE_PROJECTS: ProjectBlueprint[] = [
  {
    zhName: '年度知识库重构',
    enName: 'Annual vault refactor',
    zhShort: '知识库重构',
    enShort: 'Vault refactor',
    weight: 0.25,
    areaWeights: [
      [0, 0.5],
      [1, 0.28],
      [2, 0.22]
    ]
  },
  {
    zhName: '前端图形渲染引擎',
    enName: 'Canvas graphics engine',
    zhShort: '渲染引擎',
    enShort: 'Canvas engine',
    weight: 0.23,
    areaWeights: [
      [3, 0.52],
      [2, 0.3],
      [6, 0.18]
    ]
  },
  {
    zhName: '技术专栏写作企划',
    enName: 'Technical writing series',
    zhShort: '专栏企划',
    enShort: 'Writing series',
    weight: 0.18,
    areaWeights: [
      [4, 0.56],
      [0, 0.24],
      [2, 0.2]
    ]
  },
  {
    zhName: '跨平台同步方案',
    enName: 'Cross-platform sync plan',
    zhShort: '跨端同步',
    enShort: 'Sync plan',
    weight: 0.15,
    areaWeights: [
      [3, 0.54],
      [5, 0.28],
      [0, 0.18]
    ]
  },
  {
    zhName: '自动化研究流',
    enName: 'Research automation flow',
    zhShort: '研究工作流',
    enShort: 'Research flow',
    weight: 0.12,
    areaWeights: [
      [1, 0.62],
      [5, 0.38]
    ]
  },
  {
    zhName: '个人实验沙盒',
    enName: 'Personal sandbox lab',
    zhShort: '实验沙盒',
    enShort: 'Sandbox lab',
    weight: 0.07,
    areaWeights: []
  }
];

const SHOWCASE_ARCHIVES: ArchiveBlueprint[] = [
  {
    zhName: '旧版原型设计归档',
    enName: 'Legacy prototype archive',
    zhShort: '旧版原型',
    enShort: 'Legacy proto',
    weight: 0.24
  },
  {
    zhName: '年度读书摘录合集',
    enName: 'Annual reading archive',
    zhShort: '读书摘录',
    enShort: 'Reading notes',
    weight: 0.22
  },
  {
    zhName: '命令行小工具实验',
    enName: 'CLI utility experiments',
    zhShort: 'CLI 实验',
    enShort: 'CLI tools',
    weight: 0.2
  },
  {
    zhName: '往期课程与讲座笔记',
    enName: 'Past course lectures',
    zhShort: '往期课程',
    enShort: 'Past courses',
    weight: 0.17
  },
  {
    zhName: '历史杂项项目归档',
    enName: 'Historical project archive',
    zhShort: '历史归档',
    enShort: 'Misc archive',
    weight: 0.17
  }
];

const CHAOS_FOLDERS = [
  '0. Inbox',
  '1. Projects',
  '2. Areas',
  '3. Resources',
  '4. Archives',
  'Wiki',
  'clippings',
  'drafts',
  'notes-old'
] as const;

function allocateCountsByWeight(total: number, weights: readonly number[]): number[] {
  const counts = weights.map((w) => Math.max(1, Math.floor(total * w)));
  let diff = total - counts.reduce((acc, c) => acc + c, 0);
  let cursor = 0;
  while (diff > 0) {
    counts[cursor % counts.length] += 1;
    diff -= 1;
    cursor += 1;
  }
  while (diff < 0) {
    const idx = cursor % counts.length;
    if (counts[idx] > 1) {
      counts[idx] -= 1;
      diff += 1;
    }
    cursor += 1;
  }
  return counts;
}

export function buildShowcaseCosmosDataset(
  language: CosmosLanguage,
  noteCount = 3000
): CosmosDataset {
  const rng = createSeededRng(20261215);
  const isZh = language === 'zh';
  const totalNotes = Math.max(120, Math.floor(noteCount));

  let angleCursor = -Math.PI * 0.5;
  const domains: CosmosDomain[] = SHOWCASE_DOMAINS.map((bp, id) => {
    const span = bp.weight * Math.PI * 2;
    const startAngle = angleCursor;
    const endAngle = angleCursor + span;
    angleCursor = endAngle;
    const subs = isZh ? bp.zhSubs : bp.enSubs;
    return {
      id,
      code: bp.code,
      name: isZh ? bp.zhName : bp.enName,
      short: isZh ? bp.zhShort : bp.enShort,
      tagline: isZh ? bp.zhTagline : bp.enTagline,
      color: COSMOS_MINERAL_PALETTE[id % COSMOS_MINERAL_PALETTE.length],
      startAngle,
      endAngle,
      midAngle: (startAngle + endAngle) * 0.5,
      tilt: bp.tilt,
      count: 0,
      subCount: subs.length,
      subClusters: [...subs]
    };
  });

  const areaTotal = Math.round(totalNotes * 0.27);
  const projectTotal = Math.round(totalNotes * 0.27);
  const resourceTotal = Math.round(totalNotes * 0.17);
  const inboxTotal = Math.round(totalNotes * 0.075);
  const archiveTotal = Math.max(
    20,
    totalNotes - areaTotal - projectTotal - resourceTotal - inboxTotal
  );

  const areaCounts = allocateCountsByWeight(
    areaTotal,
    SHOWCASE_DOMAINS.map((d) => d.weight)
  );
  const projectCounts = allocateCountsByWeight(
    projectTotal,
    SHOWCASE_PROJECTS.map((p) => p.weight)
  );
  const archiveCounts = allocateCountsByWeight(
    archiveTotal,
    SHOWCASE_ARCHIVES.map((a) => a.weight)
  );

  const notes: CosmosNote[] = [];
  const links: Array<[number, number]> = [];
  const edgeDedup = new Set<string>();
  const brokenPairs: CosmosBrokenPair[] = [];
  const inDeg = new Int32Array(totalNotes);
  const outDeg = new Int32Array(totalNotes);
  const brokenOut = new Int32Array(totalNotes);
  const ringCounts = [0, 0, 0, 0, 0];

  let brokenLinksTotal = 0;
  let missingDomainCount = 0;
  let bufferCount = 0;
  let mocCount = 0;

  const addLink = (s: number, t: number): void => {
    if (s === t) return;
    const key = `${s}:${t}`;
    if (edgeDedup.has(key)) return;
    edgeDedup.add(key);
    links.push([s, t]);
    outDeg[s] += 1;
    inDeg[t] += 1;
  };

  const maybeBreak = (id: number, topic: string, isCore: boolean, chance: number): number => {
    if (isCore || rng() >= chance) return 0;
    const bCnt = 1 + Math.floor(rng() * 2);
    brokenOut[id] = bCnt;
    brokenLinksTotal += bCnt;
    if (brokenPairs.length < 110 && rng() < 0.28) {
      brokenPairs.push({ sourceId: id, targetName: `${topic}-draft` });
    }
    return COSMOS_FLAGS.BROKEN;
  };

  const areaHubs: number[][] = domains.map(() => []);
  const areaNoteIds: number[][] = domains.map(() => []);
  const minAreaCount = Math.min(...areaCounts);
  const hubsPerArea = Math.max(2, Math.min(11, minAreaCount));

  for (let rank = 0; rank < hubsPerArea; rank++) {
    for (let d = 0; d < domains.length; d++) {
      const id = notes.length;
      const dom = domains[d];
      const bp = SHOWCASE_DOMAINS[d];
      const topics = isZh ? bp.zhTopics : bp.enTopics;
      const isCore = rank === 0;
      const title = isCore ? `${dom.short} · MOC` : topics[(rank - 1) % topics.length];
      const subIdx = rank % dom.subCount;
      const celestialKind: CosmosNoteKind = isCore ? 3 : 1;
      const relPath = `${isCore ? '2. Areas' : 'Wiki'}/${dom.short}/${title}.md`;
      const flags = maybeBreak(id, title, isCore, 0.14);
      if (isCore || rank < 4) mocCount += 1;

      notes.push({
        id,
        title,
        relPath,
        topFolder: CHAOS_FOLDERS[id % CHAOS_FOLDERS.length],
        domainIdx: d,
        projectId: null,
        archiveId: null,
        subIdx,
        flags,
        inDeg: 0,
        outDeg: 0,
        brokenOut: brokenOut[id],
        paraRing: 1,
        targetPara: 1,
        celestialKind,
        tags: [dom.short, dom.subClusters[subIdx] ?? dom.short],
        words: Math.floor(isCore ? 4400 + rng() * 2000 : 1900 + rng() * 2400),
        daysAgo: Math.floor(rng() * 26),
        vitality: 0.85,
        species: 'solar'
      });
      ringCounts[1] += 1;
      dom.count += 1;
      areaHubs[d].push(id);
      areaNoteIds[d].push(id);
    }
  }

  for (let d = 0; d < domains.length; d++) {
    const dom = domains[d];
    const bp = SHOWCASE_DOMAINS[d];
    const topics = isZh ? bp.zhTopics : bp.enTopics;
    const remaining = Math.max(0, areaCounts[d] - hubsPerArea);
    for (let k = 0; k < remaining; k++) {
      const id = notes.length;
      const topic = topics[k % topics.length];
      const title = `${topic} · #${k + 1}`;
      const subIdx = Math.floor(Math.pow(rng(), 0.78) * dom.subCount);
      const isWiki = rng() < 0.34;
      const celestialKind: CosmosNoteKind = isWiki ? 1 : 0;
      const isDuplicate = rng() < 0.045;
      let flags = maybeBreak(id, topic, false, 0.16);
      if (isDuplicate) flags |= COSMOS_FLAGS.DUPLICATE;

      notes.push({
        id,
        title,
        relPath: `${isWiki ? 'Wiki' : '2. Areas'}/${dom.short}/${dom.subClusters[subIdx] ?? dom.short}/${title}.md`,
        topFolder: CHAOS_FOLDERS[Math.floor(rng() * CHAOS_FOLDERS.length)],
        domainIdx: d,
        projectId: null,
        archiveId: null,
        subIdx,
        flags,
        inDeg: 0,
        outDeg: 0,
        brokenOut: brokenOut[id],
        paraRing: 1,
        targetPara: 1,
        celestialKind,
        tags: [dom.short, dom.subClusters[subIdx] ?? dom.short],
        words: Math.floor(300 + rng() * 1650),
        daysAgo: Math.floor(rng() * 140),
        vitality: 0.6,
        species: 'lush_gaia'
      });
      ringCounts[1] += 1;
      dom.count += 1;
      areaNoteIds[d].push(id);
    }

    const hubs = areaHubs[d];
    for (let h = 1; h < hubs.length; h++) {
      addLink(hubs[h], hubs[0]);
      if (h > 1) addLink(hubs[h], hubs[h - 1]);
    }
    const list = areaNoteIds[d];
    for (let j = hubsPerArea; j < list.length; j++) {
      if (rng() < 0.86) {
        addLink(list[j], hubs[Math.floor(rng() * hubs.length)]);
      }
      if (rng() < 0.42) {
        addLink(list[j], list[Math.max(0, j - 1 - Math.floor(rng() * 16))]);
      }
    }
  }

  for (let d = 0; d < domains.length; d++) {
    const nextD = (d + 1) % domains.length;
    addLink(areaHubs[d][1], areaHubs[nextD][1]);
    addLink(areaHubs[d][Math.min(2, areaHubs[d].length - 1)], areaHubs[nextD][0]);
  }

  const projectNoteIds: number[][] = SHOWCASE_PROJECTS.map(() => []);
  for (let p = 0; p < SHOWCASE_PROJECTS.length; p++) {
    const bp = SHOWCASE_PROJECTS[p];
    const pShort = isZh ? bp.zhShort : bp.enShort;
    const count = projectCounts[p];
    const primaryArea = bp.areaWeights.length > 0 ? bp.areaWeights[0][0] : -1;
    const pHubs: number[] = [];

    for (let k = 0; k < count; k++) {
      const id = notes.length;
      const isCore = k === 0;
      const isHub = k < 7;
      const title = isCore
        ? `${pShort} · MOC`
        : isZh
          ? `${pShort} · 任务卡 #${k}`
          : `${pShort} · task #${k}`;
      const celestialKind: CosmosNoteKind = isCore ? 3 : 0;
      let flags = maybeBreak(id, pShort, isCore, 0.16);
      if (!isCore && rng() < 0.04) flags |= COSMOS_FLAGS.DUPLICATE;
      if (isCore) mocCount += 1;

      notes.push({
        id,
        title,
        relPath: `1. Projects/${pShort}/${title}.md`,
        topFolder: CHAOS_FOLDERS[Math.floor(rng() * CHAOS_FOLDERS.length)],
        domainIdx: primaryArea,
        projectId: p,
        archiveId: null,
        subIdx: k % 8,
        flags,
        inDeg: 0,
        outDeg: 0,
        brokenOut: brokenOut[id],
        paraRing: 0,
        targetPara: 0,
        celestialKind,
        tags: [pShort],
        words: Math.floor(isCore ? 3600 + rng() * 1800 : 280 + rng() * 1400),
        daysAgo: Math.floor(rng() * 32),
        vitality: 0.8,
        species: 'clockwork'
      });
      ringCounts[0] += 1;
      projectNoteIds[p].push(id);
      if (isHub) pHubs.push(id);
    }

    const list = projectNoteIds[p];
    for (let k = 1; k < list.length; k++) {
      if (rng() < 0.9) {
        addLink(list[k], pHubs[Math.floor(rng() * pHubs.length)]);
      }
      if (rng() < 0.38) {
        addLink(list[k], list[Math.max(0, k - 1 - Math.floor(rng() * 12))]);
      }
    }

    for (const [areaId, weight] of bp.areaWeights) {
      const targetLinks = Math.max(4, Math.round(count * weight * 0.34));
      const hubs = areaHubs[areaId];
      for (let m = 0; m < targetLinks; m++) {
        const src = list[Math.floor(rng() * Math.min(list.length, 95))];
        const dst = hubs[Math.floor(rng() * hubs.length)];
        addLink(src, dst);
        if (notes[src].domainIdx === primaryArea && weight < 0.45 && rng() < 0.4) {
          notes[src].domainIdx = areaId;
        }
      }
    }
  }

  for (let i = 0; i < resourceTotal; i++) {
    const id = notes.length;
    const hasAreaAffinity = rng() < 0.68;
    const affinityArea = hasAreaAffinity ? Math.floor(rng() * domains.length) : -1;
    const subIdx = i % 24;
    const areaShort =
      affinityArea >= 0 ? domains[affinityArea].short : isZh ? '外部矿带' : 'External belt';
    const title =
      affinityArea >= 0
        ? isZh
          ? `${areaShort} · 参考资料 #${i + 1}`
          : `${areaShort} · source #${i + 1}`
        : isZh
          ? `外部素材剪藏 · #${i + 1}`
          : `External clipping · #${i + 1}`;
    let flags = maybeBreak(id, areaShort, false, 0.14);
    if (rng() < 0.04) flags |= COSMOS_FLAGS.DUPLICATE;

    notes.push({
      id,
      title,
      relPath: `3. Resources/${areaShort}/${title}.md`,
      topFolder: CHAOS_FOLDERS[Math.floor(rng() * CHAOS_FOLDERS.length)],
      domainIdx: affinityArea,
      projectId: null,
      archiveId: null,
      subIdx,
      flags,
      inDeg: 0,
      outDeg: 0,
      brokenOut: brokenOut[id],
      paraRing: 2,
      targetPara: 2,
      celestialKind: 2,
      tags: [areaShort],
      words: Math.floor(260 + rng() * 1800),
      daysAgo: 10 + Math.floor(rng() * 170),
      vitality: 0.45,
      species: 'prism_crystal'
    });
    ringCounts[2] += 1;

    if (affinityArea >= 0 && rng() < 0.72) {
      const hubs = areaHubs[affinityArea];
      addLink(id, hubs[Math.floor(rng() * hubs.length)]);
    }
    if (rng() < 0.18) {
      const matchingProjects =
        affinityArea >= 0
          ? SHOWCASE_PROJECTS.map((proj, idx) =>
              proj.areaWeights.some(([aId]) => aId === affinityArea) ? idx : -1
            ).filter((idx) => idx >= 0)
          : SHOWCASE_PROJECTS.map((proj, idx) => (proj.areaWeights.length > 0 ? idx : -1)).filter(
              (idx) => idx >= 0
            );
      if (matchingProjects.length > 0) {
        const pIdx = matchingProjects[Math.floor(rng() * matchingProjects.length)];
        const pList = projectNoteIds[pIdx];
        if (pList.length > 0) {
          addLink(id, pList[Math.floor(rng() * Math.min(12, pList.length))]);
        }
      }
    }
  }

  for (let i = 0; i < inboxTotal; i++) {
    const id = notes.length;
    const hasLink = rng() < 0.24;
    const linkedArea = hasLink ? Math.floor(rng() * domains.length) : -1;
    const targetPara = rng() < 0.28 ? 0 : rng() < 0.76 ? 1 : 2;
    const title = isZh ? `闪念随记 #${i + 1}` : `Fleeting note #${i + 1}`;
    let flags = COSMOS_FLAGS.MISSING_DOMAIN | maybeBreak(id, 'inbox', false, 0.12);
    if (rng() < 0.04) flags |= COSMOS_FLAGS.DUPLICATE;
    missingDomainCount += 1;
    bufferCount += 1;

    notes.push({
      id,
      title,
      relPath: `0. Inbox/${title}.md`,
      topFolder: '0. Inbox',
      domainIdx: linkedArea,
      projectId: null,
      archiveId: null,
      subIdx: i % 12,
      flags,
      inDeg: 0,
      outDeg: 0,
      brokenOut: brokenOut[id],
      paraRing: 3,
      targetPara,
      celestialKind: 0,
      tags: ['inbox'],
      words: Math.floor(140 + rng() * 520),
      daysAgo: Math.floor(rng() * 21),
      vitality: 0.78,
      species: 'lush_gaia'
    });
    ringCounts[3] += 1;

    if (linkedArea >= 0) {
      addLink(id, areaHubs[linkedArea][0]);
    }
  }

  const archives: CosmosArchiveCluster[] = [];
  for (let a = 0; a < SHOWCASE_ARCHIVES.length; a++) {
    const bp = SHOWCASE_ARCHIVES[a];
    const aName = isZh ? bp.zhName : bp.enName;
    const aShort = isZh ? bp.zhShort : bp.enShort;
    const count = archiveCounts[a];
    const clusterIds: number[] = [];

    for (let k = 0; k < count; k++) {
      const id = notes.length;
      const isCore = k === 0;
      const title = isCore
        ? isZh
          ? `[归档] ${aShort} · 总览`
          : `[Archive] ${aShort} · index`
        : isZh
          ? `[归档] ${aShort} · #${k + 1}`
          : `[Archive] ${aShort} · #${k + 1}`;
      let flags = maybeBreak(id, aShort, isCore, 0.12);
      if (!isCore && rng() < 0.05) flags |= COSMOS_FLAGS.DUPLICATE;

      notes.push({
        id,
        title,
        relPath: `4. Archives/${aShort}/${title}.md`,
        topFolder: '4. Archives',
        domainIdx: -1,
        projectId: null,
        archiveId: a,
        subIdx: k % 10,
        flags,
        inDeg: 0,
        outDeg: 0,
        brokenOut: brokenOut[id],
        paraRing: 4,
        targetPara: 4,
        celestialKind: isCore ? 3 : 0,
        tags: [aShort],
        words: Math.floor(200 + rng() * 980),
        daysAgo: 150 + Math.floor(rng() * 310),
        vitality: 0.18,
        species: 'cratered_ice'
      });
      ringCounts[4] += 1;
      clusterIds.push(id);
    }

    for (let k = 1; k < clusterIds.length; k++) {
      if (rng() < 0.34) {
        addLink(clusterIds[k], clusterIds[0]);
      }
    }

    archives.push({
      id: a,
      name: aName,
      short: aShort,
      count
    });
  }

  const projectAreaMatrix = SHOWCASE_PROJECTS.map(() => new Int32Array(domains.length));
  const projectResourceCounts = new Int32Array(SHOWCASE_PROJECTS.length);
  for (const [s, t] of links) {
    const ns = notes[s];
    const nt = notes[t];
    if (ns.paraRing === 0 && ns.projectId !== null) {
      if (nt.paraRing === 1 && nt.domainIdx >= 0) projectAreaMatrix[ns.projectId][nt.domainIdx] += 1;
      else if (nt.paraRing === 2) {
        projectResourceCounts[ns.projectId] += 1;
        if (nt.domainIdx >= 0) projectAreaMatrix[ns.projectId][nt.domainIdx] += 1;
      }
    } else if (nt.paraRing === 0 && nt.projectId !== null) {
      if (ns.paraRing === 1 && ns.domainIdx >= 0) projectAreaMatrix[nt.projectId][ns.domainIdx] += 1;
      else if (ns.paraRing === 2) {
        projectResourceCounts[nt.projectId] += 1;
        if (ns.domainIdx >= 0) projectAreaMatrix[nt.projectId][ns.domainIdx] += 1;
      }
    }
  }

  const projects: CosmosProject[] = SHOWCASE_PROJECTS.map((bp, id) => {
    const areaLinks: CosmosProjectAreaLink[] = [];
    const row = projectAreaMatrix[id];
    for (let d = 0; d < row.length; d++) {
      if (row[d] > 0) areaLinks.push({ domainIdx: d, linkCount: row[d] });
    }
    areaLinks.sort((a, b) => b.linkCount - a.linkCount || a.domainIdx - b.domainIdx);
    return {
      id,
      name: isZh ? bp.zhName : bp.enName,
      short: isZh ? bp.zhShort : bp.enShort,
      count: projectCounts[id],
      barycenterAngle: -Math.PI * 0.5,
      areaLinks,
      resourceLinkCount: projectResourceCounts[id],
      isMultiDomain: areaLinks.length >= 2
    };
  });

  const barycenters = computeProjectBarycenters(projects, domains);
  projects.forEach((p, idx) => {
    p.barycenterAngle = barycenters[idx] ?? -Math.PI * 0.5;
  });

  let orphanCount = 0;
  let vitalitySum = 0;
  let vitalityCount = 0;
  let hubCoverageCount = 0;
  for (let i = 0; i < notes.length; i++) {
    const n = notes[i];
    n.inDeg = inDeg[i];
    n.outDeg = outDeg[i];
    const deg = n.inDeg + n.outDeg;
    const isOrphan = deg === 0;
    if (isOrphan) {
      n.flags |= COSMOS_FLAGS.ORPHAN;
      orphanCount += 1;
    }
    if (n.celestialKind === 3 || deg >= 5) {
      hubCoverageCount += 1;
    }
    n.vitality = computeNoteVitality(n.daysAgo, deg, isOrphan);
    n.species = classifyPlanetSpecies({
      id: n.id,
      isCore: n.celestialKind === 3,
      celestialKind: n.celestialKind,
      inDeg: n.inDeg,
      outDeg: n.outDeg,
      words: n.words,
      paraRing: n.paraRing,
      vitality: n.vitality
    });
    if (n.paraRing !== 4) {
      vitalitySum += n.vitality;
      vitalityCount += 1;
    }
  }

  const paraRings = buildParaRings(language, ringCounts);

  const distillBeams: Array<[number, number]> = [];
  const beamsPerDomain = new Int32Array(domains.length);
  for (const [s, t] of links) {
    if (distillBeams.length >= 42) break;
    const ns = notes[s];
    const nt = notes[t];
    const bucket = ns.domainIdx >= 0 ? ns.domainIdx : nt.domainIdx >= 0 ? nt.domainIdx : 0;
    if (ns.paraRing > nt.paraRing && nt.paraRing <= 1 && beamsPerDomain[bucket] < 6) {
      beamsPerDomain[bucket] += 1;
      distillBeams.push([s, t]);
    }
  }

  const duplicateGroupCount = Math.max(12, Math.round(notes.length * 0.022));
  const linkedPct =
    notes.length > 0 ? Math.round(((notes.length - orphanCount) / notes.length) * 100) : 0;

  return {
    source: 'showcase',
    domains,
    projects,
    archives,
    paraRings,
    notes,
    links,
    distillBeams,
    brokenPairs,
    summary: {
      totalNotes: notes.length,
      totalLinks: links.length,
      orphanCount,
      brokenLinks: brokenLinksTotal,
      duplicateGroupCount,
      missingDomainCount,
      bufferCount,
      mocCoveragePct: Number(
        ((Math.max(mocCount, hubCoverageCount) * 100) / Math.max(1, notes.length)).toFixed(1)
      ),
      vitalityPct: vitalityCount > 0 ? Math.round((vitalitySum / vitalityCount) * 100) : 0,
      linkedPct
    },
    matchedSlotCount: 6,
    hasExplicitMapping: false
  };
}
