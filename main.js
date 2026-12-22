/*
 * Orrery Smoked Prism — Smoked Obsidian Optical UI, Cosmic Horizon, Vault Dashboard & Knowledge Astrolabe
 * Copyright (C) 2026 air-yan — https://github.com/air-yan/orrery-smoked-prism
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3 of the License.
 */
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/cosmos/copy.ts
var COSMOS_COPY, COSMOS_SETTINGS_COPY;
var init_copy = __esm({
  "src/cosmos/copy.ts"() {
    "use strict";
    COSMOS_COPY = {
      zh: {
        canvasTitleCosmos: "Orrery 知识星系",
        canvasTitleSector: "星域双链图谱",
        collapseLeftLabel: "收起侧栏",
        expandLeftLabel: "展开侧栏",
        crumbVaultTitle: "我的星系",
        crumbShowcaseTitle: "示例星海",
        crumbNoteCount: (count) => `${count.toLocaleString()} 篇`,
        crumbDomainSelectLabel: "切换星域",
        sourceVault: (count) => `我的星系 ${count.toLocaleString()}`,
        sourceShowcase: "整理后示例 (3,000)",
        resetCam: "复位",
        scrubBefore: "散落",
        scrubAfter: "星盘",
        lensCycleLabel: (name) => `光学：${name}`,
        lensDefault: "星盘",
        lensVitality: "生机",
        lensCode: "流向",
        ringAll: "全部",
        paraRingShortNames: ["项目", "领域", "资料", "闪念", "归档"],
        paraRingNames: ["活跃项目", "长期领域", "参考资料", "待整理闪念", "历史归档"],
        voyageCometBtn: "闪念",
        voyageCometTitle: "聚焦待整理闪念",
        postcardBtn: "明信片",
        orbitSettingsBtn: "轨道配置",
        unmappedHint: "尚未映射 PARA 目录：当前按默认启发式排布，可在轨道配置中指定目录。",
        configureOrbitsBtn: "配置轨道目录",
        showcaseCardTitle: "一个整理好的知识库长什么样？",
        showcaseCardBody: "这里展示了一座 3,000 篇笔记的 PARA 与 Wiki 星盘范本：项目、领域、常青概念与资料彼此建链。无需迁移数据，Orrery Desktop 直接兼容你的本地标准 Markdown 文件夹，由本地 AI 协助归类、建链与沉淀。",
        showcaseCardCta: "了解 Orrery Desktop ↗",
        showcaseCompareHint: (showcaseLinkedPct, vaultLinkedPct) => `示例建链率 ${showcaseLinkedPct}% · 你的库 ${vaultLinkedPct}%`,
        showcaseExampleBadge: "示例星海预览 · 仅展示知识结构",
        mobileGuardTitle: "知识星盘为桌面端画布打造",
        mobileGuardDesc: "为保障高密度星盘交互与星域双链航行的清晰体验，知识星盘目前仅在 Obsidian 桌面端启用。你仍可在移动端使用 Vault 仪表盘查看本地洞察。",
        mobileGuardBtn: "打开 Vault 仪表盘",
        sectorRoles: {
          moc: { label: "MOC 星核", short: "MOC" },
          wiki: { label: "Wiki 概念", short: "Wiki" },
          project: { label: "活跃项目", short: "项目" },
          note: { label: "普通笔记", short: "笔记" },
          resource: { label: "参考资料", short: "资料" },
          inbox: { label: "待整理闪念", short: "闪念" }
        },
        sectorLegendCoreEdge: "主干",
        sectorLegendRegularEdge: "引用",
        sectorLegendDirection: "青入 · 金出",
        sectorLabelModeCore: "核心标签",
        sectorLabelModeAll: "全部标签",
        sectorCoreSectionTitle: "核心枢纽",
        sectorRingCore: "核心主干",
        sectorRingNotes: "领域笔记",
        sectorRingOuter: "资料与闪念",
        sectorTooltipLinks: (inCount, outCount, isCore) => `被引用 ${inCount} · 引用 ${outCount} · ${isCore ? "核心枢纽" : "笔记"}`,
        leftTitleBefore: "整理前现状",
        leftTitleAfter: "知识星系",
        linkedLabel: "已建链",
        sectorNotesSummary: (count) => `${count.toLocaleString()} 篇笔记`,
        cosmosAreasSummary: (count) => `${count} 个长期领域`,
        statOrphans: "孤岛",
        statBroken: "断链",
        statDuplicates: "重名",
        statMoc: "星核覆盖",
        pathologySectionTitle: "问题筛选",
        filterAll: "全部笔记",
        filterOrphan: "零连接孤岛",
        filterBroken: "含断裂死链",
        filterDuplicate: "跨目录重名",
        filterMissingDomain: "待归类笔记",
        projectSectionTitle: "活跃项目",
        projectMultiDomainBadge: (areas) => `跨${areas}域`,
        projectUnlinkedBadge: "待建链",
        areaSectionTitle: "长期领域",
        archiveFooter: (groups, notes) => `另有 ${groups} 组历史归档（${notes.toLocaleString()} 篇）收纳于外环`,
        flyInBtn: "进入",
        closeInspectorLabel: "关闭详情",
        inspInLinksLabel: "被引用 · 青色",
        inspOutLinksLabel: "引用了 · 暖金",
        inspOutSectionTitle: "它引用了谁",
        inspInSectionTitle: "谁引用了它",
        reconProjectRole: "活跃项目",
        reconProjectDesc: (notes, areas, resources) => `包含 ${notes.toLocaleString()} 篇笔记，关联 ${areas} 个长期领域与 ${resources.toLocaleString()} 篇资料。`,
        reconProjectUnlinkedDesc: (notes) => `包含 ${notes.toLocaleString()} 篇笔记，尚未与长期领域建立双链。`,
        reconProjectLinkedAreasTitle: "关联领域",
        reconProjectLinksUnit: (count) => `${count} 链`,
        reconAreaRole: "长期领域",
        reconAreaDesc: (notes, callers) => `沉淀 ${notes.toLocaleString()} 篇笔记，正被 ${callers} 个活跃项目引用。`,
        reconAreaNoCallers: (notes) => `沉淀 ${notes.toLocaleString()} 篇笔记，暂无活跃项目直接引用。`,
        reconAreaCallersTitle: "引用此领域的项目",
        reconAreaCallerUnit: (count) => `${count} 链`,
        reconOpenSectorBtn: "进入星域",
        reconOwnerProject: (name) => `活跃项目 · ${name}`,
        reconOwnerArea: (name) => `长期领域 · ${name}`,
        reconOwnerResourceLinked: (name) => `参考资料 · ${name}`,
        reconOwnerResourceBelt: "参考资料",
        reconOwnerInbox: "待整理闪念",
        reconOwnerArchive: (name) => `历史归档 · ${name}`,
        reconOpenNote: "打开笔记",
        reconNoNeighbors: "当前暂无双向链接。",
        emptyVaultTitle: "你的本地星系正在等待第一颗星体",
        emptyVaultDesc: "当前 Obsidian 库里还没有笔记。可以先新建第一篇 Markdown 笔记，或切换到示例星海预览 3,000 篇笔记的星盘结构。",
        emptyVaultShowcaseBtn: "预览示例星海"
      },
      en: {
        canvasTitleCosmos: "Orrery knowledge galaxy",
        canvasTitleSector: "Sector link graph",
        collapseLeftLabel: "Collapse sidebar",
        expandLeftLabel: "Expand sidebar",
        crumbVaultTitle: "My galaxy",
        crumbShowcaseTitle: "Organized example",
        crumbNoteCount: (count) => `${count.toLocaleString()} notes`,
        crumbDomainSelectLabel: "Switch sector",
        sourceVault: (count) => `My galaxy ${count.toLocaleString()}`,
        sourceShowcase: "Organized example (3,000)",
        resetCam: "Reset",
        scrubBefore: "Scattered",
        scrubAfter: "Astrolabe",
        lensCycleLabel: (name) => `Lens: ${name}`,
        lensDefault: "Astrolabe",
        lensVitality: "Vitality",
        lensCode: "Flow",
        ringAll: "All",
        paraRingShortNames: ["Project", "Area", "Resource", "Inbox", "Archive"],
        paraRingNames: ["Active projects", "Evergreen areas", "Resources", "Inbox", "Archive"],
        voyageCometBtn: "Fleeting",
        voyageCometTitle: "Focus fleeting note",
        postcardBtn: "Postcard",
        orbitSettingsBtn: "Orbit settings",
        unmappedHint: "No PARA folders mapped yet. Using heuristic layout; map your folders in orbit settings.",
        configureOrbitsBtn: "Configure orbits",
        showcaseCardTitle: "How does a vault get this organized?",
        showcaseCardBody: "This 3,000-note PARA and Wiki example links projects, areas, concepts, and resources with zero migration. Orrery Desktop works directly on standard local markdown folders with local AI filing and linking.",
        showcaseCardCta: "Explore Orrery Desktop ↗",
        showcaseCompareHint: (showcaseLinkedPct, vaultLinkedPct) => `Example linked ${showcaseLinkedPct}% · your vault ${vaultLinkedPct}%`,
        showcaseExampleBadge: "Example preview only",
        mobileGuardTitle: "Knowledge Astrolabe is built for desktop",
        mobileGuardDesc: "The interactive Knowledge Astrolabe canvas is built for Obsidian desktop. You can continue exploring your local vault analytics in the dashboard on mobile.",
        mobileGuardBtn: "Open vault dashboard",
        sectorRoles: {
          moc: { label: "MOC hub", short: "MOC" },
          wiki: { label: "Wiki concept", short: "Wiki" },
          project: { label: "Active project", short: "Project" },
          note: { label: "Area note", short: "Note" },
          resource: { label: "Resource", short: "Resource" },
          inbox: { label: "Fleeting note", short: "Inbox" }
        },
        sectorLegendCoreEdge: "Backbone",
        sectorLegendRegularEdge: "Citation",
        sectorLegendDirection: "Cyan in · gold out",
        sectorLabelModeCore: "Core labels",
        sectorLabelModeAll: "All labels",
        sectorCoreSectionTitle: "Core hubs",
        sectorRingCore: "Core skeleton",
        sectorRingNotes: "Area notes",
        sectorRingOuter: "Resources and inbox",
        sectorTooltipLinks: (inCount, outCount, isCore) => `In ${inCount} · out ${outCount} · ${isCore ? "core hub" : "note"}`,
        leftTitleBefore: "Before organization",
        leftTitleAfter: "Knowledge galaxy",
        linkedLabel: "Linked",
        sectorNotesSummary: (count) => `${count.toLocaleString()} notes`,
        cosmosAreasSummary: (count) => `${count} areas`,
        statOrphans: "Orphans",
        statBroken: "Broken",
        statDuplicates: "Duplicates",
        statMoc: "MOC cover",
        pathologySectionTitle: "Filter issues",
        filterAll: "All notes",
        filterOrphan: "Orphan notes",
        filterBroken: "Broken links",
        filterDuplicate: "Duplicates",
        filterMissingDomain: "Unclassified",
        projectSectionTitle: "Active projects",
        projectMultiDomainBadge: (areas) => `${areas} areas`,
        projectUnlinkedBadge: "Unlinked",
        areaSectionTitle: "Evergreen areas",
        archiveFooter: (groups, notes) => `${groups} archive groups (${notes.toLocaleString()} notes) in outer ring`,
        flyInBtn: "Enter",
        closeInspectorLabel: "Close inspector",
        inspInLinksLabel: "Referenced by · cyan",
        inspOutLinksLabel: "Links to · gold",
        inspOutSectionTitle: "Links to",
        inspInSectionTitle: "Referenced by",
        reconProjectRole: "Active project",
        reconProjectDesc: (notes, areas, resources) => `${notes.toLocaleString()} notes linked across ${areas} areas and ${resources.toLocaleString()} resources.`,
        reconProjectUnlinkedDesc: (notes) => `${notes.toLocaleString()} notes with no linked areas yet.`,
        reconProjectLinkedAreasTitle: "Linked areas",
        reconProjectLinksUnit: (count) => `${count}`,
        reconAreaRole: "Evergreen area",
        reconAreaDesc: (notes, callers) => `${notes.toLocaleString()} notes referenced by ${callers} active projects.`,
        reconAreaNoCallers: (notes) => `${notes.toLocaleString()} notes with no active projects linking in yet.`,
        reconAreaCallersTitle: "Calling projects",
        reconAreaCallerUnit: (count) => `${count}`,
        reconOpenSectorBtn: "Enter sector",
        reconOwnerProject: (name) => `Project · ${name}`,
        reconOwnerArea: (name) => `Area · ${name}`,
        reconOwnerResourceLinked: (name) => `Resource · ${name}`,
        reconOwnerResourceBelt: "Resource",
        reconOwnerInbox: "Fleeting notes",
        reconOwnerArchive: (name) => `Archive · ${name}`,
        reconOpenNote: "Open note",
        reconNoNeighbors: "No wikilinks yet.",
        emptyVaultTitle: "Your local galaxy awaits its first star",
        emptyVaultDesc: "No notes exist in this vault yet. Create your first note in Obsidian, or explore the organized 3,000-note example.",
        emptyVaultShowcaseBtn: "Explore organized example"
      }
    };
    COSMOS_SETTINGS_COPY = {
      zh: {
        sectionTitle: "知识星盘与轨道配置",
        sectionDesc: "将你的知识库目录映射到 5 条 PARA 语义轨道与 Wiki 常青核，并按需隐藏或重命名任意轨道。",
        showRibbonName: "显示左侧星盘图标",
        showRibbonDesc: "在 Obsidian 左侧功能栏提供知识星盘快捷入口。",
        defaultSourceName: "默认打开视图",
        defaultSourceDesc: "选择打开知识星盘时默认展示本地库还是示例星海。",
        defaultSourceVault: "我的星系",
        defaultSourceShowcase: "示例星海",
        autoDetectFallbackName: "未映射目录自动识别",
        autoDetectFallbackDesc: "未命中下方显式目录的笔记，按常见中英文 PARA 与 Wiki 目录名自动归轨。",
        autoDetectBtn: "自动扫描库目录",
        resetDefaultsBtn: "恢复默认配置",
        openCosmosBtn: "打开知识星盘",
        foldersGroupTitle: "目录槽位映射",
        foldersGroupDesc: "显式配置优先于自动识别，支持嵌套路径并按最长前缀匹配。",
        addFolderBtn: "添加目录",
        removeFolderLabel: "移除目录",
        noFoldersMapped: "未指定（走自动识别）",
        suggestedFoldersLabel: "扫描建议",
        foldSummaryMapped: (visible, total, mappedSlots) => `${visible}/${total} 轨道 · 已映射 ${mappedSlots} 层`,
        foldSummaryAuto: (visible, total) => `${visible}/${total} 轨道 · 自动识别`,
        detectedSummary: (count) => `已识别 ${count} 个目录映射`,
        detectedNone: "未扫描到常见 PARA 或 Wiki 目录，可手动添加。",
        ringsGroupTitle: "轨道显示与命名",
        ringsGroupDesc: "隐藏轨道后，其余可见轨道会按面积自动填满星盘；至少保留 1 条可见轨道。",
        ringVisibleLabel: "显示轨道",
        ringRenamePlaceholder: "自定义轨道名（留空用默认）",
        ringLastVisibleGuard: "至少需要保留 1 条可见轨道",
        slots: {
          project: {
            label: "活跃项目",
            ringHint: "Ring 0 · 最内环",
            desc: "正在推进的短期目标、冲刺与交付物目录。",
            placeholder: "例如 1. Projects"
          },
          area: {
            label: "长期领域",
            ringHint: "Ring 1 · 核心大陆",
            desc: "持续维护的长期责任领域与知识主题目录。",
            placeholder: "例如 2. Areas"
          },
          wiki: {
            label: "Wiki 常青核",
            ringHint: "Ring 1 · 内核青星",
            desc: "沉淀后的常青概念库，可嵌套在资料目录内并按最长前缀优先归位。",
            placeholder: "例如 Wiki 或 3. Resources/Wiki"
          },
          resource: {
            label: "参考资料",
            ringHint: "Ring 2 · 资料带",
            desc: "文献、剪藏、调研报告与外部参考素材目录。",
            placeholder: "例如 3. Resources"
          },
          inbox: {
            label: "闪念缓冲",
            ringHint: "Ring 3 · 缓冲轨",
            desc: "收件箱、日记、草稿与待归类的临时笔记目录。",
            placeholder: "例如 0. Inbox"
          },
          archive: {
            label: "历史归档",
            ringHint: "Ring 4 · 深空外环",
            desc: "已完结项目与不再活跃的历史笔记归档目录。",
            placeholder: "例如 4. Archives"
          }
        },
        rings: {
          project: { defaultLabel: "活跃项目", code: "P · PROJECT" },
          area: { defaultLabel: "长期领域", code: "A · AREA" },
          resource: { defaultLabel: "参考资料", code: "R · RESOURCE" },
          inbox: { defaultLabel: "待整理闪念", code: "I · INBOX" },
          archive: { defaultLabel: "历史归档", code: "ARC · ARCHIVE" }
        }
      },
      en: {
        sectionTitle: "Orbit settings",
        sectionDesc: "Map vault folders to 5 semantic PARA rings and a Wiki core, and show, hide, or rename any ring.",
        showRibbonName: "Show galaxy ribbon icon",
        showRibbonDesc: "Add a shortcut in the Obsidian left ribbon to open the knowledge galaxy.",
        defaultSourceName: "Default galaxy source",
        defaultSourceDesc: "Choose whether the view opens on your vault or the organized example.",
        defaultSourceVault: "My galaxy",
        defaultSourceShowcase: "Organized example",
        autoDetectFallbackName: "Auto-detect unmapped folders",
        autoDetectFallbackDesc: "Classify notes outside mapped folders using common PARA and Wiki folder names.",
        autoDetectBtn: "Auto-detect folders",
        resetDefaultsBtn: "Reset defaults",
        openCosmosBtn: "Open knowledge galaxy",
        foldersGroupTitle: "Folder mapping",
        foldersGroupDesc: "Explicit folders override heuristics and resolve nested paths by longest prefix.",
        addFolderBtn: "Add folder",
        removeFolderLabel: "Remove folder",
        noFoldersMapped: "Not set (auto-detect)",
        suggestedFoldersLabel: "Suggested",
        foldSummaryMapped: (visible, total, mappedSlots) => `${visible}/${total} rings · ${mappedSlots} mapped`,
        foldSummaryAuto: (visible, total) => `${visible}/${total} rings · auto-detect`,
        detectedSummary: (count) => `Detected ${count} folder mappings`,
        detectedNone: "No common PARA or Wiki folders found. Add folders manually.",
        ringsGroupTitle: "Ring visibility and labels",
        ringsGroupDesc: "Hidden rings collapse cleanly and visible rings expand by area. At least one ring stays visible.",
        ringVisibleLabel: "Show ring",
        ringRenamePlaceholder: "Custom label (optional)",
        ringLastVisibleGuard: "At least one ring must stay visible",
        slots: {
          project: {
            label: "Active projects",
            ringHint: "Ring 0 · inner ring",
            desc: "Short-term goals, sprints, and active deliverables.",
            placeholder: "e.g. 1. projects"
          },
          area: {
            label: "Evergreen areas",
            ringHint: "Ring 1 · core ring",
            desc: "Ongoing responsibilities and long-term knowledge domains.",
            placeholder: "e.g. 2. areas"
          },
          wiki: {
            label: "Wiki core",
            ringHint: "Ring 1 · teal core",
            desc: "Distilled evergreen concepts anchored in the area ring. Nested folders under resources match by longest prefix.",
            placeholder: "e.g. Wiki or 3. resources/Wiki"
          },
          resource: {
            label: "Resources",
            ringHint: "Ring 2 · resource belt",
            desc: "Clippings, literature notes, research reports, and references.",
            placeholder: "e.g. 3. resources"
          },
          inbox: {
            label: "Inbox",
            ringHint: "Ring 3 · buffer ring",
            desc: "Fleeting notes, daily captures, and drafts awaiting filing.",
            placeholder: "e.g. 0. inbox"
          },
          archive: {
            label: "Archive",
            ringHint: "Ring 4 · outer ring",
            desc: "Completed projects and inactive reference material.",
            placeholder: "e.g. 4. archives"
          }
        },
        rings: {
          project: { defaultLabel: "Active projects", code: "P · PROJECT" },
          area: { defaultLabel: "Evergreen areas", code: "A · AREA" },
          resource: { defaultLabel: "Resources", code: "R · RESOURCE" },
          inbox: { defaultLabel: "Inbox", code: "I · INBOX" },
          archive: { defaultLabel: "Archive", code: "ARC · ARCHIVE" }
        }
      }
    };
  }
});

// src/cosmos/types.ts
function classifyPlanetSpecies(note) {
  if (note.isCore || note.celestialKind === 3) return "solar";
  if (note.celestialKind === 2) return "prism_crystal";
  const deg = note.inDeg + note.outDeg;
  if (note.words >= 3200 || deg >= 14 && note.id % 2 === 0) {
    return "gas_giant";
  }
  if (note.paraRing === 0) {
    return note.id % 3 === 0 ? "gas_giant" : note.id % 3 === 1 ? "clockwork" : "lush_gaia";
  }
  if (note.vitality >= 0.58) {
    return note.id % 4 === 0 ? "clockwork" : "lush_gaia";
  }
  return "cratered_ice";
}
function computeNoteVitality(daysAgo, degree, isOrphan) {
  let base;
  if (daysAgo <= 14) base = 0.96 - daysAgo / 14 * 0.08;
  else if (daysAgo <= 45) base = 0.88 - (daysAgo - 14) / 31 * 0.2;
  else if (daysAgo <= 120) base = 0.68 - (daysAgo - 45) / 75 * 0.24;
  else base = Math.max(0.14, 0.44 - (daysAgo - 120) / 300 * 0.28);
  if (isOrphan && daysAgo > 30) base *= 0.72;
  base += Math.min(0.18, degree * 0.025);
  return Math.max(0.12, Math.min(1, base));
}
function hashCosmosString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function createSeededRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var COSMOS_RING_ORDER, COSMOS_SLOT_ORDER, COSMOS_FLAGS, COSMOS_MINERAL_PALETTE;
var init_types = __esm({
  "src/cosmos/types.ts"() {
    "use strict";
    COSMOS_RING_ORDER = [
      "project",
      "area",
      "resource",
      "inbox",
      "archive"
    ];
    COSMOS_SLOT_ORDER = [
      "project",
      "area",
      "wiki",
      "resource",
      "inbox",
      "archive"
    ];
    COSMOS_FLAGS = {
      ORPHAN: 1,
      BROKEN: 2,
      DUPLICATE: 4,
      MISSING_DOMAIN: 8
    };
    COSMOS_MINERAL_PALETTE = [
      "#6EC7CE",
      "#D88A76",
      "#779FC9",
      "#7EB896",
      "#B8A0DC",
      "#DFC088",
      "#D6CCB8"
    ];
  }
});

// src/cosmos/layout.ts
function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}
function reflectIntoRange(value, lo, hi) {
  const span = hi - lo;
  if (span <= 1e-6) return (lo + hi) * 0.5;
  const period = span * 2;
  const offset = ((value - lo) % period + period) % period;
  return offset <= span ? lo + offset : hi - (offset - span);
}
function boxMuller(rng) {
  const u1 = Math.max(1e-6, rng());
  const u2 = rng();
  const mag = Math.sqrt(-2 * Math.log(u1));
  return [mag * Math.cos(Math.PI * 2 * u2), mag * Math.sin(Math.PI * 2 * u2)];
}
function normalizeAngle(angle) {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}
function pickLargestGapMidpoint(occupied, fallbackAngle) {
  if (occupied.length === 0) return fallbackAngle;
  const sorted = occupied.map(normalizeAngle).sort((a, b) => a - b);
  let bestGap = -1;
  let bestMid = fallbackAngle;
  for (let i = 0; i < sorted.length; i++) {
    const a = sorted[i];
    const b = i + 1 < sorted.length ? sorted[i + 1] : sorted[0] + Math.PI * 2;
    const gap = b - a;
    if (gap > bestGap) {
      bestGap = gap;
      bestMid = normalizeAngle(a + gap * 0.5);
    }
  }
  return bestMid;
}
function computeOrbitalRingBands(ringCounts, rMin = 64, rMax = 550, visibleFlags) {
  const flags = [0, 1, 2, 3, 4].map(
    (k) => visibleFlags ? visibleFlags[k] !== false : true
  );
  if (!flags.some(Boolean)) {
    flags[1] = true;
  }
  const weights = [];
  let sumW = 0;
  let lastVisible = 1;
  for (let k = 0; k < 5; k++) {
    if (!flags[k]) {
      weights.push(0);
      continue;
    }
    const count = Math.max(0, ringCounts[k] ?? 0);
    const base = k === 3 ? 0.22 : 0.34;
    const w = (base + Math.sqrt(Math.max(1, count))) * RING_ROLE_BOOST[k];
    weights.push(w);
    sumW += w;
    lastVisible = k;
  }
  const safeRMax = Math.max(rMin, rMax);
  const totalArea = safeRMax * safeRMax - rMin * rMin;
  const bands = [];
  let cur = rMin;
  for (let k = 0; k < 5; k++) {
    if (!flags[k]) {
      bands.push({ rIn: cur, rOut: cur, r: cur });
      continue;
    }
    const next = k === lastVisible ? safeRMax : Math.sqrt(cur * cur + weights[k] / Math.max(1e-6, sumW) * totalArea);
    bands.push({ rIn: cur, rOut: next, r: (cur + next) * 0.5 });
    cur = next;
  }
  return bands;
}
function computeProjectBarycenters(projects, domains) {
  if (projects.length === 0) return [];
  const angles = new Array(projects.length);
  const linkedAngles = [];
  const unlinkedIndices = [];
  for (let idx = 0; idx < projects.length; idx++) {
    const proj = projects[idx];
    let sx = 0;
    let sz = 0;
    let total = 0;
    for (const link of proj.areaLinks) {
      const dom = domains[link.domainIdx];
      if (!dom || link.linkCount <= 0) continue;
      sx += Math.cos(dom.midAngle) * link.linkCount;
      sz += Math.sin(dom.midAngle) * link.linkCount;
      total += link.linkCount;
    }
    if (total > 0 && Math.hypot(sx, sz) > 0.1) {
      const angle = Math.atan2(sz, sx);
      angles[idx] = angle;
      linkedAngles.push(angle);
    } else {
      unlinkedIndices.push(idx);
    }
  }
  const placed = [...linkedAngles];
  for (const idx of unlinkedIndices) {
    const fallback = normalizeAngle(
      -Math.PI * 0.5 + idx * (Math.PI * 2 / Math.max(1, projects.length))
    );
    const slot = pickLargestGapMidpoint(placed, fallback);
    angles[idx] = slot;
    placed.push(slot);
  }
  const minSep = Math.min(0.72, Math.PI * 2 / Math.max(1, projects.length) * 0.68);
  for (let pass = 0; pass < 20; pass++) {
    for (let i = 0; i < angles.length; i++) {
      for (let j = i + 1; j < angles.length; j++) {
        let diff = angles[j] - angles[i];
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        if (Math.abs(diff) < minSep) {
          const dir = diff >= 0 ? 1 : -1;
          const push = (minSep - Math.abs(diff)) * 0.35 * dir;
          angles[i] -= push;
          angles[j] += push;
        }
      }
    }
  }
  return angles.map(normalizeAngle);
}
function computeSpiralCosmosLayout(dataset, opts) {
  const twist = opts?.twist ?? DEFAULT_TWIST;
  const spread = opts?.spread ?? DEFAULT_SPREAD;
  const gravity = opts?.gravity ?? DEFAULT_GRAVITY;
  const { notes, domains, projects, archives, paraRings, links } = dataset;
  const n = notes.length;
  const bands = paraRings.length === 5 ? paraRings.map((ring) => ({ rIn: ring.rIn, rOut: ring.rOut, r: ring.r })) : computeOrbitalRingBands([1, 1, 1, 1, 1]);
  const firstVisibleBand = bands.find((b) => b.rOut > b.rIn);
  const rRef = Math.max(1, firstVisibleBand?.rIn ?? 64);
  const spiralOffset = (r) => twist * Math.log(Math.max(rRef * 0.5, r) / rRef);
  const nebulae = [];
  const pBand = bands[0];
  const pBandW = Math.max(0, pBand.rOut - pBand.rIn);
  const pBandVisible = pBandW > 1e-6;
  const pMargin = Math.min(4, pBandW * 0.25);
  const projectAnchorById = /* @__PURE__ */ new Map();
  const projectAnchors = pBandVisible ? projects.map((proj, idx) => {
    const baseAngle = Number.isFinite(proj.barycenterAngle) ? proj.barycenterAngle : normalizeAngle(
      -Math.PI * 0.5 + idx / Math.max(1, projects.length) * Math.PI * 2
    );
    const rad = clamp(
      pBand.r + (idx % 2 === 0 ? -1 : 1) * pBandW * 0.12,
      pBand.rIn + pMargin,
      pBand.rOut - pMargin
    );
    const th = baseAngle + spiralOffset(rad);
    const x = Math.cos(th) * rad;
    const z = Math.sin(th) * rad;
    nebulae.push({
      x,
      y: 0,
      z,
      r: (32 + Math.sqrt(Math.max(1, proj.count)) * 1.85) * spread,
      color: "#DFC088",
      alpha: 0.068
    });
    const anchor = {
      id: proj.id,
      name: proj.name,
      short: proj.short,
      x,
      z,
      r: rad,
      baseAngle,
      count: proj.count
    };
    projectAnchorById.set(proj.id, anchor);
    return anchor;
  }) : [];
  const aBand = bands[1];
  const aBandW = Math.max(0, aBand.rOut - aBand.rIn);
  const aBandVisible = aBandW > 1e-6;
  const areaAnchors = aBandVisible ? domains.map((area) => {
    const th = area.midAngle + spiralOffset(aBand.r);
    const x = Math.cos(th) * aBand.r;
    const z = Math.sin(th) * aBand.r;
    nebulae.push({
      x,
      y: 0,
      z,
      r: Math.min(118, 56 + Math.sqrt(Math.max(1, area.count)) * 2.8) * spread,
      color: area.color,
      alpha: 0.075
    });
    return {
      id: area.id,
      code: area.code,
      name: area.name,
      short: area.short,
      color: area.color,
      x,
      z,
      r: aBand.r,
      midAngle: area.midAngle,
      count: area.count
    };
  }) : [];
  const areaSubCounts = /* @__PURE__ */ new Map();
  const areaRing1Totals = new Int32Array(Math.max(1, domains.length));
  for (let i = 0; i < n; i++) {
    const note = notes[i];
    if (note.paraRing === 1 && note.domainIdx >= 0 && note.domainIdx < domains.length) {
      const subCount = Math.max(1, domains[note.domainIdx].subCount);
      const safeSub = (note.subIdx % subCount + subCount) % subCount;
      const key = `${note.domainIdx}:${safeSub}`;
      areaSubCounts.set(key, (areaSubCounts.get(key) ?? 0) + 1);
      areaRing1Totals[note.domainIdx] += 1;
    }
  }
  const areaSubCenters = /* @__PURE__ */ new Map();
  if (aBandVisible) {
    for (const area of domains) {
      const span = area.endAngle - area.startAngle;
      const pad = Math.min(0.055, span * 0.09);
      const usableSpan = Math.max(0.08, span - pad * 2);
      const edgePad = Math.min(0.025, span * 0.04);
      const subCount = Math.max(1, area.subCount);
      for (let s = 0; s < subCount; s++) {
        const u = (s + 0.5) / subCount;
        const cr = aBand.rIn + (0.14 + 0.72 * Math.sqrt(u)) * aBandW;
        const aFrac = (s * GOLDEN_INV + area.id * 0.23) % 1;
        const baseTh = area.startAngle + pad + aFrac * usableSpan;
        areaSubCenters.set(`${area.id}:${s}`, { cr, baseTh, usableSpan, edgePad, area });
      }
    }
  }
  const inboxLinkedDomain = new Int32Array(n).fill(-1);
  for (let e = 0; e < links.length; e++) {
    const [a, b] = links[e];
    const na = notes[a];
    const nb = notes[b];
    if (!na || !nb) continue;
    if (na.paraRing === 3 && inboxLinkedDomain[a] < 0 && nb.domainIdx >= 0) {
      inboxLinkedDomain[a] = nb.domainIdx;
    }
    if (nb.paraRing === 3 && inboxLinkedDomain[b] < 0 && na.domainIdx >= 0) {
      inboxLinkedDomain[b] = na.domainIdx;
    }
  }
  const homeX = new Float32Array(n);
  const homeZ = new Float32Array(n);
  const posX = new Float32Array(n);
  const posY = new Float32Array(n);
  const posZ = new Float32Array(n);
  const rawThetas = new Float32Array(n);
  const archiveCount = Math.max(1, archives.length);
  for (let i = 0; i < n; i++) {
    const note = notes[i];
    const rng = createSeededRng(note.id * 2654435761 + 43);
    const [gx, gz] = boxMuller(rng);
    const ringIdx = clamp(note.paraRing, 0, 4);
    const band = bands[ringIdx];
    const bandW = Math.max(0, band.rOut - band.rIn);
    const margin = Math.min(4, bandW * 0.25);
    const loR = band.rIn + margin;
    const hiR = band.rOut - margin;
    let r = band.r;
    let rawTh = rng() * Math.PI * 2;
    if (ringIdx === 0) {
      const pa = note.projectId !== null ? projectAnchorById.get(note.projectId) : void 0;
      if (pa) {
        const isCore = note.celestialKind === 3;
        const isHub = isCore || note.inDeg + note.outDeg >= 6;
        const hubFactor = isCore ? 0.08 : isHub ? 0.38 : 0.92;
        const sigR = Math.min(bandW * 0.34, 14 + Math.sqrt(Math.max(1, pa.count)) * 1.15) * spread * hubFactor;
        const sigA = 0.22 * spread * hubFactor;
        r = reflectIntoRange(pa.r + gx * sigR, loR, hiR);
        rawTh = pa.baseAngle + gz * sigA;
      } else {
        r = reflectIntoRange(band.r + gx * bandW * 0.24 * spread, loR, hiR);
        rawTh = i * GOLDEN_INV % 1 * Math.PI * 2 + gz * 0.18 * spread;
      }
    } else if (ringIdx === 1) {
      const area = note.domainIdx >= 0 ? domains[note.domainIdx] : void 0;
      if (area) {
        const subCount = Math.max(1, area.subCount);
        const safeSub = (note.subIdx % subCount + subCount) % subCount;
        const subKey = `${area.id}:${safeSub}`;
        const sc = areaSubCenters.get(subKey);
        if (sc) {
          const totalInArea = Math.max(1, areaRing1Totals[area.id]);
          const subShare = (areaSubCounts.get(subKey) ?? 1) / totalInArea;
          const isCore = note.celestialKind === 3;
          const isWiki = note.celestialKind === 1;
          const hubFactor = isCore ? 0.06 : isWiki ? 0.56 : 0.96;
          const maxSigR = Math.max(0, bandW * 0.36);
          const minSigR = Math.min(10, maxSigR);
          const sigR = clamp(Math.max(14, Math.sqrt(subShare) * bandW * 0.34), minSigR, maxSigR) * spread * hubFactor;
          const maxSigA = Math.max(0, sc.usableSpan * 0.32);
          const minSigA = Math.min(0.055, maxSigA);
          const sigA = clamp(Math.max(0.065, subShare * sc.usableSpan * 0.44), minSigA, maxSigA) * spread * hubFactor;
          r = reflectIntoRange(sc.cr + gx * sigR, loR, hiR);
          rawTh = reflectIntoRange(
            sc.baseTh + gz * sigA,
            area.startAngle + sc.edgePad,
            area.endAngle - sc.edgePad
          );
        }
      } else {
        r = reflectIntoRange(band.r + gx * bandW * 0.28 * spread, loR, hiR);
        rawTh = i * GOLDEN_INV % 1 * Math.PI * 2 + gz * 0.2 * spread;
      }
    } else if (ringIdx === 2) {
      r = reflectIntoRange(band.rIn + (0.12 + 0.76 * rng()) * bandW, loR, hiR);
      const area = note.domainIdx >= 0 ? domains[note.domainIdx] : void 0;
      if (area) {
        const span = area.endAngle - area.startAngle;
        const edgePad = Math.min(0.02, span * 0.04);
        rawTh = reflectIntoRange(
          area.midAngle + gx * span * 0.32 * spread,
          area.startAngle + edgePad,
          area.endAngle - edgePad
        );
      } else {
        const subAngle = Math.max(0, note.subIdx) * GOLDEN_INV % 1 * Math.PI * 2;
        rawTh = subAngle + gx * 0.22 * spread;
      }
    } else if (ringIdx === 3) {
      r = reflectIntoRange(band.r + gx * (bandW * 0.28) * spread, loR, hiR);
      const linkedDomIdx = note.domainIdx >= 0 ? note.domainIdx : inboxLinkedDomain[i];
      const linkedArea = linkedDomIdx >= 0 ? domains[linkedDomIdx] : void 0;
      if (linkedArea) {
        rawTh = linkedArea.midAngle + gz * 0.28;
      } else {
        rawTh = rng() * Math.PI * 2;
      }
    } else {
      const arcIdx = note.archiveId !== null && note.archiveId >= 0 ? note.archiveId : Math.abs(note.subIdx) % archiveCount;
      const arcAngle = -Math.PI * 0.5 + arcIdx / archiveCount * Math.PI * 2;
      r = reflectIntoRange(band.rIn + (0.14 + 0.72 * Math.sqrt(rng())) * bandW, loR, hiR);
      rawTh = arcAngle + gx * 0.34 * spread;
    }
    const th = rawTh + spiralOffset(r);
    const x = Math.cos(th) * r;
    const z = Math.sin(th) * r;
    homeX[i] = x;
    homeZ[i] = z;
    posX[i] = x;
    posZ[i] = z;
    posY[i] = (rng() - 0.5) * 16 + (note.vitality - 0.5) * 14;
    rawThetas[i] = rawTh;
  }
  if (gravity > 0.01 && links.length > 0) {
    const fx = new Float32Array(n);
    const fz = new Float32Array(n);
    const ws = new Float32Array(n);
    const pull = 0.32 * gravity;
    for (let iter = 0; iter < 3; iter++) {
      fx.fill(0);
      fz.fill(0);
      ws.fill(0);
      for (let e = 0; e < links.length; e++) {
        const [a, b] = links[e];
        const na = notes[a];
        const nb = notes[b];
        if (!na || !nb) continue;
        const w = na.paraRing === nb.paraRing ? 1 : 0.16;
        fx[a] += posX[b] * w;
        fz[a] += posZ[b] * w;
        ws[a] += w;
        fx[b] += posX[a] * w;
        fz[b] += posZ[a] * w;
        ws[b] += w;
      }
      for (let i = 0; i < n; i++) {
        if (ws[i] > 0) {
          posX[i] = posX[i] * (1 - pull) + fx[i] / ws[i] * pull;
          posZ[i] = posZ[i] * (1 - pull) + fz[i] / ws[i] * pull;
        }
        posX[i] = posX[i] * 0.72 + homeX[i] * 0.28;
        posZ[i] = posZ[i] * 0.72 + homeZ[i] * 0.28;
        const band = bands[clamp(notes[i].paraRing, 0, 4)];
        const bandW = Math.max(0, band.rOut - band.rIn);
        const margin = Math.min(4, bandW * 0.25);
        const loR = band.rIn + margin;
        const hiR = band.rOut - margin;
        const curR = Math.hypot(posX[i], posZ[i]);
        if (curR < 1e-4) {
          posX[i] = homeX[i];
          posZ[i] = homeZ[i];
        } else if (curR < loR || curR > hiR) {
          const clampedR = clamp(curR, loR, hiR);
          const scale = clampedR / curR;
          posX[i] *= scale;
          posZ[i] *= scale;
        }
      }
    }
  }
  const orderBefore = new Array(n);
  const orderAfter = new Array(n);
  for (let i = 0; i < n; i++) {
    const ox = posX[i];
    const oy = posY[i];
    const oz = posZ[i];
    orderBefore[i] = { ox, oy, oz, theta: Math.atan2(oz, ox) };
    const note = notes[i];
    if (note.paraRing !== 3) {
      orderAfter[i] = { ax: ox, ay: oy, az: oz };
      continue;
    }
    const rngAfter = createSeededRng(note.id * 1103515245 + 91);
    const [gx, gz] = boxMuller(rngAfter);
    const targetRing = clamp(note.targetPara, 0, 4);
    const rawTargetBand = bands[targetRing];
    const tBand = rawTargetBand.rOut - rawTargetBand.rIn > 1e-6 ? rawTargetBand : firstVisibleBand ?? rawTargetBand;
    const tBandW = Math.max(0, tBand.rOut - tBand.rIn);
    const tMargin = Math.min(4, tBandW * 0.25);
    const tLo = tBand.rIn + tMargin;
    const tHi = tBand.rOut - tMargin;
    const tr = reflectIntoRange(tBand.r + gx * tBandW * 0.26 * spread, tLo, tHi);
    let targetRawTh = rawThetas[i];
    if (targetRing === 0 && projectAnchors.length > 0) {
      const targetProj = projectAnchors[note.id % projectAnchors.length];
      targetRawTh = targetProj.baseAngle + gz * 0.18;
    } else {
      const domIdx = note.domainIdx >= 0 ? note.domainIdx : inboxLinkedDomain[i];
      const dom = domIdx >= 0 ? domains[domIdx] : void 0;
      if (dom) {
        const span = dom.endAngle - dom.startAngle;
        const edgePad = Math.min(0.025, span * 0.04);
        targetRawTh = reflectIntoRange(
          dom.midAngle + gz * span * 0.26,
          dom.startAngle + edgePad,
          dom.endAngle - edgePad
        );
      }
    }
    const thAfter = targetRawTh + spiralOffset(tr);
    orderAfter[i] = {
      ax: Math.cos(thAfter) * tr,
      ay: oy,
      az: Math.sin(thAfter) * tr
    };
  }
  return {
    twist,
    rRef,
    orderBefore,
    orderAfter,
    projectAnchors,
    areaAnchors,
    nebulae
  };
}
var GOLDEN_INV, RING_ROLE_BOOST, DEFAULT_TWIST, DEFAULT_SPREAD, DEFAULT_GRAVITY;
var init_layout = __esm({
  "src/cosmos/layout.ts"() {
    "use strict";
    init_types();
    GOLDEN_INV = 0.61803398875;
    RING_ROLE_BOOST = [0.72, 1.32, 1.08, 0.72, 0.96];
    DEFAULT_TWIST = 0.44;
    DEFAULT_SPREAD = 1;
    DEFAULT_GRAVITY = 0.58;
  }
});

// src/cosmos/transition.ts
function clamp2(v, lo, hi) {
  if (!Number.isFinite(v)) return lo;
  return Math.max(lo, Math.min(hi, v));
}
function easeOutCubic(x) {
  const c = clamp2(x, 0, 1);
  return 1 - Math.pow(1 - c, 3);
}
function easeOutQuint(x) {
  const c = clamp2(x, 0, 1);
  return 1 - Math.pow(1 - c, 5);
}
function easeInOutCubic(x) {
  const c = clamp2(x, 0, 1);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}
function smoothstep(edge0, edge1, x) {
  const u = clamp2((x - edge0) / Math.max(1e-5, edge1 - edge0), 0, 1);
  return u * u * (3 - 2 * u);
}
function computeCosmosDivePose(progress) {
  const t = clamp2(progress, 0, 1);
  const dive = easeInOutCubic(clamp2(t / 0.56, 0, 1));
  const alpha = 1 - smoothstep(0.28, 0.54, t);
  const nonTargetDim = smoothstep(0.02, 0.24, t) * 0.8;
  const labelAlpha = 1 - smoothstep(0.04, 0.26, t);
  const focusPulse = t > 5e-3 && t < 0.46 ? smoothstep(0, 0.42, t) : 0;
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
function computeSectorRevealPose(progress) {
  const t = clamp2(progress, 0, 1);
  const alpha = smoothstep(0.28, 0.56, t);
  const settle = easeOutQuint(clamp2((t - 0.28) / 0.72, 0, 1));
  const invSettle = 1 - settle;
  const zoomMul = 0.72 + settle * 0.28;
  const yawOffset = invSettle === 0 ? 0 : -invSettle * 0.24;
  const pitchOffset = invSettle === 0 ? 0 : -invSettle * 0.12;
  const ringProgress = easeOutCubic(clamp2((t - 0.3) / 0.42, 0, 1));
  const coreNodeProgress = easeOutCubic(clamp2((t - 0.34) / 0.32, 0, 1));
  const edgeProgress = easeOutCubic(clamp2((t - 0.46) / 0.36, 0, 1));
  const outerNodeProgress = easeOutCubic(clamp2((t - 0.54) / 0.36, 0, 1));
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
function shouldShowVoyageChrome(progress) {
  return clamp2(progress, 0, 1) >= 0.45;
}
var TIER_ENTER_DURATION_MS, TIER_EXIT_DURATION_MS;
var init_transition = __esm({
  "src/cosmos/transition.ts"() {
    "use strict";
    TIER_ENTER_DURATION_MS = 680;
    TIER_EXIT_DURATION_MS = 520;
  }
});

// src/cosmos/cosmos-engine.ts
function smoothstep2(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1e-5, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
function clamp3(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const n = parseInt(clean, 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function mixHex(hexA, hexB, t) {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const u = clamp3(t, 0, 1);
  const r = Math.round(r1 + (r2 - r1) * u);
  const g = Math.round(g1 + (g2 - g1) * u);
  const b = Math.round(b1 + (b2 - b1) * u);
  return `rgb(${r},${g},${b})`;
}
function drawRoundedRectPath(ctx, x, y, w, h, radius) {
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    return;
  }
  const r = Math.min(radius, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function makeGlowSprite(doc, hex, coreAlpha = 0.65) {
  const c = doc.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d");
  if (!g) return c;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, hex);
  grad.addColorStop(0.28, `${hex}66`);
  grad.addColorStop(0.65, `${hex}18`);
  grad.addColorStop(1, `${hex}00`);
  g.globalAlpha = coreAlpha;
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
}
var PROJECT_GOLD, RESOURCE_STEEL, INBOX_AMBER, ARCHIVE_SLATE, OrreryCosmosEngine;
var init_cosmos_engine = __esm({
  "src/cosmos/cosmos-engine.ts"() {
    "use strict";
    init_copy();
    init_layout();
    init_transition();
    init_types();
    PROJECT_GOLD = "#DFC088";
    RESOURCE_STEEL = "#779FC9";
    INBOX_AMBER = "#DFB26A";
    ARCHIVE_SLATE = "#5f7088";
    OrreryCosmosEngine = class {
      constructor(canvas, data, callbacks = {}, language = "en") {
        this.width = 1280;
        this.height = 800;
        this.dpr = 1;
        this.insetLeft = 0;
        this.insetRight = 0;
        this.targetInsetLeft = 0;
        this.targetInsetRight = 0;
        this.morph = 0;
        this.prevMorph = 0;
        this.mode = "cosmos";
        this.lens = "default";
        this.active = true;
        this.animationsEnabled = true;
        this.activeFilter = "all";
        this.focusedDomain = null;
        this.focusedProject = null;
        this.hoveredDomain = null;
        this.hoveredProject = null;
        this.activeRingFilter = null;
        this.spotlightSectors = /* @__PURE__ */ new Set();
        this.spotlightActive = false;
        this.diveDomainId = null;
        this.diveProgress = 0;
        this.diveOffsetX = 0;
        this.diveOffsetZ = 0;
        this.activeDiveZoomAdd = 0;
        this.yaw = 0.16;
        this.pitch = 0.62;
        this.zoom = 0.54;
        this.targetYaw = 0.16;
        this.targetPitch = 0.62;
        this.targetZoom = 0.54;
        this.lastReportedZoom = 0.54;
        this.camOffsetX = 0;
        this.camOffsetY = 0;
        this.camOffsetZ = 0;
        this.targetOffsetX = 0;
        this.targetOffsetY = 0;
        this.targetOffsetZ = 0;
        this.isDragging = false;
        this.dragMoved = false;
        this.lastPointer = { x: 0, y: 0 };
        this.pointer = { x: -9999, y: -9999, inside: false };
        this.hoveredNote = null;
        this.selectedNoteId = null;
        this.simTime = 0;
        this.rafId = null;
        this.rafWin = null;
        this.layout = {
          twist: 0.44,
          rRef: 64,
          orderBefore: [],
          orderAfter: [],
          projectAnchors: [],
          areaAnchors: [],
          nebulae: []
        };
        this.particles = [];
        this.particleById = /* @__PURE__ */ new Map();
        this.adjacency = /* @__PURE__ */ new Map();
        this.projectLinkedAreas = /* @__PURE__ */ new Map();
        this.areaCallingProjects = /* @__PURE__ */ new Map();
        this.areaAnchorById = /* @__PURE__ */ new Map();
        this.projectById = /* @__PURE__ */ new Map();
        this.screenCache = [];
        this.domainScreenCache = [];
        this.projectScreenCache = [];
        this.opticalStars = [];
        this.brokenArcs = [];
        this.clusterFilaments = [];
        this.codeConduits = [];
        this.resizeObserver = null;
        this.onPointerDown = (e) => {
          if (this.diveProgress > 1e-3) return;
          this.isDragging = true;
          this.dragMoved = false;
          this.lastPointer = { x: e.clientX, y: e.clientY };
          try {
            this.canvas.setPointerCapture(e.pointerId);
          } catch {
          }
        };
        this.onPointerMove = (e) => {
          const rect = this.canvas.getBoundingClientRect();
          this.pointer.x = e.clientX - rect.left;
          this.pointer.y = e.clientY - rect.top;
          this.pointer.inside = true;
          if (this.isDragging) {
            const dx = e.clientX - this.lastPointer.x;
            const dy = e.clientY - this.lastPointer.y;
            if (Math.abs(dx) > 2 || Math.abs(dy) > 2) this.dragMoved = true;
            this.targetYaw += dx * 55e-4;
            this.targetPitch = clamp3(this.targetPitch + dy * 5e-3, -1.25, 1.28);
            this.lastPointer = { x: e.clientX, y: e.clientY };
          }
        };
        this.onPointerLeave = () => {
          this.pointer.inside = false;
          this.hoveredNote = null;
          this.callbacks.onHover?.(null, 0, 0);
        };
        this.onPointerUp = (e) => {
          if (!this.dragMoved) {
            const rect = this.canvas.getBoundingClientRect();
            this.handleClick(e.clientX - rect.left, e.clientY - rect.top);
          }
          this.isDragging = false;
        };
        this.onPointerCancel = () => {
          this.isDragging = false;
          this.dragMoved = false;
        };
        this.onDblClick = (e) => {
          if (this.mode !== "cosmos" || this.morph < 0.65 || this.diveProgress > 1e-3) return;
          const rect = this.canvas.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          for (const ds of this.domainScreenCache) {
            if (Math.hypot(x - ds.sx, y - ds.sy) < ds.hitR + 10) {
              this.callbacks.onEnterVoyage?.(ds.id);
              return;
            }
          }
          for (const p of this.screenCache) {
            if (p.note.domainIdx >= 0 && Math.hypot(p.sx - x, p.sy - y) < 16) {
              this.callbacks.onEnterVoyage?.(p.note.domainIdx);
              return;
            }
          }
        };
        this.onWheel = (e) => {
          e.preventDefault();
          const factor = e.deltaY > 0 ? 0.92 : 1.09;
          this.targetZoom = clamp3(this.targetZoom * factor, 0.36, 2.05);
        };
        this.canvas = canvas;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          throw new Error("Could not initialize 2D context for OrreryCosmosEngine");
        }
        this.ctx = ctx;
        this.data = data;
        this.callbacks = callbacks;
        this.language = language;
        const doc = canvas.ownerDocument;
        this.domainSprites = COSMOS_MINERAL_PALETTE.map((hex) => makeGlowSprite(doc, hex, 0.65));
        this.dangerSprite = makeGlowSprite(doc, "#e56b6b", 0.78);
        this.brassSprite = makeGlowSprite(doc, PROJECT_GOLD, 0.75);
        this.tealSprite = makeGlowSprite(doc, "#6EC7CE", 0.78);
        this.prepareParticles();
        this.bindEvents();
        this.resize();
      }
      getOwnerWindow() {
        return this.canvas.ownerDocument.defaultView;
      }
      cancelLoop() {
        if (this.rafId !== null) {
          this.rafWin?.cancelAnimationFrame(this.rafId);
          this.rafId = null;
          this.rafWin = null;
        }
      }
      isRingVisible(ringIdx) {
        const ring = this.data.paraRings[ringIdx];
        return Boolean(ring && ring.visible && ring.rOut - ring.rIn > 1);
      }
      getSectorRadialSpan() {
        const areaRing = this.data.paraRings[1];
        const resourceRing = this.data.paraRings[2];
        const areaVisible = this.isRingVisible(1);
        const resVisible = this.isRingVisible(2);
        if (!areaVisible && !resVisible) return null;
        const startR = areaVisible ? areaRing.rIn : resourceRing.rIn;
        const endR = resVisible ? resourceRing.rOut : areaRing.rOut;
        if (endR - startR <= 1) return null;
        return { startR, endR };
      }
      domainColor(domIdx) {
        if (domIdx < 0) return RESOURCE_STEEL;
        return this.data.domains[domIdx]?.color ?? COSMOS_MINERAL_PALETTE[domIdx % COSMOS_MINERAL_PALETTE.length];
      }
      noteRingColor(note, ringIdx) {
        if (ringIdx === 0) return PROJECT_GOLD;
        if (ringIdx === 1) return note.domainIdx >= 0 ? this.domainColor(note.domainIdx) : "#6EC7CE";
        if (ringIdx === 2) return note.domainIdx >= 0 ? this.domainColor(note.domainIdx) : RESOURCE_STEEL;
        if (ringIdx === 3) return INBOX_AMBER;
        return ARCHIVE_SLATE;
      }
      spiralAngle(rawAngle, radius) {
        return rawAngle + this.layout.twist * Math.log(Math.max(this.layout.rRef * 0.5, radius) / this.layout.rRef);
      }
      setLanguage(language) {
        this.language = language;
        if (this.active && this.mode === "cosmos") {
          this.render();
        }
      }
      setData(next) {
        this.data = next;
        this.focusedDomain = null;
        this.focusedProject = null;
        this.hoveredDomain = null;
        this.hoveredProject = null;
        this.selectedNoteId = null;
        this.hoveredNote = null;
        this.prepareParticles();
        this.targetZoom = this.defaultZoom();
        if (this.active && this.mode === "cosmos") {
          this.render();
        }
      }
      setActive(active) {
        this.active = active;
        if (!active) {
          this.cancelLoop();
          this.pointer.inside = false;
          if (this.hoveredNote) {
            this.hoveredNote = null;
            this.callbacks.onHover?.(null, 0, 0);
          }
          return;
        }
        this.resize();
        if (this.rafId === null) {
          this.start();
        }
      }
      setAnimationsEnabled(enabled) {
        this.animationsEnabled = enabled;
      }
      setViewportInsets(left, right) {
        this.targetInsetLeft = Math.max(0, left);
        this.targetInsetRight = Math.max(0, right);
        if (this.simTime < 0.05) {
          this.insetLeft = this.targetInsetLeft;
          this.insetRight = this.targetInsetRight;
        }
        if (this.focusedDomain === null && this.focusedProject === null) {
          this.targetZoom = this.defaultZoom();
        }
      }
      setSelectedNoteId(id) {
        this.selectedNoteId = id;
      }
      setMorph(v) {
        this.prevMorph = this.morph;
        this.morph = clamp3(v, 0, 1);
      }
      setMode(mode) {
        this.mode = mode;
        if (this.focusedDomain === null && this.focusedProject === null) {
          this.targetZoom = this.defaultZoom();
        }
      }
      setTierTransition(domainId, progress) {
        this.diveDomainId = domainId;
        this.diveProgress = clamp3(progress, 0, 1);
      }
      setLens(lens) {
        this.lens = lens;
      }
      setFilter(filter) {
        this.activeFilter = filter;
      }
      setRingFilter(ringId) {
        this.activeRingFilter = ringId;
      }
      setSpotlight(active, sectorSet) {
        this.spotlightActive = active;
        this.spotlightSectors = new Set(sectorSet);
      }
      setHoveredProject(projectId) {
        this.hoveredProject = projectId;
      }
      setHoveredDomain(domainId) {
        this.hoveredDomain = domainId;
      }
      setFocusedProject(projectId) {
        this.focusedProject = projectId;
        if (projectId !== null) {
          this.focusedDomain = null;
        }
        if (projectId === null) {
          this.targetOffsetX = 0;
          this.targetOffsetY = 0;
          this.targetOffsetZ = 0;
          this.targetZoom = this.defaultZoom();
          this.targetPitch = 0.62;
          return;
        }
        const anchor = this.layout.projectAnchors.find((a) => a.id === projectId);
        if (!anchor) return;
        this.targetOffsetX = -anchor.x * 0.45;
        this.targetOffsetY = 0;
        this.targetOffsetZ = -anchor.z * 0.45;
        this.targetZoom = Math.max(this.defaultZoom() * 1.24, 0.72);
        this.targetPitch = 0.58;
      }
      setFocusedDomain(domainId) {
        this.focusedDomain = domainId;
        if (domainId !== null) {
          this.focusedProject = null;
        }
        if (domainId === null || !this.data.domains[domainId]) {
          this.targetOffsetX = 0;
          this.targetOffsetY = 0;
          this.targetOffsetZ = 0;
          this.targetZoom = this.defaultZoom();
          this.targetPitch = 0.62;
          return;
        }
        const anchor = this.layout.areaAnchors.find((a) => a.id === domainId);
        if (anchor) {
          this.targetOffsetX = -anchor.x * 0.58;
          this.targetOffsetY = 0;
          this.targetOffsetZ = -anchor.z * 0.52;
        } else {
          const d = this.data.domains[domainId];
          const r = this.data.paraRings[1]?.r ?? 260;
          const th = this.spiralAngle(d.midAngle, r);
          this.targetOffsetX = -Math.cos(th) * r * 0.58;
          this.targetOffsetY = 0;
          this.targetOffsetZ = -Math.sin(th) * r * 0.52;
        }
        this.targetZoom = 0.86;
        this.targetPitch = 0.66;
      }
      resetCamera() {
        this.focusedDomain = null;
        this.focusedProject = null;
        this.hoveredDomain = null;
        this.hoveredProject = null;
        this.targetYaw = 0.16;
        this.targetPitch = 0.62;
        this.targetZoom = this.defaultZoom();
        this.targetOffsetX = 0;
        this.targetOffsetY = 0;
        this.targetOffsetZ = 0;
      }
      getZoom() {
        return this.zoom;
      }
      defaultZoom() {
        const openW = Math.max(360, this.width - this.targetInsetLeft - this.targetInsetRight);
        const densityBoost = this.data.notes.length < 40 ? 1.18 : 1;
        return clamp3(openW / 1320 * densityBoost, 0.48, 0.78);
      }
      prepareParticles() {
        const { notes, domains, projects, links } = this.data;
        const n = notes.length;
        this.layout = computeSpiralCosmosLayout(this.data);
        this.areaAnchorById.clear();
        for (const anchor of this.layout.areaAnchors) {
          this.areaAnchorById.set(anchor.id, anchor);
        }
        this.projectById.clear();
        for (const proj of projects) {
          this.projectById.set(proj.id, proj);
        }
        this.projectLinkedAreas.clear();
        this.areaCallingProjects.clear();
        for (const proj of projects) {
          const areaSet = /* @__PURE__ */ new Set();
          for (const link of proj.areaLinks) {
            if (link.linkCount <= 0) continue;
            areaSet.add(link.domainIdx);
            let callers = this.areaCallingProjects.get(link.domainIdx);
            if (!callers) {
              callers = /* @__PURE__ */ new Set();
              this.areaCallingProjects.set(link.domainIdx, callers);
            }
            callers.add(proj.id);
          }
          this.projectLinkedAreas.set(proj.id, areaSet);
        }
        this.adjacency.clear();
        for (const [s, t] of links) {
          const sl = this.adjacency.get(s);
          if (sl) {
            if (sl.length < 24) sl.push(t);
          } else {
            this.adjacency.set(s, [t]);
          }
          const tl = this.adjacency.get(t);
          if (tl) {
            if (tl.length < 24) tl.push(s);
          } else {
            this.adjacency.set(t, [s]);
          }
        }
        this.opticalStars = [];
        for (const pa of this.layout.projectAnchors) {
          if (pa.count <= 0) continue;
          this.opticalStars.push({
            domIdx: -1,
            projectId: pa.id,
            ringIdx: 0,
            wx: pa.x,
            wy: 2,
            wz: pa.z,
            count: pa.count,
            color: PROJECT_GOLD
          });
        }
        for (const aa of this.layout.areaAnchors) {
          if (aa.count <= 0) continue;
          this.opticalStars.push({
            domIdx: aa.id,
            projectId: null,
            ringIdx: 1,
            wx: aa.x,
            wy: 2,
            wz: aa.z,
            count: aa.count,
            color: aa.color
          });
        }
        this.particles = new Array(n);
        this.particleById.clear();
        this.brokenArcs = [];
        const folderAnchors = /* @__PURE__ */ new Map();
        const projectFilamentGroups = /* @__PURE__ */ new Map();
        const areaFilamentGroups = /* @__PURE__ */ new Map();
        for (let i = 0; i < n; i++) {
          const note = notes[i];
          const rng = createSeededRng(note.id * 2654435761 + 17);
          let anchor = folderAnchors.get(note.topFolder);
          if (!anchor) {
            const fr = createSeededRng(hashCosmosString(note.topFolder));
            const ang = fr() * Math.PI * 2;
            const rad = note.paraRing === 3 ? 470 : 95 + fr() * 340;
            anchor = {
              x: Math.cos(ang) * rad,
              y: (fr() - 0.5) * 240,
              z: Math.sin(ang) * rad
            };
            folderAnchors.set(note.topFolder, anchor);
          }
          const isOrphan = (note.flags & COSMOS_FLAGS.ORPHAN) !== 0;
          const spread = isOrphan ? 310 : 190;
          const cx = anchor.x * (isOrphan ? 1.24 : 0.88) + (rng() - 0.5) * spread * 2;
          const cy = anchor.y + (rng() - 0.5) * (isOrphan ? 280 : 175);
          const cz = anchor.z * (isOrphan ? 1.24 : 0.88) + (rng() - 0.5) * spread * 2;
          const ob = this.layout.orderBefore[i] ?? { ox: 0, oy: 0, oz: 0, theta: 0 };
          const size = Math.min(2.25, 0.92 + Math.log1p(note.inDeg + note.outDeg) * 0.28);
          const particle = {
            note,
            theta: ob.theta,
            cx,
            cy,
            cz,
            ox: ob.ox,
            oy: ob.oy,
            oz: ob.oz,
            phase: rng() * Math.PI * 2,
            driftSpeed: 0.35 + rng() * 0.75,
            size,
            sx: 0,
            sy: 0,
            sr: 0,
            visible: false
          };
          this.particles[i] = particle;
          this.particleById.set(note.id, particle);
          if (note.paraRing === 0 && note.projectId !== null) {
            const list = projectFilamentGroups.get(note.projectId);
            if (list) list.push(i);
            else projectFilamentGroups.set(note.projectId, [i]);
          } else if ((note.paraRing === 1 || note.paraRing === 2) && note.domainIdx >= 0) {
            const fk = `${note.domainIdx}:${note.paraRing}`;
            const list = areaFilamentGroups.get(fk);
            if (list) list.push(i);
            else areaFilamentGroups.set(fk, [i]);
          }
          if (note.brokenOut > 0 && this.brokenArcs.length < 78 && (n < 120 || rng() < 0.25)) {
            const rng2 = createSeededRng(note.id * 977 + 3);
            this.brokenArcs.push({
              pIdx: i,
              gx: cx + (rng2() - 0.5) * 260,
              gy: cy + (rng2() - 0.5) * 180,
              gz: cz + (rng2() - 0.5) * 260,
              phase: rng2() * Math.PI * 2
            });
          }
        }
        this.clusterFilaments = [];
        for (const [projectId, indices] of projectFilamentGroups.entries()) {
          if (indices.length < 2) continue;
          const picked = [...indices].sort(
            (a, b) => this.particles[b].note.inDeg + this.particles[b].note.outDeg - (this.particles[a].note.inDeg + this.particles[a].note.outDeg)
          ).slice(0, 9).sort((a, b) => this.particles[a].theta - this.particles[b].theta);
          for (let k = 0; k < picked.length - 1; k++) {
            this.clusterFilaments.push({ a: picked[k], b: picked[k + 1], domIdx: -1, projectId });
          }
        }
        for (const [key, indices] of areaFilamentGroups.entries()) {
          if (indices.length < 2) continue;
          const domIdx = Number(key.split(":")[0]);
          const picked = [...indices].sort(
            (a, b) => this.particles[b].note.inDeg + this.particles[b].note.outDeg - (this.particles[a].note.inDeg + this.particles[a].note.outDeg)
          ).slice(0, 10).sort((a, b) => this.particles[a].theta - this.particles[b].theta);
          for (let k = 0; k < picked.length - 1; k++) {
            this.clusterFilaments.push({ a: picked[k], b: picked[k + 1], domIdx, projectId: null });
          }
        }
        this.codeConduits = [];
        for (let d = 0; d < domains.length; d++) {
          const srcs = this.particles.filter((p) => p.note.domainIdx === d && p.note.paraRing === 2).slice(0, 2);
          const wiks = this.particles.filter((p) => p.note.domainIdx === d && p.note.paraRing === 1).slice(0, 2);
          const callers = this.areaCallingProjects.get(d);
          const prjs = this.particles.filter(
            (p) => p.note.paraRing === 0 && (p.note.projectId !== null && callers?.has(p.note.projectId) || p.note.domainIdx === d)
          ).slice(0, 2);
          for (let k = 0; k < Math.min(srcs.length, wiks.length); k++) {
            this.codeConduits.push({ a: srcs[k], b: wiks[k], stage: "R→W" });
          }
          for (let k = 0; k < Math.min(wiks.length, prjs.length); k++) {
            this.codeConduits.push({ a: wiks[k], b: prjs[k], stage: "W→P" });
          }
        }
      }
      bindEvents() {
        this.canvas.addEventListener("pointerdown", this.onPointerDown);
        this.canvas.addEventListener("pointermove", this.onPointerMove);
        this.canvas.addEventListener("pointerleave", this.onPointerLeave);
        this.canvas.addEventListener("pointerup", this.onPointerUp);
        this.canvas.addEventListener("pointercancel", this.onPointerCancel);
        this.canvas.addEventListener("dblclick", this.onDblClick);
        this.canvas.addEventListener("wheel", this.onWheel, { passive: false });
        if (typeof ResizeObserver !== "undefined") {
          this.resizeObserver = new ResizeObserver(() => this.resize());
          this.resizeObserver.observe(this.canvas);
        }
      }
      dispose() {
        this.active = false;
        this.cancelLoop();
        this.isDragging = false;
        this.dragMoved = false;
        this.pointer.inside = false;
        this.hoveredNote = null;
        this.canvas.removeEventListener("pointerdown", this.onPointerDown);
        this.canvas.removeEventListener("pointermove", this.onPointerMove);
        this.canvas.removeEventListener("pointerleave", this.onPointerLeave);
        this.canvas.removeEventListener("pointerup", this.onPointerUp);
        this.canvas.removeEventListener("pointercancel", this.onPointerCancel);
        this.canvas.removeEventListener("dblclick", this.onDblClick);
        this.canvas.removeEventListener("wheel", this.onWheel);
        this.resizeObserver?.disconnect();
        this.resizeObserver = null;
      }
      destroy() {
        this.dispose();
      }
      handleClick(cx, cy) {
        if (this.diveProgress > 1e-3) return;
        if (this.morph >= 0.78) {
          for (const ps of this.projectScreenCache) {
            if (Math.abs(cx - ps.sx) <= ps.hitW * 0.5 + 4 && Math.abs(cy - ps.sy) <= ps.hitH * 0.5 + 4) {
              this.callbacks.onSelectProject?.(this.focusedProject === ps.id ? null : ps.id);
              return;
            }
          }
          for (const ds of this.domainScreenCache) {
            if (Math.hypot(cx - ds.sx, cy - ds.sy) < ds.hitR) {
              this.callbacks.onSelectDomain?.(this.focusedDomain === ds.id ? null : ds.id);
              return;
            }
          }
        }
        let best = null;
        let bestDist = 16;
        for (const p of this.screenCache) {
          const d = Math.hypot(p.sx - cx, p.sy - cy);
          if (d < bestDist) {
            bestDist = d;
            best = p;
          }
        }
        if (best) {
          this.selectedNoteId = best.note.id;
          this.callbacks.onSelectNote?.(best.note);
          return;
        }
        if (this.focusedProject !== null) {
          this.callbacks.onSelectProject?.(null);
        }
        if (this.focusedDomain !== null) {
          this.callbacks.onSelectDomain?.(null);
        }
      }
      resize() {
        const rect = this.canvas.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) return;
        const win = this.getOwnerWindow();
        this.dpr = Math.min(win?.devicePixelRatio || 1, 2);
        this.width = rect.width;
        this.height = rect.height;
        this.canvas.width = Math.floor(this.width * this.dpr);
        this.canvas.height = Math.floor(this.height * this.dpr);
        if (this.focusedDomain === null && this.focusedProject === null) {
          this.targetZoom = this.defaultZoom();
          if (this.simTime < 0.05) this.zoom = this.targetZoom;
        }
      }
      project(wx, wy, wz, cosY, sinY, cosP, sinP, fov, centerX, centerY) {
        const x0 = wx + this.camOffsetX + this.diveOffsetX;
        const y0 = wy + this.camOffsetY;
        const z0 = wz + this.camOffsetZ + this.diveOffsetZ;
        const rx = x0 * cosY - z0 * sinY;
        const rz0 = x0 * sinY + z0 * cosY;
        const ry = y0 * cosP - rz0 * sinP;
        const rz = y0 * sinP + rz0 * cosP;
        const depth = fov + rz;
        if (depth < 80) return null;
        const scale = fov / depth * (this.zoom + this.activeDiveZoomAdd);
        return {
          sx: centerX + rx * scale,
          sy: centerY + ry * scale,
          scale,
          depth: rz
        };
      }
      start() {
        if (this.rafId !== null) return;
        const win = this.getOwnerWindow();
        if (!win) return;
        this.rafWin = win;
        let lastTs = win.performance.now();
        const tick = (now) => {
          if (!this.active) {
            this.rafId = null;
            this.rafWin = null;
            return;
          }
          const dt = Math.min(0.05, Math.max(1e-3, (now - lastTs) / 1e3));
          lastTs = now;
          this.simTime += dt;
          if (this.mode === "cosmos") {
            this.stepCamera(dt);
            this.render();
          }
          this.rafId = win.requestAnimationFrame(tick);
        };
        this.rafId = win.requestAnimationFrame(tick);
      }
      stepCamera(dt) {
        if (!this.isDragging && this.animationsEnabled && this.focusedDomain === null && this.focusedProject === null) {
          this.targetYaw += dt * 45e-4;
        }
        const lerp = Math.min(1, dt * 6.5);
        this.yaw += (this.targetYaw - this.yaw) * lerp;
        this.pitch += (this.targetPitch - this.pitch) * lerp;
        this.zoom += (this.targetZoom - this.zoom) * lerp;
        this.camOffsetX += (this.targetOffsetX - this.camOffsetX) * lerp;
        this.camOffsetY += (this.targetOffsetY - this.camOffsetY) * lerp;
        this.camOffsetZ += (this.targetOffsetZ - this.camOffsetZ) * lerp;
        this.insetLeft += (this.targetInsetLeft - this.insetLeft) * lerp;
        this.insetRight += (this.targetInsetRight - this.insetRight) * lerp;
        if (Math.abs(this.zoom - this.lastReportedZoom) > 0.02) {
          this.lastReportedZoom = this.zoom;
          this.callbacks.onZoomChange?.(this.zoom);
        }
      }
      render() {
        const ctx = this.ctx;
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        ctx.clearRect(0, 0, this.width, this.height);
        if (this.mode === "voyage") return;
        this.renderScene(this.morph);
        this.updateHover();
      }
      matchesFilter(p) {
        switch (this.activeFilter) {
          case "orphan":
            return (p.note.flags & COSMOS_FLAGS.ORPHAN) !== 0;
          case "broken":
            return (p.note.flags & COSMOS_FLAGS.BROKEN) !== 0;
          case "duplicate":
            return (p.note.flags & COSMOS_FLAGS.DUPLICATE) !== 0;
          case "missingDomain":
            return (p.note.flags & COSMOS_FLAGS.MISSING_DOMAIN) !== 0;
          default:
            return true;
        }
      }
      isNoteHighlightedByFocus(note, focusProject, focusDomain) {
        if (focusProject !== null) {
          if (note.paraRing === 0 && note.projectId === focusProject) return true;
          const linkedAreas = this.projectLinkedAreas.get(focusProject);
          if ((note.paraRing === 1 || note.paraRing === 2) && note.domainIdx >= 0 && linkedAreas?.has(note.domainIdx)) {
            return true;
          }
          return false;
        }
        if (focusDomain !== null) {
          if (note.domainIdx === focusDomain) return true;
          if (note.paraRing === 0 && note.projectId !== null) {
            const linkedAreas = this.projectLinkedAreas.get(note.projectId);
            if (linkedAreas?.has(focusDomain)) return true;
          }
          return false;
        }
        return true;
      }
      renderScene(m) {
        const ctx = this.ctx;
        const diving = this.diveProgress > 1e-3 && this.diveDomainId !== null;
        const divePose = diving ? computeCosmosDivePose(this.diveProgress) : null;
        if (diving) {
          this.screenCache.length = 0;
          this.domainScreenCache.length = 0;
          this.projectScreenCache.length = 0;
        }
        if (divePose && divePose.alpha <= 4e-3) {
          this.diveOffsetX = 0;
          this.diveOffsetZ = 0;
          this.activeDiveZoomAdd = 0;
          return;
        }
        let anchorX = 0;
        let anchorZ = 0;
        let diveColor = PROJECT_GOLD;
        if (divePose && this.diveDomainId !== null) {
          const areaAnchor = this.layout.areaAnchors.find((a) => a.id === this.diveDomainId);
          const dom = this.data.domains[this.diveDomainId];
          if (areaAnchor) {
            anchorX = areaAnchor.x;
            anchorZ = areaAnchor.z;
            diveColor = areaAnchor.color;
          } else if (dom) {
            const r1 = this.data.paraRings[1]?.r ?? 260;
            const th = this.spiralAngle(dom.midAngle, r1);
            anchorX = Math.cos(th) * r1;
            anchorZ = Math.sin(th) * r1;
            diveColor = dom.color;
          }
          this.diveOffsetX = -anchorX * divePose.offsetFactor;
          this.diveOffsetZ = -anchorZ * divePose.offsetFactor;
          this.activeDiveZoomAdd = divePose.zoomAdd;
        } else {
          this.diveOffsetX = 0;
          this.diveOffsetZ = 0;
          this.activeDiveZoomAdd = 0;
        }
        const centerX = this.insetLeft + Math.max(160, this.width - this.insetLeft - this.insetRight) * 0.5;
        const centerY = this.height * 0.5;
        const fov = 1080;
        const effYaw = divePose ? this.yaw + divePose.yawAdd : this.yaw;
        const effPitch = divePose ? Math.min(1.42, this.pitch + divePose.pitchAdd) : this.pitch;
        const cosY = Math.cos(effYaw);
        const sinY = Math.sin(effYaw);
        const cosP = Math.cos(effPitch);
        const sinP = Math.sin(effPitch);
        const diveAlpha = divePose ? divePose.alpha : 1;
        const diveLabelAlpha = divePose ? divePose.labelAlpha : 1;
        const allowHitTest = !diving;
        ctx.save();
        if (divePose) {
          ctx.globalAlpha = diveAlpha;
        }
        try {
          const pull = smoothstep2(0.05, 0.84, m);
          const swirl = Math.sin(m * Math.PI) * 1.05;
          const cosSw = Math.cos(swirl);
          const sinSw = Math.sin(swirl);
          const brokenAlpha = 1 - smoothstep2(0, 0.28, m);
          const ringsAlpha = smoothstep2(0.46, 0.76, m);
          const coreGlowAlpha = smoothstep2(0.64, 0.85, m);
          const ringTextAlpha = smoothstep2(0.8, 0.95, m);
          const starsAlpha = smoothstep2(0.66, 0.88, m);
          const networkAlpha = smoothstep2(0.72, 0.94, m);
          const labelAlpha = smoothstep2(0.84, 0.98, m);
          const panelFocusProject = this.focusedProject ?? this.hoveredProject;
          const panelFocusDomain = this.focusedDomain ?? this.hoveredDomain;
          const bridgeFocusProject = panelFocusProject ?? (this.hoveredNote && this.hoveredNote.paraRing === 0 ? this.hoveredNote.projectId : null);
          const bridgeFocusDomain = panelFocusDomain ?? (this.hoveredNote && this.hoveredNote.paraRing === 1 && this.hoveredNote.domainIdx >= 0 ? this.hoveredNote.domainIdx : null);
          this.drawCosmicLightShafts(ctx, coreGlowAlpha, centerX);
          if (ringsAlpha > 0.01) {
            this.drawNebulaDust(
              ctx,
              ringsAlpha * diveAlpha,
              panelFocusProject,
              panelFocusDomain,
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY
            );
            this.drawSpotlightWedges(ctx, cosY, sinY, cosP, sinP, fov, centerX, centerY);
            this.drawSpiralAstrolabeChassis(
              ctx,
              ringsAlpha,
              coreGlowAlpha,
              ringTextAlpha * diveLabelAlpha,
              diving ? this.diveDomainId : bridgeFocusDomain,
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY,
              diveAlpha
            );
          }
          if (networkAlpha > 0.02) {
            this.drawProjectAreaBridges(
              ctx,
              networkAlpha * diveAlpha,
              bridgeFocusProject,
              bridgeFocusDomain,
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY
            );
          }
          if (allowHitTest) {
            this.screenCache.length = 0;
            this.domainScreenCache.length = 0;
            this.projectScreenCache.length = 0;
          }
          const speedMotion = Math.abs(m - this.prevMorph) > 5e-4 && m > 0.04 && m < 0.92;
          const filterActive = this.activeFilter !== "all" && m < 0.45;
          const ringFilterActive = this.activeRingFilter !== null && m >= 0.8;
          const focusActive = (panelFocusProject !== null || panelFocusDomain !== null) && m >= 0.75;
          if (brokenAlpha > 0.02 && this.brokenArcs.length > 0) {
            ctx.save();
            ctx.lineWidth = 0.8;
            for (const arc of this.brokenArcs) {
              const p = this.particles[arc.pIdx];
              if (!p) continue;
              const pRing = this.data.paraRings[p.note.paraRing];
              if (pRing && (!pRing.visible || pRing.rOut - pRing.rIn <= 1)) continue;
              if (filterActive && !this.matchesFilter(p)) continue;
              const p1 = this.project(p.cx, p.cy, p.cz, cosY, sinY, cosP, sinP, fov, centerX, centerY);
              const p2 = this.project(arc.gx, arc.gy, arc.gz, cosY, sinY, cosP, sinP, fov, centerX, centerY);
              if (!p1 || !p2) continue;
              const pulse = 0.42 + 0.35 * Math.sin(this.simTime * 1.15 + arc.phase);
              ctx.strokeStyle = `rgba(229, 107, 107, ${brokenAlpha * pulse * 0.42})`;
              ctx.beginPath();
              ctx.moveTo(p1.sx, p1.sy);
              ctx.lineTo(p2.sx, p2.sy);
              ctx.stroke();
            }
            ctx.restore();
          }
          ctx.save();
          ctx.globalCompositeOperation = "source-over";
          const highlightQueue = [];
          const colorPhase = smoothstep2(0.32, 0.72, m);
          const smallVaultBoost = this.particles.length < 60 ? 1.55 : 1;
          for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            const note = p.note;
            const noteRing = this.data.paraRings[note.paraRing];
            if (noteRing && (!noteRing.visible || noteRing.rOut - noteRing.rIn <= 1)) {
              p.visible = false;
              continue;
            }
            const effectiveRing = note.paraRing;
            const driftAmp = (1 - pull) * (this.animationsEnabled ? 7 : 0);
            const bx = p.cx + Math.sin(this.simTime * p.driftSpeed + p.phase) * driftAmp;
            const by = p.cy + Math.cos(this.simTime * p.driftSpeed * 0.8 + p.phase) * driftAmp;
            const bz = p.cz + Math.sin(this.simTime * p.driftSpeed * 0.6 + p.phase * 1.3) * driftAmp;
            const lx = bx + (p.ox - bx) * pull;
            const ly = by + (p.oy - by) * pull;
            const lz = bz + (p.oz - bz) * pull;
            const wx = lx * cosSw - lz * sinSw;
            const wy = ly;
            const wz = lx * sinSw + lz * cosSw;
            const proj = this.project(wx, wy, wz, cosY, sinY, cosP, sinP, fov, centerX, centerY);
            if (!proj || proj.sx < -40 || proj.sx > this.width + 40 || proj.sy < -40 || proj.sy > this.height + 40) {
              p.visible = false;
              continue;
            }
            let color = "#8c99b0";
            let alpha = 0.5;
            let dotR = clamp3(
              p.size * smallVaultBoost * clamp3(proj.scale * 1.04, 0.58, 1.55),
              0.85,
              smallVaultBoost > 1 ? 3.8 : 2.8
            );
            let glowSprite = null;
            if (colorPhase < 0.35) {
              if ((note.flags & COSMOS_FLAGS.BROKEN) !== 0) {
                color = "#e56b6b";
                alpha = 0.7;
                dotR *= 1.15;
              } else if ((note.flags & COSMOS_FLAGS.DUPLICATE) !== 0 && m > 0.06) {
                color = PROJECT_GOLD;
                alpha = 0.82;
                glowSprite = this.brassSprite;
              } else {
                color = effectiveRing === 4 ? "#556278" : "#8996ae";
                alpha = effectiveRing === 4 ? 0.3 : 0.54;
              }
            } else if (this.lens === "vitality") {
              color = note.vitality >= 0.65 ? mixHex("#5EEAD4", PROJECT_GOLD, (note.vitality - 0.65) / 0.35) : mixHex("#3D4759", "#6B7991", note.vitality / 0.65);
              alpha = effectiveRing === 4 ? 0.22 : note.vitality >= 0.65 ? 0.88 : 0.36;
              if (note.vitality >= 0.72) dotR *= 1.15;
            } else if (effectiveRing === 3) {
              color = INBOX_AMBER;
              alpha = 0.78;
              dotR *= 1.1;
            } else {
              color = note.celestialKind === 3 ? "#FFF7E2" : this.noteRingColor(note, effectiveRing);
              alpha = effectiveRing === 4 ? 0.26 : note.celestialKind === 3 ? 0.94 : note.celestialKind === 1 ? 0.82 : effectiveRing === 0 ? 0.68 : 0.52;
            }
            if (filterActive) {
              if (this.matchesFilter(p)) {
                const isDanger = this.activeFilter === "orphan" || this.activeFilter === "broken";
                color = isDanger ? "#e56b6b" : PROJECT_GOLD;
                alpha = 0.94;
                dotR *= 1.35;
                if (i % 4 === 0) glowSprite = isDanger ? this.dangerSprite : this.brassSprite;
              } else {
                alpha = 0.08;
              }
            }
            if (focusActive) {
              if (this.isNoteHighlightedByFocus(note, panelFocusProject, panelFocusDomain)) {
                alpha = Math.min(0.95, alpha * 1.48);
                dotR *= 1.15;
              } else {
                alpha *= 0.12;
              }
            }
            if (this.spotlightActive && this.spotlightSectors.size > 0 && m >= 0.75) {
              if (note.domainIdx >= 0 && this.spotlightSectors.has(note.domainIdx) && effectiveRing !== 4) {
                alpha = Math.min(0.88, alpha * 1.5);
              } else {
                alpha *= 0.14;
              }
            }
            if (ringFilterActive) {
              if (effectiveRing === this.activeRingFilter) {
                alpha = 0.92;
                dotR *= 1.22;
              } else {
                alpha *= 0.11;
              }
            }
            if (this.selectedNoteId === note.id) {
              color = PROJECT_GOLD;
              alpha = 1;
              dotR = Math.max(dotR, 3.8);
              glowSprite = this.brassSprite;
            }
            if (this.hoveredNote && this.hoveredNote.id === note.id) {
              color = "#6EC7CE";
              alpha = 1;
              dotR = Math.max(dotR, 4.1);
              glowSprite = this.tealSprite;
            }
            if (divePose) {
              if (note.domainIdx !== this.diveDomainId) {
                alpha *= 1 - divePose.nonTargetDim;
              } else {
                alpha = Math.min(1, alpha * 1.28);
              }
              alpha *= diveAlpha;
            }
            ctx.globalAlpha = alpha;
            ctx.fillStyle = color;
            if (dotR <= 1.35) {
              const d = dotR * 1.7;
              ctx.fillRect(proj.sx - d * 0.5, proj.sy - d * 0.5, d, d);
            } else {
              ctx.beginPath();
              ctx.arc(proj.sx, proj.sy, dotR, 0, Math.PI * 2);
              ctx.fill();
            }
            if (glowSprite) {
              highlightQueue.push({
                sprite: glowSprite,
                sx: proj.sx,
                sy: proj.sy,
                size: dotR * 5.8,
                alpha: alpha * 0.7
              });
            }
            if (speedMotion && i % 4 === 0) {
              const tailX = proj.sx + (centerX - proj.sx) * 0.04;
              const tailY = proj.sy + (centerY - proj.sy) * 0.04;
              const tGrad = ctx.createLinearGradient(proj.sx, proj.sy, tailX, tailY);
              tGrad.addColorStop(0, m < 0.5 ? "rgba(223, 192, 136, 0.24)" : "rgba(103, 232, 249, 0.28)");
              tGrad.addColorStop(0.55, "rgba(248, 250, 242, 0.14)");
              tGrad.addColorStop(1, "rgba(223, 192, 136, 0)");
              ctx.strokeStyle = tGrad;
              ctx.lineWidth = 0.72;
              ctx.beginPath();
              ctx.moveTo(proj.sx, proj.sy);
              ctx.lineTo(tailX, tailY);
              ctx.stroke();
            }
            p.sx = proj.sx;
            p.sy = proj.sy;
            p.sr = Math.max(6, dotR * 2.5);
            p.visible = true;
            if (allowHitTest) {
              this.screenCache.push(p);
            }
          }
          if (highlightQueue.length > 0) {
            ctx.globalCompositeOperation = "lighter";
            for (const h of highlightQueue) {
              ctx.globalAlpha = h.alpha;
              ctx.drawImage(h.sprite, h.sx - h.size * 0.5, h.sy - h.size * 0.5, h.size, h.size);
            }
          }
          ctx.restore();
          if (networkAlpha > 0.02) {
            this.drawClusterFilaments(ctx, networkAlpha * diveAlpha, panelFocusProject, panelFocusDomain);
            if (this.lens === "code") {
              this.drawCodeConduits(ctx, networkAlpha * diveAlpha);
            } else {
              this.drawDistillBeams(ctx, networkAlpha, panelFocusProject, panelFocusDomain);
            }
          }
          if (starsAlpha > 0.02) {
            this.drawOpticalStars(
              ctx,
              starsAlpha * diveAlpha,
              panelFocusProject,
              panelFocusDomain,
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY,
              diving ? this.diveDomainId : null,
              divePose ? divePose.nonTargetDim : 0
            );
          }
          if (!diving && m >= 0.65 && this.hoveredNote) {
            this.drawHoveredConstellation(ctx, this.hoveredNote);
          }
          const effLabelAlpha = labelAlpha * diveAlpha * diveLabelAlpha;
          if (effLabelAlpha > 0.02) {
            this.drawProjectAndAreaLabels(
              ctx,
              effLabelAlpha,
              bridgeFocusProject,
              bridgeFocusDomain,
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY,
              allowHitTest
            );
          }
          if (divePose && divePose.focusPulse > 0) {
            const apPt = this.project(anchorX, 0, anchorZ, cosY, sinY, cosP, sinP, fov, centerX, centerY);
            if (apPt) {
              ctx.save();
              ctx.globalAlpha = (1 - divePose.focusPulse) * 0.82 * divePose.alpha;
              ctx.strokeStyle = diveColor;
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.arc(apPt.sx, apPt.sy, 18 + divePose.focusPulse * 124, 0, Math.PI * 2);
              ctx.stroke();
              ctx.restore();
            }
          }
        } finally {
          ctx.restore();
          this.diveOffsetX = 0;
          this.diveOffsetZ = 0;
          this.activeDiveZoomAdd = 0;
        }
      }
      drawNebulaDust(ctx, ringsAlpha, focusProject, focusDomain, cosY, sinY, cosP, sinP, fov, centerX, centerY) {
        if (this.layout.nebulae.length === 0) return;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const dimFactor = focusProject !== null || focusDomain !== null ? 0.45 : 1;
        for (const neb of this.layout.nebulae) {
          const p = this.project(neb.x, neb.y, neb.z, cosY, sinY, cosP, sinP, fov, centerX, centerY);
          if (!p) continue;
          const rad = neb.r * p.scale;
          if (rad < 6) continue;
          const g = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, rad);
          g.addColorStop(0, `${neb.color}22`);
          g.addColorStop(0.48, `${neb.color}0c`);
          g.addColorStop(1, `${neb.color}00`);
          ctx.globalAlpha = ringsAlpha * neb.alpha * 10 * dimFactor;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, rad, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      drawProjectAreaBridges(ctx, alpha, focusProject, focusDomain, cosY, sinY, cosP, sinP, fov, centerX, centerY) {
        if (!this.isRingVisible(0) || !this.isRingVisible(1)) return;
        if (this.layout.projectAnchors.length === 0 || this.layout.areaAnchors.length === 0) return;
        ctx.save();
        for (const pAnchor of this.layout.projectAnchors) {
          const proj = this.projectById.get(pAnchor.id);
          if (!proj || proj.areaLinks.length === 0) continue;
          const pp = this.project(pAnchor.x, 4, pAnchor.z, cosY, sinY, cosP, sinP, fov, centerX, centerY);
          if (!pp) continue;
          for (const link of proj.areaLinks) {
            const aAnchor = this.areaAnchorById.get(link.domainIdx);
            if (!aAnchor || link.linkCount <= 0) continue;
            const isExplicit = focusProject !== null && focusProject === pAnchor.id || focusDomain !== null && focusDomain === aAnchor.id;
            const showWhisper = focusProject === null && focusDomain === null;
            if (!isExplicit && !showWhisper) continue;
            const pa = this.project(aAnchor.x, 4, aAnchor.z, cosY, sinY, cosP, sinP, fov, centerX, centerY);
            if (!pa) continue;
            const mx = (pp.sx + pa.sx) * 0.5;
            const my = (pp.sy + pa.sy) * 0.5 - 22;
            const grad = ctx.createLinearGradient(pp.sx, pp.sy, pa.sx, pa.sy);
            grad.addColorStop(0, PROJECT_GOLD);
            grad.addColorStop(1, aAnchor.color);
            ctx.strokeStyle = grad;
            ctx.globalAlpha = alpha * (isExplicit ? clamp3(0.46 + link.linkCount * 0.015, 0.5, 0.92) : 0.08);
            ctx.lineWidth = isExplicit ? clamp3(1.15 + link.linkCount * 0.04, 1.25, 2.8) : 0.7;
            ctx.beginPath();
            ctx.moveTo(pp.sx, pp.sy);
            ctx.quadraticCurveTo(mx, my, pa.sx, pa.sy);
            ctx.stroke();
            if (isExplicit && this.animationsEnabled) {
              const t = (this.simTime * 0.16 + (pAnchor.id * 0.23 + aAnchor.id * 0.17)) % 1;
              const u = 1 - t;
              const bx = u * u * pp.sx + 2 * u * t * mx + t * t * pa.sx;
              const by = u * u * pp.sy + 2 * u * t * my + t * t * pa.sy;
              ctx.globalAlpha = alpha * 0.85 * Math.sin(t * Math.PI);
              ctx.fillStyle = "#FFF9EC";
              ctx.beginPath();
              ctx.arc(bx, by, 2.1, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        ctx.restore();
      }
      drawHoveredConstellation(ctx, hovered) {
        const pSrc = this.particleById.get(hovered.id);
        if (!pSrc || !pSrc.visible) return;
        const neighbors = this.adjacency.get(hovered.id);
        if (!neighbors || neighbors.length === 0) return;
        ctx.save();
        ctx.strokeStyle = this.noteRingColor(hovered, hovered.paraRing);
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.62;
        for (const nbId of neighbors) {
          const pNb = this.particleById.get(nbId);
          if (!pNb || !pNb.visible) continue;
          ctx.beginPath();
          ctx.moveTo(pSrc.sx, pSrc.sy);
          ctx.lineTo(pNb.sx, pNb.sy);
          ctx.stroke();
        }
        ctx.restore();
      }
      drawCosmicLightShafts(ctx, coreGlowAlpha, centerX) {
        ctx.save();
        const w = this.width;
        const h = this.height;
        const boost = 0.35 + coreGlowAlpha * 0.65;
        const shafts = [
          {
            x0: w * 0.22,
            x1: w * 0.56,
            spread: 190,
            c0: `rgba(34, 211, 238, ${0.048 * boost})`,
            c1: `rgba(94, 234, 212, ${0.018 * boost})`
          },
          {
            x0: w * 0.32,
            x1: w * 0.68,
            spread: 130,
            c0: `rgba(223, 192, 136, ${0.032 * boost})`,
            c1: `rgba(223, 192, 136, ${0.01 * boost})`
          },
          {
            x0: w * 0.16,
            x1: w * 0.44,
            spread: 95,
            c0: `rgba(96, 165, 250, ${0.03 * boost})`,
            c1: "rgba(34, 211, 238, 0)"
          }
        ];
        for (const s of shafts) {
          const grad = ctx.createLinearGradient(s.x0, -40, s.x1, h * 0.88);
          grad.addColorStop(0, s.c0);
          grad.addColorStop(0.52, s.c1);
          grad.addColorStop(1, "rgba(7, 9, 14, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(s.x0 - 36, -40);
          ctx.lineTo(s.x0 + 44, -40);
          ctx.lineTo(s.x1 + s.spread, h * 0.92);
          ctx.lineTo(s.x1 - s.spread, h * 0.92);
          ctx.closePath();
          ctx.fill();
        }
        const hz = ctx.createRadialGradient(centerX, h * 1.04, 40, centerX, h * 1.04, w * 0.52);
        hz.addColorStop(0, `rgba(34, 168, 224, ${0.072 * boost})`);
        hz.addColorStop(0.45, `rgba(94, 234, 212, ${0.032 * boost})`);
        hz.addColorStop(1, "rgba(7, 9, 14, 0)");
        ctx.fillStyle = hz;
        ctx.fillRect(0, h * 0.52, w, h * 0.48);
        ctx.restore();
      }
      drawCodeConduits(ctx, alpha) {
        ctx.save();
        for (let i = 0; i < this.codeConduits.length; i++) {
          const c = this.codeConduits[i];
          if (!c.a.visible || !c.b.visible) continue;
          const mx = (c.a.sx + c.b.sx) * 0.5;
          const my = (c.a.sy + c.b.sy) * 0.5 - 16;
          ctx.strokeStyle = c.stage === "R→W" ? "#6EC7CE" : PROJECT_GOLD;
          ctx.globalAlpha = alpha * 0.38;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(c.a.sx, c.a.sy);
          ctx.quadraticCurveTo(mx, my, c.b.sx, c.b.sy);
          ctx.stroke();
          if (this.animationsEnabled) {
            const cycle = (this.simTime * 0.13 + i * 0.31) % 1.45;
            if (cycle < 1) {
              const t = cycle;
              const u = 1 - t;
              const ease = Math.sin(t * Math.PI);
              const fx = u * u * c.a.sx + 2 * u * t * mx + t * t * c.b.sx;
              const fy = u * u * c.a.sy + 2 * u * t * my + t * t * c.b.sy;
              ctx.globalAlpha = alpha * 0.68 * ease;
              ctx.fillStyle = c.stage === "R→W" ? "#8bf0fc" : "#FFF7E2";
              ctx.beginPath();
              ctx.arc(fx, fy, 1.6, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        ctx.restore();
      }
      drawOpticalStars(ctx, alpha, focusProject, focusDomain, cosY, sinY, cosP, sinP, fov, centerX, centerY, diveDomainId = null, nonTargetDim = 0) {
        ctx.save();
        for (const st of this.opticalStars) {
          if (!this.isRingVisible(st.ringIdx)) continue;
          const p = this.project(st.wx, st.wy, st.wz, cosY, sinY, cosP, sinP, fov, centerX, centerY);
          if (!p) continue;
          let dimmed = this.activeRingFilter !== null && this.activeRingFilter !== st.ringIdx;
          if (focusProject !== null) {
            if (st.projectId !== null) {
              dimmed = dimmed || st.projectId !== focusProject;
            } else if (st.domIdx >= 0) {
              dimmed = dimmed || !this.projectLinkedAreas.get(focusProject)?.has(st.domIdx);
            }
          } else if (focusDomain !== null) {
            if (st.domIdx >= 0) {
              dimmed = dimmed || st.domIdx !== focusDomain;
            } else if (st.projectId !== null) {
              dimmed = dimmed || !this.projectLinkedAreas.get(st.projectId)?.has(focusDomain);
            }
          }
          if (this.spotlightActive && this.spotlightSectors.size > 0 && st.domIdx >= 0) {
            dimmed = dimmed || !this.spotlightSectors.has(st.domIdx);
          }
          const diveStarMul = diveDomainId !== null && st.domIdx !== diveDomainId ? 1 - nonTargetDim : 1;
          const sa = alpha * (dimmed ? 0.16 : 0.92) * diveStarMul;
          const scale = clamp3(p.scale * 1.3, 0.7, 1.55);
          const spikeLen = Math.min(24, 8 + Math.log10(Math.max(2, st.count)) * 4.8) * scale;
          const coreR = Math.min(2.6, 1.4 + Math.log10(Math.max(2, st.count)) * 0.4) * Math.max(0.8, scale * 0.85);
          const sprite = st.projectId !== null ? this.brassSprite : this.domainSprites[Math.max(0, st.domIdx) % this.domainSprites.length];
          const haloSize = spikeLen * 2;
          ctx.globalAlpha = sa * 0.18;
          ctx.drawImage(sprite, p.sx - haloSize * 0.5, p.sy - haloSize * 0.5, haloSize, haloSize);
          const vLen = spikeLen * 0.82;
          const drawDispersion = (dx, dy, hex, aFactor) => {
            ctx.globalAlpha = sa * aFactor;
            ctx.lineWidth = 0.65;
            ctx.strokeStyle = hex;
            ctx.beginPath();
            ctx.moveTo(p.sx - spikeLen * 0.8 + dx, p.sy + dy);
            ctx.lineTo(p.sx + spikeLen * 0.8 + dx, p.sy + dy);
            ctx.moveTo(p.sx + dx, p.sy - vLen * 0.8 + dy);
            ctx.lineTo(p.sx + dx, p.sy + vLen * 0.8 + dy);
            ctx.stroke();
          };
          drawDispersion(-1, -0.65, "#67E8F9", 0.3);
          drawDispersion(1, 0.65, PROJECT_GOLD, 0.24);
          ctx.globalAlpha = sa;
          ctx.lineWidth = 0.8;
          const hGrad = ctx.createLinearGradient(p.sx - spikeLen, p.sy, p.sx + spikeLen, p.sy);
          hGrad.addColorStop(0, `${st.color}00`);
          hGrad.addColorStop(0.35, `${st.color}bb`);
          hGrad.addColorStop(0.5, "#FFF9EC");
          hGrad.addColorStop(0.65, `${st.color}bb`);
          hGrad.addColorStop(1, `${st.color}00`);
          ctx.strokeStyle = hGrad;
          ctx.beginPath();
          ctx.moveTo(p.sx - spikeLen, p.sy);
          ctx.lineTo(p.sx + spikeLen, p.sy);
          ctx.stroke();
          const vGrad = ctx.createLinearGradient(p.sx, p.sy - vLen, p.sx, p.sy + vLen);
          vGrad.addColorStop(0, `${st.color}00`);
          vGrad.addColorStop(0.35, `${st.color}bb`);
          vGrad.addColorStop(0.5, "#FFF9EC");
          vGrad.addColorStop(0.65, `${st.color}bb`);
          vGrad.addColorStop(1, `${st.color}00`);
          ctx.strokeStyle = vGrad;
          ctx.beginPath();
          ctx.moveTo(p.sx, p.sy - vLen);
          ctx.lineTo(p.sx, p.sy + vLen);
          ctx.stroke();
          ctx.globalAlpha = sa;
          ctx.fillStyle = "#FFFBF2";
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, coreR, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      drawClusterFilaments(ctx, alpha, focusProject, focusDomain) {
        ctx.save();
        ctx.lineWidth = 0.55;
        for (const f of this.clusterFilaments) {
          const pa = this.particles[f.a];
          const pb = this.particles[f.b];
          if (!pa || !pb || !pa.visible || !pb.visible) continue;
          if (focusProject !== null) {
            if (f.projectId !== focusProject && !(f.domIdx >= 0 && this.projectLinkedAreas.get(focusProject)?.has(f.domIdx))) {
              continue;
            }
          } else if (focusDomain !== null) {
            if (f.domIdx !== focusDomain && !(f.projectId !== null && this.projectLinkedAreas.get(f.projectId)?.has(focusDomain))) {
              continue;
            }
          }
          if (this.spotlightActive && this.spotlightSectors.size > 0 && f.domIdx >= 0 && !this.spotlightSectors.has(f.domIdx)) {
            continue;
          }
          ctx.strokeStyle = f.projectId !== null ? PROJECT_GOLD : this.domainColor(f.domIdx);
          ctx.globalAlpha = alpha * 0.16;
          ctx.beginPath();
          ctx.moveTo(pa.sx, pa.sy);
          ctx.lineTo(pb.sx, pb.sy);
          ctx.stroke();
        }
        ctx.restore();
      }
      drawSpotlightWedges(ctx, cosY, sinY, cosP, sinP, fov, centerX, centerY) {
        if (!this.spotlightActive || this.spotlightSectors.size === 0) return;
        const span = this.getSectorRadialSpan();
        if (!span) return;
        const { startR: innerR, endR: outerR } = span;
        ctx.save();
        for (const domId of this.spotlightSectors) {
          const d = this.data.domains[domId];
          if (!d) continue;
          const color = this.domainColor(domId);
          const steps = 18;
          ctx.beginPath();
          let started = false;
          for (let s = 0; s <= steps; s++) {
            const ang = this.spiralAngle(d.startAngle + s / steps * (d.endAngle - d.startAngle), outerR);
            const pt = this.project(
              Math.cos(ang) * outerR,
              0,
              Math.sin(ang) * outerR,
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY
            );
            if (!pt) continue;
            if (!started) {
              ctx.moveTo(pt.sx, pt.sy);
              started = true;
            } else {
              ctx.lineTo(pt.sx, pt.sy);
            }
          }
          for (let s = steps; s >= 0; s--) {
            const ang = this.spiralAngle(d.startAngle + s / steps * (d.endAngle - d.startAngle), innerR);
            const pt = this.project(
              Math.cos(ang) * innerR,
              0,
              Math.sin(ang) * innerR,
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY
            );
            if (!pt) continue;
            ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.closePath();
          ctx.fillStyle = `${color}14`;
          ctx.strokeStyle = `${color}66`;
          ctx.lineWidth = 1.1;
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
      drawSpiralAstrolabeChassis(ctx, ringsAlpha, coreGlowAlpha, ringTextAlpha, focusedDomain, cosY, sinY, cosP, sinP, fov, centerX, centerY, diveAlpha = 1) {
        ctx.save();
        if (coreGlowAlpha > 0.01) {
          const core = this.project(0, 0, 0, cosY, sinY, cosP, sinP, fov, centerX, centerY);
          if (core) {
            ctx.save();
            const glowR = 20 * Math.min(1.6, core.scale);
            ctx.globalAlpha = coreGlowAlpha * 0.48 * diveAlpha;
            ctx.drawImage(this.brassSprite, core.sx - glowR, core.sy - glowR, glowR * 2, glowR * 2);
            ctx.globalAlpha = coreGlowAlpha * 0.85 * diveAlpha;
            ctx.strokeStyle = "#FFF7E2";
            ctx.lineWidth = 0.85;
            const sLen = 10 * clamp3(core.scale, 0.75, 1.5);
            ctx.beginPath();
            ctx.moveTo(core.sx - sLen, core.sy);
            ctx.lineTo(core.sx + sLen, core.sy);
            ctx.moveTo(core.sx, core.sy - sLen);
            ctx.lineTo(core.sx, core.sy + sLen);
            ctx.stroke();
            ctx.fillStyle = "#FFFBF2";
            ctx.beginPath();
            ctx.arc(core.sx, core.sy, clamp3(3.2 * core.scale, 2.2, 4.4), 0, Math.PI * 2);
            ctx.fill();
            if (ringTextAlpha > 0.01) {
              ctx.font = '600 9.5px "Geist Mono", ui-monospace, monospace';
              ctx.fillStyle = `rgba(223, 192, 136, ${ringTextAlpha * 0.82})`;
              ctx.textAlign = "center";
              ctx.fillText("ROOT MOC", core.sx, core.sy + 14);
            }
            ctx.restore();
          }
        }
        const bezelR = 565;
        ctx.strokeStyle = `rgba(223, 192, 136, ${ringsAlpha * 0.16})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        let bezelStarted = false;
        for (let s = 0; s <= 96; s++) {
          const ang = s / 96 * Math.PI * 2;
          const pt = this.project(
            Math.cos(ang) * bezelR,
            0,
            Math.sin(ang) * bezelR,
            cosY,
            sinY,
            cosP,
            sinP,
            fov,
            centerX,
            centerY
          );
          if (!pt) {
            bezelStarted = false;
            continue;
          }
          if (!bezelStarted) {
            ctx.moveTo(pt.sx, pt.sy);
            bezelStarted = true;
          } else {
            ctx.lineTo(pt.sx, pt.sy);
          }
        }
        ctx.stroke();
        for (let t = 0; t < 72; t++) {
          const ang = t / 72 * Math.PI * 2;
          const tickLen = t % 6 === 0 ? 15 : t % 3 === 0 ? 10 : 5;
          const p1 = this.project(
            Math.cos(ang) * bezelR,
            0,
            Math.sin(ang) * bezelR,
            cosY,
            sinY,
            cosP,
            sinP,
            fov,
            centerX,
            centerY
          );
          const p2 = this.project(
            Math.cos(ang) * (bezelR + tickLen),
            0,
            Math.sin(ang) * (bezelR + tickLen),
            cosY,
            sinY,
            cosP,
            sinP,
            fov,
            centerX,
            centerY
          );
          if (p1 && p2) {
            ctx.strokeStyle = `rgba(223, 192, 136, ${ringsAlpha * (t % 6 === 0 ? 0.42 : t % 3 === 0 ? 0.26 : 0.13)})`;
            ctx.lineWidth = t % 6 === 0 ? 1.15 : t % 3 === 0 ? 0.85 : 0.55;
            ctx.beginPath();
            ctx.moveTo(p1.sx, p1.sy);
            ctx.lineTo(p2.sx, p2.sy);
            ctx.stroke();
          }
        }
        const projectRing = this.data.paraRings[0];
        if (projectRing && projectRing.visible && projectRing.rOut - projectRing.rIn > 1 && projectRing.rOut > 40) {
          const seamR = projectRing.rOut;
          for (let t = 0; t < 48; t++) {
            const ang = t / 48 * Math.PI * 2;
            const tickLen = t % 4 === 0 ? 7 : 3.5;
            const p1 = this.project(
              Math.cos(ang) * (seamR - tickLen),
              0,
              Math.sin(ang) * (seamR - tickLen),
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY
            );
            const p2 = this.project(
              Math.cos(ang) * (seamR + 1.5),
              0,
              Math.sin(ang) * (seamR + 1.5),
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY
            );
            if (p1 && p2) {
              ctx.strokeStyle = `rgba(223, 192, 136, ${ringsAlpha * (t % 4 === 0 ? 0.46 : 0.22)})`;
              ctx.lineWidth = t % 4 === 0 ? 1 : 0.6;
              ctx.beginPath();
              ctx.moveTo(p1.sx, p1.sy);
              ctx.lineTo(p2.sx, p2.sy);
              ctx.stroke();
            }
          }
        }
        const meridianSpan = this.getSectorRadialSpan();
        if (meridianSpan) {
          const { startR: meridianStartR, endR: meridianEndR } = meridianSpan;
          for (const d of this.data.domains) {
            const isHi = focusedDomain === d.id;
            ctx.strokeStyle = isHi ? `${d.color}75` : `rgba(223, 192, 136, ${ringsAlpha * 0.16})`;
            ctx.lineWidth = isHi ? 1.25 : 0.75;
            ctx.beginPath();
            let started = false;
            for (let s = 0; s <= 24; s++) {
              const rr = meridianStartR + s / 24 * (meridianEndR - meridianStartR);
              const ang = this.spiralAngle(d.startAngle, rr);
              const pt = this.project(
                Math.cos(ang) * rr,
                0,
                Math.sin(ang) * rr,
                cosY,
                sinY,
                cosP,
                sinP,
                fov,
                centerX,
                centerY
              );
              if (!pt) {
                started = false;
                continue;
              }
              if (!started) {
                ctx.moveTo(pt.sx, pt.sy);
                started = true;
              } else {
                ctx.lineTo(pt.sx, pt.sy);
              }
            }
            ctx.stroke();
          }
        }
        const fallbackRingNames = COSMOS_COPY[this.language].paraRingNames;
        for (const ring of this.data.paraRings) {
          if (!ring.visible || ring.rOut - ring.rIn <= 1) continue;
          const isBuffer = Boolean(ring.isBuffer);
          const isHighlighted = this.activeRingFilter === ring.id;
          const trackR = ring.rOut;
          const steps = 84;
          ctx.strokeStyle = isBuffer ? `rgba(223, 178, 106, ${ringsAlpha * (isHighlighted ? 0.78 : 0.36)})` : isHighlighted ? `${ring.color}cc` : ring.id === 4 ? `rgba(110, 129, 153, ${ringsAlpha * 0.19})` : `rgba(223, 192, 136, ${ringsAlpha * 0.22})`;
          ctx.lineWidth = isHighlighted ? 1.6 : isBuffer ? 1 : 0.8;
          ctx.setLineDash(isBuffer ? [5, 5] : []);
          ctx.beginPath();
          let started = false;
          for (let s = 0; s <= steps; s++) {
            const ang = s / steps * Math.PI * 2;
            const pt = this.project(
              Math.cos(ang) * trackR,
              0,
              Math.sin(ang) * trackR,
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY
            );
            if (!pt) {
              started = false;
              continue;
            }
            if (!started) {
              ctx.moveTo(pt.sx, pt.sy);
              started = true;
            } else {
              ctx.lineTo(pt.sx, pt.sy);
            }
          }
          ctx.stroke();
          ctx.setLineDash([]);
          if (ring.id <= 2) {
            const sweepCenter = (this.animationsEnabled ? this.simTime * 0.05 : 0.4) + ring.id * 1.3;
            const arcSpan = 0.74;
            const arcSteps = 20;
            const pStart = this.project(
              Math.cos(sweepCenter - arcSpan * 0.5) * trackR,
              0,
              Math.sin(sweepCenter - arcSpan * 0.5) * trackR,
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY
            );
            const pEnd = this.project(
              Math.cos(sweepCenter + arcSpan * 0.5) * trackR,
              0,
              Math.sin(sweepCenter + arcSpan * 0.5) * trackR,
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY
            );
            if (pStart && pEnd) {
              const sg = ctx.createLinearGradient(pStart.sx, pStart.sy, pEnd.sx, pEnd.sy);
              sg.addColorStop(0, "rgba(103, 232, 249, 0)");
              sg.addColorStop(0.28, `rgba(103, 232, 249, ${ringsAlpha * 0.22})`);
              sg.addColorStop(0.5, `rgba(248, 250, 242, ${ringsAlpha * 0.3})`);
              sg.addColorStop(0.72, `rgba(223, 192, 136, ${ringsAlpha * 0.16})`);
              sg.addColorStop(1, "rgba(223, 192, 136, 0)");
              ctx.strokeStyle = sg;
              ctx.lineWidth = 1.25;
              ctx.beginPath();
              let arcStarted = false;
              for (let s = 0; s <= arcSteps; s++) {
                const ang = sweepCenter - arcSpan * 0.5 + s / arcSteps * arcSpan;
                const pt = this.project(
                  Math.cos(ang) * trackR,
                  0,
                  Math.sin(ang) * trackR,
                  cosY,
                  sinY,
                  cosP,
                  sinP,
                  fov,
                  centerX,
                  centerY
                );
                if (!pt) {
                  arcStarted = false;
                  continue;
                }
                if (!arcStarted) {
                  ctx.moveTo(pt.sx, pt.sy);
                  arcStarted = true;
                } else {
                  ctx.lineTo(pt.sx, pt.sy);
                }
              }
              ctx.stroke();
            }
          }
          if (ringTextAlpha > 0.01) {
            const lp = this.project(0, 0, -ring.r, cosY, sinY, cosP, sinP, fov, centerX, centerY);
            const leftSafe = Math.max(24, this.insetLeft + 16);
            const rightSafe = this.width - Math.max(24, this.insetRight + 16);
            if (lp && lp.sx > leftSafe && lp.sx < rightSafe && lp.sy > 68 && lp.sy < this.height - 74) {
              const ringLabel = ring.label.trim() || fallbackRingNames[ring.id] || ring.code;
              ctx.font = '600 9.5px "Geist Mono", "PingFang SC", "Microsoft YaHei UI", ui-monospace, sans-serif';
              const tw = ctx.measureText(ringLabel).width;
              const pillW = tw + 18;
              const pillH = 16;
              const px = lp.sx - pillW * 0.5;
              const py = lp.sy - pillH * 0.5;
              ctx.globalAlpha = ringTextAlpha * (isHighlighted ? 0.96 : 0.84) * diveAlpha;
              ctx.fillStyle = "rgba(7, 10, 18, 0.82)";
              drawRoundedRectPath(ctx, px, py, pillW, pillH, 4);
              ctx.fill();
              ctx.strokeStyle = isHighlighted ? `${ring.color}cc` : `${ring.color}44`;
              ctx.lineWidth = 0.7;
              ctx.stroke();
              ctx.fillStyle = ring.color;
              ctx.beginPath();
              ctx.arc(px + 6.5, py + pillH * 0.5, 2, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = isHighlighted ? "#F8FAFC" : isBuffer ? "#F3D299" : "#D2DCEB";
              ctx.textAlign = "left";
              ctx.textBaseline = "middle";
              ctx.fillText(ringLabel, px + 12, py + pillH * 0.5 + 0.5);
              ctx.globalAlpha = diveAlpha;
            }
          }
        }
        ctx.restore();
      }
      drawDistillBeams(ctx, alpha, focusProject, focusDomain) {
        const beams = this.data.distillBeams;
        const maxVisibleBeams = 24;
        const count = Math.min(beams.length, maxVisibleBeams);
        const onlySourceOrWiki = this.activeRingFilter === 2 || this.activeRingFilter === 1 || this.activeRingFilter === 0;
        const strength = onlySourceOrWiki ? 0.2 : 0.08;
        ctx.save();
        ctx.lineWidth = onlySourceOrWiki ? 0.9 : 0.65;
        for (let i = 0; i < count; i++) {
          const [srcId, dstId] = beams[i];
          const pa = this.particles[srcId];
          const pb = this.particles[dstId];
          if (!pa || !pb || !pa.visible || !pb.visible) continue;
          if (focusDomain !== null && pa.note.domainIdx !== focusDomain && pb.note.domainIdx !== focusDomain) continue;
          if (focusProject !== null && pb.note.projectId !== focusProject && pa.note.projectId !== focusProject) continue;
          ctx.strokeStyle = `rgba(110, 199, 206, ${alpha * strength})`;
          ctx.beginPath();
          ctx.moveTo(pa.sx, pa.sy);
          ctx.lineTo(pb.sx, pb.sy);
          ctx.stroke();
          if (this.animationsEnabled && i % 3 === 0) {
            const cycle = (this.simTime * 0.09 + i * 0.37) % 1.8;
            if (cycle < 1) {
              const ease = Math.sin(cycle * Math.PI);
              const fx = pa.sx + (pb.sx - pa.sx) * cycle;
              const fy = pa.sy + (pb.sy - pa.sy) * cycle;
              ctx.fillStyle = `rgba(223, 192, 136, ${alpha * 0.36 * ease})`;
              ctx.beginPath();
              ctx.arc(fx, fy, 1.1, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        ctx.restore();
      }
      drawProjectAndAreaLabels(ctx, alpha, focusProject, focusDomain, cosY, sinY, cosP, sinP, fov, centerX, centerY, recordHitTest) {
        ctx.save();
        if (this.isRingVisible(0)) {
          ctx.font = '500 10.5px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif';
          const projectLeftSafe = Math.max(24, this.insetLeft + 20);
          const projectRightSafe = this.width - Math.max(24, this.insetRight + 20);
          for (const p of this.layout.projectAnchors) {
            if (p.count <= 0) continue;
            const pt = this.project(p.x, 12, p.z, cosY, sinY, cosP, sinP, fov, centerX, centerY);
            if (!pt) continue;
            if (pt.sx < projectLeftSafe || pt.sx > projectRightSafe || pt.sy < 68 || pt.sy > this.height - 76) {
              continue;
            }
            const linkedToFocusDomain = focusDomain !== null && Boolean(this.projectLinkedAreas.get(p.id)?.has(focusDomain));
            const dim = focusProject !== null && focusProject !== p.id || focusDomain !== null && !linkedToFocusDomain;
            const isSelected = this.focusedProject === p.id;
            const text = `◆ ${p.short}`;
            const tw = ctx.measureText(text).width;
            const bw = tw + 12;
            const bh = 17;
            const bx = pt.sx - bw * 0.5;
            const by = pt.sy - 20;
            ctx.globalAlpha = alpha * (dim ? 0.22 : isSelected ? 1 : 0.88);
            ctx.fillStyle = isSelected ? "rgba(38, 30, 14, 0.92)" : "rgba(10, 12, 20, 0.84)";
            drawRoundedRectPath(ctx, bx, by, bw, bh, 4);
            ctx.fill();
            ctx.strokeStyle = isSelected ? "rgba(223, 192, 136, 0.88)" : "rgba(223, 192, 136, 0.36)";
            ctx.lineWidth = isSelected ? 1 : 0.75;
            ctx.stroke();
            ctx.fillStyle = "#F6DFB0";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(text, pt.sx, by + bh * 0.5 + 0.5);
            if (recordHitTest) {
              this.projectScreenCache.push({
                id: p.id,
                sx: bx + bw * 0.5,
                sy: by + bh * 0.5,
                hitW: bw,
                hitH: bh
              });
            }
          }
        }
        const sectorSpan = this.getSectorRadialSpan();
        if (sectorSpan) {
          const areaLabelR = (this.isRingVisible(1) ? this.data.paraRings[1].rOut : sectorSpan.endR) + 14;
          ctx.font = '500 11.5px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif';
          const areaLeftBound = Math.max(20, this.insetLeft + 18);
          for (let i = 0; i < this.data.domains.length; i++) {
            const d = this.data.domains[i];
            const color = this.domainColor(i);
            const ang = this.spiralAngle(d.midAngle, areaLabelR);
            const pt = this.project(
              Math.cos(ang) * areaLabelR,
              0,
              Math.sin(ang) * areaLabelR,
              cosY,
              sinY,
              cosP,
              sinP,
              fov,
              centerX,
              centerY
            );
            if (!pt) continue;
            const linkedToFocusProj = focusProject !== null && Boolean(this.projectLinkedAreas.get(focusProject)?.has(d.id));
            const dim = focusDomain !== null && focusDomain !== d.id || focusProject !== null && !linkedToFocusProj || this.spotlightActive && this.spotlightSectors.size > 0 && !this.spotlightSectors.has(i);
            const text = `${d.code} · ${d.short} ▸`;
            const tw = ctx.measureText(text).width;
            const bw = tw + 20;
            const bh = 21;
            const areaRightBound = Math.max(areaLeftBound, this.width - Math.max(20, this.insetRight + 18) - bw);
            const bx = clamp3(pt.sx - bw * 0.5, areaLeftBound, areaRightBound);
            const by = clamp3(pt.sy - bh * 0.5, 68, Math.max(68, this.height - 82));
            ctx.globalAlpha = alpha * (dim ? 0.24 : 0.96);
            ctx.fillStyle = "rgba(7, 10, 18, 0.86)";
            drawRoundedRectPath(ctx, bx, by, bw, bh, 5);
            ctx.fill();
            ctx.strokeStyle = this.focusedDomain === d.id ? `${color}cc` : `${color}48`;
            ctx.lineWidth = this.focusedDomain === d.id ? 1.05 : 0.8;
            ctx.stroke();
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(bx + 8, by + bh * 0.5, 2.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#EDF2FA";
            ctx.textAlign = "left";
            ctx.textBaseline = "middle";
            ctx.fillText(text, bx + 14, by + bh * 0.5 + 0.5);
            if (recordHitTest) {
              this.domainScreenCache.push({
                id: d.id,
                sx: bx + bw * 0.5,
                sy: by + bh * 0.5,
                hitR: Math.max(28, bw * 0.55)
              });
            }
          }
        }
        ctx.restore();
      }
      updateHover() {
        if (!this.pointer.inside || this.isDragging || this.mode !== "cosmos" || this.diveProgress > 1e-3) {
          if (this.hoveredNote) {
            this.hoveredNote = null;
            this.callbacks.onHover?.(null, 0, 0);
          }
          return;
        }
        const px = this.pointer.x;
        const py = this.pointer.y;
        let best = null;
        let bestDist = 14;
        for (const p of this.screenCache) {
          const d = Math.hypot(p.sx - px, p.sy - py);
          if (d < bestDist) {
            bestDist = d;
            best = p;
          }
        }
        const bestNote = best?.note ?? null;
        if (bestNote !== this.hoveredNote) {
          this.hoveredNote = bestNote;
          this.callbacks.onHover?.(bestNote, px, py);
        } else if (bestNote) {
          this.callbacks.onHover?.(bestNote, px, py);
        }
      }
    };
  }
});

// src/cosmos/orbit-config.ts
function normalizeVaultFolderPath(raw) {
  const unified = raw.replace(/\\/g, "/").trim().replace(/^\.\/+/, "");
  const collapsed = unified.replace(/\/+/g, "/").replace(/^\/+|\/+$/g, "");
  return collapsed;
}
function createDefaultCosmosOrbitSettings() {
  return {
    folders: {
      project: [],
      area: [],
      wiki: [],
      resource: [],
      inbox: [],
      archive: []
    },
    autoDetectFallback: true,
    rings: {
      project: { visible: true, label: "" },
      area: { visible: true, label: "" },
      resource: { visible: true, label: "" },
      inbox: { visible: true, label: "" },
      archive: { visible: true, label: "" }
    },
    showCosmosRibbon: true,
    defaultSource: "vault"
  };
}
function normalizeFolderList(input) {
  if (!Array.isArray(input)) return [];
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const item of input) {
    if (typeof item !== "string") continue;
    const norm = normalizeVaultFolderPath(item);
    if (!norm) continue;
    const key = norm.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(norm);
  }
  return out;
}
function normalizeRingDisplay(input) {
  const rec = input && typeof input === "object" ? input : {};
  return {
    visible: rec.visible === void 0 ? true : Boolean(rec.visible),
    label: typeof rec.label === "string" ? rec.label.trim().slice(0, 24) : ""
  };
}
function normalizeCosmosOrbitSettings(raw) {
  const defaults = createDefaultCosmosOrbitSettings();
  if (!raw || typeof raw !== "object") return defaults;
  const obj = raw;
  const rawFolders = obj.folders && typeof obj.folders === "object" ? obj.folders : {};
  const rawRings = obj.rings && typeof obj.rings === "object" ? obj.rings : {};
  const folders = { ...defaults.folders };
  for (const slot of COSMOS_SLOT_ORDER) {
    folders[slot] = normalizeFolderList(rawFolders[slot]);
  }
  const rings = { ...defaults.rings };
  for (const ringId of COSMOS_RING_ORDER) {
    rings[ringId] = normalizeRingDisplay(rawRings[ringId]);
  }
  const anyVisible = COSMOS_RING_ORDER.some((id) => rings[id].visible);
  if (!anyVisible) {
    rings.area = { ...rings.area, visible: true };
  }
  return {
    folders,
    autoDetectFallback: obj.autoDetectFallback === void 0 ? defaults.autoDetectFallback : Boolean(obj.autoDetectFallback),
    rings,
    showCosmosRibbon: obj.showCosmosRibbon === void 0 ? defaults.showCosmosRibbon : Boolean(obj.showCosmosRibbon),
    defaultSource: obj.defaultSource === "showcase" ? "showcase" : "vault"
  };
}
function buildExplicitFolderRules(settings) {
  const rules = [];
  for (const slot of COSMOS_SLOT_ORDER) {
    for (const folder of settings.folders[slot]) {
      const prefix = normalizeVaultFolderPath(folder);
      if (!prefix) continue;
      rules.push({
        slot,
        prefix,
        prefixLower: prefix.toLowerCase()
      });
    }
  }
  rules.sort((a, b) => b.prefixLower.length - a.prefixLower.length || a.prefixLower.localeCompare(b.prefixLower));
  return rules;
}
function matchExplicitFolderRule(relPath, rules) {
  const lower = relPath.toLowerCase();
  for (const rule of rules) {
    if (lower === rule.prefixLower || lower.startsWith(`${rule.prefixLower}/`)) {
      return rule;
    }
  }
  return null;
}
function hasAnyExplicitFolderMapping(settings) {
  return COSMOS_SLOT_ORDER.some((slot) => settings.folders[slot].length > 0);
}
function getVisibleRingFlags(settings) {
  const flags = [
    settings.rings.project.visible,
    settings.rings.area.visible,
    settings.rings.resource.visible,
    settings.rings.inbox.visible,
    settings.rings.archive.visible
  ];
  if (!flags.some(Boolean)) {
    flags[1] = true;
  }
  return flags;
}
function detectVaultParaFolders(folderPaths) {
  const detected = {
    project: [],
    area: [],
    wiki: [],
    resource: [],
    inbox: [],
    archive: []
  };
  const normalized = normalizeFolderList([...folderPaths]).filter((p) => !p.startsWith("."));
  normalized.sort((a, b) => a.split("/").length - b.split("/").length || a.localeCompare(b));
  const addUnique = (slot, folder) => {
    const lower = folder.toLowerCase();
    const alreadyCovered = detected[slot].some(
      (existing) => lower === existing.toLowerCase() || lower.startsWith(`${existing.toLowerCase()}/`)
    );
    if (!alreadyCovered) {
      detected[slot].push(folder);
    }
  };
  for (const folder of normalized) {
    const parts = folder.split("/");
    if (parts.length === 1) {
      const seg = parts[0];
      for (const slot of COSMOS_SLOT_ORDER) {
        if (SLOT_TOP_PATTERNS[slot].test(seg)) {
          addUnique(slot, folder);
          break;
        }
      }
      continue;
    }
    if (parts.length === 2) {
      const parent = parts[0];
      const child = parts[1];
      if (SLOT_TOP_PATTERNS.resource.test(parent) && NESTED_WIKI_SEGMENT_RE.test(child)) {
        addUnique("wiki", folder);
      }
    }
  }
  return detected;
}
function getRingDisplayLabel(settings, ringId, fallback) {
  const custom = settings.rings[ringId]?.label?.trim();
  return custom ? custom : fallback;
}
var SLOT_TOP_PATTERNS, NESTED_WIKI_SEGMENT_RE;
var init_orbit_config = __esm({
  "src/cosmos/orbit-config.ts"() {
    "use strict";
    init_types();
    SLOT_TOP_PATTERNS = {
      project: /^(?:0?1[.\-_\s]*)?(projects?|项目)$/i,
      area: /^(?:0?2[.\-_\s]*)?(areas?|领域)$/i,
      wiki: /^(?:[0-9]+[.\-_\s]*)?(wiki|evergreen|concepts?|knowledge|知识库|常青笔记)$/i,
      resource: /^(?:0?3[.\-_\s]*)?(resources?|clippings?|sources?|references?|literature|deep[\s_-]*research|reports|资源|资料|素材)$/i,
      inbox: /^(?:0?0[.\-_\s]*)?(inbox|_?fleeting[\s_-]*notes?|daily[\s_-]*notes?|daily|journal|temp|drafts|收件箱|灵感|闪念|未分类)$/i,
      archive: /^(?:0?4[.\-_\s]*)?(archives?|归档)$/i
    };
    NESTED_WIKI_SEGMENT_RE = /(^|[\s._-])(wiki|evergreen|knowledge|知识库)([\s._-]|$)/i;
  }
});

// src/cosmos/obsidian-graph.ts
function extractNoteTags(app, filePath) {
  const file = app.vault.getAbstractFileByPath(filePath);
  if (!file || file instanceof import_obsidian.TFolder) return [];
  const cache = app.metadataCache.getCache(filePath);
  if (!cache) return [];
  const tagSet = /* @__PURE__ */ new Set();
  if (Array.isArray(cache.tags)) {
    for (const item of cache.tags) {
      if (item && typeof item.tag === "string" && item.tag.trim()) {
        tagSet.add(item.tag.replace(/^#/, "").trim());
      }
    }
  }
  const fmTags = cache.frontmatter?.tags ?? cache.frontmatter?.tag;
  if (typeof fmTags === "string") {
    for (const part of fmTags.split(/[,\s]+/)) {
      const clean = part.replace(/^#/, "").trim();
      if (clean) tagSet.add(clean);
    }
  } else if (Array.isArray(fmTags)) {
    for (const entry of fmTags) {
      if (typeof entry !== "string") continue;
      const clean = entry.replace(/^#/, "").trim();
      if (clean) tagSet.add(clean);
    }
  }
  return Array.from(tagSet);
}
function listObsidianVaultFolders(app) {
  const loaded = app.vault.getAllLoadedFiles();
  const seen = /* @__PURE__ */ new Set();
  const folders = [];
  for (const item of loaded) {
    if (!(item instanceof import_obsidian.TFolder)) continue;
    const norm = normalizeVaultFolderPath(item.path);
    if (!norm || norm.startsWith(".")) continue;
    const key = norm.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    folders.push(norm);
  }
  folders.sort((a, b) => a.localeCompare(b));
  return folders;
}
function readObsidianVaultGraph(app) {
  const files = app.vault.getMarkdownFiles();
  const resolved = app.metadataCache.resolvedLinks ?? {};
  const unresolved = app.metadataCache.unresolvedLinks ?? {};
  const degreeByPath = /* @__PURE__ */ new Map();
  const directedLinks = [];
  const unresolvedLinks = [];
  for (const [source, targets] of Object.entries(resolved)) {
    if (!targets) continue;
    for (const [target, count] of Object.entries(targets)) {
      if (count <= 0 || source === target) continue;
      directedLinks.push({ source, target });
      degreeByPath.set(source, (degreeByPath.get(source) ?? 0) + 1);
      degreeByPath.set(target, (degreeByPath.get(target) ?? 0) + 1);
    }
  }
  for (const [source, targets] of Object.entries(unresolved)) {
    if (!targets) continue;
    for (const [target, count] of Object.entries(targets)) {
      if (count <= 0) continue;
      unresolvedLinks.push({ source, target });
    }
  }
  const nodes = files.map((file) => ({
    name: file.basename,
    path: file.path,
    degree: degreeByPath.get(file.path) ?? 0,
    kind: "note",
    mtime: file.stat?.mtime,
    tags: extractNoteTags(app, file.path)
  }));
  return {
    nodes,
    links: directedLinks,
    directedLinks,
    unresolvedLinks
  };
}
var import_obsidian;
var init_obsidian_graph = __esm({
  "src/cosmos/obsidian-graph.ts"() {
    "use strict";
    import_obsidian = require("obsidian");
    init_orbit_config();
  }
});

// src/cosmos/sector-graph.ts
function formatSectorNodeTitle(note) {
  const trimmed = note.title.trim();
  if (!GENERIC_SECTOR_TITLES.test(trimmed)) return trimmed;
  const parts = note.relPath.replace(/\\/g, "/").split("/").filter(Boolean);
  if (parts.length < 2) return trimmed;
  const rawParent = parts[parts.length - 2];
  const cleanParent = rawParent.replace(/^\d+[.\-_ ]+/, "").trim() || rawParent;
  if (cleanParent.toLowerCase() === trimmed.toLowerCase()) return trimmed;
  return `${cleanParent} / ${trimmed}`;
}
function classifySectorNodeRole(note) {
  if (note.paraRing === 0) return "project";
  if (note.paraRing === 1 && note.celestialKind === 3) return "moc";
  if (note.paraRing === 1 && note.celestialKind === 1) return "wiki";
  if (note.paraRing === 2 || note.celestialKind === 2) return "resource";
  if (note.paraRing === 3) return "inbox";
  if (note.celestialKind === 3) return "moc";
  return "note";
}
function createEmptyRoleCounts() {
  return {
    moc: 0,
    wiki: 0,
    project: 0,
    note: 0,
    resource: 0,
    inbox: 0
  };
}
function compareByDegreeAndVitality(a, b) {
  const degDiff = b.inDeg + b.outDeg - (a.inDeg + a.outDeg);
  if (degDiff !== 0) return degDiff;
  const vitDiff = b.vitality - a.vitality;
  if (Math.abs(vitDiff) > 1e-6) return vitDiff;
  return a.id - b.id;
}
function buildSectorGraph(dataset, domainId, opts) {
  if (dataset.domains.length === 0) {
    return {
      domainId,
      domainName: "",
      domainColor: COSMOS_MINERAL_PALETTE[0],
      vitalityPct: 0,
      nodes: [],
      coreNodes: [],
      edges: [],
      roleCounts: createEmptyRoleCounts(),
      cometIds: []
    };
  }
  const safeDomainId = Number.isFinite(domainId) ? Math.max(0, Math.min(dataset.domains.length - 1, Math.trunc(domainId))) : 0;
  const dom = dataset.domains[safeDomainId];
  const maxNodes = Math.max(1, opts?.maxNodes ?? 140);
  const callingProjectWeights = /* @__PURE__ */ new Map();
  for (const proj of dataset.projects) {
    const hit = proj.areaLinks.find(
      (link) => link.domainIdx === safeDomainId && link.linkCount > 0
    );
    if (hit) callingProjectWeights.set(proj.id, hit.linkCount);
  }
  const ring1Notes = [];
  const ring2Notes = [];
  const ring3Notes = [];
  const ring0Candidates = [];
  const domainCoreIdSet = /* @__PURE__ */ new Set();
  for (const note of dataset.notes) {
    if (note.paraRing === 1 && note.domainIdx === safeDomainId) {
      ring1Notes.push(note);
      domainCoreIdSet.add(note.id);
    } else if (note.paraRing === 2 && note.domainIdx === safeDomainId) {
      ring2Notes.push(note);
      domainCoreIdSet.add(note.id);
    } else if (note.paraRing === 3 && note.domainIdx === safeDomainId) {
      ring3Notes.push(note);
    } else if (note.paraRing === 0 && (note.projectId !== null && callingProjectWeights.has(note.projectId) || note.domainIdx === safeDomainId)) {
      ring0Candidates.push(note);
    }
  }
  const ring0CandidateSet = new Set(ring0Candidates.map((n) => n.id));
  const ring2Set = new Set(ring2Notes.map((n) => n.id));
  const ring3Set = new Set(ring3Notes.map((n) => n.id));
  const directDomainLinks = /* @__PURE__ */ new Map();
  for (const [s, t] of dataset.links) {
    const sInDomain = domainCoreIdSet.has(s);
    const tInDomain = domainCoreIdSet.has(t);
    if (ring0CandidateSet.has(s) && tInDomain) {
      directDomainLinks.set(s, (directDomainLinks.get(s) ?? 0) + 1);
    }
    if (ring0CandidateSet.has(t) && sInDomain) {
      directDomainLinks.set(t, (directDomainLinks.get(t) ?? 0) + 1);
    }
    if (ring2Set.has(s) && tInDomain) {
      directDomainLinks.set(s, (directDomainLinks.get(s) ?? 0) + 1);
    }
    if (ring2Set.has(t) && sInDomain) {
      directDomainLinks.set(t, (directDomainLinks.get(t) ?? 0) + 1);
    }
    if (ring3Set.has(s) && tInDomain) {
      directDomainLinks.set(s, (directDomainLinks.get(s) ?? 0) + 1);
    }
    if (ring3Set.has(t) && sInDomain) {
      directDomainLinks.set(t, (directDomainLinks.get(t) ?? 0) + 1);
    }
  }
  const compareProjectNote = (a, b) => {
    const aDirect = directDomainLinks.get(a.id) ?? 0;
    const bDirect = directDomainLinks.get(b.id) ?? 0;
    if ((bDirect > 0 ? 1 : 0) !== (aDirect > 0 ? 1 : 0)) {
      return (bDirect > 0 ? 1 : 0) - (aDirect > 0 ? 1 : 0);
    }
    if (bDirect !== aDirect) return bDirect - aDirect;
    const mocDiff = (b.celestialKind === 3 ? 1 : 0) - (a.celestialKind === 3 ? 1 : 0);
    if (mocDiff !== 0) return mocDiff;
    return compareByDegreeAndVitality(a, b);
  };
  const projectGroups = /* @__PURE__ */ new Map();
  for (const note of ring0Candidates) {
    const key = note.projectId ?? -1;
    const group = projectGroups.get(key);
    if (group) group.push(note);
    else projectGroups.set(key, [note]);
  }
  for (const group of projectGroups.values()) {
    group.sort(compareProjectNote);
  }
  const orderedProjectIds = [...projectGroups.keys()].sort((a, b) => {
    const wa = callingProjectWeights.get(a) ?? 0;
    const wb = callingProjectWeights.get(b) ?? 0;
    if (wb !== wa) return wb - wa;
    return a - b;
  });
  const cappedProjectNotes = [];
  const pickedProjectIds = /* @__PURE__ */ new Set();
  for (const pId of orderedProjectIds) {
    const top = projectGroups.get(pId)?.[0];
    if (top && cappedProjectNotes.length < MAX_CALLING_PROJECT_NOTES) {
      cappedProjectNotes.push(top);
      pickedProjectIds.add(top.id);
    }
  }
  const remainingProjectCandidates = ring0Candidates.filter((n) => !pickedProjectIds.has(n.id)).sort(compareProjectNote);
  for (const note of remainingProjectCandidates) {
    if (cappedProjectNotes.length >= MAX_CALLING_PROJECT_NOTES) break;
    cappedProjectNotes.push(note);
  }
  const ring1MocWiki = ring1Notes.filter((n) => {
    const r = classifySectorNodeRole(n);
    return r === "moc" || r === "wiki";
  }).sort((a, b) => {
    const aMoc = a.celestialKind === 3 ? 1 : 0;
    const bMoc = b.celestialKind === 3 ? 1 : 0;
    if (bMoc !== aMoc) return bMoc - aMoc;
    return compareByDegreeAndVitality(a, b);
  });
  const ring1Ordinary = ring1Notes.filter((n) => classifySectorNodeRole(n) === "note").sort(compareByDegreeAndVitality);
  const ring2Sorted = [...ring2Notes].sort((a, b) => {
    const diff = (directDomainLinks.get(b.id) ?? 0) - (directDomainLinks.get(a.id) ?? 0);
    if (diff !== 0) return diff;
    return compareByDegreeAndVitality(a, b);
  });
  const ring3Sorted = [...ring3Notes].sort((a, b) => {
    const diff = (directDomainLinks.get(b.id) ?? 0) - (directDomainLinks.get(a.id) ?? 0);
    if (diff !== 0) return diff;
    return compareByDegreeAndVitality(a, b);
  });
  const allCandidatesCount = ring1Notes.length + cappedProjectNotes.length + ring2Notes.length + ring3Notes.length;
  const selectedNotes = [];
  const selectedIdSet = /* @__PURE__ */ new Set();
  const pickNote = (note) => {
    if (selectedNotes.length >= maxNodes || selectedIdSet.has(note.id)) return false;
    selectedIdSet.add(note.id);
    selectedNotes.push(note);
    return true;
  };
  if (allCandidatesCount <= maxNodes) {
    for (const note of ring1MocWiki) pickNote(note);
    for (const note of cappedProjectNotes) pickNote(note);
    for (const note of ring1Ordinary) pickNote(note);
    for (const note of ring2Sorted) pickNote(note);
    for (const note of ring3Sorted) pickNote(note);
  } else {
    const coreHubBudget = Math.min(12, maxNodes);
    for (let i = 0; i < ring1MocWiki.length && selectedNotes.length < coreHubBudget; i++) {
      pickNote(ring1MocWiki[i]);
    }
    const projectBudget = Math.min(
      cappedProjectNotes.length,
      Math.max(
        orderedProjectIds.length,
        Math.min(MAX_CALLING_PROJECT_NOTES, Math.floor(maxNodes * 0.14))
      )
    );
    let pickedProjects = 0;
    for (const note of cappedProjectNotes) {
      if (pickedProjects >= projectBudget) break;
      if (pickNote(note)) pickedProjects += 1;
    }
    const inboxBudget = Math.min(10, Math.max(1, Math.ceil(maxNodes * 0.08)));
    let pickedInbox = 0;
    for (const note of ring3Sorted) {
      if (pickedInbox >= inboxBudget) break;
      if (pickNote(note)) pickedInbox += 1;
    }
    if (pickedInbox < Math.min(4, inboxBudget)) {
      for (const note of ring1Ordinary) {
        if (pickedInbox >= Math.min(4, inboxBudget)) break;
        if (note.inDeg + note.outDeg === 0 && pickNote(note)) pickedInbox += 1;
      }
    }
    const resourceBudget = Math.min(24, Math.floor(maxNodes * 0.18));
    let pickedResources = 0;
    for (const note of ring2Sorted) {
      if (pickedResources >= resourceBudget) break;
      if (pickNote(note)) pickedResources += 1;
    }
    for (const note of ring1MocWiki) pickNote(note);
    for (const note of ring1Ordinary) pickNote(note);
    for (const note of ring2Sorted) pickNote(note);
    for (const note of cappedProjectNotes) pickNote(note);
    for (const note of ring3Sorted) pickNote(note);
  }
  const vitalityPool = ring1Notes.length + ring2Notes.length + ring3Notes.length > 0 ? [...ring1Notes, ...ring2Notes, ...ring3Notes] : selectedNotes;
  let vitalitySum = 0;
  for (const note of vitalityPool) vitalitySum += note.vitality;
  const vitalityPct = vitalityPool.length > 0 ? Math.round(vitalitySum / vitalityPool.length * 100) : 0;
  if (selectedNotes.length === 0) {
    return {
      domainId: dom.id,
      domainName: dom.name,
      domainColor: dom.color,
      vitalityPct,
      nodes: [],
      coreNodes: [],
      edges: [],
      roleCounts: createEmptyRoleCounts(),
      cometIds: []
    };
  }
  const inMap = /* @__PURE__ */ new Map();
  const outMap = /* @__PURE__ */ new Map();
  const roleById = /* @__PURE__ */ new Map();
  for (const note of selectedNotes) {
    inMap.set(note.id, []);
    outMap.set(note.id, []);
    roleById.set(note.id, classifySectorNodeRole(note));
  }
  const rawEdges = [];
  const edgeDedup = /* @__PURE__ */ new Set();
  const registerEdge = (sourceId, targetId) => {
    if (sourceId === targetId) return;
    if (!selectedIdSet.has(sourceId) || !selectedIdSet.has(targetId)) return;
    const key = `${sourceId}->${targetId}`;
    if (edgeDedup.has(key)) return;
    edgeDedup.add(key);
    rawEdges.push({ sourceId, targetId });
    outMap.get(sourceId)?.push(targetId);
    inMap.get(targetId)?.push(sourceId);
  };
  for (const [sourceId, targetId] of dataset.links) {
    registerEdge(sourceId, targetId);
  }
  if (opts?.dockedLinks) {
    for (const [cometId, parentId] of opts.dockedLinks.entries()) {
      registerEdge(cometId, parentId);
    }
  }
  const sectorDegree = (id) => (inMap.get(id)?.length ?? 0) + (outMap.get(id)?.length ?? 0);
  const anchorCandidates = selectedNotes.filter((n) => n.paraRing === 1);
  const anchorPool = anchorCandidates.length > 0 ? anchorCandidates : selectedNotes;
  const sortedAnchors = [...anchorPool].sort((a, b) => {
    const aMoc = roleById.get(a.id) === "moc" ? 1 : 0;
    const bMoc = roleById.get(b.id) === "moc" ? 1 : 0;
    if (bMoc !== aMoc) return bMoc - aMoc;
    const sDegDiff = sectorDegree(b.id) - sectorDegree(a.id);
    if (sDegDiff !== 0) return sDegDiff;
    return compareByDegreeAndVitality(a, b);
  });
  const tier0Note = sortedAnchors[0];
  const tierById = /* @__PURE__ */ new Map();
  tierById.set(tier0Note.id, 0);
  const tier1Ids = [];
  const addTier1 = (id) => {
    if (tier1Ids.length >= MAX_TIER1_CORE_NODES || tierById.has(id)) return;
    tierById.set(id, 1);
    tier1Ids.push(id);
  };
  const remainingRing1Mocs = selectedNotes.filter((n) => n.id !== tier0Note.id && n.paraRing === 1 && roleById.get(n.id) === "moc").sort((a, b) => sectorDegree(b.id) - sectorDegree(a.id) || compareByDegreeAndVitality(a, b));
  for (const moc of remainingRing1Mocs) addTier1(moc.id);
  const selectedProjectsByGroup = /* @__PURE__ */ new Map();
  for (const note of selectedNotes) {
    if (roleById.get(note.id) !== "project" || tierById.has(note.id)) continue;
    const key = note.projectId ?? -1;
    const list = selectedProjectsByGroup.get(key);
    if (list) list.push(note);
    else selectedProjectsByGroup.set(key, [note]);
  }
  for (const list of selectedProjectsByGroup.values()) {
    list.sort((a, b) => sectorDegree(b.id) - sectorDegree(a.id) || compareProjectNote(a, b));
  }
  const selectedProjectKeys = [...selectedProjectsByGroup.keys()].sort((a, b) => {
    const wa = callingProjectWeights.get(a) ?? 0;
    const wb = callingProjectWeights.get(b) ?? 0;
    if (wb !== wa) return wb - wa;
    return a - b;
  });
  const ring1Wikis = selectedNotes.filter((n) => !tierById.has(n.id) && n.paraRing === 1 && roleById.get(n.id) === "wiki").sort((a, b) => sectorDegree(b.id) - sectorDegree(a.id) || compareByDegreeAndVitality(a, b));
  const projectTier1Limit = ring1Wikis.length >= 8 ? Math.min(
    MAX_TIER1_CORE_NODES,
    Math.max(selectedProjectKeys.length, Math.min(6, selectedProjectKeys.length * 2))
  ) : Math.min(MAX_TIER1_CORE_NODES, selectedProjectKeys.length * 2);
  let projectTier1Count = 0;
  for (let pass = 0; pass < 2; pass++) {
    for (const pKey of selectedProjectKeys) {
      if (projectTier1Count >= projectTier1Limit || tier1Ids.length >= MAX_TIER1_CORE_NODES) {
        break;
      }
      const candidate = selectedProjectsByGroup.get(pKey)?.[pass];
      if (candidate && !tierById.has(candidate.id)) {
        addTier1(candidate.id);
        projectTier1Count += 1;
      }
    }
  }
  for (const wiki of ring1Wikis) {
    if (tier1Ids.length >= MAX_TIER1_CORE_NODES) break;
    addTier1(wiki.id);
  }
  if (tier1Ids.length === 0) {
    const fallbackHubs = selectedNotes.filter((n) => !tierById.has(n.id) && n.paraRing === 1 && sectorDegree(n.id) > 0).sort((a, b) => sectorDegree(b.id) - sectorDegree(a.id) || compareByDegreeAndVitality(a, b));
    for (const hub of fallbackHubs.slice(0, 8)) {
      addTier1(hub.id);
    }
  }
  for (const note of selectedNotes) {
    if (tierById.has(note.id)) continue;
    const role = roleById.get(note.id) ?? "note";
    const deg = sectorDegree(note.id);
    if (role === "resource" || role === "inbox" || deg === 0) {
      tierById.set(note.id, 3);
    } else {
      tierById.set(note.id, 2);
    }
  }
  const edges = rawEdges.map(({ sourceId, targetId }) => ({
    sourceId,
    targetId,
    isCore: (tierById.get(sourceId) ?? 3) <= 1 && (tierById.get(targetId) ?? 3) <= 1
  }));
  const rng = createSeededRng((safeDomainId + 1) * 9973 + selectedNotes.length * 37);
  const angleById = /* @__PURE__ */ new Map();
  angleById.set(tier0Note.id, 0);
  const tier1Sorted = [...tier1Ids].sort((a, b) => {
    const ra = CORE_ROLE_RANK[roleById.get(a) ?? "note"];
    const rb = CORE_ROLE_RANK[roleById.get(b) ?? "note"];
    if (ra !== rb) return ra - rb;
    return a - b;
  });
  const nodes = [];
  const nodeById = /* @__PURE__ */ new Map();
  const makeNode = (note, tier, wx, wy, wz) => {
    const role = roleById.get(note.id) ?? "note";
    const inIds = inMap.get(note.id) ?? [];
    const outIds = outMap.get(note.id) ?? [];
    const isComet = role === "inbox" || inIds.length + outIds.length === 0;
    const node = {
      id: note.id,
      note,
      role,
      tier,
      wx,
      wy,
      wz,
      inIds,
      outIds,
      isComet
    };
    nodes.push(node);
    nodeById.set(note.id, node);
    return node;
  };
  makeNode(tier0Note, 0, 0, 0, 0);
  const noteById = new Map(selectedNotes.map((n) => [n.id, n]));
  tier1Sorted.forEach((id, idx) => {
    const note = noteById.get(id);
    if (!note) return;
    const role = roleById.get(id) ?? "note";
    const angle = -Math.PI * 0.5 + idx / Math.max(1, tier1Sorted.length) * Math.PI * 2;
    const radius = role === "project" ? 192 : 150 + idx % 2 * 26;
    angleById.set(id, angle);
    makeNode(note, 1, Math.cos(angle) * radius, (rng() - 0.5) * 18, Math.sin(angle) * radius);
  });
  const findConnectedAngle = (id, allowedMaxTier) => {
    const outIds = outMap.get(id) ?? [];
    for (const nb of outIds) {
      if ((tierById.get(nb) ?? 3) <= allowedMaxTier && angleById.has(nb) && nb !== tier0Note.id) {
        return angleById.get(nb) ?? null;
      }
    }
    const inIds = inMap.get(id) ?? [];
    for (const nb of inIds) {
      if ((tierById.get(nb) ?? 3) <= allowedMaxTier && angleById.has(nb) && nb !== tier0Note.id) {
        return angleById.get(nb) ?? null;
      }
    }
    return null;
  };
  let tier2Index = 0;
  for (const note of selectedNotes) {
    if (tierById.get(note.id) !== 2) continue;
    const hubAngle = findConnectedAngle(note.id, 1);
    const angle = hubAngle !== null ? hubAngle + (rng() - 0.5) * 0.54 : -Math.PI * 0.5 + tier2Index * GOLDEN_ANGLE;
    const radius = 245 + rng() * 100;
    angleById.set(note.id, angle);
    makeNode(note, 2, Math.cos(angle) * radius, (rng() - 0.5) * 28, Math.sin(angle) * radius);
    tier2Index += 1;
  }
  const tier3Resources = selectedNotes.filter(
    (n) => tierById.get(n.id) === 3 && roleById.get(n.id) === "resource"
  );
  const tier3Comets = selectedNotes.filter(
    (n) => tierById.get(n.id) === 3 && roleById.get(n.id) !== "resource"
  );
  tier3Resources.forEach((note, idx) => {
    const anchorAngle = findConnectedAngle(note.id, 2);
    const angle = anchorAngle !== null ? anchorAngle + (rng() - 0.5) * 0.58 : -Math.PI * 0.5 + idx * GOLDEN_ANGLE + 0.31;
    const radius = 355 + rng() * 55;
    angleById.set(note.id, angle);
    makeNode(note, 3, Math.cos(angle) * radius, (rng() - 0.5) * 30, Math.sin(angle) * radius);
  });
  tier3Comets.forEach((note, idx) => {
    const anchorAngle = findConnectedAngle(note.id, 2);
    const angle = anchorAngle !== null ? anchorAngle + (rng() - 0.5) * 0.38 : -Math.PI * 0.5 + idx / Math.max(1, tier3Comets.length) * Math.PI * 2 + 0.19;
    const radius = 420 + rng() * 25;
    angleById.set(note.id, angle);
    makeNode(note, 3, Math.cos(angle) * radius, (rng() - 0.5) * 26, Math.sin(angle) * radius);
  });
  const homeX = nodes.map((n) => n.wx);
  const homeZ = nodes.map((n) => n.wz);
  for (let pass = 0; pass < RELAXATION_PASSES; pass++) {
    for (const edge of edges) {
      const a = nodeById.get(edge.sourceId);
      const b = nodeById.get(edge.targetId);
      if (!a || !b) continue;
      const dx = b.wx - a.wx;
      const dz = b.wz - a.wz;
      const dist = Math.hypot(dx, dz) || 1;
      const touchesCenter = a.tier === 0 || b.tier === 0;
      const ideal = edge.isCore ? 182 : touchesCenter ? 245 : 115;
      const springK = edge.isCore || touchesCenter ? 0.012 : 0.02;
      const pull = (dist - ideal) / dist * springK;
      if (a.tier > 0) {
        a.wx += dx * pull;
        a.wz += dz * pull;
      }
      if (b.tier > 0) {
        b.wx -= dx * pull;
        b.wz -= dz * pull;
      }
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const minD = a.tier <= 1 && b.tier <= 1 ? 126 : a.tier <= 1 || b.tier <= 1 ? 72 : 54;
        let dx = b.wx - a.wx;
        let dz = b.wz - a.wz;
        let d2 = dx * dx + dz * dz;
        if (d2 >= minD * minD) continue;
        if (d2 <= 0.01) {
          const fallbackAngle = (i + j + 1) * GOLDEN_ANGLE;
          dx = Math.cos(fallbackAngle) * 0.2;
          dz = Math.sin(fallbackAngle) * 0.2;
          d2 = dx * dx + dz * dz;
        }
        const d = Math.sqrt(d2);
        const push = (minD - d) / d * 0.28;
        if (a.tier > 0) {
          a.wx -= dx * push;
          a.wz -= dz * push;
        }
        if (b.tier > 0) {
          b.wx += dx * push;
          b.wz += dz * push;
        }
      }
    }
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (n.tier === 0) {
        n.wx = 0;
        n.wz = 0;
        continue;
      }
      const anchorPull = n.tier === 1 ? 0.14 : 0.06;
      n.wx = n.wx * (1 - anchorPull) + homeX[i] * anchorPull;
      n.wz = n.wz * (1 - anchorPull) + homeZ[i] * anchorPull;
      const [rMin, rMax] = TIER_RADIAL_BOUNDS[n.tier];
      let rad = Math.hypot(n.wx, n.wz);
      if (rad < 0.01) {
        const homeRad = Math.hypot(homeX[i], homeZ[i]) || 1;
        n.wx = homeX[i] / homeRad * rMin;
        n.wz = homeZ[i] / homeRad * rMin;
        rad = rMin;
      }
      if (rad < rMin || rad > rMax) {
        const clamped = Math.max(rMin, Math.min(rMax, rad));
        const scale = clamped / rad;
        n.wx *= scale;
        n.wz *= scale;
      }
    }
  }
  const roleCounts = createEmptyRoleCounts();
  const cometIds = [];
  for (const node of nodes) {
    roleCounts[node.role] += 1;
    if (node.isComet) cometIds.push(node.id);
  }
  const coreNodes = nodes.filter((n) => n.tier <= 1).sort((a, b) => {
    if (a.tier !== b.tier) return a.tier - b.tier;
    const rDiff = CORE_ROLE_RANK[a.role] - CORE_ROLE_RANK[b.role];
    if (rDiff !== 0) return rDiff;
    const dDiff = b.inIds.length + b.outIds.length - (a.inIds.length + a.outIds.length);
    if (dDiff !== 0) return dDiff;
    return a.id - b.id;
  });
  return {
    domainId: dom.id,
    domainName: dom.name,
    domainColor: dom.color,
    vitalityPct,
    nodes,
    coreNodes,
    edges,
    roleCounts,
    cometIds
  };
}
var SECTOR_ROLE_ORDER, SECTOR_ROLE_COLORS, GOLDEN_ANGLE, MAX_CALLING_PROJECT_NOTES, MAX_TIER1_CORE_NODES, RELAXATION_PASSES, GENERIC_SECTOR_TITLES, TIER_RADIAL_BOUNDS, CORE_ROLE_RANK;
var init_sector_graph = __esm({
  "src/cosmos/sector-graph.ts"() {
    "use strict";
    init_types();
    SECTOR_ROLE_ORDER = [
      "moc",
      "wiki",
      "project",
      "note",
      "resource",
      "inbox"
    ];
    SECTOR_ROLE_COLORS = {
      moc: "#DFC088",
      wiki: "#6EC7CE",
      project: "#F2C97D",
      note: "#94A6BE",
      resource: "#779FC9",
      inbox: "#DFB26A"
    };
    GOLDEN_ANGLE = 2.399963229728653;
    MAX_CALLING_PROJECT_NOTES = 18;
    MAX_TIER1_CORE_NODES = 14;
    RELAXATION_PASSES = 28;
    GENERIC_SECTOR_TITLES = /^(readme|index|moc)$/i;
    TIER_RADIAL_BOUNDS = {
      1: [136, 224],
      2: [238, 356],
      3: [364, 444]
    };
    CORE_ROLE_RANK = {
      moc: 0,
      wiki: 1,
      project: 2,
      note: 3,
      resource: 4,
      inbox: 5
    };
  }
});

// src/cosmos/sector-voyage-engine.ts
function clamp4(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}
function drawRoundedRectPath2(ctx, x, y, w, h, radius) {
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    return;
  }
  const r = Math.min(radius, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function drawArrowHead(ctx, x1, y1, x2, y2, padEnd, size, color, alpha) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < padEnd + size + 4) return;
  const ux = dx / len;
  const uy = dy / len;
  const tipX = x2 - ux * padEnd;
  const tipY = y2 - uy * padEnd;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(tipX - ux * size - uy * size * 0.52, tipY - uy * size + ux * size * 0.52);
  ctx.lineTo(tipX - ux * size + uy * size * 0.52, tipY - uy * size - ux * size * 0.52);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
var DEFAULT_YAW, DEFAULT_PITCH, DEFAULT_ZOOM, IDLE_YAW_RATE, RING_TRACKS, OrrerySectorVoyageEngine;
var init_sector_voyage_engine = __esm({
  "src/cosmos/sector-voyage-engine.ts"() {
    "use strict";
    init_copy();
    init_sector_graph();
    init_transition();
    DEFAULT_YAW = 0.08;
    DEFAULT_PITCH = 1.08;
    DEFAULT_ZOOM = 0.88;
    IDLE_YAW_RATE = 25e-4;
    RING_TRACKS = [
      { r: 160, key: "sectorRingCore", dashed: false },
      { r: 320, key: "sectorRingNotes", dashed: false },
      { r: 432, key: "sectorRingOuter", dashed: true }
    ];
    OrrerySectorVoyageEngine = class {
      constructor(canvas, data, callbacks = {}, language = "en") {
        this.width = 1280;
        this.height = 800;
        this.dpr = 1;
        this.active = false;
        this.animationsEnabled = true;
        this.insetLeft = 0;
        this.insetRight = 0;
        this.targetInsetLeft = 0;
        this.targetInsetRight = 0;
        this.domainId = 0;
        this.roleFilter = null;
        this.labelMode = "core";
        this.revealProgress = 1;
        this.activeRevealZoomMul = 1;
        this.yaw = DEFAULT_YAW;
        this.pitch = DEFAULT_PITCH;
        this.zoom = DEFAULT_ZOOM;
        this.targetYaw = DEFAULT_YAW;
        this.targetPitch = DEFAULT_PITCH;
        this.targetZoom = DEFAULT_ZOOM;
        this.camOffsetX = 0;
        this.camOffsetY = 0;
        this.camOffsetZ = 0;
        this.targetOffsetX = 0;
        this.targetOffsetY = 0;
        this.targetOffsetZ = 0;
        this.simTime = 0;
        this.rafId = null;
        this.rafWin = null;
        this.boundWin = null;
        this.graph = null;
        this.nodeById = /* @__PURE__ */ new Map();
        this.edgeKeySet = /* @__PURE__ */ new Set();
        this.cometCursor = 0;
        this.selectedNodeId = null;
        this.canvasHoverId = null;
        this.sidebarHoverId = null;
        this.lastReportedHoverId = null;
        this.lastReportedHoverX = -9999;
        this.lastReportedHoverY = -9999;
        this.isDragging = false;
        this.dragMoved = false;
        this.downPointer = { x: 0, y: 0 };
        this.lastPointer = { x: 0, y: 0 };
        this.pointerX = -9999;
        this.pointerY = -9999;
        this.projectedNodes = [];
        this.resizeObserver = null;
        this.onPointerDown = (e) => {
          if (this.revealProgress < 0.999) return;
          this.isDragging = true;
          this.dragMoved = false;
          this.downPointer = { x: e.clientX, y: e.clientY };
          this.lastPointer = { x: e.clientX, y: e.clientY };
          this.setCursor("grabbing");
        };
        this.onPointerMove = (e) => {
          if (this.revealProgress < 0.999) return;
          const rect = this.canvas.getBoundingClientRect();
          const px = e.clientX - rect.left;
          const py = e.clientY - rect.top;
          this.pointerX = px;
          this.pointerY = py;
          if (this.isDragging) {
            const dx = e.clientX - this.lastPointer.x;
            const dy = e.clientY - this.lastPointer.y;
            if (Math.hypot(e.clientX - this.downPointer.x, e.clientY - this.downPointer.y) >= 5) {
              this.dragMoved = true;
            }
            this.targetYaw += dx * 5e-3;
            this.targetPitch = clamp4(this.targetPitch + dy * 45e-4, 0.25, 1.48);
            this.lastPointer = { x: e.clientX, y: e.clientY };
            this.reportHover(null, 0, 0);
            return;
          }
          const hit = this.hitTest(px, py);
          this.canvasHoverId = hit ? hit.id : null;
          this.setCursor(hit ? "pointer" : "grab");
          this.reportHover(hit, px, py);
        };
        this.onPointerUp = (e) => {
          if (!this.isDragging) return;
          const wasClick = !this.dragMoved && Math.hypot(e.clientX - this.downPointer.x, e.clientY - this.downPointer.y) < 5;
          this.isDragging = false;
          if (wasClick) {
            const rect = this.canvas.getBoundingClientRect();
            const px = e.clientX - rect.left;
            const py = e.clientY - rect.top;
            const hit = this.hitTest(px, py);
            const nextId = hit ? this.selectedNodeId === hit.id ? null : hit.id : null;
            this.selectNode(nextId);
            this.setCursor(hit ? "pointer" : "grab");
          } else {
            this.setCursor(this.canvasHoverId !== null ? "pointer" : "grab");
          }
        };
        this.onPointerCancel = () => {
          this.isDragging = false;
          this.dragMoved = false;
          this.setCursor("grab");
        };
        this.onPointerLeave = () => {
          this.clearCanvasHover();
          if (!this.isDragging) {
            this.setCursor("grab");
          }
        };
        this.onWheel = (e) => {
          if (this.revealProgress < 0.999) return;
          e.preventDefault();
          const factor = e.deltaY > 0 ? 0.92 : 1.09;
          this.targetZoom = clamp4(this.targetZoom * factor, 0.5, 2.4);
        };
        this.canvas = canvas;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          throw new Error("Could not initialize 2D context for OrrerySectorVoyageEngine");
        }
        this.ctx = ctx;
        this.data = data;
        this.callbacks = callbacks;
        this.language = language;
        this.bindEvents();
        this.resize();
      }
      getOwnerWindow() {
        return this.canvas.ownerDocument.defaultView;
      }
      cancelLoop() {
        if (this.rafId !== null) {
          this.rafWin?.cancelAnimationFrame(this.rafId);
          this.rafId = null;
          this.rafWin = null;
        }
      }
      setCursor(mode) {
        if (this.canvas.dataset.cursor === mode) return;
        this.canvas.dataset.cursor = mode;
        this.canvas.style.cursor = mode;
      }
      setLanguage(language) {
        this.language = language;
        if (this.active) {
          this.render();
        }
      }
      setData(next) {
        this.data = next;
        this.selectedNodeId = null;
        this.canvasHoverId = null;
        this.sidebarHoverId = null;
        this.cometCursor = 0;
        if (this.active && this.data.domains.length > 0) {
          this.enterDomain(Math.min(this.domainId, this.data.domains.length - 1));
        } else {
          this.graph = null;
          this.nodeById.clear();
          this.edgeKeySet.clear();
        }
      }
      setActive(active) {
        this.active = active;
        if (!active) {
          this.clearCanvasHover();
          this.cancelLoop();
          return;
        }
        this.resize();
        if (this.rafId === null) {
          this.start();
        }
      }
      setAnimationsEnabled(enabled) {
        this.animationsEnabled = enabled;
      }
      setViewportInsets(left, right) {
        this.targetInsetLeft = Math.max(0, left);
        this.targetInsetRight = Math.max(0, right);
        if (this.simTime < 0.05) {
          this.insetLeft = this.targetInsetLeft;
          this.insetRight = this.targetInsetRight;
        }
      }
      enterDomain(domainId) {
        if (this.data.domains.length === 0) return;
        this.domainId = clamp4(domainId, 0, this.data.domains.length - 1);
        this.selectedNodeId = null;
        this.sidebarHoverId = null;
        this.clearCanvasHover();
        this.cometCursor = 0;
        this.rebuildGraph();
        this.resetCamera();
        this.yaw = DEFAULT_YAW;
        this.pitch = DEFAULT_PITCH;
        this.zoom = DEFAULT_ZOOM;
        this.camOffsetX = 0;
        this.camOffsetY = 0;
        this.camOffsetZ = 0;
        this.callbacks.onSelectNode?.(null);
      }
      setRevealProgress(progress) {
        this.revealProgress = clamp4(progress, 0, 1);
      }
      setRoleFilter(role) {
        this.roleFilter = role;
      }
      setLabelMode(mode) {
        this.labelMode = mode;
      }
      setHoveredNode(noteId) {
        this.sidebarHoverId = noteId !== null && this.nodeById.has(noteId) ? noteId : null;
      }
      selectNode(noteId) {
        if (noteId === null) {
          this.selectedNodeId = null;
          this.callbacks.onSelectNode?.(null);
          return;
        }
        const node = this.nodeById.get(noteId) ?? null;
        this.selectedNodeId = node ? node.id : null;
        this.callbacks.onSelectNode?.(node);
      }
      focusComet() {
        if (!this.graph || this.graph.cometIds.length === 0) return null;
        const cometId = this.graph.cometIds[this.cometCursor % this.graph.cometIds.length];
        this.cometCursor += 1;
        const node = this.nodeById.get(cometId) ?? null;
        if (!node) return null;
        this.selectedNodeId = node.id;
        this.targetOffsetX = -node.wx * 0.42;
        this.targetOffsetY = -node.wy * 0.42;
        this.targetOffsetZ = -node.wz * 0.42;
        this.targetZoom = 1.15;
        this.callbacks.onSelectNode?.(node);
        return node;
      }
      focusNextComet() {
        return this.focusComet();
      }
      resetCamera() {
        this.targetYaw = DEFAULT_YAW;
        this.targetPitch = DEFAULT_PITCH;
        this.targetZoom = DEFAULT_ZOOM;
        this.targetOffsetX = 0;
        this.targetOffsetY = 0;
        this.targetOffsetZ = 0;
      }
      resize() {
        const rect = this.canvas.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) return;
        const win = this.getOwnerWindow();
        this.dpr = Math.min(win?.devicePixelRatio || 1, 2);
        this.width = rect.width;
        this.height = rect.height;
        this.canvas.width = Math.floor(this.width * this.dpr);
        this.canvas.height = Math.floor(this.height * this.dpr);
      }
      start() {
        if (this.rafId !== null) return;
        const win = this.getOwnerWindow();
        if (!win) return;
        this.rafWin = win;
        let lastTs = win.performance.now();
        const tick = (now) => {
          if (!this.active) {
            this.rafId = null;
            this.rafWin = null;
            return;
          }
          const dt = Math.min(0.05, Math.max(1e-3, (now - lastTs) / 1e3));
          lastTs = now;
          this.simTime += dt;
          if (this.animationsEnabled && !this.isDragging && this.selectedNodeId === null) {
            this.targetYaw += dt * IDLE_YAW_RATE;
          }
          const lerp = Math.min(1, dt * 7);
          this.yaw += (this.targetYaw - this.yaw) * lerp;
          this.pitch += (this.targetPitch - this.pitch) * lerp;
          this.zoom += (this.targetZoom - this.zoom) * lerp;
          this.camOffsetX += (this.targetOffsetX - this.camOffsetX) * lerp;
          this.camOffsetY += (this.targetOffsetY - this.camOffsetY) * lerp;
          this.camOffsetZ += (this.targetOffsetZ - this.camOffsetZ) * lerp;
          this.insetLeft += (this.targetInsetLeft - this.insetLeft) * lerp;
          this.insetRight += (this.targetInsetRight - this.insetRight) * lerp;
          this.render();
          this.rafId = win.requestAnimationFrame(tick);
        };
        this.rafId = win.requestAnimationFrame(tick);
      }
      dispose() {
        this.active = false;
        this.cancelLoop();
        this.isDragging = false;
        this.dragMoved = false;
        this.clearCanvasHover();
        this.canvas.removeEventListener("pointerdown", this.onPointerDown);
        this.canvas.removeEventListener("pointermove", this.onPointerMove);
        this.canvas.removeEventListener("pointerleave", this.onPointerLeave);
        this.canvas.removeEventListener("pointercancel", this.onPointerCancel);
        this.boundWin?.removeEventListener("pointerup", this.onPointerUp);
        this.boundWin = null;
        this.canvas.removeEventListener("wheel", this.onWheel);
        this.resizeObserver?.disconnect();
        this.resizeObserver = null;
        delete this.canvas.dataset.cursor;
        this.canvas.style.cursor = "";
      }
      destroy() {
        this.dispose();
      }
      rebuildGraph() {
        const built = buildSectorGraph(this.data, this.domainId);
        this.graph = built;
        this.nodeById.clear();
        for (const node of built.nodes) {
          this.nodeById.set(node.id, node);
        }
        this.edgeKeySet.clear();
        for (const edge of built.edges) {
          this.edgeKeySet.add(`${edge.sourceId}->${edge.targetId}`);
        }
        this.callbacks.onSectorBuilt?.(built);
      }
      clearCanvasHover() {
        this.pointerX = -9999;
        this.pointerY = -9999;
        this.canvasHoverId = null;
        if (this.lastReportedHoverId !== null) {
          this.lastReportedHoverId = null;
          this.lastReportedHoverX = -9999;
          this.lastReportedHoverY = -9999;
          this.callbacks.onHoverNode?.(null, 0, 0);
        }
      }
      reportHover(node, px, py) {
        const nextId = node ? node.id : null;
        if (nextId === this.lastReportedHoverId && (nextId === null || Math.abs(px - this.lastReportedHoverX) < 1 && Math.abs(py - this.lastReportedHoverY) < 1)) {
          return;
        }
        this.lastReportedHoverId = nextId;
        this.lastReportedHoverX = px;
        this.lastReportedHoverY = py;
        this.callbacks.onHoverNode?.(node, px, py);
      }
      hitTest(px, py) {
        let bestDist = 18;
        let hit = null;
        for (let i = this.projectedNodes.length - 1; i >= 0; i--) {
          const item = this.projectedNodes[i];
          const dist = Math.hypot(item.sx - px, item.sy - py);
          const threshold = Math.max(bestDist, item.r + 7);
          if (dist < threshold) {
            bestDist = dist;
            hit = item.node;
          }
        }
        return hit;
      }
      project(wx, wy, wz, cosY, sinY, cosP, sinP, cx, cy) {
        const x0 = wx + this.camOffsetX;
        const y0 = wy + this.camOffsetY;
        const z0 = wz + this.camOffsetZ;
        const rx = x0 * cosY - z0 * sinY;
        const rz0 = x0 * sinY + z0 * cosY;
        const ry = y0 * cosP - rz0 * sinP;
        const rz = y0 * sinP + rz0 * cosP;
        const fov = 1150;
        const depth = fov + rz;
        if (depth < 80) return null;
        const scale = fov / depth * (this.zoom * this.activeRevealZoomMul);
        return {
          sx: cx + rx * scale,
          sy: cy + ry * scale,
          scale,
          depth: rz
        };
      }
      bindEvents() {
        this.canvas.addEventListener("pointerdown", this.onPointerDown);
        this.canvas.addEventListener("pointermove", this.onPointerMove);
        this.canvas.addEventListener("pointerleave", this.onPointerLeave);
        this.canvas.addEventListener("pointercancel", this.onPointerCancel);
        const win = this.getOwnerWindow();
        this.boundWin = win;
        win?.addEventListener("pointerup", this.onPointerUp);
        this.canvas.addEventListener("wheel", this.onWheel, { passive: false });
        if (typeof ResizeObserver !== "undefined") {
          this.resizeObserver = new ResizeObserver(() => this.resize());
          this.resizeObserver.observe(this.canvas);
        }
      }
      drawNodeGlyph(ctx, node, sx, sy, r, alpha, isNeighbor) {
        const color = SECTOR_ROLE_COLORS[node.role];
        ctx.save();
        ctx.globalAlpha = alpha;
        if (node.role === "moc") {
          const halo = ctx.createRadialGradient(sx, sy, 1, sx, sy, r * 2.8);
          halo.addColorStop(0, "rgba(255, 245, 214, 0.38)");
          halo.addColorStop(0.5, "rgba(223, 192, 136, 0.12)");
          halo.addColorStop(1, "rgba(223, 192, 136, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(sx, sy, r * 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(223, 192, 136, 0.78)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(sx, sy, r * 1.45, 0, Math.PI * 2);
          ctx.stroke();
          const tickPhase = this.animationsEnabled ? this.simTime * 0.08 : 0;
          for (let q = 0; q < 4; q++) {
            const a = q * Math.PI * 0.5 + tickPhase;
            ctx.beginPath();
            ctx.moveTo(sx + Math.cos(a) * (r * 1.3), sy + Math.sin(a) * (r * 1.3));
            ctx.lineTo(sx + Math.cos(a) * (r * 1.85), sy + Math.sin(a) * (r * 1.85));
            ctx.stroke();
          }
          ctx.fillStyle = "#FFF9EA";
          ctx.beginPath();
          ctx.arc(sx, sy, r * 0.68, 0, Math.PI * 2);
          ctx.fill();
        } else if (node.role === "wiki") {
          ctx.fillStyle = "rgba(110, 199, 206, 0.16)";
          ctx.beginPath();
          ctx.arc(sx, sy, r * 1.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#E8FCFF";
          ctx.beginPath();
          ctx.arc(sx, sy, r * 0.44, 0, Math.PI * 2);
          ctx.fill();
        } else if (node.role === "project") {
          ctx.fillStyle = "rgba(242, 201, 125, 0.22)";
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(sx, sy - r * 1.28);
          ctx.lineTo(sx + r * 1.28, sy);
          ctx.lineTo(sx, sy + r * 1.28);
          ctx.lineTo(sx - r * 1.28, sy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#FFF6DE";
          ctx.beginPath();
          ctx.arc(sx, sy, r * 0.38, 0, Math.PI * 2);
          ctx.fill();
        } else if (node.role === "resource") {
          ctx.strokeStyle = color;
          ctx.fillStyle = "rgba(119, 159, 201, 0.2)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(sx, sy - r * 1.1);
          ctx.lineTo(sx + r * 1.1, sy);
          ctx.lineTo(sx, sy + r * 1.1);
          ctx.lineTo(sx - r * 1.1, sy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (node.role === "inbox") {
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.setLineDash([2.2, 2.2]);
          ctx.beginPath();
          ctx.arc(sx, sy, r * 1.25, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(sx, sy, r * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = isNeighbor ? "#E2ECF8" : color;
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      render() {
        const ctx = this.ctx;
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        ctx.clearRect(0, 0, this.width, this.height);
        const graph = this.graph;
        if (!graph) return;
        const revealing = this.revealProgress < 0.999;
        const revealPose = revealing ? computeSectorRevealPose(this.revealProgress) : null;
        if (revealPose && revealPose.alpha <= 4e-3) {
          this.projectedNodes = [];
          this.activeRevealZoomMul = 1;
          return;
        }
        const revealAlpha = revealPose ? revealPose.alpha : 1;
        const effYaw = this.yaw + (revealPose?.yawOffset ?? 0);
        const effPitch = clamp4(this.pitch + (revealPose?.pitchOffset ?? 0), 0.25, 1.48);
        this.activeRevealZoomMul = revealPose?.zoomMul ?? 1;
        try {
          const copy = COSMOS_COPY[this.language];
          const cx = this.insetLeft + Math.max(120, this.width - this.insetLeft - this.insetRight) * 0.5;
          const cy = this.height * 0.5;
          const cosY = Math.cos(effYaw);
          const sinY = Math.sin(effYaw);
          const cosP = Math.cos(effPitch);
          const sinP = Math.sin(effPitch);
          const ringProg = revealPose ? revealPose.ringProgress : 1;
          const trackLabelAlpha = revealPose ? revealPose.labelAlpha : 1;
          if (!revealPose || ringProg > 5e-3) {
            const maxSeg = revealPose ? Math.max(2, Math.floor(90 * ringProg)) : 90;
            ctx.save();
            ctx.globalAlpha = revealAlpha;
            for (const track of RING_TRACKS) {
              const trackR = revealPose ? track.r * (0.86 + 0.14 * ringProg) : track.r;
              ctx.strokeStyle = "rgba(223, 192, 136, 0.11)";
              ctx.lineWidth = 0.8;
              ctx.setLineDash(track.dashed ? [4, 5] : []);
              ctx.beginPath();
              let started = false;
              for (let s = 0; s <= maxSeg; s++) {
                const a = -Math.PI * 0.5 + s / 90 * Math.PI * 2;
                const pt = this.project(
                  Math.cos(a) * trackR,
                  0,
                  Math.sin(a) * trackR,
                  cosY,
                  sinY,
                  cosP,
                  sinP,
                  cx,
                  cy
                );
                if (!pt) {
                  started = false;
                  continue;
                }
                if (!started) {
                  ctx.moveTo(pt.sx, pt.sy);
                  started = true;
                } else {
                  ctx.lineTo(pt.sx, pt.sy);
                }
              }
              ctx.stroke();
              ctx.setLineDash([]);
              if (track.r === 432) {
                for (let tick = 0; tick < 48; tick++) {
                  if (revealPose && tick / 48 > ringProg) break;
                  const a = -Math.PI * 0.5 + tick / 48 * Math.PI * 2;
                  const len = tick % 4 === 0 ? 7 : 3;
                  const p1 = this.project(
                    Math.cos(a) * trackR,
                    0,
                    Math.sin(a) * trackR,
                    cosY,
                    sinY,
                    cosP,
                    sinP,
                    cx,
                    cy
                  );
                  const p2 = this.project(
                    Math.cos(a) * (trackR + len),
                    0,
                    Math.sin(a) * (trackR + len),
                    cosY,
                    sinY,
                    cosP,
                    sinP,
                    cx,
                    cy
                  );
                  if (p1 && p2) {
                    ctx.strokeStyle = `rgba(223, 192, 136, ${tick % 4 === 0 ? 0.24 : 0.1})`;
                    ctx.beginPath();
                    ctx.moveTo(p1.sx, p1.sy);
                    ctx.lineTo(p2.sx, p2.sy);
                    ctx.stroke();
                  }
                }
              }
              if (trackLabelAlpha > 0.02) {
                const captionPt = this.project(0, 0, trackR, cosY, sinY, cosP, sinP, cx, cy);
                if (captionPt) {
                  ctx.font = '500 10px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif';
                  ctx.fillStyle = `rgba(155, 165, 185, ${0.36 * trackLabelAlpha})`;
                  ctx.textAlign = "center";
                  ctx.textBaseline = "alphabetic";
                  ctx.fillText(copy[track.key], captionPt.sx, captionPt.sy + 12);
                }
              }
            }
            ctx.restore();
          }
          const projected = [];
          const projById = /* @__PURE__ */ new Map();
          for (const node of graph.nodes) {
            const nodeRev = !revealPose ? 1 : node.tier <= 1 ? revealPose.coreNodeProgress : revealPose.outerNodeProgress;
            const radScale = !revealPose || node.tier === 0 ? 1 : 0.74 + 0.26 * nodeRev;
            const pt = this.project(
              node.wx * radScale,
              node.wy,
              node.wz * radScale,
              cosY,
              sinY,
              cosP,
              sinP,
              cx,
              cy
            );
            if (!pt) continue;
            const deg = node.inIds.length + node.outIds.length;
            const baseR = node.role === "moc" ? 9.5 : node.role === "wiki" ? 6.2 : node.role === "project" ? 6.4 : node.role === "resource" ? 3.8 : node.role === "inbox" ? 3.6 : clamp4(2.8 + Math.log1p(deg) * 1.15, 2.8, 4.9);
            const r = clamp4(baseR * clamp4(pt.scale, 0.65, 1.55), 2.3, 16);
            const entry = {
              node,
              sx: pt.sx,
              sy: pt.sy,
              r,
              depth: pt.depth,
              reveal: nodeRev
            };
            projected.push(entry);
            projById.set(node.id, entry);
          }
          projected.sort((a, b) => b.depth - a.depth);
          this.projectedNodes = revealing ? [] : projected;
          const activeHoverId = this.sidebarHoverId !== null ? this.sidebarHoverId : this.canvasHoverId;
          const focusId = activeHoverId !== null ? activeHoverId : this.selectedNodeId;
          const focusNode = focusId !== null ? this.nodeById.get(focusId) ?? null : null;
          const inSet = focusNode ? new Set(focusNode.inIds) : null;
          const outSet = focusNode ? new Set(focusNode.outIds) : null;
          if (!revealPose || revealPose.edgeProgress > 0.01) {
            ctx.save();
            for (const edge of graph.edges) {
              const a = projById.get(edge.sourceId);
              const b = projById.get(edge.targetId);
              if (!a || !b) continue;
              const isOut = focusId !== null && edge.sourceId === focusId;
              const isIn = focusId !== null && edge.targetId === focusId;
              const isActiveEdge = isOut || isIn;
              const focusDimmed = focusId !== null && !isActiveEdge;
              const roleDimmed = this.roleFilter !== null && a.node.role !== this.roleFilter && b.node.role !== this.roleFilter;
              if (revealPose) {
                const ep = edge.isCore ? revealPose.edgeProgress : clamp4((revealPose.edgeProgress - 0.22) / 0.78, 0, 1);
                if (ep <= 0.01) continue;
                const inner = a.node.tier <= b.node.tier ? a : b;
                const outer = inner === a ? b : a;
                const ex = inner.sx + (outer.sx - inner.sx) * ep;
                const ey = inner.sy + (outer.sy - inner.sy) * ep;
                if (isActiveEdge) {
                  const edgeColor = isOut ? "#DFC088" : "#6EC7CE";
                  ctx.strokeStyle = edgeColor;
                  ctx.globalAlpha = 0.88 * revealAlpha;
                  ctx.lineWidth = edge.isCore ? 1.85 : 1.3;
                  ctx.beginPath();
                  ctx.moveTo(inner.sx, inner.sy);
                  ctx.lineTo(ex, ey);
                  ctx.stroke();
                } else if (edge.isCore) {
                  const grad = ctx.createLinearGradient(inner.sx, inner.sy, outer.sx, outer.sy);
                  grad.addColorStop(0, SECTOR_ROLE_COLORS[inner.node.role]);
                  grad.addColorStop(1, SECTOR_ROLE_COLORS[outer.node.role]);
                  ctx.strokeStyle = grad;
                  ctx.globalAlpha = (focusDimmed ? 0.025 : roleDimmed ? 0.04 : 0.34) * revealAlpha;
                  ctx.lineWidth = 1.25;
                  ctx.beginPath();
                  ctx.moveTo(inner.sx, inner.sy);
                  ctx.lineTo(ex, ey);
                  ctx.stroke();
                } else {
                  ctx.strokeStyle = "#94A6BE";
                  ctx.globalAlpha = (focusDimmed || roleDimmed ? 0.025 : 0.13) * revealAlpha;
                  ctx.lineWidth = 0.65;
                  ctx.beginPath();
                  ctx.moveTo(inner.sx, inner.sy);
                  ctx.lineTo(ex, ey);
                  ctx.stroke();
                }
                continue;
              }
              if (isActiveEdge) {
                const edgeColor = isOut ? "#DFC088" : "#6EC7CE";
                const hasReverse = this.edgeKeySet.has(`${edge.targetId}->${edge.sourceId}`);
                ctx.strokeStyle = edgeColor;
                ctx.globalAlpha = 0.88;
                ctx.lineWidth = edge.isCore ? 1.85 : 1.3;
                ctx.beginPath();
                if (hasReverse) {
                  const dx = b.sx - a.sx;
                  const dy = b.sy - a.sy;
                  const len = Math.hypot(dx, dy) || 1;
                  const nx = -dy / len * 10;
                  const ny = dx / len * 10;
                  const mx = (a.sx + b.sx) * 0.5 + nx;
                  const my = (a.sy + b.sy) * 0.5 + ny;
                  ctx.moveTo(a.sx, a.sy);
                  ctx.quadraticCurveTo(mx, my, b.sx, b.sy);
                  ctx.stroke();
                  drawArrowHead(ctx, mx, my, b.sx, b.sy, b.r + 4, 6.2, edgeColor, 0.92);
                } else {
                  ctx.moveTo(a.sx, a.sy);
                  ctx.lineTo(b.sx, b.sy);
                  ctx.stroke();
                  drawArrowHead(ctx, a.sx, a.sy, b.sx, b.sy, b.r + 4, 6.2, edgeColor, 0.92);
                }
              } else if (edge.isCore) {
                const grad = ctx.createLinearGradient(a.sx, a.sy, b.sx, b.sy);
                grad.addColorStop(0, SECTOR_ROLE_COLORS[a.node.role]);
                grad.addColorStop(1, SECTOR_ROLE_COLORS[b.node.role]);
                ctx.strokeStyle = grad;
                ctx.globalAlpha = focusDimmed ? 0.025 : roleDimmed ? 0.04 : 0.34;
                ctx.lineWidth = 1.25;
                ctx.beginPath();
                ctx.moveTo(a.sx, a.sy);
                ctx.lineTo(b.sx, b.sy);
                ctx.stroke();
              } else {
                ctx.strokeStyle = "#94A6BE";
                ctx.globalAlpha = focusDimmed || roleDimmed ? 0.025 : 0.13;
                ctx.lineWidth = 0.65;
                ctx.beginPath();
                ctx.moveTo(a.sx, a.sy);
                ctx.lineTo(b.sx, b.sy);
                ctx.stroke();
              }
            }
            ctx.restore();
          }
          for (const item of projected) {
            if (item.reveal <= 0.02) continue;
            const { node, sx, sy, r } = item;
            const isFocus = focusId === node.id;
            const isNeighbor = focusId !== null && Boolean(inSet?.has(node.id) || outSet?.has(node.id));
            const matchesRole = this.roleFilter === null || node.role === this.roleFilter;
            const dimmed = focusId !== null && !isFocus && !isNeighbor || !matchesRole;
            const baseAlpha = dimmed ? 0.14 : isFocus ? 1 : isNeighbor ? 0.96 : node.role === "note" ? 0.72 : 0.92;
            const alpha = baseAlpha * revealAlpha * item.reveal;
            this.drawNodeGlyph(ctx, node, sx, sy, r, alpha, isNeighbor);
            if (isFocus) {
              ctx.save();
              ctx.globalAlpha = revealAlpha * item.reveal;
              ctx.strokeStyle = "#22D3EE";
              ctx.lineWidth = 1.35;
              ctx.beginPath();
              ctx.arc(sx, sy, r + 5.5, 0, Math.PI * 2);
              ctx.stroke();
              ctx.restore();
            }
          }
          if (!revealPose || revealPose.labelAlpha > 0.02) {
            const leftSafeX = Math.max(24, this.insetLeft + 16);
            const rightSafeX = this.width - Math.max(24, this.insetRight + 16);
            const topSafeY = 68;
            const bottomSafeY = this.height - 76;
            const candidates = [];
            for (const item of projected) {
              if (item.reveal <= 0.02) continue;
              const { node, sx, sy } = item;
              const isFocus = focusId === node.id;
              const isNeighbor = focusId !== null && Boolean(inSet?.has(node.id) || outSet?.has(node.id));
              const matchesRole = this.roleFilter === null || node.role === this.roleFilter;
              const isCore = node.tier <= 1;
              const showLabel = isFocus || isNeighbor || isCore || this.labelMode === "all" || this.zoom >= 1.48 || this.roleFilter !== null && node.role === this.roleFilter;
              if (!showLabel) continue;
              if (sx < leftSafeX || sx > rightSafeX || sy < topSafeY || sy > bottomSafeY) {
                continue;
              }
              const dimmed = focusId !== null && !isFocus && !isNeighbor || !matchesRole;
              const priority = isFocus ? 0 : isNeighbor ? 1 : isCore ? 2 : 3;
              candidates.push({
                item,
                priority,
                degree: node.inIds.length + node.outIds.length,
                isFocus,
                isNeighbor,
                isCore,
                dimmed
              });
            }
            candidates.sort((a, b) => {
              if (a.priority !== b.priority) return a.priority - b.priority;
              if (a.item.node.tier !== b.item.node.tier) return a.item.node.tier - b.item.node.tier;
              return b.degree - a.degree;
            });
            const placedBoxes = [];
            const overlapsPlaced = (bx, by, bw, bh) => {
              const pad = 4;
              const x1 = bx - pad;
              const y1 = by - pad;
              const x2 = bx + bw + pad;
              const y2 = by + bh + pad;
              for (const box of placedBoxes) {
                if (x1 < box.x2 && x2 > box.x1 && y1 < box.y2 && y2 > box.y1) return true;
              }
              return false;
            };
            const planned = [];
            for (const cand of candidates) {
              const { item, isFocus, isNeighbor, isCore, dimmed } = cand;
              const { node, sx, sy, r } = item;
              const title = formatSectorNodeTitle(node.note);
              const text = title.length > 18 ? `${title.slice(0, 17)}…` : title;
              const roleColor = SECTOR_ROLE_COLORS[node.role];
              ctx.font = isCore || isFocus ? '500 11.5px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif' : '400 10.5px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif';
              const tw = ctx.measureText(text).width;
              const tag = isCore ? copy.sectorRoles[node.role].short : "";
              let tagW = 0;
              if (tag) {
                ctx.font = '600 9.5px "Geist Mono", ui-monospace, monospace';
                tagW = ctx.measureText(tag).width + 10;
              }
              const padX = isCore ? 7 : 5;
              const bw = tw + tagW + padX * 2 + (tag ? 4 : 0);
              const bh = isCore ? 20 : 17;
              const maxBx = Math.max(leftSafeX + 4, rightSafeX - bw - 4);
              const bx = clamp4(sx - bw * 0.5, leftSafeX + 4, maxBx);
              const gap = node.role === "moc" ? 10 : 7;
              const slotBelow = sy + r + gap;
              const slotAbove = sy - r - bh - gap;
              const slots = isCore || isNeighbor ? [slotBelow, slotAbove, slotBelow + bh + 4, slotAbove - bh - 4] : [slotBelow, slotAbove];
              let chosenY = null;
              for (const candidateY of slots) {
                if (candidateY < topSafeY - 6 || candidateY + bh > bottomSafeY + 6) continue;
                if (!overlapsPlaced(bx, candidateY, bw, bh)) {
                  chosenY = candidateY;
                  break;
                }
              }
              if (chosenY === null) {
                if (!isFocus) continue;
                chosenY = slotBelow;
              }
              placedBoxes.push({ x1: bx, y1: chosenY, x2: bx + bw, y2: chosenY + bh });
              planned.push({
                item,
                bx,
                by: chosenY,
                bw,
                bh,
                padX,
                tag,
                tagW,
                text,
                isFocus,
                isNeighbor,
                isCore,
                dimmed,
                roleColor
              });
            }
            const labelFade = revealPose ? revealAlpha * revealPose.labelAlpha : 1;
            const labelLift = revealPose ? revealPose.labelLiftPx : 0;
            ctx.save();
            for (let i = planned.length - 1; i >= 0; i--) {
              const label = planned[i];
              const { bx, by, bw, bh, padX, tag, tagW, text, isFocus, isNeighbor, isCore, dimmed, roleColor } = label;
              const drawY = by + labelLift;
              ctx.globalAlpha = (dimmed ? 0.14 : isFocus ? 1 : isCore || isNeighbor ? 0.95 : 0.78) * labelFade;
              ctx.fillStyle = isFocus ? "rgba(13, 25, 36, 0.94)" : "rgba(7, 10, 18, 0.82)";
              drawRoundedRectPath2(ctx, bx, drawY, bw, bh, 4);
              ctx.fill();
              if (isCore || isFocus) {
                ctx.strokeStyle = isFocus ? "rgba(110, 199, 206, 0.72)" : `${roleColor}44`;
                ctx.lineWidth = 0.75;
                ctx.stroke();
              }
              let tx = bx + padX;
              if (tag) {
                ctx.fillStyle = `${roleColor}22`;
                drawRoundedRectPath2(ctx, tx, drawY + 3, tagW - 2, bh - 6, 3);
                ctx.fill();
                ctx.fillStyle = roleColor;
                ctx.font = '600 9.5px "Geist Mono", ui-monospace, monospace';
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(tag, tx + (tagW - 2) * 0.5, drawY + bh * 0.5 + 0.5);
                tx += tagW + 3;
              }
              ctx.font = isCore || isFocus ? '500 11.5px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif' : '400 10.5px "Geist Sans", "PingFang SC", "Microsoft YaHei UI", sans-serif';
              ctx.fillStyle = isFocus ? "#FFFFFF" : isCore ? "#F1F5FA" : "#CBD5E1";
              ctx.textAlign = "left";
              ctx.textBaseline = "middle";
              ctx.fillText(text, tx, drawY + bh * 0.5 + 0.5);
            }
            ctx.restore();
          }
          if (!revealing && !this.isDragging && this.pointerX >= 0 && this.pointerY >= 0) {
            const hit = this.hitTest(this.pointerX, this.pointerY);
            this.canvasHoverId = hit ? hit.id : null;
            this.setCursor(hit ? "pointer" : "grab");
            this.reportHover(hit, this.pointerX, this.pointerY);
          }
        } finally {
          this.activeRevealZoomMul = 1;
        }
      }
    };
  }
});

// src/cosmos/vault-adapter.ts
function buildParaRings(language, ringCounts = [1, 1, 1, 1, 1], orbitSettings) {
  const normalized = orbitSettings ? normalizeCosmosOrbitSettings(orbitSettings) : null;
  const visibleFlags = normalized ? getVisibleRingFlags(normalized) : [true, true, true, true, true];
  const defaultNames = COSMOS_COPY[language].paraRingNames;
  const bands = computeOrbitalRingBands(ringCounts, 64, 550, visibleFlags);
  return bands.map((band, id) => {
    const ringKey = COSMOS_RING_ORDER[id];
    const label = normalized ? getRingDisplayLabel(normalized, ringKey, defaultNames[id]) : defaultNames[id];
    return {
      id,
      ringKey,
      code: PARA_RING_CODES[id],
      label,
      rIn: band.rIn,
      rOut: band.rOut,
      r: band.r,
      color: PARA_RING_COLORS[id],
      visible: visibleFlags[id],
      isBuffer: id === 3
    };
  });
}
function normalizePosix(value) {
  return value.replace(/\\/g, "/").trim().replace(/^\.\/+/, "").replace(/^\/+/, "");
}
function normalizeFolderKey(raw) {
  return raw.replace(/^[0-9]+[-._\s]+/, "").trim().toLowerCase();
}
function classifyExplicitSlot(slot, isMoc) {
  switch (slot) {
    case "project":
      return { paraRing: 0, targetPara: 0, kind: isMoc ? 3 : 0, missingDomain: false, matchedSlot: "project" };
    case "area":
      return { paraRing: 1, targetPara: 1, kind: isMoc ? 3 : 0, missingDomain: false, matchedSlot: "area" };
    case "wiki":
      return { paraRing: 1, targetPara: 1, kind: isMoc ? 3 : 1, missingDomain: false, matchedSlot: "wiki" };
    case "resource":
      return { paraRing: 2, targetPara: 2, kind: isMoc ? 3 : 2, missingDomain: false, matchedSlot: "resource" };
    case "inbox":
      return { paraRing: 3, targetPara: 1, kind: 0, missingDomain: true, matchedSlot: "inbox" };
    case "archive":
      return { paraRing: 4, targetPara: 4, kind: isMoc ? 3 : 0, missingDomain: false, matchedSlot: "archive" };
  }
}
function classifyNoteOrbit(relPath, title, explicitRules, autoDetectFallback) {
  const lower = relPath.toLowerCase();
  const baseLower = title.replace(/\.md$/i, "").toLowerCase().trim();
  const isMoc = /^(moc|index|readme|home|contents|00[-_ ]|总览|目录)/i.test(baseLower) || lower.endsWith("/moc.md");
  const rule = matchExplicitFolderRule(relPath, explicitRules);
  if (rule) {
    return {
      ...classifyExplicitSlot(rule.slot, isMoc),
      matchedRule: rule
    };
  }
  const parts = relPath.split("/").filter(Boolean);
  const dirs = parts.slice(0, -1);
  if (autoDetectFallback) {
    const dirLower = dirs.join("/").toLowerCase();
    if (dirLower) {
      if (HEURISTIC_ARCHIVE_RE.test(dirLower)) {
        return {
          paraRing: 4,
          targetPara: 4,
          kind: isMoc ? 3 : 0,
          missingDomain: false,
          matchedSlot: "archive",
          matchedRule: null
        };
      }
      if (HEURISTIC_INBOX_RE.test(dirLower)) {
        return {
          paraRing: 3,
          targetPara: 1,
          kind: 0,
          missingDomain: true,
          matchedSlot: "inbox",
          matchedRule: null
        };
      }
      if (HEURISTIC_PROJECT_RE.test(dirLower)) {
        return {
          paraRing: 0,
          targetPara: 0,
          kind: isMoc ? 3 : 0,
          missingDomain: false,
          matchedSlot: "project",
          matchedRule: null
        };
      }
      if (HEURISTIC_AREA_RE.test(dirLower)) {
        return {
          paraRing: 1,
          targetPara: 1,
          kind: isMoc ? 3 : 0,
          missingDomain: false,
          matchedSlot: "area",
          matchedRule: null
        };
      }
      if (HEURISTIC_RESOURCE_RE.test(dirLower)) {
        const isWikiSub = HEURISTIC_RESOURCE_WIKI_RE.test(dirLower);
        return {
          paraRing: isWikiSub ? 1 : 2,
          targetPara: isWikiSub ? 1 : 2,
          kind: isMoc ? 3 : isWikiSub ? 1 : 2,
          missingDomain: false,
          matchedSlot: isWikiSub ? "wiki" : "resource",
          matchedRule: null
        };
      }
      if (HEURISTIC_WIKI_RE.test(dirLower)) {
        return {
          paraRing: 1,
          targetPara: 1,
          kind: isMoc ? 3 : 1,
          missingDomain: false,
          matchedSlot: "wiki",
          matchedRule: null
        };
      }
    }
  }
  if (parts.length <= 1) {
    return {
      paraRing: 3,
      targetPara: isMoc ? 0 : 1,
      kind: isMoc ? 3 : 0,
      missingDomain: true,
      matchedSlot: null,
      matchedRule: null
    };
  }
  return {
    paraRing: 1,
    targetPara: 1,
    kind: isMoc ? 3 : 0,
    missingDomain: false,
    matchedSlot: null,
    matchedRule: null
  };
}
function extractFolderCandidates(relPath, tags, matchedRule, autoDetectFallback) {
  const parts = relPath.split("/").filter(Boolean);
  const dirs = parts.slice(0, -1);
  if (matchedRule) {
    const prefixParts = matchedRule.prefix.split("/").filter(Boolean);
    const remaining = dirs.slice(prefixParts.length);
    if (remaining.length >= 2) {
      return {
        domain: remaining[0],
        sub: remaining[1],
        deeperDomain: remaining[1],
        deeperSub: remaining[2] ?? remaining[1]
      };
    }
    if (remaining.length === 1) {
      return {
        domain: remaining[0],
        sub: remaining[0],
        deeperDomain: null,
        deeperSub: null
      };
    }
    const baseFolder = prefixParts[prefixParts.length - 1] ?? "__root__";
    return {
      domain: baseFolder,
      sub: baseFolder,
      deeperDomain: null,
      deeperSub: null
    };
  }
  let effectiveDirs = dirs;
  if (autoDetectFallback) {
    if (effectiveDirs.length > 0 && PARA_ROOT_RE.test(effectiveDirs[0])) {
      effectiveDirs = effectiveDirs.slice(1);
    }
    if (effectiveDirs.length >= 2 && WIKI_ROOT_RE.test(effectiveDirs[0])) {
      effectiveDirs = effectiveDirs.slice(1);
    }
  }
  if (effectiveDirs.length >= 2) {
    return {
      domain: effectiveDirs[0],
      sub: effectiveDirs[1],
      deeperDomain: effectiveDirs[1],
      deeperSub: effectiveDirs[2] ?? effectiveDirs[1]
    };
  }
  if (effectiveDirs.length === 1) {
    return {
      domain: effectiveDirs[0],
      sub: effectiveDirs[0],
      deeperDomain: null,
      deeperSub: null
    };
  }
  if (tags && tags.length > 0) {
    const cleanTag = tags[0].replace(/^#/, "").split("/")[0];
    if (cleanTag) {
      return { domain: cleanTag, sub: cleanTag, deeperDomain: null, deeperSub: null };
    }
  }
  if (dirs.length === 1) {
    return { domain: dirs[0], sub: dirs[0], deeperDomain: null, deeperSub: null };
  }
  return { domain: "__root__", sub: "__root__", deeperDomain: null, deeperSub: null };
}
function formatShortName(raw, fallback) {
  const clean = raw === "__root__" ? fallback : raw.replace(/^[0-9]+[-._\s]+/, "").trim() || raw;
  return clean.length > 12 ? `${clean.slice(0, 11)}…` : clean;
}
function sortEntriesByCount(entries) {
  return [...entries].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
function createEmptyDataset(language, settings, matchedSlotCount, hasExplicitMapping) {
  return {
    source: "vault",
    domains: [],
    projects: [],
    archives: [],
    paraRings: buildParaRings(language, [1, 1, 1, 1, 1], settings),
    notes: [],
    links: [],
    distillBeams: [],
    brokenPairs: [],
    summary: {
      totalNotes: 0,
      totalLinks: 0,
      orphanCount: 0,
      brokenLinks: 0,
      duplicateGroupCount: 0,
      missingDomainCount: 0,
      bufferCount: 0,
      mocCoveragePct: 0,
      vitalityPct: 0,
      linkedPct: 0
    },
    matchedSlotCount,
    hasExplicitMapping
  };
}
function buildCosmosDatasetFromNoteGraph(graph, nowMs, language, orbitSettings) {
  const settings = normalizeCosmosOrbitSettings(orbitSettings);
  const explicitRules = buildExplicitFolderRules(settings);
  const hasExplicitMapping = hasAnyExplicitFolderMapping(settings);
  const visibleFlags = getVisibleRingFlags(settings);
  const rawNotes = (graph?.nodes ?? []).filter((n) => !n.kind || n.kind === "note");
  if (rawNotes.length === 0) {
    return createEmptyDataset(language, settings, 0, hasExplicitMapping);
  }
  const matchedSlots = /* @__PURE__ */ new Set();
  const classifiedAll = rawNotes.map((node) => {
    const relPath = normalizePosix(node.path);
    const orbit = classifyNoteOrbit(relPath, node.name, explicitRules, settings.autoDetectFallback);
    if (orbit.matchedSlot) {
      matchedSlots.add(orbit.matchedSlot);
    }
    const folders = extractFolderCandidates(
      relPath,
      node.tags,
      orbit.matchedRule,
      settings.autoDetectFallback
    );
    return { node, relPath, ...orbit, ...folders };
  });
  const classified = classifiedAll.filter((entry) => visibleFlags[entry.paraRing]);
  if (classified.length === 0) {
    return createEmptyDataset(language, settings, matchedSlots.size, hasExplicitMapping);
  }
  const isZh = language === "zh";
  const rootFallback = isZh ? "根目录星簇" : "Root cluster";
  const otherDomainLabel = isZh ? "其他领域" : "Other areas";
  const otherProjectLabel = isZh ? "其他活跃项目" : "Other projects";
  const otherArchiveLabel = isZh ? "其他历史归档" : "Other archives";
  const ring1Indices = [];
  const ring2Indices = [];
  const ring0Indices = [];
  const ring4Indices = [];
  for (let i = 0; i < classified.length; i++) {
    const r = classified[i].paraRing;
    if (r === 1) ring1Indices.push(i);
    else if (r === 2) ring2Indices.push(i);
    else if (r === 0) ring0Indices.push(i);
    else if (r === 4) ring4Indices.push(i);
  }
  let domainSourceRing = 1;
  let domainPoolIndices = ring1Indices;
  if (domainPoolIndices.length === 0) {
    if (ring2Indices.length > 0) {
      domainPoolIndices = ring2Indices;
      domainSourceRing = 2;
    } else if (ring0Indices.length > 0) {
      domainPoolIndices = ring0Indices;
      domainSourceRing = 0;
    } else {
      domainPoolIndices = classified.map((_, idx) => idx);
      domainSourceRing = -1;
    }
  }
  const poolTopCounts = /* @__PURE__ */ new Map();
  for (const idx of domainPoolIndices) {
    const d = classified[idx].domain;
    poolTopCounts.set(d, (poolTopCounts.get(d) ?? 0) + 1);
  }
  const sortedPoolTop = sortEntriesByCount(poolTopCounts.entries());
  let unwrapDomain = null;
  if (sortedPoolTop.length > 0 && sortedPoolTop[0][1] / domainPoolIndices.length >= 0.8) {
    const dominant = sortedPoolTop[0][0];
    const deeperSet = /* @__PURE__ */ new Set();
    for (const idx of domainPoolIndices) {
      const item = classified[idx];
      if (item.domain === dominant && item.deeperDomain) deeperSet.add(item.deeperDomain);
    }
    if (deeperSet.size >= 2) unwrapDomain = dominant;
  }
  const effectiveDomainFor = (idx) => {
    const item = classified[idx];
    if (unwrapDomain && item.domain === unwrapDomain) {
      return { domain: item.deeperDomain ?? item.domain, sub: item.deeperSub ?? item.sub };
    }
    return { domain: item.domain, sub: item.sub };
  };
  const domainPoolFreq = /* @__PURE__ */ new Map();
  for (const idx of domainPoolIndices) {
    const eff = effectiveDomainFor(idx);
    domainPoolFreq.set(eff.domain, (domainPoolFreq.get(eff.domain) ?? 0) + 1);
  }
  const sortedDomains = sortEntriesByCount(domainPoolFreq.entries());
  const maxDomains = 7;
  const selectedDomainKeys = sortedDomains.length <= maxDomains ? sortedDomains.map(([k]) => k) : [...sortedDomains.slice(0, maxDomains - 1).map(([k]) => k), "__other__"];
  const domainIndexByKey = /* @__PURE__ */ new Map();
  const domainIndexByNorm = /* @__PURE__ */ new Map();
  selectedDomainKeys.forEach((k, idx) => {
    domainIndexByKey.set(k, idx);
    if (k !== "__other__" && k !== "__root__") {
      domainIndexByNorm.set(normalizeFolderKey(k), idx);
    }
  });
  const otherDomainIdx = domainIndexByKey.get("__other__") ?? -1;
  const projectFreq = /* @__PURE__ */ new Map();
  for (const idx of ring0Indices) {
    const key = classified[idx].domain;
    projectFreq.set(key, (projectFreq.get(key) ?? 0) + 1);
  }
  const sortedProjects = sortEntriesByCount(projectFreq.entries());
  const selectedProjectKeys = sortedProjects.length <= 8 ? sortedProjects.map(([k]) => k) : [...sortedProjects.slice(0, 8).map(([k]) => k), "__other_projects__"];
  const projectIndexByKey = /* @__PURE__ */ new Map();
  selectedProjectKeys.forEach((k, idx) => projectIndexByKey.set(k, idx));
  const otherProjectIdx = projectIndexByKey.get("__other_projects__") ?? -1;
  const archiveFreq = /* @__PURE__ */ new Map();
  for (const idx of ring4Indices) {
    const key = classified[idx].domain;
    archiveFreq.set(key, (archiveFreq.get(key) ?? 0) + 1);
  }
  const sortedArchives = sortEntriesByCount(archiveFreq.entries());
  const selectedArchiveKeys = sortedArchives.length <= 8 ? sortedArchives.map(([k]) => k) : [...sortedArchives.slice(0, 8).map(([k]) => k), "__other_archives__"];
  const archiveIndexByKey = /* @__PURE__ */ new Map();
  selectedArchiveKeys.forEach((k, idx) => archiveIndexByKey.set(k, idx));
  const otherArchiveIdx = archiveIndexByKey.get("__other_archives__") ?? -1;
  const idByPath = /* @__PURE__ */ new Map();
  const basenameCounts = /* @__PURE__ */ new Map();
  classified.forEach((entry, idx) => {
    idByPath.set(entry.relPath, idx);
    idByPath.set(entry.node.path, idx);
    const base = entry.node.name.trim().toLowerCase();
    basenameCounts.set(base, (basenameCounts.get(base) ?? 0) + 1);
  });
  const rawLinks = graph?.directedLinks && graph.directedLinks.length > 0 ? graph.directedLinks : graph?.links ?? [];
  const inDeg = new Int32Array(classified.length);
  const outDeg = new Int32Array(classified.length);
  const adj = Array.from({ length: classified.length }, () => []);
  const links = [];
  const edgeDedup = /* @__PURE__ */ new Set();
  for (const link of rawLinks) {
    const s = idByPath.get(normalizePosix(link.source)) ?? idByPath.get(link.source);
    const t = idByPath.get(normalizePosix(link.target)) ?? idByPath.get(link.target);
    if (s === void 0 || t === void 0 || s === t) continue;
    const key = `${s}:${t}`;
    if (edgeDedup.has(key)) continue;
    edgeDedup.add(key);
    links.push([s, t]);
    outDeg[s] += 1;
    inDeg[t] += 1;
    adj[s].push(t);
    adj[t].push(s);
  }
  const brokenOut = new Int32Array(classified.length);
  const brokenPairs = [];
  let totalBroken = 0;
  for (const uLink of graph?.unresolvedLinks ?? []) {
    const s = idByPath.get(normalizePosix(uLink.source)) ?? idByPath.get(uLink.source);
    if (s === void 0) continue;
    brokenOut[s] += 1;
    totalBroken += 1;
    if (brokenPairs.length < 240) {
      brokenPairs.push({ sourceId: s, targetName: uLink.target });
    }
  }
  const noteDomainIdx = new Int32Array(classified.length).fill(-1);
  const noteSubIdx = new Int32Array(classified.length);
  const noteProjectId = new Array(classified.length).fill(null);
  const noteArchiveId = new Array(classified.length).fill(null);
  const domainSubIndexMaps = selectedDomainKeys.map(() => /* @__PURE__ */ new Map());
  const domainCounts = selectedDomainKeys.map(() => 0);
  const projectCounts = selectedProjectKeys.map(() => 0);
  const archiveCounts = selectedArchiveKeys.map(() => 0);
  const domainPoolSet = new Set(domainPoolIndices);
  for (const idx of domainPoolIndices) {
    const eff = effectiveDomainFor(idx);
    const exactDom = domainIndexByKey.get(eff.domain);
    const domIdx = exactDom !== void 0 ? exactDom : otherDomainIdx >= 0 ? otherDomainIdx : 0;
    noteDomainIdx[idx] = domIdx;
    domainCounts[domIdx] += 1;
    const subRaw = exactDom === void 0 && otherDomainIdx >= 0 ? eff.domain === eff.sub ? eff.domain : `${eff.domain}/${eff.sub}` : eff.sub;
    const subLabel = subRaw === "__root__" ? rootFallback : subRaw;
    const subMap = domainSubIndexMaps[domIdx];
    let subId = subMap.get(subLabel);
    if (subId === void 0) {
      subId = subMap.size;
      subMap.set(subLabel, subId);
    }
    noteSubIdx[idx] = subId;
  }
  for (const idx of ring0Indices) {
    const key = classified[idx].domain;
    const pId = projectIndexByKey.get(key) ?? (otherProjectIdx >= 0 ? otherProjectIdx : 0);
    noteProjectId[idx] = pId;
    projectCounts[pId] += 1;
    if (!domainPoolSet.has(idx)) {
      noteSubIdx[idx] = hashCosmosString(classified[idx].sub) % 16;
    }
  }
  for (const idx of ring4Indices) {
    const key = classified[idx].domain;
    const aId = archiveIndexByKey.get(key) ?? (otherArchiveIdx >= 0 ? otherArchiveIdx : 0);
    noteArchiveId[idx] = aId;
    archiveCounts[aId] += 1;
    if (!domainPoolSet.has(idx)) {
      noteSubIdx[idx] = hashCosmosString(classified[idx].sub) % 16;
    }
  }
  const resourceSubMap = /* @__PURE__ */ new Map();
  for (const idx of ring2Indices) {
    if (domainPoolSet.has(idx)) continue;
    let bestArea = -1;
    if (selectedDomainKeys.length > 0) {
      const counts = /* @__PURE__ */ new Map();
      for (const nb of adj[idx]) {
        if (classified[nb].paraRing === 1 && noteDomainIdx[nb] >= 0) {
          counts.set(noteDomainIdx[nb], (counts.get(noteDomainIdx[nb]) ?? 0) + 1);
        }
      }
      let bestCount = 0;
      for (const [aIdx, c] of counts.entries()) {
        if (c > bestCount || c === bestCount && (bestArea < 0 || aIdx < bestArea)) {
          bestCount = c;
          bestArea = aIdx;
        }
      }
      if (bestArea < 0) {
        const byName = domainIndexByNorm.get(normalizeFolderKey(classified[idx].domain));
        if (byName !== void 0) bestArea = byName;
      }
    }
    noteDomainIdx[idx] = bestArea;
    const rKey = classified[idx].domain;
    let rSub = resourceSubMap.get(rKey);
    if (rSub === void 0) {
      rSub = resourceSubMap.size;
      resourceSubMap.set(rKey, rSub);
    }
    noteSubIdx[idx] = rSub;
  }
  const projectAreaMatrix = selectedProjectKeys.map(
    () => new Int32Array(selectedDomainKeys.length)
  );
  const projectResourceCounts = new Int32Array(selectedProjectKeys.length);
  const ring0DirectArea = new Int32Array(classified.length).fill(-1);
  for (const idx of ring0Indices) {
    const pId = noteProjectId[idx];
    if (pId === null) continue;
    const perNoteAreas = /* @__PURE__ */ new Map();
    for (const nb of adj[idx]) {
      const nbRing = classified[nb].paraRing;
      const nbDom = noteDomainIdx[nb];
      if (nbRing === 1 && nbDom >= 0) {
        projectAreaMatrix[pId][nbDom] += 1;
        perNoteAreas.set(nbDom, (perNoteAreas.get(nbDom) ?? 0) + 1);
      } else if (nbRing === 2) {
        projectResourceCounts[pId] += 1;
        if (nbDom >= 0) {
          projectAreaMatrix[pId][nbDom] += 1;
          perNoteAreas.set(nbDom, (perNoteAreas.get(nbDom) ?? 0) + 1);
        }
      }
    }
    let bestArea = -1;
    let bestCount = 0;
    for (const [aIdx, c] of perNoteAreas.entries()) {
      if (c > bestCount || c === bestCount && (bestArea < 0 || aIdx < bestArea)) {
        bestCount = c;
        bestArea = aIdx;
      }
    }
    ring0DirectArea[idx] = bestArea;
  }
  const projects = selectedProjectKeys.map((key, id) => {
    const areaLinks = [];
    const row = projectAreaMatrix[id];
    for (let d = 0; d < row.length; d++) {
      if (row[d] > 0) areaLinks.push({ domainIdx: d, linkCount: row[d] });
    }
    areaLinks.sort((a, b) => b.linkCount - a.linkCount || a.domainIdx - b.domainIdx);
    const displayName = key === "__other_projects__" ? otherProjectLabel : key === "__root__" ? rootFallback : key;
    return {
      id,
      name: displayName,
      short: formatShortName(displayName, rootFallback),
      count: projectCounts[id],
      barycenterAngle: -Math.PI * 0.5,
      areaLinks,
      resourceLinkCount: projectResourceCounts[id],
      isMultiDomain: areaLinks.length >= 2
    };
  });
  for (const idx of ring0Indices) {
    if (domainPoolSet.has(idx)) continue;
    const pId = noteProjectId[idx];
    const directArea = ring0DirectArea[idx];
    if (directArea >= 0) {
      noteDomainIdx[idx] = directArea;
    } else if (pId !== null && projects[pId]?.areaLinks.length > 0) {
      noteDomainIdx[idx] = projects[pId].areaLinks[0].domainIdx;
    } else {
      noteDomainIdx[idx] = -1;
    }
  }
  for (let idx = 0; idx < classified.length; idx++) {
    if (classified[idx].paraRing !== 3 || domainPoolSet.has(idx)) continue;
    let bestArea = -1;
    let bestScore = 0;
    const counts = /* @__PURE__ */ new Map();
    for (const nb of adj[idx]) {
      const nbDom = noteDomainIdx[nb];
      if (nbDom >= 0) {
        const w = classified[nb].paraRing === 1 ? 2 : 1;
        counts.set(nbDom, (counts.get(nbDom) ?? 0) + w);
      }
    }
    for (const [aIdx, score] of counts.entries()) {
      if (score > bestScore || score === bestScore && (bestArea < 0 || aIdx < bestArea)) {
        bestScore = score;
        bestArea = aIdx;
      }
    }
    noteDomainIdx[idx] = bestArea;
  }
  const domainTotalNotes = Math.max(
    1,
    domainCounts.reduce((acc, c) => acc + c, 0)
  );
  const minSpan = Math.min(0.45, Math.PI * 2 / Math.max(1, selectedDomainKeys.length) * 0.55);
  const rawWeights = domainCounts.map(
    (c) => Math.max(minSpan, c / domainTotalNotes * Math.PI * 2)
  );
  const weightSum = rawWeights.reduce((acc, v) => acc + v, 0);
  const angleScale = Math.PI * 2 / Math.max(1e-3, weightSum);
  let cursor = -Math.PI * 0.5;
  const domains = selectedDomainKeys.map((key, id) => {
    const span = rawWeights[id] * angleScale;
    const startAngle = cursor;
    const endAngle = cursor + span;
    cursor = endAngle;
    const displayName = key === "__other__" ? otherDomainLabel : key === "__root__" ? rootFallback : key;
    const subNames = [...domainSubIndexMaps[id].keys()];
    return {
      id,
      code: `AR-${String(id + 1).padStart(2, "0")}`,
      name: displayName,
      short: formatShortName(displayName, rootFallback),
      tagline: isZh ? `${domainCounts[id].toLocaleString()} 篇长期笔记汇聚于此知识大陆` : `${domainCounts[id].toLocaleString()} evergreen notes anchored in this area`,
      color: COSMOS_MINERAL_PALETTE[id % COSMOS_MINERAL_PALETTE.length],
      startAngle,
      endAngle,
      midAngle: (startAngle + endAngle) * 0.5,
      tilt: DOMAIN_TILTS[id % DOMAIN_TILTS.length],
      count: domainCounts[id],
      subCount: Math.max(1, subNames.length),
      subClusters: subNames
    };
  });
  const projectAngles = computeProjectBarycenters(projects, domains);
  projects.forEach((proj, idx) => {
    proj.barycenterAngle = projectAngles[idx] ?? -Math.PI * 0.5;
  });
  const archives = selectedArchiveKeys.map((key, id) => {
    const displayName = key === "__other_archives__" ? otherArchiveLabel : key === "__root__" ? rootFallback : key;
    return {
      id,
      name: displayName,
      short: formatShortName(displayName, rootFallback),
      count: archiveCounts[id]
    };
  });
  const ringCounts = [0, 0, 0, 0, 0];
  let orphanCount = 0;
  let missingDomainCount = 0;
  let bufferCount = 0;
  let mocCount = 0;
  let vitalitySum = 0;
  let vitalityCount = 0;
  const notes = classified.map((entry, idx) => {
    const base = entry.node.name.trim().toLowerCase();
    const isDuplicate = (basenameCounts.get(base) ?? 0) > 1;
    const deg = rawLinks.length > 0 ? inDeg[idx] + outDeg[idx] : entry.node.degree || 0;
    const isOrphan = deg === 0;
    const hasBroken = brokenOut[idx] > 0;
    const { paraRing, targetPara, kind, missingDomain } = entry;
    ringCounts[paraRing] += 1;
    let flags = 0;
    if (isOrphan) {
      flags |= COSMOS_FLAGS.ORPHAN;
      orphanCount += 1;
    }
    if (hasBroken) flags |= COSMOS_FLAGS.BROKEN;
    if (isDuplicate) flags |= COSMOS_FLAGS.DUPLICATE;
    if (missingDomain) {
      flags |= COSMOS_FLAGS.MISSING_DOMAIN;
      missingDomainCount += 1;
    }
    if (paraRing === 3) bufferCount += 1;
    if (kind === 3 || deg >= 5) mocCount += 1;
    const mtimeMs = entry.node.mtime ?? nowMs - 45 * 864e5;
    const daysAgo = Math.max(0, Math.round((nowMs - mtimeMs) / 864e5));
    const vitality = computeNoteVitality(daysAgo, deg, isOrphan);
    if (paraRing !== 4) {
      vitalitySum += vitality;
      vitalityCount += 1;
    }
    const pseudoWords = 240 + hashCosmosString(entry.relPath) % 1600 + deg * 180;
    const topFolder = entry.relPath.includes("/") ? entry.relPath.split("/")[0] : rootFallback;
    const species = classifyPlanetSpecies({
      id: idx,
      isCore: kind === 3,
      celestialKind: kind,
      inDeg: inDeg[idx],
      outDeg: outDeg[idx],
      words: pseudoWords,
      paraRing,
      vitality
    });
    return {
      id: idx,
      title: entry.node.name.replace(/\.md$/i, ""),
      relPath: entry.relPath,
      topFolder,
      domainIdx: domainSourceRing === -1 && noteDomainIdx[idx] < 0 ? 0 : noteDomainIdx[idx],
      projectId: noteProjectId[idx],
      archiveId: noteArchiveId[idx],
      subIdx: noteSubIdx[idx],
      flags,
      inDeg: inDeg[idx],
      outDeg: outDeg[idx],
      brokenOut: brokenOut[idx],
      paraRing,
      targetPara,
      celestialKind: kind,
      tags: entry.node.tags ?? [],
      words: pseudoWords,
      daysAgo,
      vitality,
      species
    };
  });
  const paraRings = buildParaRings(language, ringCounts, settings);
  const distillBeams = [];
  const beamsPerDomain = new Int32Array(Math.max(1, domains.length));
  const maxBeamsPerDomain = Math.max(4, Math.ceil(36 / Math.max(1, domains.length)));
  for (const [s, t] of links) {
    if (distillBeams.length >= 42) break;
    const ns = notes[s];
    const nt = notes[t];
    const bucket = ns.domainIdx >= 0 ? ns.domainIdx : nt.domainIdx >= 0 ? nt.domainIdx : 0;
    if (ns.paraRing > nt.paraRing && nt.paraRing <= 1 && beamsPerDomain[bucket] < maxBeamsPerDomain) {
      beamsPerDomain[bucket] += 1;
      distillBeams.push([s, t]);
    }
  }
  let duplicateGroupCount = 0;
  for (const c of basenameCounts.values()) {
    if (c > 1) duplicateGroupCount += 1;
  }
  const totalCount = Math.max(1, notes.length);
  const linkedPct = notes.length > 0 ? Math.round((notes.length - orphanCount) / notes.length * 100) : 0;
  return {
    source: "vault",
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
      brokenLinks: totalBroken,
      duplicateGroupCount,
      missingDomainCount,
      bufferCount,
      mocCoveragePct: Number((mocCount * 100 / totalCount).toFixed(1)),
      vitalityPct: vitalityCount > 0 ? Math.round(vitalitySum / vitalityCount * 100) : 0,
      linkedPct
    },
    matchedSlotCount: matchedSlots.size,
    hasExplicitMapping
  };
}
var PARA_RING_CODES, PARA_RING_COLORS, DOMAIN_TILTS, PARA_ROOT_RE, WIKI_ROOT_RE, HEURISTIC_ARCHIVE_RE, HEURISTIC_INBOX_RE, HEURISTIC_PROJECT_RE, HEURISTIC_AREA_RE, HEURISTIC_RESOURCE_RE, HEURISTIC_RESOURCE_WIKI_RE, HEURISTIC_WIKI_RE;
var init_vault_adapter = __esm({
  "src/cosmos/vault-adapter.ts"() {
    "use strict";
    init_copy();
    init_layout();
    init_orbit_config();
    init_types();
    PARA_RING_CODES = [
      "P · PROJECT",
      "A · AREA",
      "R · RESOURCE",
      "I · INBOX",
      "ARC · ARCHIVE"
    ];
    PARA_RING_COLORS = ["#DFC088", "#6EC7CE", "#779FC9", "#DFB26A", "#6E8199"];
    DOMAIN_TILTS = [0.06, -0.04, 0.08, -0.05, 0.05, -0.06, 0.04];
    PARA_ROOT_RE = /^(?:0?[0-4][.\-_\s]*)?(inbox|收件箱|灵感|闪念|projects?|项目|areas?|领域|resources?|资源|资料|素材|archives?|归档)$/i;
    WIKI_ROOT_RE = /^(?:[0-9]+[.\-_\s]*)?(wiki|evergreen|knowledge|知识库|常青笔记)$/i;
    HEURISTIC_ARCHIVE_RE = /(^|\/)(0?4[.\-_\s]*(archives?|归档)|archives?|归档)(\/|$)/i;
    HEURISTIC_INBOX_RE = /(^|\/)(0?0[.\-_\s]*(inbox|收件箱|灵感|闪念)|inbox|_?fleeting[\s_-]*notes?|daily[\s_-]*notes?|daily|journal|temp|drafts|收件箱|灵感|闪念|未分类)(\/|$)/i;
    HEURISTIC_PROJECT_RE = /(^|\/)(0?1[.\-_\s]*(projects?|项目)|projects?|项目)(\/|$)/i;
    HEURISTIC_AREA_RE = /(^|\/)(0?2[.\-_\s]*(areas?|领域)|areas?|领域)(\/|$)/i;
    HEURISTIC_RESOURCE_RE = /(^|\/)(0?3[.\-_\s]*(resources?|资源|资料|素材)|resources?|clippings?|sources?|references?|literature|deep[\s_-]*research|reports|资源|资料|素材)(\/|$)/i;
    HEURISTIC_RESOURCE_WIKI_RE = /(^|\/)(.*wiki.*|concepts?|evergreen|02-knowledge|knowledge|知识库|常青笔记)(\/|$)/i;
    HEURISTIC_WIKI_RE = /(^|\/)(?:[0-9]+[.\-_\s]*)?(wiki|concepts?|evergreen|knowledge|知识库|知识|概念|常青笔记)(\/|$)/i;
  }
});

// src/cosmos/showcase.ts
function allocateCountsByWeight(total, weights) {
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
function buildShowcaseCosmosDataset(language, noteCount = 3e3) {
  const rng = createSeededRng(20261215);
  const isZh = language === "zh";
  const totalNotes = Math.max(120, Math.floor(noteCount));
  let angleCursor = -Math.PI * 0.5;
  const domains = SHOWCASE_DOMAINS.map((bp, id) => {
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
  const notes = [];
  const links = [];
  const edgeDedup = /* @__PURE__ */ new Set();
  const brokenPairs = [];
  const inDeg = new Int32Array(totalNotes);
  const outDeg = new Int32Array(totalNotes);
  const brokenOut = new Int32Array(totalNotes);
  const ringCounts = [0, 0, 0, 0, 0];
  let brokenLinksTotal = 0;
  let missingDomainCount = 0;
  let bufferCount = 0;
  let mocCount = 0;
  const addLink = (s, t) => {
    if (s === t) return;
    const key = `${s}:${t}`;
    if (edgeDedup.has(key)) return;
    edgeDedup.add(key);
    links.push([s, t]);
    outDeg[s] += 1;
    inDeg[t] += 1;
  };
  const maybeBreak = (id, topic, isCore, chance) => {
    if (isCore || rng() >= chance) return 0;
    const bCnt = 1 + Math.floor(rng() * 2);
    brokenOut[id] = bCnt;
    brokenLinksTotal += bCnt;
    if (brokenPairs.length < 110 && rng() < 0.28) {
      brokenPairs.push({ sourceId: id, targetName: `${topic}-draft` });
    }
    return COSMOS_FLAGS.BROKEN;
  };
  const areaHubs = domains.map(() => []);
  const areaNoteIds = domains.map(() => []);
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
      const celestialKind = isCore ? 3 : 1;
      const relPath = `${isCore ? "2. Areas" : "Wiki"}/${dom.short}/${title}.md`;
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
        words: Math.floor(isCore ? 4400 + rng() * 2e3 : 1900 + rng() * 2400),
        daysAgo: Math.floor(rng() * 26),
        vitality: 0.85,
        species: "solar"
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
      const celestialKind = isWiki ? 1 : 0;
      const isDuplicate = rng() < 0.045;
      let flags = maybeBreak(id, topic, false, 0.16);
      if (isDuplicate) flags |= COSMOS_FLAGS.DUPLICATE;
      notes.push({
        id,
        title,
        relPath: `${isWiki ? "Wiki" : "2. Areas"}/${dom.short}/${dom.subClusters[subIdx] ?? dom.short}/${title}.md`,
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
        species: "lush_gaia"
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
  const projectNoteIds = SHOWCASE_PROJECTS.map(() => []);
  for (let p = 0; p < SHOWCASE_PROJECTS.length; p++) {
    const bp = SHOWCASE_PROJECTS[p];
    const pShort = isZh ? bp.zhShort : bp.enShort;
    const count = projectCounts[p];
    const primaryArea = bp.areaWeights.length > 0 ? bp.areaWeights[0][0] : -1;
    const pHubs = [];
    for (let k = 0; k < count; k++) {
      const id = notes.length;
      const isCore = k === 0;
      const isHub = k < 7;
      const title = isCore ? `${pShort} · MOC` : isZh ? `${pShort} · 任务卡 #${k}` : `${pShort} · task #${k}`;
      const celestialKind = isCore ? 3 : 0;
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
        species: "clockwork"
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
    const areaShort = affinityArea >= 0 ? domains[affinityArea].short : isZh ? "外部矿带" : "External belt";
    const title = affinityArea >= 0 ? isZh ? `${areaShort} · 参考资料 #${i + 1}` : `${areaShort} · source #${i + 1}` : isZh ? `外部素材剪藏 · #${i + 1}` : `External clipping · #${i + 1}`;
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
      species: "prism_crystal"
    });
    ringCounts[2] += 1;
    if (affinityArea >= 0 && rng() < 0.72) {
      const hubs = areaHubs[affinityArea];
      addLink(id, hubs[Math.floor(rng() * hubs.length)]);
    }
    if (rng() < 0.18) {
      const matchingProjects = affinityArea >= 0 ? SHOWCASE_PROJECTS.map(
        (proj, idx) => proj.areaWeights.some(([aId]) => aId === affinityArea) ? idx : -1
      ).filter((idx) => idx >= 0) : SHOWCASE_PROJECTS.map((proj, idx) => proj.areaWeights.length > 0 ? idx : -1).filter(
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
    let flags = COSMOS_FLAGS.MISSING_DOMAIN | maybeBreak(id, "inbox", false, 0.12);
    if (rng() < 0.04) flags |= COSMOS_FLAGS.DUPLICATE;
    missingDomainCount += 1;
    bufferCount += 1;
    notes.push({
      id,
      title,
      relPath: `0. Inbox/${title}.md`,
      topFolder: "0. Inbox",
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
      tags: ["inbox"],
      words: Math.floor(140 + rng() * 520),
      daysAgo: Math.floor(rng() * 21),
      vitality: 0.78,
      species: "lush_gaia"
    });
    ringCounts[3] += 1;
    if (linkedArea >= 0) {
      addLink(id, areaHubs[linkedArea][0]);
    }
  }
  const archives = [];
  for (let a = 0; a < SHOWCASE_ARCHIVES.length; a++) {
    const bp = SHOWCASE_ARCHIVES[a];
    const aName = isZh ? bp.zhName : bp.enName;
    const aShort = isZh ? bp.zhShort : bp.enShort;
    const count = archiveCounts[a];
    const clusterIds = [];
    for (let k = 0; k < count; k++) {
      const id = notes.length;
      const isCore = k === 0;
      const title = isCore ? isZh ? `[归档] ${aShort} · 总览` : `[Archive] ${aShort} · index` : isZh ? `[归档] ${aShort} · #${k + 1}` : `[Archive] ${aShort} · #${k + 1}`;
      let flags = maybeBreak(id, aShort, isCore, 0.12);
      if (!isCore && rng() < 0.05) flags |= COSMOS_FLAGS.DUPLICATE;
      notes.push({
        id,
        title,
        relPath: `4. Archives/${aShort}/${title}.md`,
        topFolder: "4. Archives",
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
        species: "cratered_ice"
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
  const projects = SHOWCASE_PROJECTS.map((bp, id) => {
    const areaLinks = [];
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
  const distillBeams = [];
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
  const linkedPct = notes.length > 0 ? Math.round((notes.length - orphanCount) / notes.length * 100) : 0;
  return {
    source: "showcase",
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
        (Math.max(mocCount, hubCoverageCount) * 100 / Math.max(1, notes.length)).toFixed(1)
      ),
      vitalityPct: vitalityCount > 0 ? Math.round(vitalitySum / vitalityCount * 100) : 0,
      linkedPct
    },
    matchedSlotCount: 6,
    hasExplicitMapping: false
  };
}
var SHOWCASE_DOMAINS, SHOWCASE_PROJECTS, SHOWCASE_ARCHIVES, CHAOS_FOLDERS;
var init_showcase = __esm({
  "src/cosmos/showcase.ts"() {
    "use strict";
    init_layout();
    init_types();
    init_vault_adapter();
    SHOWCASE_DOMAINS = [
      {
        code: "AR-01",
        zhName: "第二大脑与知识管理",
        enName: "Second brain and knowledge management",
        zhShort: "知识管理",
        enShort: "Second brain",
        zhTagline: "卡片盒复利、分层 PARA 结构、MOC 航图与常青 Wiki 提炼",
        enTagline: "Evergreen Wiki synthesis, PARA structure, and MOC navigation",
        weight: 0.165,
        tilt: 0.06,
        zhTopics: [
          "PARA 目录结构设计",
          "常青 Wiki 提炼法则",
          "MOC 导航页规范",
          "断链体检与治理",
          "渐进式总结实践",
          "卡片盒复利机制",
          "标签体系收敛",
          "双向链接密度",
          "个人术语词典",
          "每周知识库巡检"
        ],
        enTopics: [
          "PARA folder design",
          "Evergreen Wiki synthesis",
          "MOC navigation charter",
          "Broken link hygiene",
          "Progressive summarization",
          "Zettelkasten compounding",
          "Tag taxonomy cleanup",
          "Backlink density",
          "Personal glossary",
          "Weekly vault audit"
        ],
        zhSubs: ["目录结构", "Wiki 提炼", "MOC 导航", "图谱治理", "标签收敛", "术语词典", "回链维护", "周巡检"],
        enSubs: ["Taxonomy", "Wiki craft", "MOC maps", "Graph care", "Tag cleanup", "Glossary", "Backlinks", "Weekly audit"]
      },
      {
        code: "AR-02",
        zhName: "人工智能与工具链",
        enName: "AI systems and tooling",
        zhShort: "AI 工具链",
        enShort: "AI tooling",
        zhTagline: "混合检索、上下文预算、工具协议、评测基准与多步工作流",
        enTagline: "Hybrid retrieval, context budgets, tool protocols, evaluations, and workflows",
        weight: 0.175,
        tilt: -0.04,
        zhTopics: [
          "混合检索与重排",
          "长期记忆分层模型",
          "上下文预算压缩",
          "工具调用权限边界",
          "开放连接器协议",
          "多步任务编排模式",
          "本地优先推理栈",
          "流式输出交互节拍",
          "结构化知识写回",
          "评测集与回归基准"
        ],
        enTopics: [
          "Hybrid search and reranking",
          "Layered memory models",
          "Context budget compaction",
          "Tool permission boundaries",
          "Open connector protocols",
          "Multi-step workflow design",
          "Local-first inference stack",
          "Streaming response pacing",
          "Structured note writeback",
          "Evaluation suites"
        ],
        zhSubs: ["混合检索", "工具边界", "上下文工程", "任务编排", "连接协议", "提示词库", "评测基准", "状态机"],
        enSubs: ["Retrieval", "Tool policy", "Context", "Workflows", "Protocols", "Prompt library", "Evaluations", "State"]
      },
      {
        code: "AR-03",
        zhName: "产品设计与交互",
        enName: "Product design and interaction",
        zhShort: "产品交互",
        enShort: "Product design",
        zhTagline: "信息架构、视觉层级、渐进披露、无打断编辑与动效节奏",
        enTagline: "Information architecture, visual hierarchy, progressive disclosure, and motion",
        weight: 0.145,
        tilt: 0.08,
        zhTopics: [
          "设计系统色阶规范",
          "三栏信息架构平衡",
          "渐进式披露模式",
          "零打断写作体验",
          "空间过渡动效曲线",
          "高对比暗色可读性",
          "空状态引导设计",
          "键盘优先快捷键流",
          "图谱标签防遮挡",
          "桌面端微交互细节"
        ],
        enTopics: [
          "Design token scales",
          "Three-pane layout balance",
          "Progressive disclosure",
          "Focused writing flow",
          "Spatial transition curves",
          "Dark mode contrast",
          "Empty state guidance",
          "Keyboard-first navigation",
          "Graph label decluttering",
          "Desktop micro-interactions"
        ],
        zhSubs: ["设计系统", "交互动线", "信息架构", "新手引导", "排版层级", "动效曲线", "组件规范", "无障碍"],
        enSubs: ["Tokens", "Interaction", "Info arch", "Onboarding", "Typography", "Motion", "Components", "Accessibility"]
      },
      {
        code: "AR-04",
        zhName: "分布式系统与工程",
        enName: "Distributed systems and engineering",
        zhShort: "系统工程",
        enShort: "Systems eng",
        zhTagline: "状态机建模、本地存储索引、高性能图形渲染与自动化测试",
        enTagline: "State machines, local indexing, batched graphics rendering, and automated tests",
        weight: 0.145,
        tilt: -0.05,
        zhTopics: [
          "并发锁边界纪律",
          "对数旋臂空间布局",
          "60fps 画布批处理",
          "增量索引与物化视图",
          "事件总线防竞态",
          "纯函数领域状态机",
          "确定性回归测试",
          "分支与工作树协作",
          "零卡顿帧率调优",
          "跨平台路径规范化"
        ],
        enTopics: [
          "Concurrency lock boundaries",
          "Logarithmic spiral layout",
          "Batched canvas rendering",
          "Incremental local indexing",
          "Event ordering guarantees",
          "Pure domain state machines",
          "Deterministic test suites",
          "Branch isolation habits",
          "Frame budget profiling",
          "Cross-platform path handling"
        ],
        zhSubs: ["并发控制", "渲染引擎", "测试门禁", "本地索引", "几何求解", "协作流程", "性能剖析", "协议边界"],
        enSubs: ["Concurrency", "Rendering", "Testing", "Indexing", "Geometry", "Git flow", "Profiling", "Boundaries"]
      },
      {
        code: "AR-05",
        zhName: "写作与内容方法",
        enName: "Writing and editorial craft",
        zhShort: "写作方法",
        enShort: "Writing craft",
        zhTagline: "技术叙事结构、清晰表达检查、案例拆解与长期专栏复盘",
        enTagline: "Technical narrative structure, clarity checks, teardowns, and editorial retros",
        weight: 0.13,
        tilt: 0.05,
        zhTopics: [
          "开篇钩子与问题定义",
          "破除知识的诅咒",
          "标题与封面分工",
          "技术图解分镜草稿",
          "真实工程案例拆解",
          "发布后数据复盘",
          "长文节奏与留白",
          "选题灵感蓄水池",
          "口语化改写清单",
          "校对与发布流水线"
        ],
        enTopics: [
          "Opening hooks and framing",
          "Avoiding the curse of knowledge",
          "Title and visual pairing",
          "Technical diagram drafts",
          "Engineering case teardowns",
          "Post-publish retrospectives",
          "Long-form pacing",
          "Editorial topic backlog",
          "Plain-language editing",
          "Publication checklist"
        ],
        zhSubs: ["结构大纲", "开篇技巧", "发布复盘", "图解表达", "标题打磨", "语言精炼", "案例拆解", "选题池"],
        enSubs: ["Outlines", "Hooks", "Retros", "Diagrams", "Headlines", "Editing", "Teardowns", "Backlog"]
      },
      {
        code: "AR-06",
        zhName: "战略与市场研究",
        enName: "Strategy and market research",
        zhShort: "战略研究",
        enShort: "Strategy",
        zhTagline: "独立软件定位、留存机制、用户访谈归纳与开源社区生态",
        enTagline: "Independent software positioning, retention loops, user interviews, and community",
        weight: 0.12,
        tilt: -0.06,
        zhTopics: [
          "独立软件定价模型",
          "核心价值时刻提炼",
          "重度知识工作者画像",
          "本地优先信任优势",
          "细分场景差异定位",
          "内测反馈收集闭环",
          "自然口碑传播路径",
          "新手转化漏斗诊断",
          "开源插件生态协作",
          "长期留存指标拆解"
        ],
        enTopics: [
          "Independent software pricing",
          "Core value activation",
          "Knowledge worker personas",
          "Local-first trust advantage",
          "Category positioning",
          "Beta feedback cycles",
          "Organic word of mouth",
          "Onboarding funnel review",
          "Open-source plugin ecosystems",
          "Retention cohort analysis"
        ],
        zhSubs: ["产品定位", "留存机制", "定价策略", "用户访谈", "竞品观察", "内测运营", "社区生态", "转化分析"],
        enSubs: ["Positioning", "Retention", "Pricing", "Interviews", "Competitors", "Beta ops", "Community", "Funnels"]
      },
      {
        code: "AR-07",
        zhName: "认知模型与阅读",
        enName: "Mental models and reading",
        zhShort: "认知阅读",
        enShort: "Mental models",
        zhTagline: "第一性原理、认知负荷管理、系统思维与跨学科深读笔记",
        enTagline: "First principles, cognitive load budgeting, systems thinking, and deep reading",
        weight: 0.12,
        tilt: 0.04,
        zhTopics: [
          "第一性原理推演",
          "人类视觉负荷上限",
          "反直觉假设证伪",
          "长期复利曲线观察",
          "系统正负反馈回路",
          "跨学科类比迁移",
          "经典著作深读摘录",
          "决策备忘录模板",
          "心智模型索引卡",
          "慢思考写作练习"
        ],
        enTopics: [
          "First principles reasoning",
          "Visual load ceilings",
          "Falsifying assumptions",
          "Compounding curves",
          "System feedback loops",
          "Cross-domain analogies",
          "Deep reading extracts",
          "Decision memo templates",
          "Mental model index",
          "Slow thinking notes"
        ],
        zhSubs: ["思维模型", "深度阅读", "决策框架", "系统论", "认知负荷", "类比迁移", "复盘日志", "随笔札记"],
        enSubs: ["Models", "Reading", "Decisions", "Systems", "Cog load", "Analogies", "Journals", "Essays"]
      }
    ];
    SHOWCASE_PROJECTS = [
      {
        zhName: "年度知识库重构",
        enName: "Annual vault refactor",
        zhShort: "知识库重构",
        enShort: "Vault refactor",
        weight: 0.25,
        areaWeights: [
          [0, 0.5],
          [1, 0.28],
          [2, 0.22]
        ]
      },
      {
        zhName: "前端图形渲染引擎",
        enName: "Canvas graphics engine",
        zhShort: "渲染引擎",
        enShort: "Canvas engine",
        weight: 0.23,
        areaWeights: [
          [3, 0.52],
          [2, 0.3],
          [6, 0.18]
        ]
      },
      {
        zhName: "技术专栏写作企划",
        enName: "Technical writing series",
        zhShort: "专栏企划",
        enShort: "Writing series",
        weight: 0.18,
        areaWeights: [
          [4, 0.56],
          [0, 0.24],
          [2, 0.2]
        ]
      },
      {
        zhName: "跨平台同步方案",
        enName: "Cross-platform sync plan",
        zhShort: "跨端同步",
        enShort: "Sync plan",
        weight: 0.15,
        areaWeights: [
          [3, 0.54],
          [5, 0.28],
          [0, 0.18]
        ]
      },
      {
        zhName: "自动化研究流",
        enName: "Research automation flow",
        zhShort: "研究工作流",
        enShort: "Research flow",
        weight: 0.12,
        areaWeights: [
          [1, 0.62],
          [5, 0.38]
        ]
      },
      {
        zhName: "个人实验沙盒",
        enName: "Personal sandbox lab",
        zhShort: "实验沙盒",
        enShort: "Sandbox lab",
        weight: 0.07,
        areaWeights: []
      }
    ];
    SHOWCASE_ARCHIVES = [
      {
        zhName: "旧版原型设计归档",
        enName: "Legacy prototype archive",
        zhShort: "旧版原型",
        enShort: "Legacy proto",
        weight: 0.24
      },
      {
        zhName: "年度读书摘录合集",
        enName: "Annual reading archive",
        zhShort: "读书摘录",
        enShort: "Reading notes",
        weight: 0.22
      },
      {
        zhName: "命令行小工具实验",
        enName: "CLI utility experiments",
        zhShort: "CLI 实验",
        enShort: "CLI tools",
        weight: 0.2
      },
      {
        zhName: "往期课程与讲座笔记",
        enName: "Past course lectures",
        zhShort: "往期课程",
        enShort: "Past courses",
        weight: 0.17
      },
      {
        zhName: "历史杂项项目归档",
        enName: "Historical project archive",
        zhShort: "历史归档",
        enShort: "Misc archive",
        weight: 0.17
      }
    ];
    CHAOS_FOLDERS = [
      "0. Inbox",
      "1. Projects",
      "2. Areas",
      "3. Resources",
      "4. Archives",
      "Wiki",
      "clippings",
      "drafts",
      "notes-old"
    ];
  }
});

// src/cosmos/cosmos-view.ts
function resolveCosmosLanguage(pref) {
  if (pref === "zh" || pref === "en") return pref;
  try {
    const loc = (0, import_obsidian2.getLanguage)();
    return String(loc || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  } catch {
    return "en";
  }
}
function getCachedShowcaseDataset(lang) {
  const existing = SHOWCASE_CACHE[lang];
  if (existing) return existing;
  const built = buildShowcaseCosmosDataset(lang, 3e3);
  SHOWCASE_CACHE[lang] = built;
  return built;
}
function createSvgElement(doc, tag, attrs, children) {
  const node = doc.createElementNS(SVG_NS, tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
  }
  if (children) {
    for (const child of children) {
      node.appendChild(child);
    }
  }
  return node;
}
function createIconSvg(doc, size, paths) {
  return createSvgElement(
    doc,
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 1.85,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      class: "op-cosmos-icon-svg"
    },
    paths.map(([tag, attrs]) => createSvgElement(doc, tag, attrs))
  );
}
function createBrandOrbitEmblem(doc, size) {
  return createSvgElement(
    doc,
    "svg",
    {
      width: size,
      height: size,
      viewBox: "33 34.5 190 190",
      fill: "none",
      "aria-hidden": "true",
      class: "op-cosmos-brand-emblem"
    },
    [
      createSvgElement(doc, "circle", {
        cx: 128,
        cy: 129.5,
        r: 75,
        stroke: "#DFC088",
        "stroke-width": 16,
        fill: "none"
      }),
      createSvgElement(doc, "path", {
        d: "M87 139.5C82.75 114.5 96.5 93.5 116.75 86.75C130.5 82.25 145 84.75 155 91.75",
        stroke: "#F2EFE9",
        "stroke-width": 11,
        "stroke-linecap": "round",
        fill: "none"
      }),
      createSvgElement(doc, "circle", {
        cx: 163,
        cy: 103.5,
        r: 13,
        fill: "#6EC7CE",
        stroke: "#FFF9EA",
        "stroke-width": 1.2
      })
    ]
  );
}
function createRoleGlyphSvg(doc, role) {
  const color = SECTOR_ROLE_COLORS[role];
  if (role === "moc") {
    return createSvgElement(
      doc,
      "svg",
      { width: 14, height: 14, viewBox: "0 0 14 14", "aria-hidden": "true", class: "op-cosmos-role-svg" },
      [
        createSvgElement(doc, "circle", {
          cx: 7,
          cy: 7,
          r: 5.3,
          fill: "none",
          stroke: color,
          "stroke-width": 1,
          "stroke-dasharray": "2 1.5"
        }),
        createSvgElement(doc, "circle", { cx: 7, cy: 7, r: 2.5, fill: "#FFF7E2" })
      ]
    );
  }
  if (role === "wiki") {
    return createSvgElement(
      doc,
      "svg",
      { width: 14, height: 14, viewBox: "0 0 14 14", "aria-hidden": "true", class: "op-cosmos-role-svg" },
      [
        createSvgElement(doc, "circle", {
          cx: 7,
          cy: 7,
          r: 4.5,
          fill: "none",
          stroke: color,
          "stroke-width": 1.2
        }),
        createSvgElement(doc, "circle", { cx: 7, cy: 7, r: 1.9, fill: color })
      ]
    );
  }
  if (role === "project") {
    return createSvgElement(
      doc,
      "svg",
      { width: 14, height: 14, viewBox: "0 0 14 14", "aria-hidden": "true", class: "op-cosmos-role-svg" },
      [
        createSvgElement(doc, "polygon", {
          points: "7,1.8 12,7 7,12.2 2,7",
          fill: color,
          "fill-opacity": 0.25,
          stroke: color,
          "stroke-width": 1.2
        }),
        createSvgElement(doc, "circle", { cx: 7, cy: 7, r: 1.6, fill: color })
      ]
    );
  }
  if (role === "resource") {
    return createSvgElement(
      doc,
      "svg",
      { width: 14, height: 14, viewBox: "0 0 14 14", "aria-hidden": "true", class: "op-cosmos-role-svg" },
      [
        createSvgElement(doc, "rect", {
          x: 4,
          y: 4,
          width: 6,
          height: 6,
          rx: 1,
          transform: "rotate(45 7 7)",
          fill: "none",
          stroke: color,
          "stroke-width": 1.2
        })
      ]
    );
  }
  if (role === "inbox") {
    return createSvgElement(
      doc,
      "svg",
      { width: 14, height: 14, viewBox: "0 0 14 14", "aria-hidden": "true", class: "op-cosmos-role-svg" },
      [
        createSvgElement(doc, "circle", {
          cx: 7,
          cy: 7,
          r: 4.2,
          fill: "none",
          stroke: color,
          "stroke-width": 1.1,
          "stroke-dasharray": "2 2"
        })
      ]
    );
  }
  return createSvgElement(
    doc,
    "svg",
    { width: 14, height: 14, viewBox: "0 0 14 14", "aria-hidden": "true", class: "op-cosmos-role-svg" },
    [createSvgElement(doc, "circle", { cx: 7, cy: 7, r: 2.8, fill: color })]
  );
}
function roleCueClass(role) {
  if (role === "moc") return "op-cosmos-row-cue is-moc";
  if (role === "wiki") return "op-cosmos-row-cue is-wiki";
  if (role === "project") return "op-cosmos-row-cue is-project";
  if (role === "resource") return "op-cosmos-row-cue is-resource";
  if (role === "inbox") return "op-cosmos-row-cue is-inbox";
  return "op-cosmos-row-cue";
}
function formatDisplayPath(relPath) {
  return relPath.replace(/\\/g, "/").split("/").filter(Boolean).join(" / ");
}
function formatNoteOwner(note, dataset, t) {
  if (note.paraRing === 0) {
    const proj = note.projectId !== null ? dataset.projects.find((p) => p.id === note.projectId) : void 0;
    return t.reconOwnerProject(proj?.short ?? dataset.paraRings[0]?.label ?? t.paraRingNames[0]);
  }
  if (note.paraRing === 1) {
    const dom = note.domainIdx >= 0 ? dataset.domains[note.domainIdx] : void 0;
    return t.reconOwnerArea(dom?.short ?? dataset.paraRings[1]?.label ?? t.paraRingNames[1]);
  }
  if (note.paraRing === 2) {
    const dom = note.domainIdx >= 0 ? dataset.domains[note.domainIdx] : void 0;
    return dom ? t.reconOwnerResourceLinked(dom.short) : t.reconOwnerResourceBelt;
  }
  if (note.paraRing === 3) {
    return t.reconOwnerInbox;
  }
  const arc = note.archiveId !== null ? dataset.archives.find((a) => a.id === note.archiveId) : void 0;
  return t.reconOwnerArchive(arc?.short ?? dataset.paraRings[4]?.label ?? t.paraRingNames[4]);
}
function buildDirectedNeighborMaps(dataset) {
  const outMap = /* @__PURE__ */ new Map();
  const inMap = /* @__PURE__ */ new Map();
  const byId = /* @__PURE__ */ new Map();
  for (const n of dataset.notes) {
    byId.set(n.id, n);
  }
  for (const [s, d] of dataset.links) {
    const ns = byId.get(s);
    const nd = byId.get(d);
    if (!ns || !nd) continue;
    const outList = outMap.get(s);
    if (outList) {
      if (outList.length < 16 && !outList.some((item) => item.id === d)) {
        outList.push(nd);
      }
    } else {
      outMap.set(s, [nd]);
    }
    const inList = inMap.get(d);
    if (inList) {
      if (inList.length < 16 && !inList.some((item) => item.id === s)) {
        inList.push(ns);
      }
    } else {
      inMap.set(d, [ns]);
    }
  }
  return { outMap, inMap };
}
function computeRingNoteCounts(dataset) {
  const counts = [0, 0, 0, 0, 0];
  for (const note of dataset.notes) {
    if (note.paraRing >= 0 && note.paraRing < 5) {
      counts[note.paraRing] += 1;
    }
  }
  return counts;
}
function isEditableKeyboardTarget(node) {
  if (!node) return false;
  const tag = node.nodeName.toUpperCase();
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if ("isContentEditable" in node) {
    return Boolean(node.isContentEditable);
  }
  return false;
}
var import_obsidian2, ORRERY_COSMOS_VIEW_TYPE, ORRERY_COSMOS_REF_URL, SVG_NS, LENS_CYCLE, SHOWCASE_CACHE, OrreryCosmosView;
var init_cosmos_view = __esm({
  "src/cosmos/cosmos-view.ts"() {
    "use strict";
    import_obsidian2 = require("obsidian");
    init_copy();
    init_cosmos_engine();
    init_obsidian_graph();
    init_orbit_config();
    init_sector_graph();
    init_sector_voyage_engine();
    init_showcase();
    init_transition();
    init_vault_adapter();
    ORRERY_COSMOS_VIEW_TYPE = "orrery-prism-cosmos";
    ORRERY_COSMOS_REF_URL = "https://www.orrery-ai.com/?ref=smoked-prism-cosmos";
    SVG_NS = "http://www.w3.org/2000/svg";
    LENS_CYCLE = ["default", "vitality", "code"];
    SHOWCASE_CACHE = {};
    OrreryCosmosView = class _OrreryCosmosView extends import_obsidian2.ItemView {
      constructor(leaf, plugin) {
        super(leaf);
        this.lang = "en";
        this.directedNeighbors = { outMap: /* @__PURE__ */ new Map(), inMap: /* @__PURE__ */ new Map() };
        this.sectorNodeById = /* @__PURE__ */ new Map();
        this.sourceMode = "vault";
        this.viewMode = "cosmos";
        this.transitionPhase = "idle";
        this.leftCollapsed = false;
        this.morph = 1;
        this.lens = "default";
        this.pathologyFilter = "all";
        this.activeRingFilter = null;
        this.focusedDomain = null;
        this.focusedProject = null;
        this.selectedNote = null;
        this.voyageDomainId = 0;
        this.sectorGraph = null;
        this.sectorRoleFilter = null;
        this.sectorLabelMode = "core";
        this.selectedSectorNode = null;
        this.mounted = false;
        this.eventsRegistered = false;
        this.tierProgress = 0;
        this.tierDomainId = 0;
        this.tierTransitionRafId = null;
        this.tierTransitionWin = null;
        this.refreshTimer = null;
        this.shellEl = null;
        this.tier1Canvas = null;
        this.tier2Canvas = null;
        this.topbarEl = null;
        this.leftSheetEl = null;
        this.inspectorEl = null;
        this.bottomCapsuleEl = null;
        this.tooltipEl = null;
        this.emptyOverlayEl = null;
        this.scrubAfterLabelEl = null;
        this.cosmosEngine = null;
        this.voyageEngine = null;
        this.shellResizeObserver = null;
        this.plugin = plugin;
        this.lang = resolveCosmosLanguage(plugin.pluginSettings.language);
        this.orbitSettings = normalizeCosmosOrbitSettings(plugin.pluginSettings.cosmos);
        this.sourceMode = this.orbitSettings.defaultSource;
        this.vaultDataset = buildCosmosDatasetFromNoteGraph(null, Date.now(), this.lang, this.orbitSettings);
        this.showcaseDataset = getCachedShowcaseDataset(this.lang);
      }
      getViewType() {
        return ORRERY_COSMOS_VIEW_TYPE;
      }
      getDisplayText() {
        return "Knowledge Astrolabe";
      }
      getIcon() {
        return "orbit";
      }
      get activeDataset() {
        return this.sourceMode === "showcase" ? this.showcaseDataset : this.vaultDataset;
      }
      get copy() {
        return COSMOS_COPY[this.lang];
      }
      get isReducedMotion() {
        return Boolean(this.plugin.pluginSettings.reducedMotion);
      }
      get isEmptyVault() {
        return this.sourceMode === "vault" && this.activeDataset.notes.length === 0;
      }
      get hasInspectorSelection() {
        if (this.viewMode === "voyage") {
          return this.selectedSectorNode !== null;
        }
        return this.selectedNote !== null || this.focusedProject !== null || this.focusedDomain !== null;
      }
      getOwnerDoc() {
        return this.contentEl.ownerDocument;
      }
      getOwnerWin() {
        return this.contentEl.ownerDocument.defaultView;
      }
      onOpen() {
        this.mounted = true;
        this.contentEl.addClass("op-cosmos-view-content");
        this.contentEl.empty();
        this.lang = resolveCosmosLanguage(this.plugin.pluginSettings.language);
        this.orbitSettings = normalizeCosmosOrbitSettings(this.plugin.pluginSettings.cosmos);
        this.sourceMode = this.orbitSettings.defaultSource;
        if (import_obsidian2.Platform.isMobile) {
          this.renderMobileGuard();
          return Promise.resolve();
        }
        this.rebuildVaultDataset();
        this.showcaseDataset = getCachedShowcaseDataset(this.lang);
        this.directedNeighbors = buildDirectedNeighborMaps(this.activeDataset);
        this.mountDesktopWorkspace();
        this.bindLifecycleEvents();
        this.renderAllHud();
        return Promise.resolve();
      }
      onClose() {
        this.mounted = false;
        this.cancelTierTransition();
        if (this.refreshTimer !== null) {
          window.clearTimeout(this.refreshTimer);
          this.refreshTimer = null;
        }
        this.shellResizeObserver?.disconnect();
        this.shellResizeObserver = null;
        this.cosmosEngine?.dispose();
        this.cosmosEngine = null;
        this.voyageEngine?.dispose();
        this.voyageEngine = null;
        this.shellEl = null;
        this.tier1Canvas = null;
        this.tier2Canvas = null;
        this.topbarEl = null;
        this.leftSheetEl = null;
        this.inspectorEl = null;
        this.bottomCapsuleEl = null;
        this.tooltipEl = null;
        this.emptyOverlayEl = null;
        this.scrubAfterLabelEl = null;
        this.contentEl.removeClass("op-cosmos-view-content");
        this.contentEl.empty();
        return Promise.resolve();
      }
      setSourceMode(mode) {
        if (import_obsidian2.Platform.isMobile || !this.mounted) {
          this.sourceMode = mode;
          return;
        }
        if (mode === this.sourceMode) return;
        this.resetTierTransition();
        this.sourceMode = mode;
        this.viewMode = "cosmos";
        this.clearSelectionAndFilters();
        this.directedNeighbors = buildDirectedNeighborMaps(this.activeDataset);
        this.voyageEngine?.setActive(false);
        this.voyageEngine?.setData(this.activeDataset);
        this.cosmosEngine?.setData(this.activeDataset);
        this.cosmosEngine?.setMode("cosmos");
        this.cosmosEngine?.setFilter("all");
        this.cosmosEngine?.setRingFilter(null);
        this.cosmosEngine?.setLens(this.lens);
        this.cosmosEngine?.setMorph(this.morph);
        this.cosmosEngine?.setActive(true);
        this.cosmosEngine?.resize();
        this.hideTooltip();
        this.renderAllHud();
      }
      refreshFromSettings() {
        if (!this.mounted) return;
        const prevLang = this.lang;
        this.lang = resolveCosmosLanguage(this.plugin.pluginSettings.language);
        this.orbitSettings = normalizeCosmosOrbitSettings(this.plugin.pluginSettings.cosmos);
        if (import_obsidian2.Platform.isMobile) {
          this.contentEl.empty();
          this.renderMobileGuard();
          return;
        }
        const animEnabled = !this.isReducedMotion;
        this.rebuildVaultDataset();
        if (this.lang !== prevLang || !this.showcaseDataset) {
          this.showcaseDataset = getCachedShowcaseDataset(this.lang);
        }
        this.cosmosEngine?.setLanguage(this.lang);
        this.cosmosEngine?.setAnimationsEnabled(animEnabled);
        this.voyageEngine?.setLanguage(this.lang);
        this.voyageEngine?.setAnimationsEnabled(animEnabled);
        const ds = this.activeDataset;
        this.directedNeighbors = buildDirectedNeighborMaps(ds);
        if (this.activeRingFilter !== null && (!ds.paraRings[this.activeRingFilter] || !ds.paraRings[this.activeRingFilter].visible)) {
          this.activeRingFilter = null;
          this.cosmosEngine?.setRingFilter(null);
        }
        this.selectedNote = null;
        this.selectedSectorNode = null;
        this.focusedDomain = null;
        this.focusedProject = null;
        this.hideTooltip();
        this.cosmosEngine?.setData(ds);
        this.voyageEngine?.setData(ds);
        if (this.viewMode === "voyage") {
          if (ds.domains.length === 0) {
            this.resetTierTransition();
            this.viewMode = "cosmos";
            this.voyageEngine?.setActive(false);
            this.cosmosEngine?.setMode("cosmos");
            this.cosmosEngine?.setActive(true);
          } else {
            this.voyageDomainId = Math.min(this.voyageDomainId, ds.domains.length - 1);
            this.voyageEngine?.enterDomain(this.voyageDomainId);
          }
        }
        this.renderAllHud();
      }
      renderMobileGuard() {
        const doc = this.getOwnerDoc();
        const t = this.copy;
        const shell = this.contentEl.createDiv({ cls: "op-cosmos-shell is-mobile-guard" });
        const card = shell.createDiv({ cls: "op-cosmos-mobile-card" });
        card.appendChild(createBrandOrbitEmblem(doc, 46));
        card.createEl("h2", { cls: "op-cosmos-empty-title", text: t.mobileGuardTitle });
        card.createEl("p", { cls: "op-cosmos-insp-prose", text: t.mobileGuardDesc });
        const btn = card.createEl("button", {
          cls: "op-cosmos-cta-ivory",
          text: t.mobileGuardBtn,
          attr: { type: "button" }
        });
        btn.addEventListener("click", () => {
          void this.plugin.activateDashboard();
        });
      }
      rebuildVaultDataset() {
        const graph = readObsidianVaultGraph(this.app);
        this.vaultDataset = buildCosmosDatasetFromNoteGraph(
          graph,
          Date.now(),
          this.lang,
          this.orbitSettings
        );
      }
      mountDesktopWorkspace() {
        const t = this.copy;
        const ds = this.activeDataset;
        const animEnabled = !this.isReducedMotion;
        const shell = this.contentEl.createDiv({ cls: "op-cosmos-shell" });
        this.shellEl = shell;
        const tier1 = shell.createEl("canvas", {
          cls: "op-cosmos-canvas",
          attr: { "aria-label": t.canvasTitleCosmos }
        });
        const tier2 = shell.createEl("canvas", {
          cls: "op-cosmos-canvas",
          attr: { "aria-label": t.canvasTitleSector }
        });
        tier2.hidden = true;
        this.tier1Canvas = tier1;
        this.tier2Canvas = tier2;
        this.topbarEl = shell.createEl("header", { cls: "op-cosmos-topbar" });
        this.leftSheetEl = shell.createEl("aside", { cls: "op-cosmos-left-sheet" });
        this.inspectorEl = shell.createEl("aside", { cls: "op-cosmos-inspector" });
        this.inspectorEl.hidden = true;
        this.bottomCapsuleEl = shell.createDiv({ cls: "op-cosmos-bottom-capsule" });
        this.tooltipEl = shell.createDiv({ cls: "op-cosmos-tooltip" });
        this.tooltipEl.hidden = true;
        this.emptyOverlayEl = shell.createDiv({ cls: "op-cosmos-empty-overlay" });
        this.emptyOverlayEl.hidden = true;
        const cosmos = new OrreryCosmosEngine(
          tier1,
          ds,
          {
            onHover: (note, px, py) => {
              if (this.viewMode !== "cosmos" || this.transitionPhase !== "idle") {
                this.hideTooltip();
                return;
              }
              if (!note) {
                this.hideTooltip();
                return;
              }
              this.showCosmosTooltip(note, px, py);
            },
            onSelectNote: (note) => {
              this.selectedNote = note;
              if (note !== null) {
                this.focusedDomain = null;
                this.focusedProject = null;
                this.cosmosEngine?.setFocusedDomain(null);
                this.cosmosEngine?.setFocusedProject(null);
              }
              this.renderLeftSheet();
              this.renderInspector();
              this.syncCanvasVisibilityAndInsets();
            },
            onSelectDomain: (domId) => this.selectDomainFocus(domId),
            onSelectProject: (projId) => this.selectProjectFocus(projId),
            onEnterVoyage: (domId) => this.enterVoyage(domId)
          },
          this.lang
        );
        cosmos.setViewportInsets(264, 0);
        cosmos.setMorph(this.morph);
        cosmos.setAnimationsEnabled(animEnabled);
        cosmos.setActive(true);
        this.cosmosEngine = cosmos;
        const voyage = new OrrerySectorVoyageEngine(
          tier2,
          ds,
          {
            onSectorBuilt: (built) => {
              this.sectorGraph = built;
              this.sectorNodeById.clear();
              for (const node of built.nodes) {
                this.sectorNodeById.set(node.id, node);
              }
              if (this.viewMode === "voyage") {
                this.renderTopbar();
                this.renderLeftSheet();
                this.renderBottomCapsule();
              }
            },
            onSelectNode: (node) => {
              this.selectedSectorNode = node;
              this.selectedNote = node ? node.note : null;
              if (this.viewMode === "voyage") {
                this.renderLeftSheet();
                this.renderInspector();
                this.syncCanvasVisibilityAndInsets();
              }
            },
            onHoverNode: (node, px, py) => {
              if (this.viewMode !== "voyage" || this.transitionPhase !== "idle") {
                this.hideTooltip();
                return;
              }
              if (!node) {
                this.hideTooltip();
                return;
              }
              this.showSectorTooltip(node, px, py);
            }
          },
          this.lang
        );
        voyage.setViewportInsets(264, 0);
        voyage.setAnimationsEnabled(animEnabled);
        voyage.setActive(false);
        this.voyageEngine = voyage;
        if (typeof ResizeObserver !== "undefined") {
          const ro = new ResizeObserver(() => {
            if (this.transitionPhase !== "idle") {
              this.cosmosEngine?.resize();
              this.voyageEngine?.resize();
            } else if (this.viewMode === "voyage") {
              this.voyageEngine?.resize();
            } else {
              this.cosmosEngine?.resize();
            }
          });
          ro.observe(shell);
          this.shellResizeObserver = ro;
        }
      }
      bindLifecycleEvents() {
        if (this.eventsRegistered) return;
        this.eventsRegistered = true;
        const win = this.getOwnerWin();
        if (win) {
          this.registerDomEvent(win, "keydown", (evt) => {
            if (!this.mounted) return;
            if (this.app.workspace.getActiveViewOfType(_OrreryCosmosView) !== this) return;
            if (isEditableKeyboardTarget(evt.targetNode)) return;
            if (evt.key === "Escape") {
              if (this.transitionPhase === "entering") {
                this.exitVoyage();
                return;
              }
              if (this.transitionPhase === "exiting") return;
              if (this.viewMode === "voyage") {
                if (this.selectedSectorNode !== null) {
                  this.selectSectorNodeById(null);
                } else {
                  this.exitVoyage();
                }
              } else if (this.selectedNote !== null) {
                this.selectedNote = null;
                this.cosmosEngine?.setSelectedNoteId(null);
                this.renderInspector();
                this.syncCanvasVisibilityAndInsets();
              } else if (this.focusedProject !== null) {
                this.selectProjectFocus(null);
              } else if (this.focusedDomain !== null) {
                this.selectDomainFocus(null);
              }
              return;
            }
            if ((evt.key === "r" || evt.key === "R") && !evt.ctrlKey && !evt.metaKey && !evt.altKey) {
              this.handleResetAction();
            }
          });
        }
        this.registerEvent(
          this.app.metadataCache.on("resolved", () => {
            this.scheduleVaultRefresh();
          })
        );
      }
      scheduleVaultRefresh() {
        if (!this.mounted || import_obsidian2.Platform.isMobile) return;
        if (this.refreshTimer !== null) {
          window.clearTimeout(this.refreshTimer);
        }
        this.refreshTimer = window.setTimeout(() => {
          this.refreshTimer = null;
          if (!this.mounted) return;
          if (this.transitionPhase !== "idle") {
            this.scheduleVaultRefresh();
            return;
          }
          this.rebuildVaultDataset();
          if (this.sourceMode === "showcase") {
            this.renderTopbar();
            this.renderLeftSheet();
            return;
          }
          const ds = this.activeDataset;
          this.directedNeighbors = buildDirectedNeighborMaps(ds);
          this.selectedNote = null;
          this.selectedSectorNode = null;
          this.focusedDomain = null;
          this.focusedProject = null;
          this.hideTooltip();
          this.cosmosEngine?.setData(ds);
          this.voyageEngine?.setData(ds);
          if (this.viewMode === "voyage") {
            if (ds.domains.length === 0) {
              this.viewMode = "cosmos";
              this.voyageEngine?.setActive(false);
              this.cosmosEngine?.setMode("cosmos");
              this.cosmosEngine?.setActive(true);
            } else {
              this.voyageDomainId = Math.min(this.voyageDomainId, ds.domains.length - 1);
              this.voyageEngine?.enterDomain(this.voyageDomainId);
            }
          }
          this.renderAllHud();
        }, 450);
      }
      clearSelectionAndFilters() {
        this.focusedDomain = null;
        this.focusedProject = null;
        this.selectedNote = null;
        this.selectedSectorNode = null;
        this.pathologyFilter = "all";
        this.activeRingFilter = null;
        this.sectorRoleFilter = null;
        this.sectorLabelMode = "core";
        this.sectorGraph = null;
        this.sectorNodeById.clear();
      }
      cancelTierTransition() {
        if (this.tierTransitionRafId !== null) {
          this.tierTransitionWin?.cancelAnimationFrame(this.tierTransitionRafId);
          this.tierTransitionRafId = null;
          this.tierTransitionWin = null;
        }
        this.transitionPhase = "idle";
      }
      resetTierTransition() {
        this.cancelTierTransition();
        this.tierProgress = 0;
        this.cosmosEngine?.setTierTransition(null, 0);
        this.voyageEngine?.setRevealProgress(1);
      }
      selectProjectFocus(projectId) {
        this.focusedProject = projectId;
        if (projectId !== null) {
          this.focusedDomain = null;
          this.selectedNote = null;
          this.cosmosEngine?.setSelectedNoteId(null);
        }
        this.cosmosEngine?.setFocusedProject(projectId);
        this.renderLeftSheet();
        this.renderInspector();
        this.syncCanvasVisibilityAndInsets();
      }
      selectDomainFocus(domainId) {
        this.focusedDomain = domainId;
        if (domainId !== null) {
          this.focusedProject = null;
          this.selectedNote = null;
          this.cosmosEngine?.setSelectedNoteId(null);
        }
        this.cosmosEngine?.setFocusedDomain(domainId);
        this.renderLeftSheet();
        this.renderInspector();
        this.syncCanvasVisibilityAndInsets();
      }
      selectSectorNodeById(nodeId) {
        if (this.voyageEngine) {
          this.voyageEngine.selectNode(nodeId);
          return;
        }
        const node = nodeId !== null ? this.sectorNodeById.get(nodeId) ?? null : null;
        this.selectedSectorNode = node;
        this.selectedNote = node ? node.note : null;
        this.renderLeftSheet();
        this.renderInspector();
        this.syncCanvasVisibilityAndInsets();
      }
      togglePathologyFilter(target) {
        const next = this.pathologyFilter === target ? "all" : target;
        this.pathologyFilter = next;
        this.cosmosEngine?.setFilter(next);
        this.renderLeftSheet();
      }
      handleResetAction() {
        if (this.viewMode === "voyage") {
          this.sectorRoleFilter = null;
          this.selectedSectorNode = null;
          this.selectedNote = null;
          this.voyageEngine?.setRoleFilter(null);
          this.voyageEngine?.selectNode(null);
          this.voyageEngine?.resetCamera();
        } else {
          this.focusedDomain = null;
          this.focusedProject = null;
          this.selectedNote = null;
          this.pathologyFilter = "all";
          this.activeRingFilter = null;
          this.cosmosEngine?.setSelectedNoteId(null);
          this.cosmosEngine?.setFilter("all");
          this.cosmosEngine?.setRingFilter(null);
          this.cosmosEngine?.resetCamera();
        }
        this.hideTooltip();
        this.renderAllHud();
      }
      closeInspector() {
        if (this.viewMode === "voyage") {
          this.selectSectorNodeById(null);
          return;
        }
        if (this.selectedNote !== null) {
          this.selectedNote = null;
          this.cosmosEngine?.setSelectedNoteId(null);
          this.renderInspector();
          this.syncCanvasVisibilityAndInsets();
          return;
        }
        if (this.focusedProject !== null) {
          this.selectProjectFocus(null);
          return;
        }
        if (this.focusedDomain !== null) {
          this.selectDomainFocus(null);
        }
      }
      enterVoyage(domId) {
        const ds = this.activeDataset;
        if (ds.domains.length === 0) return;
        const safeDomId = Math.max(0, Math.min(ds.domains.length - 1, Math.trunc(domId)));
        this.focusedProject = null;
        this.focusedDomain = null;
        this.selectedNote = null;
        this.selectedSectorNode = null;
        this.sectorRoleFilter = null;
        this.sectorLabelMode = "core";
        this.voyageDomainId = safeDomId;
        this.tierDomainId = safeDomId;
        this.hideTooltip();
        this.cosmosEngine?.setFocusedProject(null);
        this.cosmosEngine?.setFocusedDomain(null);
        this.cosmosEngine?.setHoveredProject(null);
        this.cosmosEngine?.setHoveredDomain(null);
        this.cosmosEngine?.setSelectedNoteId(null);
        const cosmos = this.cosmosEngine;
        const voyage = this.voyageEngine;
        if (voyage) {
          voyage.setRoleFilter(null);
          voyage.setLabelMode("core");
          voyage.enterDomain(safeDomId);
        } else {
          this.sectorGraph = buildSectorGraph(ds, safeDomId);
        }
        const win = this.getOwnerWin();
        if (this.isReducedMotion || !cosmos || !voyage || !win || this.tierProgress >= 0.999) {
          this.cancelTierTransition();
          this.tierProgress = 1;
          this.viewMode = "voyage";
          cosmos?.setTierTransition(null, 0);
          cosmos?.setMode("voyage");
          cosmos?.setActive(false);
          voyage?.setRevealProgress(1);
          voyage?.setActive(true);
          voyage?.resize();
          this.renderAllHud();
          return;
        }
        if (this.tierTransitionRafId !== null) {
          this.tierTransitionWin?.cancelAnimationFrame(this.tierTransitionRafId);
          this.tierTransitionRafId = null;
        }
        const startT = Math.max(0, Math.min(1, this.tierProgress));
        const durationMs = Math.max(120, (1 - startT) * TIER_ENTER_DURATION_MS);
        const startTime = win.performance.now();
        this.transitionPhase = "entering";
        cosmos.setMode("cosmos");
        cosmos.setTierTransition(safeDomId, startT);
        cosmos.setActive(true);
        voyage.setRevealProgress(startT);
        voyage.setActive(true);
        voyage.resize();
        let chromeSwitched = shouldShowVoyageChrome(startT);
        if (chromeSwitched) {
          this.viewMode = "voyage";
        }
        this.renderAllHud();
        this.tierTransitionWin = win;
        const step = (now) => {
          if (!this.mounted) return;
          const elapsed = Math.max(0, now - startTime);
          const p = Math.min(1, elapsed / durationMs);
          const nextT = startT + (1 - startT) * p;
          this.tierProgress = nextT;
          cosmos.setTierTransition(safeDomId, nextT);
          voyage.setRevealProgress(nextT);
          if (!chromeSwitched && shouldShowVoyageChrome(nextT)) {
            chromeSwitched = true;
            this.viewMode = "voyage";
            this.renderAllHud();
          }
          if (p < 1) {
            this.tierTransitionRafId = win.requestAnimationFrame(step);
            return;
          }
          this.tierTransitionRafId = null;
          this.tierTransitionWin = null;
          this.tierProgress = 1;
          this.viewMode = "voyage";
          this.transitionPhase = "idle";
          cosmos.setTierTransition(null, 0);
          cosmos.setMode("voyage");
          cosmos.setActive(false);
          voyage.setRevealProgress(1);
          this.renderAllHud();
        };
        this.tierTransitionRafId = win.requestAnimationFrame(step);
      }
      exitVoyage() {
        this.selectedSectorNode = null;
        this.selectedNote = null;
        this.sectorRoleFilter = null;
        this.hideTooltip();
        this.voyageEngine?.setRoleFilter(null);
        this.voyageEngine?.selectNode(null);
        const cosmos = this.cosmosEngine;
        const voyage = this.voyageEngine;
        const win = this.getOwnerWin();
        if (this.isReducedMotion || !cosmos || !voyage || !win || this.tierProgress <= 1e-3) {
          this.cancelTierTransition();
          this.tierProgress = 0;
          this.viewMode = "cosmos";
          voyage?.setRevealProgress(1);
          voyage?.setActive(false);
          cosmos?.setTierTransition(null, 0);
          cosmos?.setMode("cosmos");
          cosmos?.setActive(true);
          cosmos?.resize();
          this.renderAllHud();
          return;
        }
        if (this.tierTransitionRafId !== null) {
          this.tierTransitionWin?.cancelAnimationFrame(this.tierTransitionRafId);
          this.tierTransitionRafId = null;
        }
        const startT = Math.max(0, Math.min(1, this.tierProgress));
        const durationMs = Math.max(120, startT * TIER_EXIT_DURATION_MS);
        const startTime = win.performance.now();
        const domId = this.tierDomainId;
        this.transitionPhase = "exiting";
        cosmos.setMode("cosmos");
        cosmos.setTierTransition(domId, startT);
        cosmos.setActive(true);
        cosmos.resize();
        voyage.setRevealProgress(startT);
        voyage.setActive(true);
        let chromeReturned = !shouldShowVoyageChrome(startT);
        if (chromeReturned) {
          this.viewMode = "cosmos";
        }
        this.renderAllHud();
        this.tierTransitionWin = win;
        const step = (now) => {
          if (!this.mounted) return;
          const elapsed = Math.max(0, now - startTime);
          const p = Math.min(1, elapsed / durationMs);
          const nextT = startT * (1 - p);
          this.tierProgress = nextT;
          cosmos.setTierTransition(domId, nextT);
          voyage.setRevealProgress(nextT);
          if (!chromeReturned && !shouldShowVoyageChrome(nextT)) {
            chromeReturned = true;
            this.viewMode = "cosmos";
            this.renderAllHud();
          }
          if (p < 1) {
            this.tierTransitionRafId = win.requestAnimationFrame(step);
            return;
          }
          this.tierTransitionRafId = null;
          this.tierTransitionWin = null;
          this.tierProgress = 0;
          this.viewMode = "cosmos";
          this.transitionPhase = "idle";
          cosmos.setTierTransition(null, 0);
          voyage.setRevealProgress(1);
          voyage.setActive(false);
          this.renderAllHud();
        };
        this.tierTransitionRafId = win.requestAnimationFrame(step);
      }
      renderAllHud() {
        if (!this.mounted || import_obsidian2.Platform.isMobile) return;
        this.syncCanvasVisibilityAndInsets();
        this.renderTopbar();
        this.renderLeftSheet();
        this.renderInspector();
        this.renderBottomCapsule();
        this.renderEmptyOverlay();
      }
      syncCanvasVisibilityAndInsets() {
        const shell = this.shellEl;
        if (!shell) return;
        const empty = this.isEmptyVault;
        const flying = this.transitionPhase !== "idle";
        if (this.tier1Canvas) {
          this.tier1Canvas.hidden = this.viewMode === "voyage" && !flying;
          this.tier1Canvas.toggleClass("is-flying", flying);
        }
        if (this.tier2Canvas) {
          this.tier2Canvas.hidden = this.viewMode !== "voyage" && !flying;
          this.tier2Canvas.toggleClass("is-flying", flying);
        }
        const leftInset = !empty && !this.leftCollapsed ? 264 : 0;
        const rightInset = !empty && this.hasInspectorSelection ? 322 : 0;
        this.cosmosEngine?.setViewportInsets(leftInset, rightInset);
        this.voyageEngine?.setViewportInsets(leftInset, rightInset);
        shell.setCssProps({ "--op-left-inset": `${leftInset}px` });
        shell.setAttr("data-source-mode", this.sourceMode);
        shell.setAttr("data-view-mode", this.viewMode);
        shell.setAttr("data-transition-phase", this.transitionPhase);
        shell.setAttr("data-animations", this.isReducedMotion ? "off" : "on");
        shell.setAttr("data-left-collapsed", String(this.leftCollapsed));
      }
      renderTopbar() {
        const bar = this.topbarEl;
        if (!bar) return;
        bar.empty();
        const doc = this.getOwnerDoc();
        const t = this.copy;
        const ds = this.activeDataset;
        const crumbSourceTitle = this.sourceMode === "vault" ? t.crumbVaultTitle : t.crumbShowcaseTitle;
        const crumb = bar.createDiv({ cls: "op-cosmos-crumb" });
        const collapseLabel = this.leftCollapsed ? t.expandLeftLabel : t.collapseLeftLabel;
        const collapseBtn = crumb.createEl("button", {
          cls: "op-cosmos-collapse-btn",
          attr: {
            type: "button",
            "aria-label": collapseLabel,
            "aria-expanded": String(!this.leftCollapsed),
            title: collapseLabel
          }
        });
        collapseBtn.appendChild(
          createIconSvg(
            doc,
            15,
            this.leftCollapsed ? [
              ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
              ["line", { x1: 9, y1: 3, x2: 9, y2: 21 }],
              ["polyline", { points: "13 9 16 12 13 15" }]
            ] : [
              ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
              ["line", { x1: 9, y: 3, x2: 9, y2: 21 }],
              ["polyline", { points: "15 9 12 12 15 15" }]
            ]
          )
        );
        collapseBtn.addEventListener("click", () => {
          this.leftCollapsed = !this.leftCollapsed;
          this.renderTopbar();
          this.renderLeftSheet();
          this.syncCanvasVisibilityAndInsets();
        });
        crumb.createSpan({ cls: "op-cosmos-crumb-div", attr: { "aria-hidden": "true" } });
        if (this.viewMode === "voyage") {
          const backBtn = crumb.createEl("button", {
            cls: "op-cosmos-crumb-back",
            attr: { type: "button" }
          });
          backBtn.appendChild(
            createIconSvg(doc, 13, [
              ["line", { x1: 19, y1: 12, x2: 5, y2: 12 }],
              ["polyline", { points: "12 19 5 12 12 5" }]
            ])
          );
          backBtn.createSpan({ text: crumbSourceTitle });
          backBtn.addEventListener("click", () => this.exitVoyage());
          crumb.createSpan({ cls: "op-cosmos-crumb-sep", text: "/", attr: { "aria-hidden": "true" } });
          const selWrap = crumb.createSpan({ cls: "op-cosmos-crumb-select-wrap" });
          const select = selWrap.createEl("select", {
            cls: "op-cosmos-crumb-select",
            attr: { "aria-label": t.crumbDomainSelectLabel }
          });
          for (const dom of ds.domains) {
            const opt = select.createEl("option", {
              text: `${dom.short} (${dom.count})`,
              attr: { value: String(dom.id) }
            });
            if (dom.id === this.voyageDomainId) {
              opt.selected = true;
            }
          }
          select.value = String(this.voyageDomainId);
          select.addEventListener("change", () => {
            const nextId = Number(select.value);
            if (Number.isFinite(nextId)) {
              this.enterVoyage(nextId);
            }
          });
          const chevron = createIconSvg(doc, 13, [["polyline", { points: "6 9 12 15 18 9" }]]);
          chevron.setAttribute("class", "op-cosmos-crumb-chevron");
          selWrap.appendChild(chevron);
          if (this.sectorGraph) {
            crumb.createSpan({
              cls: "op-cosmos-crumb-count",
              text: t.crumbNoteCount(this.sectorGraph.nodes.length)
            });
          }
        } else {
          crumb.createSpan({ cls: "op-cosmos-crumb-title", text: crumbSourceTitle });
          crumb.createSpan({
            cls: "op-cosmos-crumb-count",
            text: t.crumbNoteCount(ds.summary.totalNotes)
          });
        }
        const right = bar.createDiv({ cls: "op-cosmos-top-right" });
        const sourcePill = right.createDiv({ cls: "op-cosmos-pill-bar", attr: { role: "group" } });
        const vaultBtn = sourcePill.createEl("button", {
          cls: `op-cosmos-pill-item ${this.sourceMode === "vault" ? "is-active" : ""}`,
          text: t.sourceVault(this.vaultDataset.summary.totalNotes),
          attr: { type: "button", "aria-pressed": String(this.sourceMode === "vault") }
        });
        vaultBtn.addEventListener("click", () => this.setSourceMode("vault"));
        const showcaseBtn = sourcePill.createEl("button", {
          cls: `op-cosmos-pill-item ${this.sourceMode === "showcase" ? "is-active" : ""}`,
          text: t.sourceShowcase,
          attr: { type: "button", "aria-pressed": String(this.sourceMode === "showcase") }
        });
        showcaseBtn.addEventListener("click", () => this.setSourceMode("showcase"));
        const utilPill = right.createDiv({ cls: "op-cosmos-pill-bar" });
        const postcardBtn = utilPill.createEl("button", {
          cls: "op-cosmos-pill-item",
          attr: { type: "button" }
        });
        postcardBtn.appendChild(
          createIconSvg(doc, 12, [
            ["rect", { x: 3, y: 5, width: 18, height: 14, rx: 2 }],
            ["circle", { cx: 8.5, cy: 10.5, r: 1.5 }],
            ["polyline", { points: "21 15 16 10 5 21" }]
          ])
        );
        postcardBtn.createSpan({ text: t.postcardBtn });
        postcardBtn.addEventListener("click", () => this.plugin.openPostcardModal("astrolabe"));
        utilPill.createSpan({ cls: "op-cosmos-pill-sep", attr: { "aria-hidden": "true" } });
        const orbitsBtn = utilPill.createEl("button", {
          cls: "op-cosmos-pill-item",
          attr: { type: "button" }
        });
        orbitsBtn.appendChild(
          createIconSvg(doc, 12, [
            ["line", { x1: 4, y1: 21, x2: 4, y2: 14 }],
            ["line", { x1: 4, y1: 10, x2: 4, y2: 3 }],
            ["line", { x1: 12, y1: 21, x2: 12, y2: 12 }],
            ["line", { x1: 12, y1: 8, x2: 12, y2: 3 }],
            ["line", { x1: 20, y1: 21, x2: 20, y2: 16 }],
            ["line", { x1: 20, y1: 12, x2: 20, y2: 3 }],
            ["line", { x1: 2, y1: 14, x2: 6, y2: 14 }],
            ["line", { x1: 10, y1: 8, x2: 14, y2: 8 }],
            ["line", { x1: 18, y1: 16, x2: 22, y2: 16 }]
          ])
        );
        orbitsBtn.createSpan({ text: t.orbitSettingsBtn });
        orbitsBtn.addEventListener("click", () => this.plugin.openCosmosSettings());
        utilPill.createSpan({ cls: "op-cosmos-pill-sep", attr: { "aria-hidden": "true" } });
        const resetBtn = utilPill.createEl("button", {
          cls: "op-cosmos-pill-item",
          attr: { type: "button" }
        });
        resetBtn.appendChild(
          createIconSvg(doc, 12, [
            ["polyline", { points: "1 4 1 10 7 10" }],
            ["path", { d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10" }]
          ])
        );
        resetBtn.createSpan({ text: t.resetCam });
        resetBtn.addEventListener("click", () => this.handleResetAction());
      }
      renderLeftSheet() {
        const sheet = this.leftSheetEl;
        if (!sheet) return;
        if (this.isEmptyVault) {
          sheet.hidden = true;
          sheet.empty();
          return;
        }
        sheet.hidden = false;
        sheet.toggleClass("is-collapsed", this.leftCollapsed);
        sheet.setAttr("aria-hidden", String(this.leftCollapsed));
        sheet.empty();
        const doc = this.getOwnerDoc();
        const t = this.copy;
        const ds = this.activeDataset;
        const isAfterPhase = this.morph >= 0.65;
        const body = sheet.createDiv({ cls: "op-cosmos-sheet-body" });
        if (this.viewMode === "voyage" && this.sectorGraph) {
          const graph = this.sectorGraph;
          let linked = 0;
          for (const node of graph.nodes) {
            if (node.inIds.length + node.outIds.length > 0) linked += 1;
          }
          const sectorLinkedPct = graph.nodes.length > 0 ? Math.round(linked * 100 / graph.nodes.length) : 0;
          const head2 = body.createDiv({ cls: "op-cosmos-sheet-head" });
          head2.createEl("h1", { cls: "op-cosmos-heading", text: graph.domainName });
          const meta2 = head2.createDiv({ cls: "op-cosmos-domain-meta" });
          const linkedSpan2 = meta2.createSpan();
          linkedSpan2.appendText(`${t.linkedLabel} `);
          linkedSpan2.createEl("strong", { text: `${sectorLinkedPct}%` });
          meta2.createSpan({ text: "·" });
          meta2.createSpan({ text: t.sectorNotesSummary(graph.nodes.length) });
          const bar2 = head2.createDiv({ cls: "op-cosmos-hairline-bar" });
          bar2.createDiv({ cls: "op-cosmos-hairline-fill" }).setCssProps({
            "--op-bar-w": `${sectorLinkedPct}%`
          });
          const sec = body.createDiv({ cls: "op-cosmos-sec" });
          const secHead = sec.createDiv({ cls: "op-cosmos-sec-head" });
          secHead.createSpan({ text: t.sectorCoreSectionTitle });
          secHead.createSpan({ cls: "op-cosmos-sec-count", text: String(graph.coreNodes.length) });
          const list = sec.createDiv({ cls: "op-cosmos-list" });
          for (const node of graph.coreNodes.slice(0, 16)) {
            const displayTitle = formatSectorNodeTitle(node.note);
            const active = this.selectedSectorNode?.id === node.id;
            const row = list.createEl("button", {
              cls: `op-cosmos-row ${active ? "is-active" : ""}`,
              attr: { type: "button", title: displayTitle }
            });
            row.appendChild(createRoleGlyphSvg(doc, node.role));
            row.createSpan({ cls: "op-cosmos-row-title", text: displayTitle });
            row.createSpan({ cls: roleCueClass(node.role), text: t.sectorRoles[node.role].short });
            row.createSpan({
              cls: "op-cosmos-row-num",
              text: String(node.inIds.length + node.outIds.length)
            });
            row.addEventListener("mouseenter", () => this.voyageEngine?.setHoveredNode(node.id));
            row.addEventListener("mouseleave", () => this.voyageEngine?.setHoveredNode(null));
            row.addEventListener("click", () => {
              this.selectSectorNodeById(this.selectedSectorNode?.id === node.id ? null : node.id);
            });
          }
          return;
        }
        const head = body.createDiv({ cls: "op-cosmos-sheet-head" });
        const headingText = !isAfterPhase ? t.leftTitleBefore : this.sourceMode === "showcase" ? t.crumbShowcaseTitle : t.crumbVaultTitle;
        head.createEl("h1", { cls: "op-cosmos-heading", text: headingText });
        const linkedPct = ds.summary.linkedPct;
        const meta = head.createDiv({ cls: "op-cosmos-domain-meta" });
        const linkedSpan = meta.createSpan();
        linkedSpan.appendText(`${t.linkedLabel} `);
        linkedSpan.createEl("strong", { text: `${linkedPct}%` });
        meta.createSpan({ text: "·" });
        meta.createSpan({ text: t.cosmosAreasSummary(ds.domains.length) });
        const bar = head.createDiv({ cls: "op-cosmos-hairline-bar" });
        bar.createDiv({ cls: "op-cosmos-hairline-fill" }).setCssProps({
          "--op-bar-w": `${linkedPct}%`
        });
        if (this.sourceMode === "showcase") {
          head.createDiv({
            cls: "op-cosmos-compare-pill",
            text: t.showcaseCompareHint(
              this.showcaseDataset.summary.linkedPct,
              this.vaultDataset.summary.linkedPct
            )
          });
        } else if (ds.matchedSlotCount === 0 && !ds.hasExplicitMapping) {
          const cue = head.createDiv({ cls: "op-cosmos-unmapped-cue" });
          cue.createSpan({ cls: "op-cosmos-unmapped-text", text: t.unmappedHint });
          const cfgLink = cue.createEl("button", {
            cls: "op-cosmos-unmapped-link",
            text: t.configureOrbitsBtn,
            attr: { type: "button" }
          });
          cfgLink.addEventListener("click", () => this.plugin.openCosmosSettings());
        }
        const grid = body.createDiv({ cls: "op-cosmos-chaos-grid" });
        const orphanBtn = grid.createEl("button", {
          cls: `op-cosmos-chaos-cell is-interactive ${this.pathologyFilter === "orphan" ? "is-active" : ""}`,
          attr: {
            type: "button",
            "aria-pressed": String(this.pathologyFilter === "orphan")
          }
        });
        orphanBtn.createDiv({
          cls: "op-cosmos-chaos-val",
          text: ds.summary.orphanCount.toLocaleString()
        });
        orphanBtn.createDiv({ cls: "op-cosmos-chaos-lbl", text: t.statOrphans });
        orphanBtn.addEventListener("click", () => this.togglePathologyFilter("orphan"));
        const brokenBtn = grid.createEl("button", {
          cls: `op-cosmos-chaos-cell is-interactive ${this.pathologyFilter === "broken" ? "is-active" : ""}`,
          attr: {
            type: "button",
            "aria-pressed": String(this.pathologyFilter === "broken")
          }
        });
        brokenBtn.createDiv({
          cls: "op-cosmos-chaos-val",
          text: ds.summary.brokenLinks.toLocaleString()
        });
        brokenBtn.createDiv({ cls: "op-cosmos-chaos-lbl", text: t.statBroken });
        brokenBtn.addEventListener("click", () => this.togglePathologyFilter("broken"));
        const dupCell = grid.createDiv({ cls: "op-cosmos-chaos-cell" });
        dupCell.createDiv({
          cls: "op-cosmos-chaos-val",
          text: ds.summary.duplicateGroupCount.toLocaleString()
        });
        dupCell.createDiv({ cls: "op-cosmos-chaos-lbl", text: t.statDuplicates });
        const mocCell = grid.createDiv({ cls: "op-cosmos-chaos-cell" });
        mocCell.createDiv({ cls: "op-cosmos-chaos-val", text: `${ds.summary.mocCoveragePct}%` });
        mocCell.createDiv({ cls: "op-cosmos-chaos-lbl", text: t.statMoc });
        if (!isAfterPhase) {
          const pathSec = body.createDiv({ cls: "op-cosmos-sec" });
          const pathHead = pathSec.createDiv({ cls: "op-cosmos-sec-head" });
          pathHead.createSpan({ text: t.pathologySectionTitle });
          pathHead.createSpan({
            cls: "op-cosmos-sec-count",
            text: ds.summary.totalNotes.toLocaleString()
          });
          const pathList = pathSec.createDiv({ cls: "op-cosmos-list" });
          const filterItems = [
            { id: "all", label: t.filterAll, count: ds.summary.totalNotes, color: "#9ba4b5" },
            { id: "orphan", label: t.filterOrphan, count: ds.summary.orphanCount, color: "#e56b6b" },
            { id: "broken", label: t.filterBroken, count: ds.summary.brokenLinks, color: "#e56b6b" },
            {
              id: "duplicate",
              label: t.filterDuplicate,
              count: ds.summary.duplicateGroupCount,
              color: "#dfc088"
            },
            {
              id: "missingDomain",
              label: t.filterMissingDomain,
              count: ds.summary.missingDomainCount,
              color: "#dfc088"
            }
          ];
          for (const item of filterItems) {
            const row = pathList.createEl("button", {
              cls: `op-cosmos-row ${this.pathologyFilter === item.id ? "is-active" : ""}`,
              attr: { type: "button" }
            });
            row.createSpan({ cls: "op-cosmos-dot" }).setCssProps({ "--op-dot-color": item.color });
            row.createSpan({ cls: "op-cosmos-row-title", text: item.label });
            row.createSpan({ cls: "op-cosmos-row-num", text: item.count.toLocaleString() });
            row.addEventListener("click", () => {
              this.pathologyFilter = item.id;
              this.cosmosEngine?.setFilter(item.id);
              this.renderLeftSheet();
            });
          }
        } else {
          if (ds.projects.length > 0) {
            const projSec = body.createDiv({ cls: "op-cosmos-sec" });
            const projHead = projSec.createDiv({ cls: "op-cosmos-sec-head" });
            projHead.createSpan({ text: t.projectSectionTitle });
            projHead.createSpan({ cls: "op-cosmos-sec-count", text: String(ds.projects.length) });
            const projList = projSec.createDiv({ cls: "op-cosmos-list" });
            for (const proj of ds.projects) {
              const active = this.focusedProject === proj.id;
              const row = projList.createEl("button", {
                cls: `op-cosmos-row ${active ? "is-active" : ""}`,
                attr: { type: "button", title: proj.name }
              });
              row.appendChild(createRoleGlyphSvg(doc, "project"));
              row.createSpan({ cls: "op-cosmos-row-title", text: proj.short });
              if (proj.isMultiDomain) {
                row.createSpan({
                  cls: "op-cosmos-row-cue is-project",
                  text: t.projectMultiDomainBadge(proj.areaLinks.length)
                });
              } else if (proj.areaLinks.length === 0) {
                row.createSpan({ cls: "op-cosmos-row-cue", text: t.projectUnlinkedBadge });
              }
              row.createSpan({ cls: "op-cosmos-row-num", text: proj.count.toLocaleString() });
              row.addEventListener("mouseenter", () => this.cosmosEngine?.setHoveredProject(proj.id));
              row.addEventListener("mouseleave", () => this.cosmosEngine?.setHoveredProject(null));
              row.addEventListener("click", () => {
                this.selectProjectFocus(this.focusedProject === proj.id ? null : proj.id);
              });
            }
          }
          if (ds.domains.length > 0) {
            const areaSec = body.createDiv({ cls: "op-cosmos-sec" });
            const areaHead = areaSec.createDiv({ cls: "op-cosmos-sec-head" });
            areaHead.createSpan({ text: t.areaSectionTitle });
            areaHead.createSpan({ cls: "op-cosmos-sec-count", text: String(ds.domains.length) });
            const areaList = areaSec.createDiv({ cls: "op-cosmos-list" });
            for (const dom of ds.domains) {
              const active = this.focusedDomain === dom.id;
              const rowGroup = areaList.createDiv({
                cls: `op-cosmos-row-group ${active ? "is-active" : ""}`
              });
              rowGroup.addEventListener("mouseenter", () => this.cosmosEngine?.setHoveredDomain(dom.id));
              rowGroup.addEventListener("mouseleave", () => this.cosmosEngine?.setHoveredDomain(null));
              const mainBtn = rowGroup.createEl("button", {
                cls: "op-cosmos-row-main",
                attr: { type: "button", title: dom.name }
              });
              mainBtn.createSpan({ cls: "op-cosmos-dot" }).setCssProps({ "--op-dot-color": dom.color });
              mainBtn.createSpan({ cls: "op-cosmos-row-title", text: dom.short });
              mainBtn.createSpan({ cls: "op-cosmos-row-num", text: dom.count.toLocaleString() });
              mainBtn.addEventListener("click", () => {
                this.selectDomainFocus(this.focusedDomain === dom.id ? null : dom.id);
              });
              mainBtn.addEventListener("dblclick", () => this.enterVoyage(dom.id));
              const flyBtn = rowGroup.createEl("button", {
                cls: "op-cosmos-fly-link",
                text: t.flyInBtn,
                attr: { type: "button", "aria-label": `${t.flyInBtn}: ${dom.name}` }
              });
              flyBtn.addEventListener("click", () => this.enterVoyage(dom.id));
            }
          }
          if (ds.archives.length > 0) {
            const ringCounts = computeRingNoteCounts(ds);
            body.createDiv({
              cls: "op-cosmos-archive-footer",
              text: t.archiveFooter(ds.archives.length, ringCounts[4])
            });
          }
        }
        if (this.sourceMode === "showcase") {
          const card = body.createDiv({ cls: "op-cosmos-showcase-card" });
          card.createEl("h3", { cls: "op-cosmos-showcase-title", text: t.showcaseCardTitle });
          card.createEl("p", { cls: "op-cosmos-showcase-body", text: t.showcaseCardBody });
          card.createEl("a", {
            cls: "op-cosmos-showcase-cta",
            text: t.showcaseCardCta,
            attr: {
              href: ORRERY_COSMOS_REF_URL,
              target: "_blank",
              rel: "noopener"
            }
          });
        }
      }
      renderInspector() {
        const panel = this.inspectorEl;
        if (!panel) return;
        if (this.isEmptyVault || !this.hasInspectorSelection) {
          panel.hidden = true;
          panel.empty();
          return;
        }
        panel.hidden = false;
        panel.empty();
        const doc = this.getOwnerDoc();
        const t = this.copy;
        const ds = this.activeDataset;
        const addCloseBtn = (topEl) => {
          const closeBtn = topEl.createEl("button", {
            cls: "op-cosmos-close-btn",
            attr: {
              type: "button",
              "aria-label": t.closeInspectorLabel,
              title: t.closeInspectorLabel
            }
          });
          closeBtn.appendChild(
            createIconSvg(doc, 14, [
              ["line", { x1: 18, y1: 6, x2: 6, y2: 18 }],
              ["line", { x1: 6, y1: 6, x2: 18, y2: 18 }]
            ])
          );
          closeBtn.addEventListener("click", () => this.closeInspector());
        };
        if (this.viewMode === "voyage" && this.selectedSectorNode) {
          const node = this.selectedSectorNode;
          const top = panel.createDiv({ cls: "op-cosmos-insp-top" });
          const headWrap = top.createDiv({ cls: "op-cosmos-insp-head-wrap" });
          const roleEl = headWrap.createDiv({
            cls: `op-cosmos-insp-role ${node.role === "wiki" ? "is-wiki" : ""}`
          });
          roleEl.appendChild(createRoleGlyphSvg(doc, node.role));
          roleEl.createSpan({ text: t.sectorRoles[node.role].label });
          headWrap.createEl("h2", {
            cls: "op-cosmos-insp-title",
            text: formatSectorNodeTitle(node.note)
          });
          addCloseBtn(top);
          panel.createDiv({
            cls: "op-cosmos-insp-path",
            text: formatDisplayPath(node.note.relPath)
          });
          this.renderMetricsSplit(panel, node.inIds.length, node.outIds.length);
          this.renderNoteActionCta(panel, node.note.relPath);
          const outNodes = node.outIds.map((id) => this.sectorNodeById.get(id)).filter((n) => Boolean(n));
          const inNodes = node.inIds.map((id) => this.sectorNodeById.get(id)).filter((n) => Boolean(n));
          if (outNodes.length === 0 && inNodes.length === 0) {
            panel.createEl("p", { cls: "op-cosmos-insp-prose", text: t.reconNoNeighbors });
          } else {
            if (outNodes.length > 0) {
              this.renderSectorNeighborList(panel, t.inspOutSectionTitle, outNodes);
            }
            if (inNodes.length > 0) {
              this.renderSectorNeighborList(panel, t.inspInSectionTitle, inNodes);
            }
          }
          return;
        }
        if (this.selectedNote) {
          const note = this.selectedNote;
          const role = classifySectorNodeRole(note);
          const top = panel.createDiv({ cls: "op-cosmos-insp-top" });
          const headWrap = top.createDiv({ cls: "op-cosmos-insp-head-wrap" });
          const roleEl = headWrap.createDiv({
            cls: `op-cosmos-insp-role ${role === "wiki" ? "is-wiki" : ""}`
          });
          roleEl.appendChild(createRoleGlyphSvg(doc, role));
          roleEl.createSpan({ text: t.sectorRoles[role].label });
          headWrap.createEl("h2", { cls: "op-cosmos-insp-title", text: note.title });
          addCloseBtn(top);
          panel.createDiv({
            cls: "op-cosmos-insp-path",
            text: formatDisplayPath(note.relPath)
          });
          this.renderMetricsSplit(panel, note.inDeg, note.outDeg);
          this.renderNoteActionCta(panel, note.relPath);
          const outNotes = this.directedNeighbors.outMap.get(note.id) ?? [];
          const inNotes = this.directedNeighbors.inMap.get(note.id) ?? [];
          if (outNotes.length === 0 && inNotes.length === 0) {
            panel.createEl("p", { cls: "op-cosmos-insp-prose", text: t.reconNoNeighbors });
          } else {
            if (outNotes.length > 0) {
              this.renderCosmosNeighborList(panel, t.inspOutSectionTitle, outNotes);
            }
            if (inNotes.length > 0) {
              this.renderCosmosNeighborList(panel, t.inspInSectionTitle, inNotes);
            }
          }
          return;
        }
        const activeProject = this.focusedProject !== null ? ds.projects.find((p) => p.id === this.focusedProject) ?? null : null;
        if (activeProject) {
          const top = panel.createDiv({ cls: "op-cosmos-insp-top" });
          const headWrap = top.createDiv({ cls: "op-cosmos-insp-head-wrap" });
          const roleEl = headWrap.createDiv({ cls: "op-cosmos-insp-role" });
          roleEl.appendChild(createRoleGlyphSvg(doc, "project"));
          roleEl.createSpan({ text: t.reconProjectRole });
          headWrap.createEl("h2", { cls: "op-cosmos-insp-title", text: activeProject.name });
          addCloseBtn(top);
          panel.createEl("p", {
            cls: "op-cosmos-insp-prose",
            text: activeProject.areaLinks.length > 0 ? t.reconProjectDesc(
              activeProject.count,
              activeProject.areaLinks.length,
              activeProject.resourceLinkCount
            ) : t.reconProjectUnlinkedDesc(activeProject.count)
          });
          if (activeProject.areaLinks.length > 0) {
            const sec = panel.createDiv({ cls: "op-cosmos-sec" });
            const secHead = sec.createDiv({ cls: "op-cosmos-sec-head" });
            secHead.createSpan({ text: t.reconProjectLinkedAreasTitle });
            secHead.createSpan({
              cls: "op-cosmos-sec-count",
              text: String(activeProject.areaLinks.length)
            });
            const list = sec.createDiv({ cls: "op-cosmos-list" });
            const maxLinks = Math.max(1, activeProject.areaLinks[0]?.linkCount ?? 1);
            for (const link of activeProject.areaLinks) {
              const dom = ds.domains[link.domainIdx];
              if (!dom) continue;
              const pct = Math.max(10, Math.round(link.linkCount / maxLinks * 100));
              const row = list.createEl("button", {
                cls: "op-cosmos-row",
                attr: { type: "button" }
              });
              row.createSpan({ cls: "op-cosmos-dot" }).setCssProps({ "--op-dot-color": dom.color });
              row.createSpan({ cls: "op-cosmos-bridge-name", text: dom.short });
              const track = row.createSpan({ cls: "op-cosmos-bridge-track" });
              track.createSpan({ cls: "op-cosmos-bridge-fill" }).setCssProps({
                "--op-bar-w": `${pct}%`,
                "--op-dot-color": dom.color
              });
              row.createSpan({
                cls: "op-cosmos-row-num",
                text: t.reconProjectLinksUnit(link.linkCount)
              });
              row.addEventListener("click", () => this.selectDomainFocus(dom.id));
            }
          }
          return;
        }
        const activeDomain = this.focusedDomain !== null ? ds.domains[this.focusedDomain] ?? null : null;
        if (activeDomain) {
          const callers = ds.projects.map((proj) => {
            const hit = proj.areaLinks.find((l) => l.domainIdx === activeDomain.id);
            return hit && hit.linkCount > 0 ? { project: proj, linkCount: hit.linkCount } : null;
          }).filter((x) => x !== null).sort((a, b) => b.linkCount - a.linkCount);
          const top = panel.createDiv({ cls: "op-cosmos-insp-top" });
          const headWrap = top.createDiv({ cls: "op-cosmos-insp-head-wrap" });
          const roleEl = headWrap.createDiv({ cls: "op-cosmos-insp-role is-area" });
          roleEl.createSpan({ cls: "op-cosmos-dot" }).setCssProps({
            "--op-dot-color": activeDomain.color
          });
          roleEl.createSpan({ text: t.reconAreaRole });
          headWrap.createEl("h2", { cls: "op-cosmos-insp-title", text: activeDomain.name });
          addCloseBtn(top);
          panel.createEl("p", {
            cls: "op-cosmos-insp-prose",
            text: callers.length > 0 ? t.reconAreaDesc(activeDomain.count, callers.length) : t.reconAreaNoCallers(activeDomain.count)
          });
          const enterBtn = panel.createEl("button", {
            cls: "op-cosmos-cta-ivory",
            attr: { type: "button" }
          });
          enterBtn.appendChild(
            createIconSvg(doc, 14, [
              ["circle", { cx: 12, cy: 12, r: 10 }],
              ["polygon", { points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" }]
            ])
          );
          enterBtn.createSpan({ text: t.reconOpenSectorBtn });
          enterBtn.addEventListener("click", () => this.enterVoyage(activeDomain.id));
          if (callers.length > 0) {
            const sec = panel.createDiv({ cls: "op-cosmos-sec" });
            const secHead = sec.createDiv({ cls: "op-cosmos-sec-head" });
            secHead.createSpan({ text: t.reconAreaCallersTitle });
            secHead.createSpan({ cls: "op-cosmos-sec-count", text: String(callers.length) });
            const list = sec.createDiv({ cls: "op-cosmos-list" });
            for (const item of callers) {
              const row = list.createEl("button", {
                cls: "op-cosmos-row",
                attr: { type: "button" }
              });
              row.appendChild(createRoleGlyphSvg(doc, "project"));
              row.createSpan({ cls: "op-cosmos-row-title", text: item.project.short });
              row.createSpan({
                cls: "op-cosmos-row-num",
                text: t.reconAreaCallerUnit(item.linkCount)
              });
              row.addEventListener("click", () => this.selectProjectFocus(item.project.id));
            }
          }
        }
      }
      renderMetricsSplit(parent, inCount, outCount) {
        const t = this.copy;
        const split = parent.createDiv({ cls: "op-cosmos-metrics-split" });
        const inCol = split.createDiv({ cls: "op-cosmos-metric-col" });
        inCol.createDiv({ cls: "op-cosmos-metric-num is-in", text: String(inCount) });
        inCol.createDiv({ cls: "op-cosmos-metric-lbl", text: t.inspInLinksLabel });
        const outCol = split.createDiv({ cls: "op-cosmos-metric-col" });
        outCol.createDiv({ cls: "op-cosmos-metric-num is-out", text: String(outCount) });
        outCol.createDiv({ cls: "op-cosmos-metric-lbl", text: t.inspOutLinksLabel });
      }
      renderNoteActionCta(parent, relPath) {
        const doc = this.getOwnerDoc();
        const t = this.copy;
        if (this.sourceMode === "vault") {
          const btn = parent.createEl("button", {
            cls: "op-cosmos-cta-ivory",
            attr: { type: "button" }
          });
          btn.createSpan({ text: t.reconOpenNote });
          btn.appendChild(
            createIconSvg(doc, 13, [
              ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }],
              ["polyline", { points: "15 3 21 3 21 9" }],
              ["line", { x1: 10, y1: 14, x2: 21, y2: 3 }]
            ])
          );
          btn.addEventListener("click", () => {
            void this.app.workspace.openLinkText(relPath, "", false);
          });
          return;
        }
        parent.createDiv({
          cls: "op-cosmos-example-badge",
          text: t.showcaseExampleBadge
        });
      }
      renderSectorNeighborList(parent, title, nodes) {
        const doc = this.getOwnerDoc();
        const t = this.copy;
        const sec = parent.createDiv({ cls: "op-cosmos-sec" });
        const head = sec.createDiv({ cls: "op-cosmos-sec-head" });
        head.createSpan({ text: title });
        head.createSpan({ cls: "op-cosmos-sec-count", text: String(nodes.length) });
        const list = sec.createDiv({ cls: "op-cosmos-list" });
        for (const nb of nodes.slice(0, 10)) {
          const row = list.createEl("button", {
            cls: "op-cosmos-row",
            attr: { type: "button" }
          });
          row.appendChild(createRoleGlyphSvg(doc, nb.role));
          row.createSpan({ cls: "op-cosmos-row-title", text: formatSectorNodeTitle(nb.note) });
          row.createSpan({ cls: roleCueClass(nb.role), text: t.sectorRoles[nb.role].short });
          row.addEventListener("mouseenter", () => this.voyageEngine?.setHoveredNode(nb.id));
          row.addEventListener("mouseleave", () => this.voyageEngine?.setHoveredNode(null));
          row.addEventListener("click", () => this.selectSectorNodeById(nb.id));
        }
      }
      renderCosmosNeighborList(parent, title, notes) {
        const doc = this.getOwnerDoc();
        const t = this.copy;
        const sec = parent.createDiv({ cls: "op-cosmos-sec" });
        const head = sec.createDiv({ cls: "op-cosmos-sec-head" });
        head.createSpan({ text: title });
        head.createSpan({ cls: "op-cosmos-sec-count", text: String(notes.length) });
        const list = sec.createDiv({ cls: "op-cosmos-list" });
        for (const nb of notes.slice(0, 10)) {
          const nbRole = classifySectorNodeRole(nb);
          const row = list.createEl("button", {
            cls: "op-cosmos-row",
            attr: { type: "button" }
          });
          row.appendChild(createRoleGlyphSvg(doc, nbRole));
          row.createSpan({ cls: "op-cosmos-row-title", text: nb.title });
          row.createSpan({ cls: roleCueClass(nbRole), text: t.sectorRoles[nbRole].short });
          row.addEventListener("click", () => {
            this.selectedNote = nb;
            this.focusedDomain = null;
            this.focusedProject = null;
            this.cosmosEngine?.setSelectedNoteId(nb.id);
            this.renderInspector();
            this.syncCanvasVisibilityAndInsets();
          });
        }
      }
      renderBottomCapsule() {
        const cap = this.bottomCapsuleEl;
        if (!cap) return;
        if (this.isEmptyVault) {
          cap.hidden = true;
          cap.empty();
          return;
        }
        cap.hidden = false;
        cap.empty();
        this.scrubAfterLabelEl = null;
        const doc = this.getOwnerDoc();
        const t = this.copy;
        const ds = this.activeDataset;
        if (this.viewMode === "voyage") {
          const roleCounts = this.sectorGraph?.roleCounts;
          for (const role of SECTOR_ROLE_ORDER) {
            const count = roleCounts ? roleCounts[role] : 0;
            const active = this.sectorRoleFilter === role;
            const btn = cap.createEl("button", {
              cls: `op-cosmos-cap-btn ${active ? "is-active" : ""}`,
              attr: { type: "button", "aria-pressed": String(active) }
            });
            btn.appendChild(createRoleGlyphSvg(doc, role));
            btn.createSpan({ text: t.sectorRoles[role].short });
            btn.createSpan({ cls: "op-cosmos-cap-count", text: String(count) });
            btn.addEventListener("click", () => {
              const next = this.sectorRoleFilter === role ? null : role;
              this.sectorRoleFilter = next;
              this.voyageEngine?.setRoleFilter(next);
              this.renderBottomCapsule();
            });
          }
          cap.createSpan({ cls: "op-cosmos-cap-sep", attr: { "aria-hidden": "true" } });
          const labelBtn = cap.createEl("button", {
            cls: `op-cosmos-cap-btn ${this.sectorLabelMode === "all" ? "is-active" : ""}`,
            attr: { type: "button", "aria-pressed": String(this.sectorLabelMode === "all") }
          });
          labelBtn.appendChild(
            createIconSvg(doc, 12, [
              ["path", { d: "M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" }],
              ["line", { x1: 7, y1: 7, x2: 7.01, y2: 7 }]
            ])
          );
          labelBtn.createSpan({
            text: this.sectorLabelMode === "core" ? t.sectorLabelModeCore : t.sectorLabelModeAll
          });
          labelBtn.addEventListener("click", () => {
            const next = this.sectorLabelMode === "core" ? "all" : "core";
            this.sectorLabelMode = next;
            this.voyageEngine?.setLabelMode(next);
            this.renderBottomCapsule();
          });
          if ((this.sectorGraph?.cometIds.length ?? 0) > 0) {
            const cometBtn = cap.createEl("button", {
              cls: "op-cosmos-cap-btn",
              attr: { type: "button", title: t.voyageCometTitle }
            });
            cometBtn.appendChild(
              createIconSvg(doc, 12, [
                ["circle", { cx: 12, cy: 12, r: 9 }],
                ["circle", { cx: 12, cy: 12, r: 5 }],
                ["circle", { cx: 12, cy: 12, r: 1.5 }]
              ])
            );
            cometBtn.createSpan({ text: t.voyageCometBtn });
            cometBtn.addEventListener("click", () => {
              this.voyageEngine?.focusNextComet();
            });
          }
          cap.createSpan({ cls: "op-cosmos-cap-sep", attr: { "aria-hidden": "true" } });
          const coreEdge = cap.createSpan({ cls: "op-cosmos-cap-edge" });
          coreEdge.createSpan({ cls: "op-cosmos-line-core", attr: { "aria-hidden": "true" } });
          coreEdge.createSpan({ text: t.sectorLegendCoreEdge });
          const regEdge = cap.createSpan({ cls: "op-cosmos-cap-edge" });
          regEdge.createSpan({ cls: "op-cosmos-line-reg", attr: { "aria-hidden": "true" } });
          regEdge.createSpan({ text: t.sectorLegendRegularEdge });
          cap.createSpan({ cls: "op-cosmos-cap-edge is-dir", text: t.sectorLegendDirection });
          return;
        }
        const isAfterPhase = this.morph >= 0.65;
        cap.createSpan({ cls: "op-cosmos-cap-edge", text: t.scrubBefore });
        const range = cap.createEl("input", {
          cls: "op-cosmos-scrub-range",
          attr: {
            type: "range",
            min: "0",
            max: "1000",
            value: String(Math.round(this.morph * 1e3)),
            "aria-label": t.scrubAfter
          }
        });
        range.addEventListener("input", () => {
          const prevAfter = this.morph >= 0.65;
          const next = Math.max(0, Math.min(1, Number(range.value) / 1e3));
          this.morph = next;
          this.cosmosEngine?.setMorph(next);
          const nextAfter = next >= 0.65;
          if (this.scrubAfterLabelEl) {
            this.scrubAfterLabelEl.toggleClass("is-bright", nextAfter);
          }
          if (prevAfter !== nextAfter) {
            this.renderLeftSheet();
            this.syncTier1CapsuleFilterVisibility(cap, nextAfter);
          }
        });
        this.scrubAfterLabelEl = cap.createSpan({
          cls: `op-cosmos-cap-edge ${isAfterPhase ? "is-bright" : ""}`,
          text: t.scrubAfter
        });
        const filterSlot = cap.createSpan({
          cls: `op-cosmos-cap-filters ${isAfterPhase && ds.notes.length > 0 ? "" : "is-hidden"}`
        });
        this.populateTier1CapsuleFilters(filterSlot);
      }
      syncTier1CapsuleFilterVisibility(cap, show) {
        const slot = cap.querySelector(".op-cosmos-cap-filters");
        if (slot) {
          slot.toggleClass("is-hidden", !(show && this.activeDataset.notes.length > 0));
        }
      }
      populateTier1CapsuleFilters(slot) {
        slot.empty();
        const t = this.copy;
        const ds = this.activeDataset;
        slot.createSpan({ cls: "op-cosmos-cap-sep", attr: { "aria-hidden": "true" } });
        const allBtn = slot.createEl("button", {
          cls: `op-cosmos-cap-btn ${this.activeRingFilter === null ? "is-active" : ""}`,
          text: t.ringAll,
          attr: { type: "button", "aria-pressed": String(this.activeRingFilter === null) }
        });
        allBtn.addEventListener("click", () => {
          this.activeRingFilter = null;
          this.cosmosEngine?.setRingFilter(null);
          this.populateTier1CapsuleFilters(slot);
        });
        for (const ring of ds.paraRings) {
          if (!ring.visible) continue;
          const active = this.activeRingFilter === ring.id;
          const btn = slot.createEl("button", {
            cls: `op-cosmos-cap-btn ${active ? "is-active" : ""}`,
            attr: { type: "button", "aria-pressed": String(active) }
          });
          btn.createSpan({ cls: "op-cosmos-ring-dot", attr: { "aria-hidden": "true" } }).setCssProps({
            "--op-dot-color": ring.color
          });
          btn.createSpan({ text: ring.label });
          btn.addEventListener("click", () => {
            const next = this.activeRingFilter === ring.id ? null : ring.id;
            this.activeRingFilter = next;
            this.cosmosEngine?.setRingFilter(next);
            this.populateTier1CapsuleFilters(slot);
          });
        }
        slot.createSpan({ cls: "op-cosmos-cap-sep", attr: { "aria-hidden": "true" } });
        const lensName = this.lens === "default" ? t.lensDefault : this.lens === "vitality" ? t.lensVitality : t.lensCode;
        const lensBtn = slot.createEl("button", {
          cls: `op-cosmos-cap-btn ${this.lens !== "default" ? "is-active" : ""}`,
          text: t.lensCycleLabel(lensName),
          attr: { type: "button" }
        });
        lensBtn.addEventListener("click", () => {
          const idx = LENS_CYCLE.indexOf(this.lens);
          const next = LENS_CYCLE[(idx + 1) % LENS_CYCLE.length];
          this.lens = next;
          this.cosmosEngine?.setLens(next);
          this.populateTier1CapsuleFilters(slot);
        });
      }
      renderEmptyOverlay() {
        const overlay = this.emptyOverlayEl;
        if (!overlay) return;
        if (!this.isEmptyVault) {
          overlay.hidden = true;
          overlay.empty();
          return;
        }
        overlay.hidden = false;
        overlay.empty();
        const doc = this.getOwnerDoc();
        const t = this.copy;
        const card = overlay.createDiv({ cls: "op-cosmos-empty-card" });
        card.appendChild(createBrandOrbitEmblem(doc, 46));
        card.createEl("h2", { cls: "op-cosmos-empty-title", text: t.emptyVaultTitle });
        card.createEl("p", { cls: "op-cosmos-insp-prose", text: t.emptyVaultDesc });
        const actions = card.createDiv({ cls: "op-cosmos-empty-actions" });
        const showcaseBtn = actions.createEl("button", {
          cls: "op-cosmos-cta-ivory",
          text: t.emptyVaultShowcaseBtn,
          attr: { type: "button" }
        });
        showcaseBtn.addEventListener("click", () => this.setSourceMode("showcase"));
        const configBtn = actions.createEl("button", {
          cls: "op-cosmos-cta-subtle",
          text: t.configureOrbitsBtn,
          attr: { type: "button" }
        });
        configBtn.addEventListener("click", () => this.plugin.openCosmosSettings());
      }
      clampTooltipPoint(px, py) {
        const shell = this.shellEl;
        const maxW = shell ? Math.max(16, shell.clientWidth - 290) : 900;
        const maxH = shell ? Math.max(64, shell.clientHeight - 108) : 640;
        return {
          x: Math.min(Math.max(16, px + 14), maxW),
          y: Math.min(Math.max(64, py + 14), maxH)
        };
      }
      showCosmosTooltip(note, px, py) {
        const tip = this.tooltipEl;
        if (!tip) return;
        const doc = this.getOwnerDoc();
        const t = this.copy;
        const role = classifySectorNodeRole(note);
        const pt = this.clampTooltipPoint(px, py);
        tip.empty();
        const head = tip.createDiv({ cls: "op-cosmos-tooltip-head" });
        head.appendChild(createRoleGlyphSvg(doc, role));
        head.createSpan({ cls: "op-cosmos-tooltip-title", text: note.title });
        head.createSpan({ cls: roleCueClass(role), text: t.sectorRoles[role].short });
        tip.createDiv({
          cls: "op-cosmos-tooltip-meta",
          text: formatNoteOwner(note, this.activeDataset, t)
        });
        tip.createDiv({
          cls: "op-cosmos-tooltip-links",
          text: formatDisplayPath(note.relPath)
        });
        tip.setCssProps({ left: `${Math.round(pt.x)}px`, top: `${Math.round(pt.y)}px` });
        tip.hidden = false;
      }
      showSectorTooltip(node, px, py) {
        const tip = this.tooltipEl;
        if (!tip) return;
        const doc = this.getOwnerDoc();
        const t = this.copy;
        const pt = this.clampTooltipPoint(px, py);
        tip.empty();
        const head = tip.createDiv({ cls: "op-cosmos-tooltip-head" });
        head.appendChild(createRoleGlyphSvg(doc, node.role));
        head.createSpan({
          cls: "op-cosmos-tooltip-title",
          text: formatSectorNodeTitle(node.note)
        });
        head.createSpan({ cls: roleCueClass(node.role), text: t.sectorRoles[node.role].short });
        tip.createDiv({
          cls: "op-cosmos-tooltip-meta",
          text: formatNoteOwner(node.note, this.activeDataset, t)
        });
        tip.createDiv({
          cls: "op-cosmos-tooltip-links",
          text: t.sectorTooltipLinks(node.inIds.length, node.outIds.length, node.tier <= 1)
        });
        tip.setCssProps({ left: `${Math.round(pt.x)}px`, top: `${Math.round(pt.y)}px` });
        tip.hidden = false;
      }
      hideTooltip() {
        if (this.tooltipEl) {
          this.tooltipEl.hidden = true;
        }
      }
    };
  }
});

// src/cosmos/folder-suggest.ts
var import_obsidian3, VaultFolderSuggest;
var init_folder_suggest = __esm({
  "src/cosmos/folder-suggest.ts"() {
    "use strict";
    import_obsidian3 = require("obsidian");
    init_obsidian_graph();
    VaultFolderSuggest = class extends import_obsidian3.AbstractInputSuggest {
      constructor(app, inputEl, onPick, excludeSet) {
        super(app, inputEl);
        this.onPick = onPick;
        this.excludeSet = excludeSet;
        this.limit = 40;
      }
      getSuggestions(query) {
        const q = query.trim().toLowerCase();
        const excluded = this.excludeSet();
        const allFolders = listObsidianVaultFolders(this.app);
        return allFolders.filter((folder) => {
          const lower = folder.toLowerCase();
          if (excluded.has(lower)) return false;
          return !q || lower.includes(q);
        });
      }
      renderSuggestion(folder, el) {
        el.setText(folder);
      }
      selectSuggestion(folder) {
        this.setValue("");
        this.close();
        this.onPick(folder);
      }
    };
  }
});

// src/cosmos/cosmos-settings.ts
function formatSummaryMeta(settings, lang) {
  const sc = COSMOS_SETTINGS_COPY[lang];
  const visibleCount = COSMOS_RING_ORDER.filter((id) => settings.rings[id].visible).length;
  const mappedSlots = COSMOS_SLOT_ORDER.filter((slot) => settings.folders[slot].length > 0).length;
  if (mappedSlots > 0) {
    return sc.foldSummaryMapped(visibleCount, COSMOS_RING_ORDER.length, mappedSlots);
  }
  return sc.foldSummaryAuto(visibleCount, COSMOS_RING_ORDER.length);
}
function renderCosmosSettingsFold(containerEl, app, plugin, lang, openState, onToggleOpen, shouldHighlightScroll = false) {
  const sc = COSMOS_SETTINGS_COPY[lang];
  plugin.pluginSettings.cosmos = normalizeCosmosOrbitSettings(plugin.pluginSettings.cosmos);
  const fold = containerEl.createEl("details", { cls: "op-set-fold op-orbit-fold" });
  fold.open = openState || shouldHighlightScroll;
  if (shouldHighlightScroll && !openState) {
    onToggleOpen(true);
  }
  fold.addEventListener("toggle", () => {
    onToggleOpen(fold.open);
  });
  const summary = fold.createEl("summary", { cls: "op-set-fold-summary" });
  summary.createSpan({ text: sc.sectionTitle });
  const metaWrap = summary.createSpan({ cls: "op-fold-summary-right" });
  const summaryMetaEl = metaWrap.createSpan({ cls: "op-fold-summary-meta" });
  metaWrap.createSpan({ cls: "op-fold-chevron", text: "▾", attr: { "aria-hidden": "true" } });
  const bodyEl = fold.createDiv({ cls: "op-fold-body op-orbit-body" });
  const activeSuggests = [];
  const updateMeta = () => {
    summaryMetaEl.setText(formatSummaryMeta(plugin.pluginSettings.cosmos, lang));
  };
  const commitSettings = (rerenderBody) => {
    plugin.pluginSettings.cosmos = normalizeCosmosOrbitSettings(plugin.pluginSettings.cosmos);
    updateMeta();
    void plugin.saveSettings();
    if (rerenderBody) {
      renderBody();
    }
  };
  const addFolderToSlot = (slot, rawFolder) => {
    const norm = normalizeVaultFolderPath(rawFolder);
    if (!norm) return false;
    const list = plugin.pluginSettings.cosmos.folders[slot];
    const lower = norm.toLowerCase();
    if (list.some((existing) => existing.toLowerCase() === lower)) {
      return false;
    }
    list.push(norm);
    commitSettings(true);
    return true;
  };
  const removeFolderFromSlot = (slot, folder) => {
    const lower = folder.toLowerCase();
    plugin.pluginSettings.cosmos.folders[slot] = plugin.pluginSettings.cosmos.folders[slot].filter(
      (item) => item.toLowerCase() !== lower
    );
    commitSettings(true);
  };
  const renderBody = () => {
    for (const suggest of activeSuggests) {
      suggest.close();
    }
    activeSuggests.length = 0;
    bodyEl.empty();
    const cosmos = plugin.pluginSettings.cosmos;
    const detected = detectVaultParaFolders(listObsidianVaultFolders(app));
    bodyEl.createEl("p", { cls: "op-orbit-intro", text: sc.sectionDesc });
    const actionStrip = bodyEl.createDiv({ cls: "op-orbit-actions" });
    const detectBtn = actionStrip.createEl("button", {
      cls: "op-orbit-btn",
      text: sc.autoDetectBtn,
      attr: { type: "button" }
    });
    detectBtn.addEventListener("click", () => {
      const scanned = detectVaultParaFolders(listObsidianVaultFolders(app));
      let detectedTotal = 0;
      for (const slot of COSMOS_SLOT_ORDER) {
        const found = scanned[slot];
        detectedTotal += found.length;
        if (found.length > 0) {
          plugin.pluginSettings.cosmos.folders[slot] = [
            ...plugin.pluginSettings.cosmos.folders[slot],
            ...found
          ];
        }
      }
      if (detectedTotal === 0) {
        new import_obsidian4.Notice(sc.detectedNone);
        return;
      }
      commitSettings(true);
      new import_obsidian4.Notice(sc.detectedSummary(detectedTotal));
    });
    const resetBtn = actionStrip.createEl("button", {
      cls: "op-orbit-btn",
      text: sc.resetDefaultsBtn,
      attr: { type: "button" }
    });
    resetBtn.addEventListener("click", () => {
      plugin.pluginSettings.cosmos = createDefaultCosmosOrbitSettings();
      commitSettings(true);
    });
    if (!import_obsidian4.Platform.isMobile) {
      const openBtn = actionStrip.createEl("button", {
        cls: "mod-cta op-orbit-cta",
        text: sc.openCosmosBtn,
        attr: { type: "button" }
      });
      openBtn.addEventListener("click", () => {
        void plugin.activateCosmos();
      });
    }
    const folderSec = bodyEl.createDiv({ cls: "op-orbit-section" });
    const folderHead = folderSec.createDiv({ cls: "op-orbit-section-head" });
    folderHead.createSpan({ cls: "op-orbit-section-title", text: sc.foldersGroupTitle });
    folderHead.createSpan({ cls: "op-orbit-section-desc", text: sc.foldersGroupDesc });
    const slotGrid = folderSec.createDiv({ cls: "op-orbit-slot-grid" });
    for (const slot of COSMOS_SLOT_ORDER) {
      const slotCopy = sc.slots[slot];
      const mapped = cosmos.folders[slot];
      const mappedLower = new Set(mapped.map((f) => f.toLowerCase()));
      const suggestions = detected[slot].filter((f) => !mappedLower.has(f.toLowerCase()));
      const card = slotGrid.createDiv({ cls: "op-orbit-slot-card" });
      const topRow = card.createDiv({ cls: "op-orbit-slot-head" });
      const titleGroup = topRow.createDiv({ cls: "op-orbit-slot-title-wrap" });
      titleGroup.createSpan({
        cls: `op-orbit-dot is-slot-${slot}`,
        attr: { "aria-hidden": "true" }
      });
      titleGroup.createSpan({ cls: "op-orbit-slot-title", text: slotCopy.label });
      topRow.createSpan({ cls: "op-orbit-slot-badge", text: slotCopy.ringHint });
      card.createDiv({ cls: "op-orbit-slot-desc", text: slotCopy.desc });
      const chipRow = card.createDiv({ cls: "op-orbit-chips" });
      if (mapped.length === 0) {
        chipRow.createSpan({ cls: "op-orbit-empty-chip", text: sc.noFoldersMapped });
      } else {
        for (const folder of mapped) {
          const chip = chipRow.createSpan({ cls: "op-orbit-chip" });
          chip.createSpan({ cls: "op-orbit-chip-text", text: folder });
          const rmBtn = chip.createEl("button", {
            cls: "op-orbit-chip-remove",
            text: "×",
            attr: {
              type: "button",
              "aria-label": `${sc.removeFolderLabel}: ${folder}`,
              title: sc.removeFolderLabel
            }
          });
          rmBtn.addEventListener("click", () => removeFolderFromSlot(slot, folder));
        }
      }
      if (suggestions.length > 0) {
        const sugRow = card.createDiv({ cls: "op-orbit-suggestions" });
        sugRow.createSpan({ cls: "op-orbit-suggest-label", text: sc.suggestedFoldersLabel });
        for (const folder of suggestions.slice(0, 4)) {
          const sugBtn = sugRow.createEl("button", {
            cls: "op-orbit-suggest-chip",
            text: `+ ${folder}`,
            attr: { type: "button" }
          });
          sugBtn.addEventListener("click", () => {
            addFolderToSlot(slot, folder);
          });
        }
      }
      const inputRow = card.createDiv({ cls: "op-orbit-input-row" });
      const inputEl = inputRow.createEl("input", {
        cls: "op-orbit-input",
        attr: {
          type: "text",
          placeholder: slotCopy.placeholder,
          "aria-label": slotCopy.label
        }
      });
      const suggest = new VaultFolderSuggest(
        app,
        inputEl,
        (pickedFolder) => {
          addFolderToSlot(slot, pickedFolder);
        },
        () => new Set(plugin.pluginSettings.cosmos.folders[slot].map((f) => f.toLowerCase()))
      );
      activeSuggests.push(suggest);
      const submitInput = () => {
        const val = inputEl.value;
        if (addFolderToSlot(slot, val)) {
          inputEl.value = "";
        }
      };
      inputEl.addEventListener("keydown", (evt) => {
        if (evt.key === "Enter" && inputEl.value.trim()) {
          evt.preventDefault();
          submitInput();
        }
      });
      const addBtn = inputRow.createEl("button", {
        cls: "op-orbit-add-btn",
        text: sc.addFolderBtn,
        attr: { type: "button" }
      });
      addBtn.addEventListener("click", submitInput);
    }
    const ringsSec = bodyEl.createDiv({ cls: "op-orbit-section" });
    const ringsHead = ringsSec.createDiv({ cls: "op-orbit-section-head" });
    ringsHead.createSpan({ cls: "op-orbit-section-title", text: sc.ringsGroupTitle });
    ringsHead.createSpan({ cls: "op-orbit-section-desc", text: sc.ringsGroupDesc });
    const ringsCard = ringsSec.createDiv({ cls: "op-orbit-rings-card" });
    for (const ringId of COSMOS_RING_ORDER) {
      const ringCopy = sc.rings[ringId];
      const ringCfg = cosmos.rings[ringId];
      const row = ringsCard.createDiv({
        cls: `op-orbit-ring-row ${ringCfg.visible ? "" : "is-hidden-ring"}`
      });
      const ringMeta = row.createDiv({ cls: "op-orbit-ring-meta" });
      ringMeta.createSpan({
        cls: `op-orbit-dot is-slot-${ringId}`,
        attr: { "aria-hidden": "true" }
      });
      ringMeta.createSpan({ cls: "op-orbit-ring-code", text: ringCopy.code });
      const nameInput = row.createEl("input", {
        cls: "op-orbit-ring-input",
        attr: {
          type: "text",
          maxlength: "24",
          placeholder: ringCopy.defaultLabel,
          "aria-label": ringCopy.defaultLabel
        }
      });
      nameInput.value = ringCfg.label;
      let lastSavedLabel = ringCfg.label;
      const commitRingLabel = () => {
        const next = nameInput.value.trim().slice(0, 24);
        nameInput.value = next;
        if (next === lastSavedLabel) return;
        lastSavedLabel = next;
        plugin.pluginSettings.cosmos.rings[ringId].label = next;
        commitSettings(false);
      };
      nameInput.addEventListener("change", commitRingLabel);
      nameInput.addEventListener("blur", commitRingLabel);
      const toggleLabel = row.createEl("label", {
        cls: "op-orbit-ring-toggle",
        attr: { title: sc.ringVisibleLabel }
      });
      const checkbox = toggleLabel.createEl("input", {
        cls: "op-orbit-ring-checkbox",
        attr: {
          type: "checkbox",
          "aria-label": `${sc.ringVisibleLabel}: ${ringCopy.defaultLabel}`
        }
      });
      checkbox.checked = ringCfg.visible;
      toggleLabel.createSpan({ cls: "op-orbit-ring-track", attr: { "aria-hidden": "true" } });
      checkbox.addEventListener("change", () => {
        const nextVisible = checkbox.checked;
        if (!nextVisible) {
          const visibleCount = COSMOS_RING_ORDER.filter(
            (id) => plugin.pluginSettings.cosmos.rings[id].visible
          ).length;
          if (visibleCount <= 1) {
            checkbox.checked = true;
            new import_obsidian4.Notice(sc.ringLastVisibleGuard);
            return;
          }
        }
        plugin.pluginSettings.cosmos.rings[ringId].visible = nextVisible;
        row.toggleClass("is-hidden-ring", !nextVisible);
        commitSettings(false);
      });
    }
    const optsEl = bodyEl.createDiv({ cls: "op-orbit-options" });
    new import_obsidian4.Setting(optsEl).setName(sc.autoDetectFallbackName).setDesc(sc.autoDetectFallbackDesc).addToggle(
      (toggle) => toggle.setValue(cosmos.autoDetectFallback).onChange((value) => {
        plugin.pluginSettings.cosmos.autoDetectFallback = value;
        commitSettings(false);
      })
    );
    new import_obsidian4.Setting(optsEl).setName(sc.defaultSourceName).setDesc(sc.defaultSourceDesc).addDropdown(
      (dd) => dd.addOption("vault", sc.defaultSourceVault).addOption("showcase", sc.defaultSourceShowcase).setValue(cosmos.defaultSource).onChange((value) => {
        const mode = value === "showcase" ? "showcase" : "vault";
        plugin.pluginSettings.cosmos.defaultSource = mode;
        commitSettings(false);
      })
    );
    if (!import_obsidian4.Platform.isMobile) {
      new import_obsidian4.Setting(optsEl).setName(sc.showRibbonName).setDesc(sc.showRibbonDesc).addToggle(
        (toggle) => toggle.setValue(cosmos.showCosmosRibbon).onChange((value) => {
          plugin.pluginSettings.cosmos.showCosmosRibbon = value;
          commitSettings(false);
        })
      );
    }
  };
  updateMeta();
  renderBody();
  if (shouldHighlightScroll) {
    fold.addClass("is-highlighted");
    window.setTimeout(() => {
      if (fold.isConnected) {
        fold.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
    window.setTimeout(() => {
      if (fold.isConnected) {
        fold.removeClass("is-highlighted");
      }
    }, 1800);
  }
  return fold;
}
var import_obsidian4;
var init_cosmos_settings = __esm({
  "src/cosmos/cosmos-settings.ts"() {
    "use strict";
    import_obsidian4 = require("obsidian");
    init_copy();
    init_folder_suggest();
    init_obsidian_graph();
    init_orbit_config();
    init_types();
  }
});

// src/cosmos/index.ts
var cosmos_exports = {};
__export(cosmos_exports, {
  ORRERY_COSMOS_REF_URL: () => ORRERY_COSMOS_REF_URL,
  ORRERY_COSMOS_VIEW_TYPE: () => ORRERY_COSMOS_VIEW_TYPE,
  OrreryCosmosView: () => OrreryCosmosView,
  buildCosmosDatasetFromNoteGraph: () => buildCosmosDatasetFromNoteGraph,
  createDefaultCosmosOrbitSettings: () => createDefaultCosmosOrbitSettings,
  normalizeCosmosOrbitSettings: () => normalizeCosmosOrbitSettings,
  readObsidianVaultGraph: () => readObsidianVaultGraph,
  renderCosmosSettingsFold: () => renderCosmosSettingsFold
});
var init_cosmos = __esm({
  "src/cosmos/index.ts"() {
    "use strict";
    init_cosmos_view();
    init_cosmos_settings();
    init_orbit_config();
    init_obsidian_graph();
    init_vault_adapter();
  }
});

// src/start/start-model.ts
function normalizeEmptyTabMode(rawMode, legacyShowBtn) {
  if (rawMode === "start-page" || rawMode === "quick-button" || rawMode === "off") {
    return rawMode;
  }
  if (legacyShowBtn === false) {
    return "off";
  }
  return "start-page";
}
function resolveGreetingPeriod(hour) {
  const safeHour = Number.isFinite(hour) ? (Math.floor(hour) % 24 + 24) % 24 : 12;
  if (safeHour >= 22 || safeHour <= 4) {
    return "late-night";
  }
  if (safeHour <= 11) {
    return "morning";
  }
  if (safeHour <= 17) {
    return "afternoon";
  }
  return "evening";
}
function pad2(n) {
  return String(n).padStart(2, "0");
}
function formatClockTime(date) {
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}
function formatIsoDate(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}
function startOfLocalDayMs(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}
function formatRelativeTime(ts, now, lang) {
  if (!Number.isFinite(ts) || ts <= 0 || !Number.isFinite(now)) {
    return "";
  }
  const diffMs = Math.max(0, now - ts);
  const diffMin = Math.floor(diffMs / MINUTE_MS);
  if (diffMin < 1) {
    return lang === "zh" ? "刚刚" : "Just now";
  }
  if (diffMin < 60) {
    return lang === "zh" ? `${diffMin} 分钟前` : `${diffMin}m ago`;
  }
  const tsDate = new Date(ts);
  const nowDate = new Date(now);
  const calendarDayDiff = Math.round((startOfLocalDayMs(nowDate) - startOfLocalDayMs(tsDate)) / DAY_MS);
  const hhmm = formatClockTime(tsDate);
  if (calendarDayDiff === 0) {
    return lang === "zh" ? `今天 ${hhmm}` : `Today ${hhmm}`;
  }
  if (calendarDayDiff === 1) {
    const hour = tsDate.getHours();
    if (hour >= 18 || hour < 5) {
      return lang === "zh" ? `昨晚 ${hhmm}` : `Last night ${hhmm}`;
    }
    return lang === "zh" ? `昨天 ${hhmm}` : `Yesterday ${hhmm}`;
  }
  if (calendarDayDiff > 1 && calendarDayDiff < 30) {
    return lang === "zh" ? `${calendarDayDiff} 天前` : `${calendarDayDiff}d ago`;
  }
  return formatIsoDate(tsDate);
}
function stripFencedCodeLines(raw) {
  const lines = raw.split(/\r?\n/);
  const kept = [];
  let fenceChar = "";
  let fenceLen = 0;
  for (const line of lines) {
    const trimmed = line.trimStart();
    if (fenceChar) {
      const closeMatch = trimmed.match(/^(`{3,}|~{3,})[ \t]*$/);
      if (closeMatch && closeMatch[1][0] === fenceChar && closeMatch[1].length >= fenceLen) {
        fenceChar = "";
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
  return kept.join("\n");
}
function extractCleanExcerpt(markdown, maxChars = 110) {
  if (typeof markdown !== "string" || markdown.length === 0) {
    return "";
  }
  const limit = Number.isFinite(maxChars) && maxChars > 0 ? Math.floor(maxChars) : 110;
  let text = markdown.replace(/^\uFEFF?---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/, "");
  text = text.replace(/<!--[\s\S]*?-->/g, " ");
  text = stripFencedCodeLines(text);
  const lines = text.split(/\r?\n/);
  const contentLines = [];
  for (const line of lines) {
    if (/^\s*(?:>\s*)+\[![^\]]+\][+-]?.*$/.test(line)) {
      continue;
    }
    if (/^\s*(?:[-*_][ \t]*){3,}$/.test(line)) {
      continue;
    }
    if (/^\s*#{1,6}[ \t]+/.test(line)) {
      continue;
    }
    let cleanedLine = line.replace(/^\s*(?:>[ \t]*)+/, "");
    cleanedLine = cleanedLine.replace(/^\s*(?:[-*+]|\d+\.)[ \t]+(?:\[[ xX]\][ \t]+)?/, "");
    contentLines.push(cleanedLine);
  }
  let body = contentLines.join(" ");
  body = body.replace(/!\[\[[^\]]*\]\]/g, " ");
  body = body.replace(/!\[[^\]]*\]\([^)]*\)/g, " ");
  body = body.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2");
  body = body.replace(/\[\[([^\]]+)\]\]/g, "$1");
  body = body.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
  body = body.replace(/\*\*|\*|==|`|~~/g, "");
  body = body.replace(/\s+/g, " ").trim();
  if (body.length <= limit) {
    return body;
  }
  return `${body.slice(0, Math.max(1, limit - 1)).trimEnd()}…`;
}
function hashDateSeed(seedStr) {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i += 1) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function createSeededRng2(seed) {
  let state = seed >>> 0;
  return () => {
    state = state + 1831565813 >>> 0;
    let t = Math.imul(state ^ state >>> 15, 1 | state);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function seededShuffle(items, rng) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}
function getReferenceTimestamp(note) {
  if (Number.isFinite(note.createdAt) && note.createdAt > 0) {
    return note.createdAt;
  }
  if (Number.isFinite(note.activeAt) && note.activeAt > 0) {
    return note.activeAt;
  }
  return 0;
}
function formatAgeLabel(ageDays, refTs, now, lang) {
  if (ageDays >= 365) {
    const years = Math.floor(ageDays / 365);
    return lang === "zh" ? `${years} 年前` : `${years}y ago`;
  }
  if (ageDays >= 1) {
    return lang === "zh" ? `${ageDays} 天前` : `${ageDays}d ago`;
  }
  return formatRelativeTime(refTs, now, lang);
}
function formatAnniversaryLabel(yearsAgo, lang) {
  if (lang === "zh") {
    return yearsAgo <= 1 ? "去年今日" : `${yearsAgo} 年前今日`;
  }
  return `On this day · ${yearsAgo} yr ago`;
}
function compareByActiveDesc(a, b) {
  if (b.activeAt !== a.activeAt) {
    return b.activeAt - a.activeAt;
  }
  return a.path.localeCompare(b.path);
}
function formatCompactStartWords(words) {
  const safe = Number.isFinite(words) ? Math.max(0, Math.round(words)) : 0;
  if (safe >= 1e6) {
    return `${(safe / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (safe >= 1e4) {
    return `${Math.round(safe / 1e3)}K`;
  }
  return safe.toLocaleString("en-US");
}
function sliceRecentHeatmap(entries, weeks = 28) {
  const safeWeeks = Number.isFinite(weeks) ? Math.max(4, Math.min(52, Math.floor(weeks))) : 28;
  const maxDays = safeWeeks * 7;
  const sliced = entries.length > maxDays ? entries.slice(entries.length - maxDays) : entries.slice();
  if (sliced.length === 0) {
    return { weeks: safeWeeks, cols: safeWeeks, activeDays: 0, cells: [] };
  }
  const firstDate = /* @__PURE__ */ new Date(`${sliced[0][0]}T00:00:00`);
  const startOffset = Number.isNaN(firstDate.getTime()) ? 0 : (firstDate.getDay() + 6) % 7;
  const nonZero = sliced.map((item) => Number.isFinite(item[1]) ? Math.max(0, item[1]) : 0).filter((v) => v > 0).sort((a, b) => a - b);
  const maxVal = nonZero.length ? Math.max(1, nonZero[Math.min(nonZero.length - 1, Math.floor(nonZero.length * 0.92))]) : 1;
  const cells = [];
  let activeDays = 0;
  let lastMonth = -1;
  let maxCol = 0;
  for (let i = 0; i < sliced.length; i += 1) {
    const [dateStr, rawCount] = sliced[i];
    const count = Number.isFinite(rawCount) ? Math.max(0, Math.round(rawCount)) : 0;
    if (count > 0) {
      activeDays += 1;
    }
    const idx = i + startOffset;
    const col = Math.floor(idx / 7);
    const row = idx % 7;
    if (col > maxCol) {
      maxCol = col;
    }
    let monthIndex = null;
    const dt = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
    if (!Number.isNaN(dt.getTime())) {
      const m = dt.getMonth();
      if (row === 0 && m !== lastMonth) {
        lastMonth = m;
        monthIndex = m;
      }
    }
    let level = 0;
    if (count > 0) {
      const ratio = Math.min(1, count / maxVal);
      if (ratio > 0.75) level = 4;
      else if (ratio > 0.45) level = 3;
      else if (ratio > 0.2) level = 2;
      else level = 1;
    }
    cells.push({ dateStr, count, level, col, row, monthIndex });
  }
  return {
    weeks: safeWeeks,
    cols: Math.max(1, maxCol + 1),
    activeDays,
    cells
  };
}
function buildStartPageModel(records, opts) {
  const nowDate = new Date(opts.now);
  const period = resolveGreetingPeriod(nowDate.getHours());
  const streakDays = Number.isFinite(opts.streakDays) ? Math.max(0, Math.floor(opts.streakDays)) : 0;
  const sortedByActive = records.slice().sort(compareByActiveDesc);
  const orderedForRecent = sortedByActive.length > MAX_RECENT_DRAFTS ? [
    ...sortedByActive.filter((n) => n.words > 0),
    ...sortedByActive.filter((n) => n.words <= 0)
  ] : sortedByActive;
  const recentRecords = orderedForRecent.slice(0, MAX_RECENT_DRAFTS);
  const recentPaths = new Set(recentRecords.map((n) => n.path));
  const recentDrafts = recentRecords.map((n) => ({
    path: n.path,
    title: n.title,
    folder: n.folder,
    words: n.words,
    activeAt: n.activeAt,
    relativeLabel: formatRelativeTime(n.activeAt, opts.now, opts.lang)
  }));
  const remaining = records.filter((n) => !recentPaths.has(n.path));
  const isBoilerplateNote = (n) => {
    const lowerPath = n.path.toLowerCase();
    return lowerPath.endsWith(".excalidraw.md") || n.title.toLowerCase() === "assets-map";
  };
  const nowYear = nowDate.getFullYear();
  const nowMonth = nowDate.getMonth();
  const nowDay = nowDate.getDate();
  const anniversaryItems = [];
  const oldSubstantial = [];
  const youngSubstantial = [];
  const fallbackSmall = [];
  for (const note of remaining) {
    if (isBoilerplateNote(note)) {
      fallbackSmall.push(note);
      continue;
    }
    const refTs = getReferenceTimestamp(note);
    if (refTs > 0) {
      const refDate = new Date(refTs);
      const yearsAgo = nowYear - refDate.getFullYear();
      if (yearsAgo >= 1 && refDate.getMonth() === nowMonth && refDate.getDate() === nowDay && note.words >= REDISCOVER_MIN_WORDS) {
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
  const rng = createSeededRng2(hashDateSeed(formatIsoDate(nowDate)));
  const sortedAnniversaries = seededShuffle(anniversaryItems, rng).map(({ note, yearsAgo }) => ({
    path: note.path,
    title: note.title,
    folder: note.folder,
    ageLabel: formatAnniversaryLabel(yearsAgo, opts.lang),
    isAnniversary: true,
    words: note.words
  }));
  const toRegularPick = (note) => {
    const refTs = getReferenceTimestamp(note);
    const ageDays = refTs > 0 ? Math.max(0, Math.floor((opts.now - refTs) / DAY_MS)) : 0;
    return {
      path: note.path,
      title: note.title,
      folder: note.folder,
      ageLabel: refTs > 0 ? formatAgeLabel(ageDays, refTs, opts.now, opts.lang) : "",
      isAnniversary: false,
      words: note.words
    };
  };
  const orderedRegulars = [
    ...seededShuffle(oldSubstantial, rng),
    ...seededShuffle(youngSubstantial, rng),
    ...seededShuffle(fallbackSmall, rng)
  ].map(toRegularPick);
  const rediscoverPool = [...sortedAnniversaries, ...orderedRegulars].slice(0, MAX_REDISCOVER_POOL);
  const rawRhythm = opts.rhythm;
  const calendar = sliceRecentHeatmap(rawRhythm?.heatmap ?? [], opts.calendarWeeks ?? 28);
  const totalWordsFallback = records.reduce((sum, r) => sum + Math.max(0, r.words || 0), 0);
  const linkedFallback = records.length > 0 ? Math.round(records.filter((r) => r.outLinks + r.inLinks > 0).length / records.length * 100) : 0;
  return {
    period,
    totalNotes: records.length,
    streakDays,
    recentDrafts,
    rediscoverPool,
    rhythm: {
      weeklyWords: Math.max(0, Math.round(rawRhythm?.weeklyWords ?? 0)),
      linkedRate: Math.max(0, Math.min(100, Math.round(rawRhythm?.linkedRate ?? linkedFallback))),
      totalWords: Math.max(0, Math.round(rawRhythm?.totalWords ?? totalWordsFallback)),
      newArrivals7d: Math.max(0, Math.round(rawRhythm?.newArrivals7d ?? 0)),
      calendar
    }
  };
}
var MINUTE_MS, DAY_MS, REDISCOVER_MIN_AGE_DAYS, REDISCOVER_MIN_WORDS, MAX_REDISCOVER_POOL, MAX_RECENT_DRAFTS;
var init_start_model = __esm({
  "src/start/start-model.ts"() {
    "use strict";
    MINUTE_MS = 6e4;
    DAY_MS = 864e5;
    REDISCOVER_MIN_AGE_DAYS = 45;
    REDISCOVER_MIN_WORDS = 40;
    MAX_REDISCOVER_POOL = 24;
    MAX_RECENT_DRAFTS = 3;
  }
});

// src/start/copy.ts
var START_COPY;
var init_copy2 = __esm({
  "src/start/copy.ts"() {
    "use strict";
    START_COPY = {
      zh: {
        greetings: {
          "late-night": "夜深了，接着写点什么",
          morning: "早安，开启今天的思考",
          afternoon: "午后，继续你的记录",
          evening: "晚上好，整理今天的灵感"
        },
        streakLabel: (days) => `连续写作 ${days} 天`,
        totalNotesLabel: (count) => `${count.toLocaleString()} 篇笔记`,
        searchPlaceholder: "搜索或快速跳转笔记...",
        searchAriaLabel: "打开快速切换器搜索笔记",
        newNote: "新建笔记",
        dailyNote: "今日日记",
        commandPalette: "命令面板",
        continueTitle: "继续写作",
        recentThreeBadge: "最近 3 篇",
        wordsLabel: (words) => `${words.toLocaleString()} 字`,
        rootFolder: "根目录",
        emptyDraftsTitle: "还没有笔记",
        emptyDraftsDesc: "创建第一篇笔记后，这里会自动接住你最近在写的内容。",
        createFirstNote: "写下第一篇笔记",
        rediscoverTitle: "重逢一张旧笔记",
        shuffle: "换一张",
        shuffleAriaLabel: "换一张旧笔记",
        openNote: "打开重读",
        loadingExcerpt: "正在读取摘要...",
        emptyExcerpt: "这篇笔记暂时没有正文摘要。",
        emptyRediscoverTitle: "等待更多积累",
        emptyRediscoverDesc: "多写几篇笔记后，这里会每天为你翻出一张值得重读的旧卡片。",
        portalDashboard: "打开看板",
        portalAstrolabe: "知识星盘",
        portalPostcard: "导出明信片",
        rhythmTitle: "近半年创作日历",
        rhythmTitleMobile: "近期创作日历",
        metricWeeklyWords: "本周字",
        metricLinkedRate: "已建链",
        metricTotalWords: "总字数",
        metricNew7d: "近 7 天",
        rhythmFooter: (weeks, activeDays) => `近 ${weeks} 周活跃 ${activeDays} 天 · 点击查看完整写作节奏`,
        rhythmLess: "少",
        rhythmMore: "多",
        rhythmCellTip: (dateStr, count) => `${dateStr} · ${count.toLocaleString()} 篇`,
        rhythmMonths: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
        rhythmDows: ["一", "三", "五"],
        rhythmOpenAriaLabel: "打开写作节奏看板"
      },
      en: {
        greetings: {
          "late-night": "Late night, keep writing",
          morning: "Good morning, start writing",
          afternoon: "Good afternoon, continue your notes",
          evening: "Good evening, gather your thoughts"
        },
        streakLabel: (days) => `${days}-day streak`,
        totalNotesLabel: (count) => `${count.toLocaleString()} notes`,
        searchPlaceholder: "Search or jump to a note...",
        searchAriaLabel: "Open quick switcher to search notes",
        newNote: "New note",
        dailyNote: "Daily note",
        commandPalette: "Command palette",
        continueTitle: "Continue writing",
        recentThreeBadge: "Recent 3",
        wordsLabel: (words) => `${words.toLocaleString()} words`,
        rootFolder: "Vault root",
        emptyDraftsTitle: "No notes yet",
        emptyDraftsDesc: "Create your first note and your recent drafts will appear here.",
        createFirstNote: "Create first note",
        rediscoverTitle: "Rediscover a note",
        shuffle: "Shuffle",
        shuffleAriaLabel: "Show another note",
        openNote: "Open note",
        loadingExcerpt: "Loading excerpt...",
        emptyExcerpt: "This note has no text preview yet.",
        emptyRediscoverTitle: "More notes ahead",
        emptyRediscoverDesc: "Write a few more notes and a past note will surface here each day.",
        portalDashboard: "Open dashboard",
        portalAstrolabe: "Knowledge Astrolabe",
        portalPostcard: "Export postcard",
        rhythmTitle: "Recent writing calendar",
        rhythmTitleMobile: "Writing calendar",
        metricWeeklyWords: "this wk",
        metricLinkedRate: "linked",
        metricTotalWords: "words",
        metricNew7d: "7d new",
        rhythmFooter: (weeks, activeDays) => `Active ${activeDays} days in ${weeks} weeks · Open writing dashboard`,
        rhythmLess: "Less",
        rhythmMore: "More",
        rhythmCellTip: (dateStr, count) => `${dateStr} · ${count.toLocaleString()} ${count === 1 ? "note" : "notes"}`,
        rhythmMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        rhythmDows: ["M", "W", "F"],
        rhythmOpenAriaLabel: "Open writing dashboard"
      }
    };
  }
});

// src/start/start-surface.ts
function resolveStartLanguage(pref) {
  if (pref === "zh" || pref === "en") return pref;
  try {
    const loc = (0, import_obsidian5.getLanguage)();
    return String(loc || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  } catch {
    return "en";
  }
}
function createSvgElement2(doc, tag, attrs, children) {
  const node = doc.createElementNS(SVG_NS2, tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
  }
  if (children) {
    for (const child of children) {
      node.appendChild(child);
    }
  }
  return node;
}
function createIconSvg2(doc, size, strokeWidth, paths) {
  return createSvgElement2(
    doc,
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": strokeWidth,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      class: "op-start-icon-svg"
    },
    paths.map(([tag, attrs]) => createSvgElement2(doc, tag, attrs))
  );
}
function runCommand(app, commandIds) {
  const commands = app.commands;
  const executor = commands?.executeCommandById;
  if (typeof executor !== "function") return false;
  for (const id of commandIds) {
    if (commands?.commands && !(id in commands.commands)) {
      continue;
    }
    try {
      if (executor.call(commands, id)) {
        return true;
      }
    } catch {
    }
  }
  return false;
}
function getAvailableDailyCommandId(app) {
  const registry = app.commands?.commands;
  if (!registry) return null;
  if ("daily-notes" in registry) return "daily-notes";
  if ("periodic-notes:open-daily-note" in registry) return "periodic-notes:open-daily-note";
  return null;
}
async function createFallbackUntitledNote(app) {
  const base = "Untitled";
  let candidate = `${base}.md`;
  let idx = 1;
  while (app.vault.getAbstractFileByPath(candidate)) {
    candidate = `${base} ${idx}.md`;
    idx += 1;
  }
  const file = await app.vault.create(candidate, "");
  const leaf = app.workspace.getLeaf(false);
  await leaf.openFile(file);
}
function triggerNewNote(app) {
  if (runCommand(app, ["file-explorer:new-file"])) {
    return;
  }
  void createFallbackUntitledNote(app).catch(() => {
  });
}
function formatFolderDisplay(folder, t) {
  const trimmed = folder.trim();
  return trimmed.length > 0 ? trimmed : t.rootFolder;
}
function isSurfaceLive(containerEl, state, gen) {
  return state.generation === gen && MOUNTED_SURFACES.get(containerEl) === state && containerEl.contains(state.rootEl);
}
function renderSurfaceContent(containerEl, state, app, host, model, lang, surfaceGen, isLoading) {
  const doc = containerEl.ownerDocument;
  const t = START_COPY[lang];
  const root = state.rootEl;
  root.empty();
  const wrap = root.createDiv({ cls: "op-start-wrap" });
  const greetingRow = wrap.createDiv({ cls: "op-start-greeting-row" });
  greetingRow.createEl("h2", {
    cls: "op-start-greeting",
    text: t.greetings[model.period]
  });
  const pulseLine = greetingRow.createDiv({ cls: "op-start-pulse-line" });
  pulseLine.createSpan({ cls: "op-start-pulse-dot", attr: { "aria-hidden": "true" } });
  const pulseParts = [];
  if (model.streakDays > 0) {
    pulseParts.push(t.streakLabel(model.streakDays));
  }
  pulseParts.push(t.totalNotesLabel(model.totalNotes));
  pulseLine.createSpan({ text: pulseParts.join(" · ") });
  const searchBar = wrap.createDiv({ cls: "op-start-search-bar op-start-prism-card" });
  const searchTrigger = searchBar.createEl("button", {
    cls: "op-start-search-trigger",
    attr: { type: "button", "aria-label": t.searchAriaLabel }
  });
  searchTrigger.appendChild(
    createIconSvg2(doc, 16, 1.9, [
      ["circle", { cx: 11, cy: 11, r: 8 }],
      ["line", { x1: 21, y1: 21, x2: 16.65, y2: 16.65 }]
    ])
  );
  searchTrigger.createSpan({ cls: "op-start-search-placeholder", text: t.searchPlaceholder });
  if (!import_obsidian5.Platform.isMobile) {
    searchTrigger.createSpan({
      cls: "op-start-kbd-hint",
      text: import_obsidian5.Platform.isMacOS ? "⌘ O" : "Ctrl O"
    });
  }
  searchTrigger.addEventListener("click", () => {
    runCommand(app, ["switcher:open", "global-search:open"]);
  });
  const quickActions = searchBar.createDiv({ cls: "op-start-quick-actions" });
  const newNoteBtn = quickActions.createEl("button", {
    cls: "op-start-act-btn is-primary",
    attr: { type: "button" }
  });
  newNoteBtn.appendChild(
    createIconSvg2(doc, 13, 2.1, [
      ["line", { x1: 12, y1: 5, x2: 12, y2: 19 }],
      ["line", { x1: 5, y1: 12, x2: 19, y2: 12 }]
    ])
  );
  newNoteBtn.createSpan({ text: t.newNote });
  newNoteBtn.addEventListener("click", () => {
    triggerNewNote(app);
  });
  const dailyCmdId = getAvailableDailyCommandId(app);
  const secondaryBtn = quickActions.createEl("button", {
    cls: "op-start-act-btn",
    attr: { type: "button" }
  });
  if (dailyCmdId) {
    secondaryBtn.appendChild(
      createIconSvg2(doc, 13, 1.9, [
        ["rect", { x: 3, y: 4, width: 18, height: 18, rx: 2 }],
        ["line", { x1: 16, y1: 2, x2: 16, y2: 6 }],
        ["line", { x1: 8, y1: 2, x2: 8, y2: 6 }],
        ["line", { x1: 3, y1: 10, x2: 21, y2: 10 }]
      ])
    );
    secondaryBtn.createSpan({ text: t.dailyNote });
    secondaryBtn.addEventListener("click", () => {
      runCommand(app, [dailyCmdId, "command-palette:open"]);
    });
  } else {
    secondaryBtn.appendChild(
      createIconSvg2(doc, 13, 1.9, [
        ["polyline", { points: "4 17 10 11 4 5" }],
        ["line", { x1: 12, y1: 19, x2: 20, y2: 19 }]
      ])
    );
    secondaryBtn.createSpan({ text: t.commandPalette });
    secondaryBtn.addEventListener("click", () => {
      runCommand(app, ["command-palette:open"]);
    });
  }
  const grid = wrap.createDiv({ cls: "op-start-grid" });
  const continueCard = grid.createDiv({ cls: "op-start-card op-start-prism-card" });
  const continueHead = continueCard.createDiv({ cls: "op-start-card-head" });
  const continueLabel = continueHead.createSpan({ cls: "op-start-card-label" });
  continueLabel.appendChild(
    createIconSvg2(doc, 13, 2, [
      ["polyline", { points: "12 6 12 12 16 14" }],
      ["circle", { cx: 12, cy: 12, r: 10 }]
    ])
  );
  continueLabel.createSpan({ text: t.continueTitle });
  continueHead.createSpan({ cls: "op-start-card-hint", text: t.recentThreeBadge });
  if (isLoading) {
    const skelList = continueCard.createDiv({ cls: "op-start-draft-list op-start-is-loading" });
    for (let i = 0; i < 3; i += 1) {
      skelList.createDiv({ cls: "op-start-skeleton-row" });
    }
  } else if (model.recentDrafts.length === 0) {
    const emptyBox = continueCard.createDiv({ cls: "op-start-empty-box" });
    emptyBox.createDiv({ cls: "op-start-empty-title", text: t.emptyDraftsTitle });
    emptyBox.createEl("p", { cls: "op-start-empty-desc", text: t.emptyDraftsDesc });
    const firstBtn = emptyBox.createEl("button", {
      cls: "op-start-act-btn is-primary",
      text: t.createFirstNote,
      attr: { type: "button" }
    });
    firstBtn.addEventListener("click", () => {
      triggerNewNote(app);
    });
  } else {
    const draftList = continueCard.createDiv({ cls: "op-start-draft-list" });
    model.recentDrafts.forEach((item, index) => {
      const row = draftList.createEl("button", {
        cls: index === 0 ? "op-start-draft-row is-top" : "op-start-draft-row",
        attr: { type: "button" }
      });
      row.createSpan({ cls: "op-start-draft-title", text: item.title });
      const meta = row.createSpan({ cls: "op-start-draft-meta" });
      meta.createSpan({ cls: "op-start-chip", text: formatFolderDisplay(item.folder, t) });
      const infoParts = [t.wordsLabel(item.words)];
      if (item.relativeLabel) {
        infoParts.push(item.relativeLabel);
      }
      meta.createSpan({ text: infoParts.join(" · ") });
      row.addEventListener("click", () => {
        void app.workspace.openLinkText(item.path, "", false);
      });
    });
  }
  const rediscoverCard = grid.createDiv({ cls: "op-start-card op-start-prism-card" });
  const rediscoverHead = rediscoverCard.createDiv({ cls: "op-start-card-head" });
  const rediscoverLabel = rediscoverHead.createSpan({ cls: "op-start-card-label" });
  rediscoverLabel.appendChild(
    createIconSvg2(doc, 13, 2, [
      [
        "polygon",
        {
          points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        }
      ]
    ])
  );
  rediscoverLabel.createSpan({ text: t.rediscoverTitle });
  const pool = model.rediscoverPool;
  let activePickIndex = 0;
  if (isLoading) {
    const skelBody = rediscoverCard.createDiv({ cls: "op-start-rediscover-body op-start-is-loading" });
    skelBody.createDiv({ cls: "op-start-skeleton-block" });
  } else if (pool.length === 0) {
    const emptyBox = rediscoverCard.createDiv({ cls: "op-start-empty-box" });
    emptyBox.createDiv({ cls: "op-start-empty-title", text: t.emptyRediscoverTitle });
    emptyBox.createEl("p", { cls: "op-start-empty-desc", text: t.emptyRediscoverDesc });
  } else {
    const body = rediscoverCard.createDiv({ cls: "op-start-rediscover-body" });
    const textWrap = body.createDiv({ cls: "op-start-old-copy" });
    const titleEl = textWrap.createDiv({ cls: "op-start-old-title" });
    const excerptEl = textWrap.createEl("p", { cls: "op-start-old-excerpt", text: t.loadingExcerpt });
    const foot = body.createDiv({ cls: "op-start-old-foot" });
    const metaEl = foot.createSpan({ cls: "op-start-old-meta" });
    const openOldBtn = foot.createEl("button", {
      cls: "op-start-text-btn is-accent",
      text: t.openNote,
      attr: { type: "button" }
    });
    const applyPickHeader = (pick) => {
      titleEl.setText(pick.title);
      const metaParts = [formatFolderDisplay(pick.folder, t)];
      if (pick.ageLabel) {
        metaParts.push(pick.ageLabel);
      }
      metaEl.setText(metaParts.join(" · "));
      metaEl.toggleClass("is-anniversary", pick.isAnniversary);
    };
    const showPick = (startIndex) => {
      state.excerptGen += 1;
      const myExcerptGen = state.excerptGen;
      const initialIdx = (startIndex % pool.length + pool.length) % pool.length;
      activePickIndex = initialIdx;
      applyPickHeader(pool[initialIdx]);
      excerptEl.setText(t.loadingExcerpt);
      const maxProbes = Math.min(pool.length, 12);
      void (async () => {
        for (let offset = 0; offset < maxProbes; offset += 1) {
          const probeIdx = (initialIdx + offset) % pool.length;
          const candidate = pool[probeIdx];
          const abstractFile = app.vault.getAbstractFileByPath(candidate.path);
          if (!(abstractFile instanceof import_obsidian5.TFile)) {
            continue;
          }
          try {
            const raw = await app.vault.cachedRead(abstractFile);
            if (!isSurfaceLive(containerEl, state, surfaceGen) || state.excerptGen !== myExcerptGen) {
              return;
            }
            const excerpt = extractCleanExcerpt(raw, 110);
            if (excerpt) {
              activePickIndex = probeIdx;
              applyPickHeader(candidate);
              excerptEl.setText(excerpt);
              return;
            }
          } catch {
          }
        }
        if (!isSurfaceLive(containerEl, state, surfaceGen) || state.excerptGen !== myExcerptGen) {
          return;
        }
        excerptEl.setText(t.emptyExcerpt);
      })();
    };
    openOldBtn.addEventListener("click", () => {
      const pick = pool[activePickIndex];
      if (pick) {
        void app.workspace.openLinkText(pick.path, "", false);
      }
    });
    if (pool.length > 1) {
      const shuffleBtn = rediscoverHead.createEl("button", {
        cls: "op-start-text-btn",
        attr: { type: "button", "aria-label": t.shuffleAriaLabel }
      });
      shuffleBtn.appendChild(
        createIconSvg2(doc, 12, 2, [
          ["polyline", { points: "1 4 1 10 7 10" }],
          ["path", { d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10" }]
        ])
      );
      shuffleBtn.createSpan({ text: t.shuffle });
      shuffleBtn.addEventListener("click", () => {
        showPick(activePickIndex + 1);
      });
    }
    showPick(0);
  }
  const rhythmCard = wrap.createDiv({ cls: "op-start-rhythm-card op-start-prism-card" });
  if (isLoading) {
    rhythmCard.createDiv({ cls: "op-start-skeleton-rhythm" });
  } else if (model.totalNotes > 0 && model.rhythm.calendar.cells.length > 0) {
    const rhythmHead = rhythmCard.createDiv({ cls: "op-start-rhythm-head" });
    const rhythmTitle = rhythmHead.createSpan({ cls: "op-start-card-label" });
    rhythmTitle.appendChild(
      createIconSvg2(doc, 13, 1.9, [
        ["rect", { x: 3, y: 4, width: 18, height: 18, rx: 2 }],
        ["line", { x1: 16, y1: 2, x2: 16, y2: 6 }],
        ["line", { x1: 8, y1: 2, x2: 8, y2: 6 }],
        ["line", { x1: 3, y1: 10, x2: 21, y2: 10 }]
      ])
    );
    rhythmTitle.createSpan({ text: import_obsidian5.Platform.isMobile ? t.rhythmTitleMobile : t.rhythmTitle });
    const metricsRow = rhythmHead.createDiv({ cls: "op-start-rhythm-metrics" });
    const metricItems = [
      [formatCompactStartWords(model.rhythm.weeklyWords), t.metricWeeklyWords],
      [`${model.rhythm.linkedRate}%`, t.metricLinkedRate],
      [formatCompactStartWords(model.rhythm.totalWords), t.metricTotalWords],
      [`+${model.rhythm.newArrivals7d.toLocaleString("en-US")}`, t.metricNew7d]
    ];
    metricItems.forEach(([val, lbl], idx) => {
      if (idx > 0) {
        metricsRow.createSpan({ cls: "op-start-rm-sep", attr: { "aria-hidden": "true" } });
      }
      const item = metricsRow.createSpan({ cls: "op-start-rm-item" });
      item.createSpan({ cls: "op-start-rm-val", text: val });
      item.createSpan({ cls: "op-start-rm-lbl", text: lbl });
    });
    const cal = model.rhythm.calendar;
    const cellSize = import_obsidian5.Platform.isMobile ? 15 : 16.5;
    const cellGap = import_obsidian5.Platform.isMobile ? 3.5 : 4;
    const pitch = cellSize + cellGap;
    const ox = import_obsidian5.Platform.isMobile ? 18 : 20;
    const oy = import_obsidian5.Platform.isMobile ? 15 : 16;
    const svgW = ox + cal.cols * pitch + 2;
    const svgH = oy + 7 * pitch + 2;
    const svgChildren = [];
    const dowRows = [
      [0, 0],
      [2, 1],
      [4, 2]
    ];
    for (const [rowIdx, labelIdx] of dowRows) {
      const dowText = createSvgElement2(doc, "text", {
        x: 13,
        y: (oy + rowIdx * pitch + cellSize * 0.78).toFixed(1),
        "text-anchor": "end",
        class: "op-start-hm-axis"
      });
      dowText.textContent = t.rhythmDows[labelIdx];
      svgChildren.push(dowText);
    }
    for (const cell of cal.cells) {
      const cx = (ox + cell.col * pitch).toFixed(1);
      const cy = (oy + cell.row * pitch).toFixed(1);
      if (cell.monthIndex !== null) {
        const mLabel = t.rhythmMonths[cell.monthIndex] ?? String(cell.monthIndex + 1);
        const mText = createSvgElement2(doc, "text", {
          x: cx,
          y: 10.5,
          class: "op-start-hm-axis"
        });
        mText.textContent = mLabel;
        svgChildren.push(mText);
      }
      svgChildren.push(
        createSvgElement2(doc, "rect", {
          x: cx,
          y: cy,
          width: cellSize,
          height: cellSize,
          rx: 3.5,
          class: `op-start-hm-cell is-lv-${cell.level}`,
          "data-op-hm-tip": t.rhythmCellTip(cell.dateStr, cell.count)
        })
      );
    }
    const hmWrap = rhythmCard.createDiv({ cls: "op-start-hm-wrap" });
    const hmSvg = createSvgElement2(
      doc,
      "svg",
      {
        class: "op-start-hm-svg",
        viewBox: `0 0 ${svgW.toFixed(0)} ${svgH.toFixed(0)}`,
        role: "img",
        "aria-label": t.rhythmTitle
      },
      svgChildren
    );
    hmWrap.appendChild(hmSvg);
    const hmTip = root.createDiv({ cls: "op-start-hm-tip", attr: { "aria-hidden": "true" } });
    hmWrap.addEventListener("pointermove", (evt) => {
      if (evt.pointerType === "touch") return;
      const target = evt.target;
      const tipAttr = target && typeof target.getAttribute === "function" ? target.getAttribute("data-op-hm-tip") : null;
      if (!tipAttr) {
        hmTip.removeClass("is-visible");
        return;
      }
      const rootRect = root.getBoundingClientRect();
      const left = Math.max(12, Math.min(rootRect.width - 170, evt.clientX - rootRect.left + 12));
      const top = Math.max(10, evt.clientY - rootRect.top - 34);
      hmTip.setText(tipAttr);
      hmTip.setCssProps({ left: `${left.toFixed(0)}px`, top: `${top.toFixed(0)}px` });
      hmTip.addClass("is-visible");
    });
    hmWrap.addEventListener("pointerleave", () => {
      hmTip.removeClass("is-visible");
    });
    const rhythmFoot = rhythmCard.createDiv({ cls: "op-start-rhythm-foot" });
    const footBtn = rhythmFoot.createEl("button", {
      cls: "op-start-rhythm-link",
      text: t.rhythmFooter(cal.weeks, cal.activeDays),
      attr: { type: "button", "aria-label": t.rhythmOpenAriaLabel }
    });
    footBtn.addEventListener("click", () => {
      void host.activateDashboard("writing");
    });
    const legend = rhythmFoot.createDiv({ cls: "op-start-hm-legend", attr: { "aria-hidden": "true" } });
    legend.createSpan({ text: t.rhythmLess });
    for (const lv of [0, 1, 2, 3, 4]) {
      legend.createSpan({ cls: `op-start-hm-dot is-lv-${lv}` });
    }
    legend.createSpan({ text: t.rhythmMore });
  } else {
    rhythmCard.remove();
  }
  const portals = wrap.createDiv({ cls: "op-start-portals" });
  const dashboardBtn = portals.createEl("button", {
    cls: "op-start-portal-pill",
    attr: { type: "button" }
  });
  dashboardBtn.appendChild(
    createIconSvg2(doc, 13, 1.9, [
      ["rect", { x: 3, y: 3, width: 7, height: 9, rx: 1 }],
      ["rect", { x: 14, y: 3, width: 7, height: 5, rx: 1 }],
      ["rect", { x: 14, y: 12, width: 7, height: 9, rx: 1 }],
      ["rect", { x: 3, y: 16, width: 7, height: 5, rx: 1 }]
    ])
  );
  dashboardBtn.createSpan({ text: t.portalDashboard });
  dashboardBtn.addEventListener("click", () => {
    void host.activateDashboard();
  });
  if (!import_obsidian5.Platform.isMobile) {
    const astrolabeBtn = portals.createEl("button", {
      cls: "op-start-portal-pill",
      attr: { type: "button" }
    });
    astrolabeBtn.appendChild(
      createIconSvg2(doc, 13, 1.9, [
        ["circle", { cx: 12, cy: 12, r: 3 }],
        ["path", { d: "M10.4 21.9a10 10 0 0 0 9.94-15.42" }],
        ["path", { d: "M13.5 2.1a10 10 0 0 0-9.84 15.42" }]
      ])
    );
    astrolabeBtn.createSpan({ text: t.portalAstrolabe });
    astrolabeBtn.addEventListener("click", () => {
      void host.activateCosmos();
    });
  }
  const postcardBtn = portals.createEl("button", {
    cls: "op-start-portal-pill",
    attr: { type: "button" }
  });
  postcardBtn.appendChild(
    createIconSvg2(doc, 13, 1.9, [
      ["rect", { x: 3, y: 5, width: 18, height: 14, rx: 2 }],
      ["circle", { cx: 8.5, cy: 10.5, r: 1.5 }],
      ["polyline", { points: "21 15 16 10 5 21" }]
    ])
  );
  postcardBtn.createSpan({ text: t.portalPostcard });
  postcardBtn.addEventListener("click", () => {
    host.openPostcardModal("dashboard");
  });
}
function mountStartSurface(containerEl, app, host, forceRefresh = false) {
  const existing = MOUNTED_SURFACES.get(containerEl);
  if (existing && containerEl.contains(existing.rootEl) && !forceRefresh) {
    return;
  }
  if (existing) {
    unmountStartSurface(containerEl);
  }
  containerEl.addClass(HOST_CLASS);
  const rootEl = containerEl.createDiv({ cls: SURFACE_CLASS });
  const state = {
    rootEl,
    generation: 1,
    excerptGen: 0
  };
  const currentGen = state.generation;
  MOUNTED_SURFACES.set(containerEl, state);
  const lang = resolveStartLanguage(host.pluginSettings.language);
  const fallbackModel = buildStartPageModel([], { now: Date.now(), lang, streakDays: 0 });
  renderSurfaceContent(containerEl, state, app, host, fallbackModel, lang, currentGen, true);
  void host.getStartSnapshot().then((snapshot) => {
    if (!isSurfaceLive(containerEl, state, currentGen)) {
      return;
    }
    const nextLang = resolveStartLanguage(host.pluginSettings.language);
    const model = buildStartPageModel(snapshot.records, {
      now: Date.now(),
      lang: nextLang,
      streakDays: snapshot.streakDays,
      rhythm: snapshot.rhythm,
      calendarWeeks: import_obsidian5.Platform.isMobile ? 16 : 28
    });
    renderSurfaceContent(containerEl, state, app, host, model, nextLang, currentGen, false);
  }).catch(() => {
    if (!isSurfaceLive(containerEl, state, currentGen)) {
      return;
    }
    renderSurfaceContent(containerEl, state, app, host, fallbackModel, lang, currentGen, false);
  });
}
function unmountStartSurface(containerEl) {
  const existing = MOUNTED_SURFACES.get(containerEl);
  if (existing) {
    existing.generation += 1;
    existing.excerptGen += 1;
    existing.rootEl.remove();
    MOUNTED_SURFACES.delete(containerEl);
  }
  const stray = containerEl.querySelector(`.${SURFACE_CLASS}`);
  if (stray) {
    stray.remove();
  }
  containerEl.removeClass(HOST_CLASS);
}
var import_obsidian5, SVG_NS2, HOST_CLASS, SURFACE_CLASS, MOUNTED_SURFACES;
var init_start_surface = __esm({
  "src/start/start-surface.ts"() {
    "use strict";
    import_obsidian5 = require("obsidian");
    init_copy2();
    init_start_model();
    SVG_NS2 = "http://www.w3.org/2000/svg";
    HOST_CLASS = "op-has-start-surface";
    SURFACE_CLASS = "op-start-surface";
    MOUNTED_SURFACES = /* @__PURE__ */ new WeakMap();
  }
});

// src/start/index.ts
var start_exports = {};
__export(start_exports, {
  START_COPY: () => START_COPY,
  buildStartPageModel: () => buildStartPageModel,
  extractCleanExcerpt: () => extractCleanExcerpt,
  formatCompactStartWords: () => formatCompactStartWords,
  formatRelativeTime: () => formatRelativeTime,
  mountStartSurface: () => mountStartSurface,
  normalizeEmptyTabMode: () => normalizeEmptyTabMode,
  resolveGreetingPeriod: () => resolveGreetingPeriod,
  sliceRecentHeatmap: () => sliceRecentHeatmap,
  unmountStartSurface: () => unmountStartSurface
});
var init_start = __esm({
  "src/start/index.ts"() {
    "use strict";
    init_start_model();
    init_copy2();
    init_start_surface();
  }
});

// src/postcard/copy.ts
var POSTCARD_COPY;
var init_copy3 = __esm({
  "src/postcard/copy.ts"() {
    "use strict";
    POSTCARD_COPY = {
      zh: {
        modalTitle: "Orrery 脱敏星盘明信片",
        closeLabel: "关闭明信片工坊",
        previewLoading: "正在本地测绘星盘数据...",
        previewEmptyHint: "当前库暂无笔记，仍可导出纯净轨道留白明信片。",
        metaCaption: (width, height, styleLabel, privacyLabel) => `${width} × ${height} PNG · ${styleLabel} · 隐私档位：${privacyLabel}`,
        sectionStyle: "版式模板",
        sectionStyleHint: "3 款精修",
        sectionContent: "画面内容",
        sectionContentHint: "实时重绘",
        sectionRatio: "构图比例",
        sectionRatioHint: "适配平台",
        sectionTheme: "光影纸感",
        sectionThemeHint: "深浅双校",
        sectionPrivacy: "隐私脱敏档位",
        sectionPrivacyHint: "防掉马核心",
        sectionCaption: "明信片题记",
        sectionCaptionHint: "可选留白",
        captionPlaceholder: "写一句给自己的题记...",
        watermarkLabel: "显示极淡 Orrery 铭牌",
        actionSavePng: "保存高清 PNG",
        actionCopyImage: "复制图片到剪贴板",
        noticeSavedDownload: (filename) => `已导出明信片：${filename}`,
        noticeSavedVault: (path) => `已保存明信片至仓库：${path}`,
        noticeSaveFailed: "导出 PNG 失败，请重试。",
        noticeCopied: "已复制 PNG 到剪贴板。",
        noticeCopyFallback: "当前环境不支持直接复制图片，请点击「保存高清 PNG」。",
        styles: {
          observatory: "深空天文台",
          ticket: "棱镜收藏卡",
          gallery: "画廊装裱"
        },
        contents: {
          astrolabe: "知识星盘",
          hybrid: "星盘+热力",
          heatmap: "年度热力"
        },
        ratios: {
          "16:9": "16:9 横版",
          "3:4": "3:4 竖卡",
          "1:1": "1:1 方卡"
        },
        themes: {
          obsidian: "黑曜石",
          warm: "暖炭琥珀",
          daylight: "日光水晶",
          alabaster: "暖雪花石"
        },
        privacy: {
          pure: {
            label: "完全隐私（纯星海）",
            desc: "隐藏库名、目录与全部笔记标题，只留星轨与总数"
          },
          structure: {
            label: "结构脱敏（仅显大类）",
            desc: "仅标出项目、领域、资料等通用环名，不露具体名称"
          },
          full: {
            label: "原貌展示（含目录名）",
            desc: "展示库名与核心星域目录名，适合公开教程或演示库"
          }
        }
      },
      en: {
        modalTitle: "Orrery Astrolabe postcard studio",
        closeLabel: "Close postcard studio",
        previewLoading: "Mapping local vault star chart...",
        previewEmptyHint: "No notes yet. You can still export a quiet orbital postcard.",
        metaCaption: (width, height, styleLabel, privacyLabel) => `${width} × ${height} PNG · ${styleLabel} · ${privacyLabel}`,
        sectionStyle: "Template style",
        sectionStyleHint: "3 styles",
        sectionContent: "Artwork",
        sectionContentHint: "Live preview",
        sectionRatio: "Aspect ratio",
        sectionRatioHint: "Share ready",
        sectionTheme: "Theme finish",
        sectionThemeHint: "4 calibrated",
        sectionPrivacy: "Privacy mode",
        sectionPrivacyHint: "Zero leaks",
        sectionCaption: "Caption",
        sectionCaptionHint: "Optional",
        captionPlaceholder: "Add a quiet note to yourself...",
        watermarkLabel: "Show subtle Orrery mark",
        actionSavePng: "Save PNG",
        actionCopyImage: "Copy image",
        noticeSavedDownload: (filename) => `Exported postcard: ${filename}`,
        noticeSavedVault: (path) => `Saved postcard to vault: ${path}`,
        noticeSaveFailed: "Could not export PNG. Please try again.",
        noticeCopied: "Copied PNG image to clipboard.",
        noticeCopyFallback: "Image clipboard copy is unavailable here. Use Save PNG instead.",
        styles: {
          observatory: "Observatory",
          ticket: "Prism ticket",
          gallery: "Gallery frame"
        },
        contents: {
          astrolabe: "Astrolabe",
          hybrid: "Hybrid",
          heatmap: "Heatmap"
        },
        ratios: {
          "16:9": "16:9 wide",
          "3:4": "3:4 portrait",
          "1:1": "1:1 square"
        },
        themes: {
          obsidian: "Obsidian",
          warm: "Warm amber",
          daylight: "Daylight",
          alabaster: "Alabaster"
        },
        privacy: {
          pure: {
            label: "Pure galaxy",
            desc: "Hides vault name, folders, and note titles. Shows only orbits and totals."
          },
          structure: {
            label: "Structure only",
            desc: "Shows generic PARA ring labels and lettered areas without private names."
          },
          full: {
            label: "Full vault",
            desc: "Shows vault name and top area names. Best for public demos."
          }
        }
      }
    };
  }
});

// src/postcard/postcard-model.ts
function clamp5(value, lo, hi) {
  if (!Number.isFinite(value)) return lo;
  return Math.max(lo, Math.min(hi, value));
}
function getPostcardDimensions(ratio) {
  if (ratio === "3:4") return { width: 1080, height: 1440 };
  if (ratio === "1:1") return { width: 1200, height: 1200 };
  return { width: 1600, height: 900 };
}
function resolvePostcardTheme(isDark, palette) {
  const isWarm = (palette ?? "").trim().toLowerCase() === "warm";
  if (isDark) return isWarm ? "warm" : "obsidian";
  return isWarm ? "alabaster" : "daylight";
}
function formatCompactCount(n) {
  const safe = Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0;
  return safe.toLocaleString("en-US");
}
function formatCompactWords(n) {
  const safe = Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0;
  if (safe >= 1e6) {
    return `${(safe / 1e6).toFixed(1)}M`;
  }
  if (safe >= 1e4) {
    return `${Math.round(safe / 1e3)}K`;
  }
  return safe.toLocaleString("en-US");
}
function computeVaultPersona(stats, lang) {
  const notes = Number.isFinite(stats.totalNotes) ? Math.max(0, stats.totalNotes) : 0;
  const words = Number.isFinite(stats.totalWords) ? Math.max(0, stats.totalWords) : 0;
  const linked = Number.isFinite(stats.linkedRate) ? clamp5(stats.linkedRate, 0, 100) : 0;
  const streak = Number.isFinite(stats.currentStreak) ? Math.max(0, stats.currentStreak) : 0;
  const isZh = lang === "zh";
  if (notes === 0) return isZh ? "初醒观测者" : "First-light observer";
  if (streak >= 30 && linked >= 70) return isZh ? "恒星织网人" : "Stellar weaver";
  if (linked >= 75 && notes >= 500) return isZh ? "星图建筑师" : "Star-chart architect";
  if (words >= 3e5) return isZh ? "长夜著述者" : "Long-night chronicler";
  if (streak >= 14) return isZh ? "守望轨迹者" : "Orbit keeper";
  if (linked >= 60) return isZh ? "引力引航员" : "Gravity navigator";
  if (streak >= 7) return isZh ? "深夜造星师" : "Midnight star-smith";
  if (notes >= 300) return isZh ? "星云采集者" : "Nebula collector";
  return isZh ? "微光探索者" : "Starlight explorer";
}
function formatYearMonth(dateLabel) {
  const trimmed = dateLabel.trim();
  const match = trimmed.match(/^(\d{4})[-./](\d{1,2})/);
  if (match) {
    return `${match[1]}.${match[2].padStart(2, "0")}`;
  }
  return trimmed || "2026.12";
}
function genericAreaLabel(index, lang) {
  const letter = String.fromCharCode(65 + index % 26);
  return lang === "zh" ? `领域 ${letter}` : `Area ${letter}`;
}
function buildPostcardSceneFromCosmos(dataset, stats, lang) {
  const fallbackRings = GENERIC_RING_LABELS[lang];
  const ringLabels = [
    fallbackRings[0],
    fallbackRings[1],
    fallbackRings[2],
    fallbackRings[3],
    fallbackRings[4]
  ];
  for (const ring of dataset.paraRings) {
    if (ring.id >= 0 && ring.id < 5 && ring.label.trim().length > 0) {
      ringLabels[ring.id] = ring.label.trim();
    }
  }
  const sortedDomains = [...dataset.domains].sort((a, b) => b.count - a.count || a.id - b.id).slice(0, MAX_DOMAINS);
  const domainIdToAnchorIdx = /* @__PURE__ */ new Map();
  const anchors = sortedDomains.map((dom, idx) => {
    domainIdToAnchorIdx.set(dom.id, idx);
    const angle = -Math.PI * 0.5 + (idx + 0.5) / Math.max(1, sortedDomains.length) * Math.PI * 2;
    const rawName = (dom.short || dom.name || "").trim();
    return {
      name: rawName || genericAreaLabel(idx, lang),
      genericName: genericAreaLabel(idx, lang),
      angle,
      count: dom.count,
      colorIdx: idx
    };
  });
  let selectedNotes = dataset.notes;
  if (selectedNotes.length > MAX_PROJECTED_POINTS) {
    selectedNotes = [...selectedNotes].sort((a, b) => {
      const degA = a.inDeg + a.outDeg;
      const degB = b.inDeg + b.outDeg;
      const scoreA = Math.min(degA, 20) * 0.03 + hashCosmosString(`pc:${a.id}:${a.relPath}`) / 4294967295;
      const scoreB = Math.min(degB, 20) * 0.03 + hashCosmosString(`pc:${b.id}:${b.relPath}`) / 4294967295;
      return scoreB - scoreA || a.id - b.id;
    }).slice(0, MAX_PROJECTED_POINTS);
  }
  const anchorSpread = anchors.length > 0 ? Math.min(1.05, Math.PI * 2 / anchors.length * 0.86) : Math.PI * 2;
  const coordByNoteId = /* @__PURE__ */ new Map();
  const points = selectedNotes.map((note) => {
    const ringIdx = clamp5(Math.floor(note.paraRing), 0, 4);
    const rng = createSeededRng(hashCosmosString(`pt:${note.id}:${note.relPath}`));
    let domainIdx = 0;
    let baseAngle;
    if (anchors.length > 0) {
      const mapped = domainIdToAnchorIdx.get(note.domainIdx);
      domainIdx = mapped !== void 0 ? mapped : hashCosmosString(note.relPath) % anchors.length;
      const spreadFactor = ringIdx === 4 ? 1.15 : ringIdx === 3 ? 0.95 : 0.78;
      baseAngle = anchors[domainIdx].angle + (rng() - 0.5) * anchorSpread * spreadFactor;
    } else {
      baseAngle = rng() * Math.PI * 2;
    }
    const baseR = POSTCARD_RING_RATIOS[ringIdx];
    const bandHalf = ringIdx === 1 ? 0.07 : ringIdx === 0 ? 0.045 : 0.042;
    const r = clamp5(baseR + (rng() - 0.5) * 2 * bandHalf, 0.08, MAX_NORM_RADIUS);
    const nx = clamp5(Math.cos(baseAngle) * r, -1, 1);
    const ny = clamp5(Math.sin(baseAngle) * r, -1, 1);
    const deg = Math.max(0, note.inDeg + note.outDeg);
    const baseSize = ringIdx === 0 ? 2 : ringIdx === 4 ? 1.15 : 1.35;
    const size = clamp5(baseSize + Math.min(2.2, deg * 0.14) + rng() * 0.8, 1, 4.5);
    coordByNoteId.set(note.id, { nx, ny, domainIdx });
    return { nx, ny, ringIdx, domainIdx, size };
  });
  const links = [];
  const step = Math.max(1, Math.floor(dataset.links.length / Math.max(1, MAX_LINK_CURVES * 2)));
  for (let i = 0; i < dataset.links.length && links.length < MAX_LINK_CURVES; i += step) {
    const [srcId, dstId] = dataset.links[i];
    if (srcId === dstId) continue;
    const p1 = coordByNoteId.get(srcId);
    const p2 = coordByNoteId.get(dstId);
    if (!p1 || !p2) continue;
    links.push({
      x1: p1.nx,
      y1: p1.ny,
      x2: p2.nx,
      y2: p2.ny,
      domainIdx: p1.domainIdx
    });
  }
  return {
    stats,
    points,
    anchors,
    links,
    ringLabels,
    personaLabel: computeVaultPersona(stats, lang)
  };
}
function redactPostcardText(scene, opts) {
  const isZh = opts.lang === "zh";
  const trimmedCaption = opts.caption.trim();
  const ym = formatYearMonth(scene.stats.dateLabel);
  if (opts.privacy === "pure") {
    return {
      title: trimmedCaption || (isZh ? "我的知识星海" : "My knowledge galaxy"),
      subtitle: isZh ? `${ym} · 纯本地知识星轨` : `${ym} · Local knowledge orbit`,
      ringLabels: null,
      anchorLabels: null
    };
  }
  if (opts.privacy === "structure") {
    return {
      title: trimmedCaption || (isZh ? "我的知识星海" : "My knowledge galaxy"),
      subtitle: isZh ? `${ym} · 结构脱敏星轨` : `${ym} · Structure-only orbit`,
      ringLabels: [...GENERIC_RING_LABELS[opts.lang]],
      anchorLabels: scene.anchors.map((anchor) => anchor.genericName)
    };
  }
  const vaultTitle = scene.stats.vaultName.trim();
  return {
    title: vaultTitle || trimmedCaption || (isZh ? "我的知识库" : "My vault"),
    subtitle: trimmedCaption || (isZh ? `${scene.stats.dateLabel.trim() || ym} · 本地知识库档案` : `${scene.stats.dateLabel.trim() || ym} · Local vault chart`),
    ringLabels: [...scene.ringLabels],
    anchorLabels: scene.anchors.map((anchor) => anchor.name)
  };
}
function sanitizeFilenameSegment(raw) {
  return raw.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}
function buildPostcardFilename(opts, dateLabel) {
  const stylePart = sanitizeFilenameSegment(opts.style) || "observatory";
  const ratioPart = sanitizeFilenameSegment(opts.ratio.replace(":", "x")) || "16x9";
  const datePart = sanitizeFilenameSegment(dateLabel.replace(/[./]/g, "-")) || "today";
  return `orrery-postcard-${stylePart}-${ratioPart}-${datePart}.png`;
}
var POSTCARD_RING_RATIOS, GENERIC_RING_LABELS, MAX_PROJECTED_POINTS, MAX_DOMAINS, MAX_LINK_CURVES, MAX_NORM_RADIUS;
var init_postcard_model = __esm({
  "src/postcard/postcard-model.ts"() {
    "use strict";
    init_types();
    POSTCARD_RING_RATIOS = [
      0.22,
      0.44,
      0.65,
      0.8,
      0.94
    ];
    GENERIC_RING_LABELS = {
      zh: ["项目", "领域", "资料", "闪念", "归档"],
      en: ["Project", "Area", "Resource", "Inbox", "Archive"]
    };
    MAX_PROJECTED_POINTS = 900;
    MAX_DOMAINS = 7;
    MAX_LINK_CURVES = 80;
    MAX_NORM_RADIUS = 0.985;
  }
});

// src/postcard/postcard-renderer.ts
function drawRoundedRectPath3(ctx, x, y, w, h, radius) {
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    return;
  }
  const r = Math.min(radius, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function buildHeatmapLevels(heatmap, totalCells) {
  const levels = new Array(totalCells).fill(0);
  if (heatmap.length === 0 || totalCells <= 0) return levels;
  const slice = heatmap.slice(-totalCells);
  const offset = Math.max(0, totalCells - slice.length);
  let maxVal = 0;
  for (let i = 0; i < slice.length; i++) {
    const val = Number.isFinite(slice[i][1]) ? Math.max(0, slice[i][1]) : 0;
    if (val > maxVal) maxVal = val;
  }
  if (maxVal <= 0) return levels;
  for (let i = 0; i < slice.length; i++) {
    const val = Number.isFinite(slice[i][1]) ? Math.max(0, slice[i][1]) : 0;
    if (val <= 0) {
      levels[offset + i] = 0;
      continue;
    }
    const ratio = val / maxVal;
    levels[offset + i] = ratio < 0.25 ? 1 : ratio < 0.52 ? 2 : ratio < 0.78 ? 3 : 4;
  }
  return levels;
}
function drawHeatmapBlock(ctx, x, y, w, h, pal, heatmap, cols, rows, alignLeft = false) {
  const safeCols = Math.max(1, cols);
  const safeRows = Math.max(1, rows);
  const gap = Math.max(2, Math.floor(Math.min(w / safeCols, h / safeRows) * 0.24));
  const cellW = (w - gap * (safeCols - 1)) / safeCols;
  const cellH = (h - gap * (safeRows - 1)) / safeRows;
  const cell = Math.max(2, Math.min(cellW, cellH));
  const totalW = safeCols * cell + (safeCols - 1) * gap;
  const totalH = safeRows * cell + (safeRows - 1) * gap;
  const ox = alignLeft ? x : x + (w - totalW) / 2;
  const oy = y + (h - totalH) / 2;
  const levels = buildHeatmapLevels(heatmap, safeCols * safeRows);
  for (let c = 0; c < safeCols; c++) {
    for (let r = 0; r < safeRows; r++) {
      const idx = c * safeRows + r;
      const lv = levels[idx] ?? 0;
      ctx.fillStyle = pal.heat[lv];
      drawRoundedRectPath3(
        ctx,
        ox + c * (cell + gap),
        oy + r * (cell + gap),
        cell,
        cell,
        Math.max(1.5, cell * 0.24)
      );
      ctx.fill();
    }
  }
}
function drawAstrolabeScene(ctx, cx, cy, radius, pal, scene, redacted) {
  if (pal.isLight) {
    const halo = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius * 1.08);
    halo.addColorStop(0, "rgba(255,255,255,0.72)");
    halo.addColorStop(0.52, "rgba(255,255,255,0.22)");
    halo.addColorStop(1, "transparent");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.08, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const halo = ctx.createRadialGradient(cx, cy, radius * 0.05, cx, cy, radius * 1.15);
    halo.addColorStop(0, "rgba(102,157,246,0.16)");
    halo.addColorStop(0.55, "rgba(155,114,203,0.07)");
    halo.addColorStop(1, "transparent");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.15, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.save();
  const outerR = radius * 0.985;
  for (let deg = 0; deg < 360; deg += 5) {
    const rad = deg * Math.PI / 180;
    const major = deg % 30 === 0;
    const mid = deg % 15 === 0;
    const len = major ? 9 : mid ? 5.5 : 3;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * (outerR - len), cy + Math.sin(rad) * (outerR - len));
    ctx.lineTo(cx + Math.cos(rad) * outerR, cy + Math.sin(rad) * outerR);
    ctx.strokeStyle = major ? pal.border : pal.tickColor;
    ctx.lineWidth = major ? 1.2 : 0.8;
    ctx.stroke();
  }
  ctx.restore();
  POSTCARD_RING_RATIOS.forEach((rr, idx) => {
    const r = radius * rr;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = idx === 1 ? pal.border : pal.subtleLine;
    ctx.lineWidth = idx === 1 ? pal.isLight ? 1.5 : 1.4 : pal.isLight ? 1.1 : 1;
    if (idx === 3) ctx.setLineDash([4, 6]);
    ctx.stroke();
    ctx.restore();
    if (redacted.ringLabels) {
      const label = redacted.ringLabels[idx] ?? "";
      if (label) {
        ctx.save();
        ctx.font = `600 ${Math.max(11, Math.round(radius * 0.036))}px ${SANS_FONT}`;
        ctx.fillStyle = pal.isLight ? pal.muted : pal.faint;
        ctx.textAlign = "center";
        ctx.fillText(label, cx, cy - r - 7, radius * 0.44);
        ctx.restore();
      }
    }
  });
  if (scene.links.length > 0) {
    const curveRng = createSeededRng(20261222);
    ctx.save();
    for (const link of scene.links) {
      const color = pal.domainColors[Math.abs(link.domainIdx) % pal.domainColors.length];
      const x1 = cx + link.x1 * radius;
      const y1 = cy + link.y1 * radius;
      const x2 = cx + link.x2 * radius;
      const y2 = cy + link.y2 * radius;
      const ctrlX = cx + (curveRng() - 0.5) * radius * 0.16;
      const ctrlY = cy + (curveRng() - 0.5) * radius * 0.16;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(ctrlX, ctrlY, x2, y2);
      ctx.strokeStyle = color;
      ctx.globalAlpha = pal.isLight ? 0.22 : 0.13;
      ctx.lineWidth = pal.isLight ? 1.05 : 0.9;
      ctx.stroke();
    }
    ctx.restore();
  }
  if (scene.points.length > 0) {
    ctx.save();
    for (const pt of scene.points) {
      const color = pal.domainColors[Math.abs(pt.domainIdx) % pal.domainColors.length];
      const x = cx + pt.nx * radius;
      const y = cy + pt.ny * radius;
      ctx.beginPath();
      ctx.arc(x, y, pt.size, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = pt.ringIdx === 4 ? pal.isLight ? 0.38 : 0.28 : pal.isLight ? 0.82 : 0.78;
      ctx.fill();
    }
    ctx.restore();
  } else {
    const emptyRng = createSeededRng(4041222);
    ctx.save();
    for (let i = 0; i < 36; i++) {
      const rr = POSTCARD_RING_RATIOS[i % POSTCARD_RING_RATIOS.length];
      const ang = emptyRng() * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(
        cx + Math.cos(ang) * radius * rr,
        cy + Math.sin(ang) * radius * rr,
        1.1 + emptyRng() * 1.2,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = pal.faint;
      ctx.globalAlpha = pal.isLight ? 0.24 : 0.28;
      ctx.fill();
    }
    ctx.restore();
  }
  scene.anchors.forEach((anchor, idx) => {
    const color = pal.domainColors[anchor.colorIdx % pal.domainColors.length];
    const ax = cx + Math.cos(anchor.angle) * radius * 0.44;
    const ay = cy + Math.sin(anchor.angle) * radius * 0.44;
    if (pal.isLight) {
      ctx.beginPath();
      ctx.arc(ax, ay, Math.max(9, radius * 0.03), 0, Math.PI * 2);
      ctx.fillStyle = `${color}1E`;
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = `${color}66`;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ax, ay, Math.max(4.8, radius * 0.017), 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#FFFFFF";
      ctx.stroke();
    } else {
      const glow = ctx.createRadialGradient(ax, ay, 1, ax, ay, radius * 0.075);
      glow.addColorStop(0, color);
      glow.addColorStop(0.4, `${color}55`);
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(ax, ay, radius * 0.075, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ax, ay, Math.max(4.5, radius * 0.017), 0, Math.PI * 2);
      ctx.fillStyle = "#FFF9EB";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = color;
      ctx.stroke();
    }
    if (redacted.anchorLabels) {
      const label = redacted.anchorLabels[idx] ?? "";
      if (label) {
        const fontSize = Math.max(12, Math.round(radius * 0.042));
        const maxLabelW = radius * 0.42;
        ctx.save();
        ctx.font = `600 ${fontSize}px ${SANS_FONT}`;
        ctx.textAlign = "center";
        const ly = ay + radius * 0.074;
        if (pal.isLight) {
          const measured = Math.min(maxLabelW, ctx.measureText(label).width);
          drawRoundedRectPath3(
            ctx,
            ax - measured / 2 - 7,
            ly - fontSize + 1,
            measured + 14,
            fontSize + 6,
            6
          );
          ctx.fillStyle = pal.labelHalo;
          ctx.fill();
        }
        ctx.fillStyle = pal.fg;
        ctx.fillText(label, ax, ly, maxLabelW);
        ctx.restore();
      }
    }
  });
  if (pal.isLight) {
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(14, radius * 0.056), 0, Math.PI * 2);
    ctx.fillStyle = pal.labelHalo;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = pal.coreStroke;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(20, radius * 0.082), -0.6, 2.2);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = `${pal.coreStroke}88`;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(5.5, radius * 0.022), 0, Math.PI * 2);
    ctx.fillStyle = pal.coreStroke;
    ctx.fill();
  } else {
    const cg = ctx.createRadialGradient(cx, cy, 2, cx, cy, radius * 0.13);
    cg.addColorStop(0, pal.coreFill);
    cg.addColorStop(0.38, pal.coreAura);
    cg.addColorStop(1, "transparent");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.13, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(6, radius * 0.022), 0, Math.PI * 2);
    ctx.fillStyle = pal.coreFill;
    ctx.fill();
  }
}
function renderPostcardCanvas(canvas, scene, opts) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width: W, height: H } = getPostcardDimensions(opts.ratio);
  canvas.width = W;
  canvas.height = H;
  const pal = POSTCARD_PALETTES[opts.theme];
  const redacted = redactPostcardText(scene, opts);
  const isTall = H > W;
  const isSquare = W === H;
  const isZh = opts.lang === "zh";
  const countStr = formatCompactCount(scene.stats.totalNotes);
  const wordsStr = formatCompactWords(scene.stats.totalWords);
  const linkedStr = `${Math.max(0, Math.min(100, Math.round(scene.stats.linkedRate)))}%`;
  const streakStr = isZh ? `${Math.max(0, Math.round(scene.stats.currentStreak))} 天` : `${Math.max(0, Math.round(scene.stats.currentStreak))}d`;
  const inlineSummary = isZh ? `${countStr} 篇笔记  ·  ${wordsStr} 字  ·  ${linkedStr} 建链  ·  连击 ${streakStr}` : `${countStr} NOTES  ·  ${wordsStr} WORDS  ·  ${linkedStr} LINKED  ·  ${streakStr} STREAK`;
  const safeDate = scene.stats.dateLabel.trim() || "2026.12.22";
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, pal.bg0);
  bgGrad.addColorStop(1, pal.bg1);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);
  const aur1 = ctx.createRadialGradient(W * 0.48, H * 1.02, 10, W * 0.48, H * 1.02, W * 0.65);
  aur1.addColorStop(0, pal.aurora1);
  aur1.addColorStop(0.55, pal.aurora2);
  aur1.addColorStop(1, "transparent");
  ctx.fillStyle = aur1;
  ctx.fillRect(0, 0, W, H);
  const aur2 = ctx.createRadialGradient(W * 0.78, H * 0.96, 10, W * 0.78, H * 0.96, W * 0.42);
  aur2.addColorStop(0, pal.aurora3);
  aur2.addColorStop(1, "transparent");
  ctx.fillStyle = aur2;
  ctx.fillRect(0, 0, W, H);
  const bgRng = createSeededRng(771);
  ctx.save();
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = pal.faint;
    ctx.globalAlpha = 0.2 + bgRng() * 0.4;
    ctx.beginPath();
    ctx.arc(bgRng() * W, bgRng() * H, 0.8 + bgRng() * 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  if (opts.style === "gallery") {
    const pad3 = Math.round(Math.min(W, H) * 0.055);
    const footH = Math.round(Math.min(W, H) * 0.13);
    ctx.fillStyle = pal.frameBg;
    ctx.fillRect(0, 0, W, H);
    const artX = pad3;
    const artY = pad3;
    const artW2 = W - pad3 * 2;
    const artH2 = H - pad3 - footH;
    const artGrad = ctx.createLinearGradient(artX, artY, artX + artW2, artY + artH2);
    artGrad.addColorStop(0, pal.artBg0);
    artGrad.addColorStop(1, pal.artBg1);
    ctx.save();
    drawRoundedRectPath3(ctx, artX, artY, artW2, artH2, 14);
    ctx.clip();
    ctx.fillStyle = artGrad;
    ctx.fillRect(artX, artY, artW2, artH2);
    ctx.fillStyle = aur1;
    ctx.fillRect(artX, artY, artW2, artH2);
    ctx.fillStyle = aur2;
    ctx.fillRect(artX, artY, artW2, artH2);
    if (opts.content === "heatmap") {
      drawHeatmapBlock(
        ctx,
        artX + artW2 * 0.08,
        artY + artH2 * 0.28,
        artW2 * 0.84,
        artH2 * 0.44,
        pal,
        scene.stats.heatmap,
        isTall ? 26 : 52,
        7
      );
    } else if (opts.content === "hybrid") {
      const rad = Math.min(artW2 * 0.32, artH2 * 0.3);
      drawAstrolabeScene(ctx, artX + artW2 * 0.5, artY + artH2 * 0.4, rad, pal, scene, redacted);
      drawHeatmapBlock(
        ctx,
        artX + artW2 * 0.12,
        artY + artH2 * 0.77,
        artW2 * 0.76,
        artH2 * 0.15,
        pal,
        scene.stats.heatmap,
        isTall ? 30 : 52,
        7
      );
    } else {
      const rad = Math.min(artW2, artH2) * 0.42;
      drawAstrolabeScene(ctx, artX + artW2 * 0.5, artY + artH2 * 0.5, rad, pal, scene, redacted);
    }
    ctx.restore();
    drawRoundedRectPath3(ctx, artX, artY, artW2, artH2, 14);
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    drawRoundedRectPath3(ctx, artX + 5, artY + 5, artW2 - 10, artH2 - 10, 10);
    ctx.strokeStyle = pal.subtleLine;
    ctx.lineWidth = 1;
    ctx.stroke();
    if (isTall || isSquare) {
      const fy1 = artY + artH2 + footH * 0.4;
      const fy2 = artY + artH2 + footH * 0.74;
      ctx.font = `600 ${Math.round(Math.min(W, H) * 0.026)}px ${SANS_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.textAlign = "left";
      ctx.fillText(redacted.title, artX + 4, fy1, artW2 * (opts.showWatermark ? 0.64 : 0.96));
      if (opts.showWatermark) {
        ctx.font = `500 ${Math.round(Math.min(W, H) * 0.015)}px ${MONO_FONT}`;
        ctx.fillStyle = pal.faint;
        ctx.textAlign = "right";
        ctx.fillText("ORRERY SMOKED PRISM", W - artX - 4, fy1, artW2 * 0.34);
      }
      ctx.font = `500 ${Math.round(Math.min(W, H) * 0.016)}px ${MONO_FONT}`;
      ctx.fillStyle = pal.muted;
      ctx.textAlign = "left";
      ctx.fillText(inlineSummary, artX + 4, fy2, artW2 - 8);
    } else {
      const fy = artY + artH2 + footH * 0.56;
      ctx.font = `600 ${Math.round(Math.min(W, H) * 0.025)}px ${SANS_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.textAlign = "left";
      ctx.fillText(redacted.title, artX + 4, fy, artW2 * 0.3);
      ctx.font = `500 ${Math.round(Math.min(W, H) * 0.0165)}px ${MONO_FONT}`;
      ctx.fillStyle = pal.muted;
      ctx.textAlign = "center";
      ctx.fillText(inlineSummary, W / 2, fy, artW2 * 0.44);
      if (opts.showWatermark) {
        ctx.font = `500 ${Math.round(Math.min(W, H) * 0.0145)}px ${MONO_FONT}`;
        ctx.fillStyle = pal.faint;
        ctx.textAlign = "right";
        ctx.fillText("ORRERY SMOKED PRISM", W - artX - 4, fy, artW2 * 0.24);
      }
    }
    return;
  }
  if (opts.style === "ticket") {
    const m = Math.round(Math.min(W, H) * 0.04);
    const cardX = m;
    const cardY = m;
    const cardW = W - m * 2;
    const cardH = H - m * 2;
    const radCorner = 24;
    ctx.save();
    drawRoundedRectPath3(ctx, cardX, cardY, cardW, cardH, radCorner);
    ctx.fillStyle = pal.isLight ? pal.artBg0 : "rgba(13,15,22,0.72)";
    ctx.fill();
    ctx.clip();
    const splitVert = isTall || isSquare;
    const artBox = splitVert ? { x: cardX, y: cardY, w: cardW, h: cardH * 0.62 } : { x: cardX, y: cardY, w: cardW * 0.62, h: cardH };
    const infoBox = splitVert ? { x: cardX, y: cardY + cardH * 0.62, w: cardW, h: cardH * 0.38 } : { x: cardX + cardW * 0.62, y: cardY, w: cardW * 0.38, h: cardH };
    if (pal.isLight) {
      ctx.fillStyle = pal.stubBg;
      ctx.fillRect(infoBox.x, infoBox.y, infoBox.w, infoBox.h);
    }
    if (opts.content === "heatmap") {
      drawHeatmapBlock(
        ctx,
        artBox.x + artBox.w * 0.08,
        artBox.y + artBox.h * 0.3,
        artBox.w * 0.84,
        artBox.h * 0.42,
        pal,
        scene.stats.heatmap,
        isTall ? 26 : 44,
        7
      );
    } else if (opts.content === "hybrid") {
      const r = Math.min(artBox.w * 0.36, artBox.h * 0.34);
      drawAstrolabeScene(
        ctx,
        artBox.x + artBox.w * 0.5,
        artBox.y + artBox.h * 0.42,
        r,
        pal,
        scene,
        redacted
      );
      drawHeatmapBlock(
        ctx,
        artBox.x + artBox.w * 0.1,
        artBox.y + artBox.h * 0.78,
        artBox.w * 0.8,
        artBox.h * 0.15,
        pal,
        scene.stats.heatmap,
        isTall ? 30 : 44,
        5
      );
    } else {
      const r = Math.min(artBox.w, artBox.h) * 0.42;
      drawAstrolabeScene(
        ctx,
        artBox.x + artBox.w * 0.5,
        artBox.y + artBox.h * 0.5,
        r,
        pal,
        scene,
        redacted
      );
    }
    ctx.save();
    ctx.setLineDash([6, 8]);
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (splitVert) {
      ctx.moveTo(cardX + 24, infoBox.y);
      ctx.lineTo(cardX + cardW - 24, infoBox.y);
    } else {
      ctx.moveTo(infoBox.x, cardY + 24);
      ctx.lineTo(infoBox.x, cardY + cardH - 24);
    }
    ctx.stroke();
    ctx.restore();
    const ix = infoBox.x + 40;
    const iy = infoBox.y + 42;
    const iw = infoBox.w - 80;
    ctx.font = `600 14px ${MONO_FONT}`;
    ctx.fillStyle = pal.accent;
    ctx.textAlign = "left";
    ctx.fillText(`VAULT SPECIMEN · NO. ${String(scene.stats.totalNotes).padStart(4, "0")}`, ix, iy, iw);
    ctx.font = `700 ${splitVert ? 32 : 34}px ${SANS_FONT}`;
    ctx.fillStyle = pal.fg;
    ctx.fillText(redacted.title, ix, iy + 48, iw);
    ctx.font = `500 17px ${SANS_FONT}`;
    ctx.fillStyle = pal.muted;
    ctx.fillText(
      isZh ? `星象画像 · ${scene.personaLabel}` : `Archetype · ${scene.personaLabel}`,
      ix,
      iy + 82,
      iw
    );
    const statsGrid = isZh ? [
      [countStr, "知识星体"],
      [wordsStr, "累计字数"],
      [linkedStr, "双链建链率"],
      [streakStr, "当前连击"]
    ] : [
      [countStr, "Notes"],
      [wordsStr, "Words"],
      [linkedStr, "Linked"],
      [streakStr, "Streak"]
    ];
    const gridY = iy + (splitVert ? 136 : 148);
    const colW = iw / 2;
    const rowH = splitVert ? 82 : 96;
    statsGrid.forEach((st, idx) => {
      const sx = ix + idx % 2 * colW;
      const sy = gridY + Math.floor(idx / 2) * rowH;
      ctx.font = `700 ${splitVert ? 32 : 36}px ${MONO_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.fillText(st[0], sx, sy, colW - 12);
      ctx.font = `500 15px ${SANS_FONT}`;
      ctx.fillStyle = pal.muted;
      ctx.fillText(st[1], sx, sy + 24, colW - 12);
    });
    const hmY = infoBox.y + infoBox.h - (opts.showWatermark ? 116 : 92);
    drawHeatmapBlock(
      ctx,
      ix,
      hmY,
      iw,
      58,
      pal,
      scene.stats.heatmap,
      splitVert ? 42 : 28,
      4,
      true
    );
    if (opts.showWatermark) {
      ctx.font = `500 13px ${MONO_FONT}`;
      ctx.fillStyle = pal.faint;
      ctx.textAlign = "left";
      ctx.fillText("ORRERY SMOKED PRISM · PURE LOCAL", ix, infoBox.y + infoBox.h - 26, iw);
    }
    ctx.restore();
    const pGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
    pal.prismStops.forEach((c, i) => pGrad.addColorStop(i / (pal.prismStops.length - 1), c));
    drawRoundedRectPath3(ctx, cardX, cardY, cardW, cardH, radCorner);
    ctx.strokeStyle = pGrad;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    return;
  }
  const pad = Math.round(Math.min(W, H) * 0.045);
  drawRoundedRectPath3(ctx, pad, pad, W - pad * 2, H - pad * 2, 18);
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.font = `500 14px ${MONO_FONT}`;
  ctx.fillStyle = pal.faint;
  ctx.textAlign = "left";
  ctx.fillText("ORRERY OBSERVATORY · LOCAL VAULT CHART", pad + 26, pad + 34, W * 0.6);
  ctx.textAlign = "right";
  ctx.fillText(safeDate, W - pad - 26, pad + 34, W * 0.25);
  const dockH = isTall ? 236 : isSquare ? 204 : 168;
  const artTop = pad + 48;
  const artBottom = H - pad - dockH - 18;
  const artH = artBottom - artTop;
  const artW = W - pad * 2;
  if (opts.content === "heatmap") {
    drawHeatmapBlock(
      ctx,
      pad + artW * 0.07,
      artTop + artH * 0.24,
      artW * 0.86,
      artH * 0.5,
      pal,
      scene.stats.heatmap,
      isTall ? 26 : 52,
      7
    );
  } else if (opts.content === "hybrid") {
    const r = Math.min(artW * 0.36, artH * 0.35);
    drawAstrolabeScene(ctx, W / 2, artTop + artH * 0.42, r, pal, scene, redacted);
    drawHeatmapBlock(
      ctx,
      pad + artW * 0.14,
      artTop + artH * 0.8,
      artW * 0.72,
      artH * 0.16,
      pal,
      scene.stats.heatmap,
      isTall ? 30 : 52,
      7
    );
  } else {
    const r = Math.min(artW, artH) * 0.46;
    drawAstrolabeScene(ctx, W / 2, artTop + artH * 0.5, r, pal, scene, redacted);
  }
  const dockX = pad + 20;
  const dockY = H - pad - dockH - 16;
  const dockW = W - (pad + 20) * 2;
  ctx.save();
  ctx.shadowColor = pal.glassShadow;
  ctx.shadowBlur = pal.isLight ? 26 : 18;
  ctx.shadowOffsetY = pal.isLight ? 8 : 6;
  drawRoundedRectPath3(ctx, dockX, dockY, dockW, dockH, 14);
  ctx.fillStyle = pal.glass;
  ctx.fill();
  ctx.restore();
  drawRoundedRectPath3(ctx, dockX, dockY, dockW, dockH, 14);
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1.3;
  ctx.stroke();
  const sheenGrad = ctx.createLinearGradient(dockX, dockY, dockX + dockW, dockY);
  sheenGrad.addColorStop(0, "transparent");
  sheenGrad.addColorStop(0.22, pal.prismStops[1]);
  sheenGrad.addColorStop(0.52, pal.prismStops[2]);
  sheenGrad.addColorStop(0.78, pal.prismStops[3]);
  sheenGrad.addColorStop(1, "transparent");
  ctx.save();
  ctx.fillStyle = sheenGrad;
  ctx.globalAlpha = pal.isLight ? 0.68 : 0.48;
  ctx.fillRect(dockX + 20, dockY, dockW - 40, 2);
  ctx.restore();
  const metrics = isZh ? [
    { v: countStr, l: "笔记总数" },
    { v: wordsStr, l: "总字数" },
    { v: linkedStr, l: "双链覆盖" },
    { v: streakStr, l: "连续写作" }
  ] : [
    { v: countStr, l: "Notes" },
    { v: wordsStr, l: "Words" },
    { v: linkedStr, l: "Linked" },
    { v: streakStr, l: "Streak" }
  ];
  if (isTall) {
    ctx.textAlign = "left";
    ctx.font = `700 32px ${SANS_FONT}`;
    ctx.fillStyle = pal.fg;
    ctx.fillText(redacted.title, dockX + 28, dockY + 52, dockW * (opts.showWatermark ? 0.62 : 0.9));
    ctx.font = `500 16px ${SANS_FONT}`;
    ctx.fillStyle = pal.muted;
    ctx.fillText(redacted.subtitle, dockX + 28, dockY + 82, dockW - 56);
    const mStep = (dockW - 56) / 4;
    metrics.forEach((m, i) => {
      const mx = dockX + 28 + i * mStep;
      ctx.font = `700 28px ${MONO_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.fillText(m.v, mx, dockY + 140, mStep - 10);
      ctx.font = `500 14px ${SANS_FONT}`;
      ctx.fillStyle = pal.muted;
      ctx.fillText(m.l, mx, dockY + 164, mStep - 10);
    });
    drawHeatmapBlock(
      ctx,
      dockX + 28,
      dockY + 184,
      dockW - 56,
      26,
      pal,
      scene.stats.heatmap,
      46,
      3,
      true
    );
    if (opts.showWatermark) {
      ctx.textAlign = "right";
      ctx.font = `500 13px ${MONO_FONT}`;
      ctx.fillStyle = pal.faint;
      ctx.fillText("Orrery Smoked Prism", dockX + dockW - 28, dockY + 50, dockW * 0.32);
    }
  } else {
    ctx.textAlign = "left";
    ctx.font = `700 ${isSquare ? 28 : 32}px ${SANS_FONT}`;
    ctx.fillStyle = pal.fg;
    ctx.fillText(redacted.title, dockX + 32, dockY + 56, dockW * 0.44);
    ctx.font = `500 16px ${SANS_FONT}`;
    ctx.fillStyle = pal.muted;
    ctx.fillText(redacted.subtitle, dockX + 32, dockY + 86, dockW * 0.44);
    drawHeatmapBlock(
      ctx,
      dockX + 32,
      dockY + 108,
      dockW * 0.42,
      34,
      pal,
      scene.stats.heatmap,
      38,
      3,
      true
    );
    const rightStart = dockX + dockW * 0.5;
    const mStep = dockW * 0.48 / 4;
    metrics.forEach((m, i) => {
      const mx = rightStart + i * mStep;
      ctx.textAlign = "left";
      ctx.font = `700 ${isSquare ? 24 : 30}px ${MONO_FONT}`;
      ctx.fillStyle = pal.fg;
      ctx.fillText(m.v, mx, dockY + 68, mStep - 10);
      ctx.font = `500 14px ${SANS_FONT}`;
      ctx.fillStyle = pal.muted;
      ctx.fillText(m.l, mx, dockY + 94, mStep - 10);
    });
    if (opts.showWatermark) {
      ctx.textAlign = "right";
      ctx.font = `500 13px ${MONO_FONT}`;
      ctx.fillStyle = pal.faint;
      ctx.fillText(
        "Orrery Smoked Prism · Pure Local",
        dockX + dockW - 28,
        dockY + dockH - 22,
        dockW * 0.44
      );
    }
  }
}
var POSTCARD_PALETTES, SANS_FONT, MONO_FONT;
var init_postcard_renderer = __esm({
  "src/postcard/postcard-renderer.ts"() {
    "use strict";
    init_types();
    init_postcard_model();
    POSTCARD_PALETTES = {
      obsidian: {
        isLight: false,
        bg0: "#07080C",
        bg1: "#0D0F16",
        frameBg: "#12141B",
        artBg0: "#07080C",
        artBg1: "#0E1018",
        stubBg: "rgba(14,16,23,0.78)",
        aurora1: "rgba(66,133,244,0.34)",
        aurora2: "rgba(155,114,203,0.25)",
        aurora3: "rgba(110,199,206,0.18)",
        fg: "#F2F2F5",
        muted: "#8A8A98",
        faint: "#5E6070",
        border: "rgba(218,228,255,0.14)",
        subtleLine: "rgba(218,228,255,0.075)",
        tickColor: "rgba(218,228,255,0.18)",
        glass: "rgba(14,16,23,0.80)",
        glassShadow: "rgba(0,0,0,0.48)",
        accent: "#669DF6",
        coreStroke: "#DFC088",
        coreFill: "#FFF8E8",
        coreAura: "rgba(223,192,136,0.36)",
        labelHalo: "rgba(14,16,23,0.72)",
        domainColors: ["#6EC7CE", "#779FC9", "#D88A76", "#DFC088", "#B8A0DC", "#7EB896", "#D6CCB8"],
        prismStops: ["#FFFFFF", "#4285F4", "#9B72CB", "#EA4335", "#FBBC04"],
        heat: [
          "rgba(218,228,255,0.06)",
          "rgba(102,157,246,0.26)",
          "rgba(102,157,246,0.52)",
          "rgba(155,114,203,0.78)",
          "#6EC7CE"
        ]
      },
      warm: {
        isLight: false,
        bg0: "#100F0D",
        bg1: "#171512",
        frameBg: "#1D1B17",
        artBg0: "#100F0D",
        artBg1: "#181512",
        stubBg: "rgba(24,22,19,0.78)",
        aurora1: "rgba(217,119,87,0.34)",
        aurora2: "rgba(246,189,96,0.22)",
        aurora3: "rgba(184,160,220,0.14)",
        fg: "#F4EFE6",
        muted: "#9A9082",
        faint: "#6A6257",
        border: "rgba(245,240,230,0.14)",
        subtleLine: "rgba(245,240,230,0.08)",
        tickColor: "rgba(245,240,230,0.18)",
        glass: "rgba(24,22,19,0.80)",
        glassShadow: "rgba(0,0,0,0.45)",
        accent: "#F0A37E",
        coreStroke: "#DFC088",
        coreFill: "#FFF4DC",
        coreAura: "rgba(223,192,136,0.38)",
        labelHalo: "rgba(24,22,19,0.72)",
        domainColors: ["#DFC088", "#D88A76", "#E59866", "#B8A0DC", "#7EB896", "#6EC7CE", "#D6CCB8"],
        prismStops: ["#FFF6EE", "#F6BD60", "#F0A37E", "#D97757", "#DFC088"],
        heat: [
          "rgba(245,240,230,0.06)",
          "rgba(240,163,126,0.28)",
          "rgba(240,163,126,0.52)",
          "rgba(246,189,96,0.78)",
          "#F6BD60"
        ]
      },
      daylight: {
        isLight: true,
        bg0: "#F5F8FE",
        bg1: "#E8F0FC",
        frameBg: "#FFFFFF",
        artBg0: "#E5EEFA",
        artBg1: "#F4F8FE",
        stubBg: "rgba(255,255,255,0.92)",
        aurora1: "rgba(56,189,248,0.28)",
        aurora2: "rgba(129,140,248,0.22)",
        aurora3: "rgba(244,114,182,0.16)",
        fg: "#0B1324",
        muted: "#52647F",
        faint: "#7B8DA8",
        border: "rgba(30,58,138,0.16)",
        subtleLine: "rgba(30,58,138,0.10)",
        tickColor: "rgba(30,58,138,0.22)",
        glass: "rgba(255,255,255,0.88)",
        glassShadow: "rgba(30,64,175,0.12)",
        accent: "#1D4ED8",
        coreStroke: "#1D4ED8",
        coreFill: "#FFFFFF",
        coreAura: "rgba(29,78,216,0.12)",
        labelHalo: "rgba(255,255,255,0.80)",
        domainColors: ["#0D9488", "#1D4ED8", "#BE123C", "#B45309", "#6D28D9", "#0369A1", "#475569"],
        prismStops: ["#0EA5E9", "#2563EB", "#7C3AED", "#EC4899", "#F59E0B"],
        heat: [
          "rgba(30,58,138,0.07)",
          "rgba(56,189,248,0.34)",
          "rgba(37,99,235,0.56)",
          "rgba(109,40,217,0.78)",
          "#1D4ED8"
        ]
      },
      alabaster: {
        isLight: true,
        bg0: "#FAF6EE",
        bg1: "#EFE7D8",
        frameBg: "#FFFDF9",
        artBg0: "#ECE3D3",
        artBg1: "#F8F4EB",
        stubBg: "rgba(255,253,249,0.94)",
        aurora1: "rgba(234,146,94,0.26)",
        aurora2: "rgba(245,194,107,0.24)",
        aurora3: "rgba(166,120,162,0.14)",
        fg: "#1F1914",
        muted: "#6F6356",
        faint: "#938575",
        border: "rgba(74,52,32,0.17)",
        subtleLine: "rgba(74,52,32,0.105)",
        tickColor: "rgba(122,82,42,0.24)",
        glass: "rgba(255,253,249,0.88)",
        glassShadow: "rgba(102,68,36,0.11)",
        accent: "#B84D27",
        coreStroke: "#9A6B2F",
        coreFill: "#FFFDF9",
        coreAura: "rgba(154,107,47,0.12)",
        labelHalo: "rgba(255,253,249,0.84)",
        domainColors: ["#1E6B5C", "#334B7E", "#B84D27", "#A16207", "#7E3B6B", "#854D0E", "#57534E"],
        prismStops: ["#9A3412", "#C25934", "#D97757", "#C98212", "#7E5A9B"],
        heat: [
          "rgba(74,52,32,0.07)",
          "rgba(217,119,87,0.30)",
          "rgba(194,89,52,0.54)",
          "rgba(154,52,18,0.78)",
          "#9A3412"
        ]
      }
    };
    SANS_FONT = 'Inter, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
    MONO_FONT = '"JetBrains Mono", "SFMono-Regular", Menlo, Consolas, monospace';
  }
});

// src/postcard/postcard-modal.ts
function resolveLanguage(raw) {
  const value = (raw && raw !== "auto" ? raw : (0, import_obsidian6.getLanguage)() || "en").toLowerCase();
  return value.startsWith("zh") ? "zh" : "en";
}
function canvasToPngBlob(canvas) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/png");
  });
}
var import_obsidian6, STYLE_ORDER, CONTENT_ORDER, RATIO_ORDER, THEME_ORDER, PRIVACY_ORDER, OrreryPostcardModal;
var init_postcard_modal = __esm({
  "src/postcard/postcard-modal.ts"() {
    "use strict";
    import_obsidian6 = require("obsidian");
    init_copy3();
    init_postcard_model();
    init_postcard_renderer();
    STYLE_ORDER = ["observatory", "ticket", "gallery"];
    CONTENT_ORDER = ["astrolabe", "hybrid", "heatmap"];
    RATIO_ORDER = ["16:9", "3:4", "1:1"];
    THEME_ORDER = ["obsidian", "warm", "daylight", "alabaster"];
    PRIVACY_ORDER = ["pure", "structure", "full"];
    OrreryPostcardModal = class extends import_obsidian6.Modal {
      constructor(app, host, initialContent) {
        super(app);
        this.scene = null;
        this.canvasEl = null;
        this.metaEl = null;
        this.statusEl = null;
        this.closed = false;
        this.pendingRaf = 0;
        this.styleButtons = /* @__PURE__ */ new Map();
        this.contentButtons = /* @__PURE__ */ new Map();
        this.ratioButtons = /* @__PURE__ */ new Map();
        this.themeButtons = /* @__PURE__ */ new Map();
        this.privacyButtons = /* @__PURE__ */ new Map();
        this.host = host;
        const lang = resolveLanguage(host.pluginSettings.language);
        this.copy = POSTCARD_COPY[lang];
        const doc = this.contentEl.ownerDocument;
        const isLight = doc.body.classList.contains("theme-light");
        this.opts = {
          style: "observatory",
          content: initialContent ?? "astrolabe",
          ratio: "16:9",
          privacy: "pure",
          theme: resolvePostcardTheme(!isLight, host.pluginSettings.palette),
          caption: "",
          showWatermark: true,
          lang
        };
      }
      onOpen() {
        this.closed = false;
        this.modalEl.addClass("op-pc-modal");
        this.setTitle(this.copy.modalTitle);
        const { contentEl } = this;
        contentEl.empty();
        contentEl.addClass("op-pc-root");
        const layout = contentEl.createDiv({ cls: "op-pc-layout" });
        this.buildPreviewStage(layout);
        this.buildControlsColumn(layout);
        this.syncActiveButtons();
        void this.loadScene();
      }
      onClose() {
        this.closed = true;
        const win = this.contentEl.ownerDocument.defaultView;
        if (this.pendingRaf && win) {
          win.cancelAnimationFrame(this.pendingRaf);
          this.pendingRaf = 0;
        }
        this.styleButtons.clear();
        this.contentButtons.clear();
        this.ratioButtons.clear();
        this.themeButtons.clear();
        this.privacyButtons.clear();
        this.canvasEl = null;
        this.metaEl = null;
        this.statusEl = null;
        this.scene = null;
        this.contentEl.empty();
      }
      buildPreviewStage(parent) {
        const stage = parent.createDiv({ cls: "op-pc-stage" });
        const wrap = stage.createDiv({ cls: "op-pc-canvas-wrap" });
        this.canvasEl = wrap.createEl("canvas", {
          cls: "op-pc-canvas",
          attr: { "aria-label": this.copy.modalTitle }
        });
        this.statusEl = stage.createDiv({
          cls: "op-pc-status",
          text: this.copy.previewLoading
        });
        this.metaEl = stage.createDiv({ cls: "op-pc-meta-caption" });
        this.updateMetaCaption();
      }
      buildControlsColumn(parent) {
        const controls = parent.createDiv({ cls: "op-pc-controls" });
        const styleGrid = this.createControlSection(
          controls,
          this.copy.sectionStyle,
          this.copy.sectionStyleHint,
          "op-pc-grid-3",
          "radiogroup"
        );
        for (const style of STYLE_ORDER) {
          const btn = styleGrid.createEl("button", {
            cls: "op-pc-btn",
            text: this.copy.styles[style],
            attr: { type: "button", role: "radio", "aria-checked": "false" }
          });
          btn.addEventListener("click", () => {
            this.opts.style = style;
            this.syncActiveButtons();
            this.scheduleRender();
          });
          this.styleButtons.set(style, btn);
        }
        const contentGrid = this.createControlSection(
          controls,
          this.copy.sectionContent,
          this.copy.sectionContentHint,
          "op-pc-grid-3",
          "radiogroup"
        );
        for (const content of CONTENT_ORDER) {
          const btn = contentGrid.createEl("button", {
            cls: "op-pc-btn",
            text: this.copy.contents[content],
            attr: { type: "button", role: "radio", "aria-checked": "false" }
          });
          btn.addEventListener("click", () => {
            this.opts.content = content;
            this.syncActiveButtons();
            this.scheduleRender();
          });
          this.contentButtons.set(content, btn);
        }
        const ratioGrid = this.createControlSection(
          controls,
          this.copy.sectionRatio,
          this.copy.sectionRatioHint,
          "op-pc-grid-3",
          "radiogroup"
        );
        for (const ratio of RATIO_ORDER) {
          const btn = ratioGrid.createEl("button", {
            cls: "op-pc-btn",
            text: this.copy.ratios[ratio],
            attr: { type: "button", role: "radio", "aria-checked": "false" }
          });
          btn.addEventListener("click", () => {
            this.opts.ratio = ratio;
            this.syncActiveButtons();
            this.scheduleRender();
          });
          this.ratioButtons.set(ratio, btn);
        }
        const themeGrid = this.createControlSection(
          controls,
          this.copy.sectionTheme,
          this.copy.sectionThemeHint,
          "op-pc-grid-2",
          "radiogroup"
        );
        for (const theme of THEME_ORDER) {
          const btn = themeGrid.createEl("button", {
            cls: "op-pc-btn op-pc-theme-btn",
            attr: { type: "button", role: "radio", "aria-checked": "false" }
          });
          btn.createSpan({
            cls: `op-pc-swatch op-pc-swatch--${theme}`,
            attr: { "aria-hidden": "true" }
          });
          btn.createSpan({ text: this.copy.themes[theme] });
          btn.addEventListener("click", () => {
            this.opts.theme = theme;
            this.syncActiveButtons();
            this.scheduleRender();
          });
          this.themeButtons.set(theme, btn);
        }
        const privacyGroup = this.createControlSection(
          controls,
          this.copy.sectionPrivacy,
          this.copy.sectionPrivacyHint,
          "op-pc-stack",
          "radiogroup"
        );
        for (const tier of PRIVACY_ORDER) {
          const item = this.copy.privacy[tier];
          const btn = privacyGroup.createEl("button", {
            cls: "op-pc-btn op-pc-stack-btn",
            attr: { type: "button", role: "radio", "aria-checked": "false" }
          });
          btn.createSpan({ cls: "op-pc-stack-title", text: item.label });
          btn.createSpan({ cls: "op-pc-stack-sub", text: item.desc });
          btn.addEventListener("click", () => {
            this.opts.privacy = tier;
            this.syncActiveButtons();
            this.scheduleRender();
          });
          this.privacyButtons.set(tier, btn);
        }
        const captionGroup = controls.createDiv({ cls: "op-pc-ctrl-group" });
        const captionHead = captionGroup.createDiv({ cls: "op-pc-ctrl-label" });
        captionHead.createSpan({ text: this.copy.sectionCaption });
        captionHead.createSpan({ cls: "op-pc-ctrl-hint", text: this.copy.sectionCaptionHint });
        const captionInputId = "op-pc-caption-input";
        const captionInput = captionGroup.createEl("input", {
          cls: "op-pc-input",
          attr: {
            id: captionInputId,
            type: "text",
            maxlength: "32",
            placeholder: this.copy.captionPlaceholder,
            "aria-label": this.copy.sectionCaption
          }
        });
        captionInput.addEventListener("input", () => {
          this.opts.caption = captionInput.value;
          this.scheduleRender();
        });
        const toggleRow = captionGroup.createEl("label", { cls: "op-pc-toggle-row" });
        toggleRow.createSpan({ text: this.copy.watermarkLabel });
        const watermarkCheck = toggleRow.createEl("input", {
          cls: "op-pc-checkbox",
          attr: { type: "checkbox" }
        });
        watermarkCheck.checked = this.opts.showWatermark;
        watermarkCheck.addEventListener("change", () => {
          this.opts.showWatermark = watermarkCheck.checked;
          this.scheduleRender();
        });
        const actions = controls.createDiv({ cls: "op-pc-actions" });
        const saveBtn = actions.createEl("button", {
          cls: "op-pc-export-primary mod-cta",
          text: this.copy.actionSavePng,
          attr: { type: "button" }
        });
        saveBtn.addEventListener("click", () => {
          void this.handleSavePng();
        });
        const copyBtn = actions.createEl("button", {
          cls: "op-pc-export-secondary",
          text: this.copy.actionCopyImage,
          attr: { type: "button" }
        });
        copyBtn.addEventListener("click", () => {
          void this.handleCopyImage();
        });
      }
      createControlSection(parent, title, hint, bodyCls, role) {
        const group = parent.createDiv({ cls: "op-pc-ctrl-group" });
        const head = group.createDiv({ cls: "op-pc-ctrl-label" });
        head.createSpan({ text: title });
        head.createSpan({ cls: "op-pc-ctrl-hint", text: hint });
        return group.createDiv({
          cls: bodyCls,
          attr: role ? { role, "aria-label": title } : void 0
        });
      }
      syncActiveButtons() {
        this.styleButtons.forEach((btn, key) => {
          const active = this.opts.style === key;
          btn.toggleClass("is-active", active);
          btn.setAttr("aria-checked", String(active));
        });
        this.contentButtons.forEach((btn, key) => {
          const active = this.opts.content === key;
          btn.toggleClass("is-active", active);
          btn.setAttr("aria-checked", String(active));
        });
        this.ratioButtons.forEach((btn, key) => {
          const active = this.opts.ratio === key;
          btn.toggleClass("is-active", active);
          btn.setAttr("aria-checked", String(active));
        });
        this.themeButtons.forEach((btn, key) => {
          const active = this.opts.theme === key;
          btn.toggleClass("is-active", active);
          btn.setAttr("aria-checked", String(active));
        });
        this.privacyButtons.forEach((btn, key) => {
          const active = this.opts.privacy === key;
          btn.toggleClass("is-active", active);
          btn.setAttr("aria-checked", String(active));
        });
      }
      updateMetaCaption() {
        if (!this.metaEl) return;
        const dims = getPostcardDimensions(this.opts.ratio);
        const styleLabel = this.copy.styles[this.opts.style];
        const privacyLabel = this.copy.privacy[this.opts.privacy].label;
        this.metaEl.setText(this.copy.metaCaption(dims.width, dims.height, styleLabel, privacyLabel));
      }
      async loadScene() {
        try {
          const data = await this.host.getPostcardSceneData(this.opts.lang);
          if (this.closed) return;
          this.scene = data;
          if (this.statusEl) {
            if (data.stats.totalNotes === 0) {
              this.statusEl.setText(this.copy.previewEmptyHint);
              this.statusEl.removeClass("is-hidden");
            } else {
              this.statusEl.addClass("is-hidden");
            }
          }
          this.renderNow();
        } catch {
          if (this.closed) return;
          if (this.statusEl) {
            this.statusEl.setText(this.copy.noticeSaveFailed);
            this.statusEl.removeClass("is-hidden");
          }
        }
      }
      scheduleRender() {
        this.updateMetaCaption();
        if (!this.scene || this.closed) return;
        const win = this.contentEl.ownerDocument.defaultView;
        if (!win) {
          this.renderNow();
          return;
        }
        if (this.pendingRaf) win.cancelAnimationFrame(this.pendingRaf);
        this.pendingRaf = win.requestAnimationFrame(() => {
          this.pendingRaf = 0;
          this.renderNow();
        });
      }
      renderNow() {
        if (this.closed || !this.canvasEl || !this.scene) return;
        renderPostcardCanvas(this.canvasEl, this.scene, this.opts);
        this.updateMetaCaption();
      }
      async handleSavePng() {
        if (!this.canvasEl || !this.scene) return;
        this.renderNow();
        const blob = await canvasToPngBlob(this.canvasEl);
        if (!blob) {
          new import_obsidian6.Notice(this.copy.noticeSaveFailed);
          return;
        }
        const filename = buildPostcardFilename(this.opts, this.scene.stats.dateLabel);
        if (!import_obsidian6.Platform.isMobile) {
          try {
            const doc = this.contentEl.ownerDocument;
            const win = doc.defaultView ?? window;
            const url = win.URL.createObjectURL(blob);
            const anchor = doc.createElement("a");
            anchor.download = filename;
            anchor.href = url;
            doc.body.appendChild(anchor);
            anchor.click();
            anchor.remove();
            win.setTimeout(() => win.URL.revokeObjectURL(url), 1500);
            new import_obsidian6.Notice(this.copy.noticeSavedDownload(filename));
            return;
          } catch {
          }
        }
        await this.saveBlobToVault(blob, filename);
      }
      async saveBlobToVault(blob, filename) {
        try {
          const buffer = await blob.arrayBuffer();
          const base = filename.replace(/\.png$/i, "");
          let targetPath = (0, import_obsidian6.normalizePath)(filename);
          let attempt = 1;
          while (this.app.vault.getAbstractFileByPath(targetPath) !== null) {
            attempt += 1;
            targetPath = (0, import_obsidian6.normalizePath)(`${base}-${attempt}.png`);
          }
          await this.app.vault.createBinary(targetPath, buffer);
          new import_obsidian6.Notice(this.copy.noticeSavedVault(targetPath));
        } catch {
          new import_obsidian6.Notice(this.copy.noticeSaveFailed);
        }
      }
      async handleCopyImage() {
        if (!this.canvasEl || !this.scene) return;
        this.renderNow();
        const blob = await canvasToPngBlob(this.canvasEl);
        if (!blob) {
          new import_obsidian6.Notice(this.copy.noticeSaveFailed);
          return;
        }
        const win = this.contentEl.ownerDocument.defaultView ?? window;
        const clipboard = win.navigator?.clipboard;
        if (!clipboard || typeof clipboard.write !== "function" || typeof ClipboardItem !== "function") {
          new import_obsidian6.Notice(this.copy.noticeCopyFallback);
          return;
        }
        try {
          await clipboard.write([new ClipboardItem({ "image/png": blob })]);
          new import_obsidian6.Notice(this.copy.noticeCopied);
        } catch {
          new import_obsidian6.Notice(this.copy.noticeCopyFallback);
        }
      }
    };
  }
});

// src/postcard/index.ts
var postcard_exports = {};
__export(postcard_exports, {
  OrreryPostcardModal: () => OrreryPostcardModal,
  POSTCARD_COPY: () => POSTCARD_COPY,
  POSTCARD_RING_RATIOS: () => POSTCARD_RING_RATIOS,
  buildPostcardFilename: () => buildPostcardFilename,
  buildPostcardSceneFromCosmos: () => buildPostcardSceneFromCosmos,
  computeVaultPersona: () => computeVaultPersona,
  formatCompactCount: () => formatCompactCount,
  formatCompactWords: () => formatCompactWords,
  getPostcardDimensions: () => getPostcardDimensions,
  redactPostcardText: () => redactPostcardText,
  renderPostcardCanvas: () => renderPostcardCanvas,
  resolvePostcardTheme: () => resolvePostcardTheme
});
var init_postcard = __esm({
  "src/postcard/index.ts"() {
    "use strict";
    init_copy3();
    init_postcard_modal();
    init_postcard_model();
    init_postcard_renderer();
  }
});

// src/prism-core.js
var require_prism_core = __commonJS({
  "src/prism-core.js"(exports, module2) {
    "use strict";
    module2.exports = (function() {
      const obsidian = require("obsidian");
      const ObsidianPlugin = obsidian.Plugin;
      const { PluginSettingTab, Setting: Setting2, ItemView: ItemView2, Notice: Notice3, Platform: Platform5, getLanguage: getLanguage4 } = obsidian;
      const {
        ORRERY_COSMOS_VIEW_TYPE: ORRERY_COSMOS_VIEW_TYPE2,
        OrreryCosmosView: OrreryCosmosView2,
        createDefaultCosmosOrbitSettings: createDefaultCosmosOrbitSettings2,
        normalizeCosmosOrbitSettings: normalizeCosmosOrbitSettings2,
        renderCosmosSettingsFold: renderCosmosSettingsFold2,
        readObsidianVaultGraph: readObsidianVaultGraph2,
        buildCosmosDatasetFromNoteGraph: buildCosmosDatasetFromNoteGraph2
      } = (init_cosmos(), __toCommonJS(cosmos_exports));
      const {
        mountStartSurface: mountStartSurface2,
        unmountStartSurface: unmountStartSurface2,
        normalizeEmptyTabMode: normalizeEmptyTabMode2
      } = (init_start(), __toCommonJS(start_exports));
      const {
        OrreryPostcardModal: OrreryPostcardModal2,
        buildPostcardSceneFromCosmos: buildPostcardSceneFromCosmos2
      } = (init_postcard(), __toCommonJS(postcard_exports));
      const SVG_NS3 = "http://www.w3.org/2000/svg";
      function svgEl(doc, tag, attrs, children) {
        const node = doc.createElementNS(SVG_NS3, tag);
        if (attrs) {
          for (const [k, v] of Object.entries(attrs)) {
            if (v !== void 0 && v !== null) {
              node.setAttribute(k, String(v));
            }
          }
        }
        if (children) {
          for (const child of children) {
            if (child === void 0 || child === null || child === false) continue;
            if (typeof child === "string" || typeof child === "number") {
              node.appendChild(doc.createTextNode(String(child)));
            } else {
              node.appendChild(child);
            }
          }
        }
        return node;
      }
      const ORRERY_DASHBOARD_VIEW_TYPE = "orrery-prism-dashboard";
      const ORRERY_URL = "https://www.orrery-ai.com/?ref=smoked-prism";
      const DEFAULT_SETTINGS = {
        uiMode: "auto",
        // 'auto' | 'always' | 'dashboard-only'
        palette: "obsidian",
        // 'obsidian' | 'warm'
        accent: "follow",
        // 'follow' | 'cobalt' | 'iris' | 'amber' | 'mono'
        corners: "balanced",
        // 'sharp' | 'balanced' | 'soft'
        boldColorMode: "inherit",
        // 'inherit' | 'prism' | 'accent' | 'cobalt' | 'iris' | 'amber' | 'coral' | 'emerald' | 'custom'
        boldColorCustom: "#F3C97A",
        italicColorMode: "inherit",
        // 'inherit' | 'prism' | 'accent' | 'cobalt' | 'iris' | 'amber' | 'coral' | 'emerald' | 'custom'
        italicColorCustom: "#C4A7F2",
        horizon: "balanced",
        // 'balanced' | 'subtle' | 'cosmic' | 'off'
        ambient: "full",
        // 'full' | 'med' | 'low' | 'off'
        interactiveHorizon: true,
        enableWebGL: false,
        enableRimLight: true,
        enableSidebarGlide: true,
        enableProgressHud: true,
        reducedMotion: false,
        language: "auto",
        showDashboardRibbon: true,
        showDashboardEmptyAction: true,
        emptyTabMode: "start-page",
        dashboardDefaultTab: "overview",
        cosmos: createDefaultCosmosOrbitSettings2()
      };
      const MANAGED_BODY_CLASSES = [
        "op-ui-active",
        "op-palette-obsidian",
        "op-palette-warm",
        "op-accent-follow",
        "op-accent-cobalt",
        "op-accent-iris",
        "op-accent-amber",
        "op-accent-mono",
        "op-corners-sharp",
        "op-corners-balanced",
        "op-corners-soft",
        "op-bold-prism",
        "op-bold-accent",
        "op-bold-cobalt",
        "op-bold-iris",
        "op-bold-amber",
        "op-bold-coral",
        "op-bold-emerald",
        "op-bold-custom",
        "op-italic-prism",
        "op-italic-accent",
        "op-italic-cobalt",
        "op-italic-iris",
        "op-italic-amber",
        "op-italic-coral",
        "op-italic-emerald",
        "op-italic-custom",
        "op-horizon-balanced",
        "op-horizon-subtle",
        "op-horizon-cosmic",
        "op-horizon-off",
        "op-ambient-full",
        "op-ambient-med",
        "op-ambient-low",
        "op-ambient-off",
        "op-motion-reduced",
        "op-rim-off",
        "op-optics-gl",
        "op-win-blur",
        "op-empty-active",
        "op-cosmic-surge"
      ];
      const RIM_SELECTORS = [
        ".prompt",
        ".modal:not(.mod-settings)",
        ".menu",
        ".popover.hover-popover",
        ".metadata-container",
        ".callout",
        ".search-input-container",
        ".op-dash-card",
        ".op-stage-prism-card",
        ".op-start-prism-card"
      ].join(",");
      const DASHBOARD_RIM_SELECTOR = ".op-dash-card,.op-stage-prism-card,.op-start-prism-card";
      const PROXIMITY_PAD = 200;
      const FRAME_INTERVAL_ACTIVE_MS = 33;
      const SURGE_DURATION_MS = 1250;
      const VERT_SHADER = `#version 300 es
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;
      const COSMIC_HORIZON_FRAG_SHADER = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform float uDark;
uniform float uReach;
uniform float uIntensity;
uniform float uPresence;
uniform float uPrism;
uniform float uSurge;
uniform float uSpectrum;
uniform float uMouseX;
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return v;
}

float halftone(vec2 px, vec2 res, float y, float t, float cell, float msk) {
  float persp = 1.0 / (0.55 + y);
  vec2 g = vec2((px.x - res.x * 0.5) * persp, res.y * log(0.55 + y));
  g.y += 10.0 * sin(g.x * 0.007 + t * 0.42) + 3.2 * sin(g.x * 0.019 - t * 0.28) - t * 1.5;
  vec2 uvCell = g / cell;
  vec2 c = fract(uvCell) - 0.5;
  float dist = length(c);
  float aa = clamp(fwidth(dist) * 1.15, 0.035, 0.14);
  float r = 0.08 + 0.16 * msk;
  return (1.0 - smoothstep(r - aa, r + aa * 0.35, dist)) * msk;
}

const vec3 DEEP_SPACE_BLUE = vec3(0.059, 0.090, 0.227);
const vec3 ZENITH_BLUE = vec3(0.192, 0.525, 1.000);
const vec3 SKY_BLUE = vec3(0.361, 0.776, 0.988);
const vec3 HAZE_BLUE = vec3(0.733, 0.886, 1.000);
const vec3 PRISM_COBALT = vec3(0.259, 0.522, 0.957);
const vec3 PRISM_IRIS = vec3(0.608, 0.447, 0.796);
const vec3 PRISM_CORAL = vec3(0.918, 0.263, 0.208);
const vec3 PRISM_AMBER = vec3(0.984, 0.737, 0.016);

const vec3 DAY_COBALT = vec3(0.145, 0.388, 0.922);
const vec3 DAY_IRIS = vec3(0.486, 0.227, 0.929);
const vec3 DAY_CORAL = vec3(0.918, 0.263, 0.208);
const vec3 DAY_AMBER = vec3(0.851, 0.467, 0.024);
const vec3 DAY_CERULEAN = vec3(0.008, 0.518, 0.780);

const vec3 WARM_DARK_A = vec3(0.580, 0.290, 0.204);
const vec3 WARM_DARK_B = vec3(0.851, 0.467, 0.341);
const vec3 WARM_DARK_C = vec3(0.933, 0.682, 0.365);
const vec3 DAY_TERRACOTTA = vec3(0.761, 0.349, 0.204);
const vec3 DAY_SIENNA = vec3(0.635, 0.247, 0.141);

const vec3 MONO_DARK_LO = vec3(0.620, 0.659, 0.725);
const vec3 MONO_DARK_HI = vec3(0.847, 0.878, 0.929);
const vec3 MONO_LIGHT_LO = vec3(0.267, 0.318, 0.400);
const vec3 MONO_LIGHT_HI = vec3(0.416, 0.475, 0.569);

vec3 blueLoop(float x) {
  float t = fract(x) * 4.0;
  float f = smoothstep(0.0, 1.0, fract(t));
  vec3 indigo = mix(DEEP_SPACE_BLUE, ZENITH_BLUE, 0.84);
  vec3 ice = mix(SKY_BLUE, HAZE_BLUE, 0.35);
  if (t < 1.0) return mix(ZENITH_BLUE, indigo, f);
  if (t < 2.0) return mix(indigo, SKY_BLUE, f);
  if (t < 3.0) return mix(SKY_BLUE, ice, f);
  return mix(ice, ZENITH_BLUE, f);
}

vec3 prismLoop(float x) {
  float t = fract(x) * 5.0;
  float f = smoothstep(0.0, 1.0, fract(t));
  if (t < 1.0) return mix(PRISM_COBALT, PRISM_IRIS, f);
  if (t < 2.0) return mix(PRISM_IRIS, PRISM_CORAL, f);
  if (t < 3.0) return mix(PRISM_CORAL, PRISM_AMBER, f);
  if (t < 4.0) return mix(PRISM_AMBER, SKY_BLUE, f);
  return mix(SKY_BLUE, PRISM_COBALT, f);
}

vec3 daylightInkLoop(float x) {
  float t = fract(x) * 5.0;
  float f = smoothstep(0.0, 1.0, fract(t));
  if (t < 1.0) return mix(DAY_COBALT, DAY_IRIS, f);
  if (t < 2.0) return mix(DAY_IRIS, DAY_CORAL, f);
  if (t < 3.0) return mix(DAY_CORAL, DAY_AMBER, f);
  if (t < 4.0) return mix(DAY_AMBER, DAY_CERULEAN, f);
  return mix(DAY_CERULEAN, DAY_COBALT, f);
}

vec3 spectrumBaseDark(float spec, float ph) {
  float w = 0.5 + 0.5 * sin(ph * 6.2831853);
  if (spec > 4.5) return mix(MONO_DARK_LO, MONO_DARK_HI, w);
  if (spec > 3.5) return mix(vec3(0.820, 0.545, 0.200), vec3(0.949, 0.722, 0.294), w);
  if (spec > 2.5) return mix(vec3(0.440, 0.360, 0.820), PRISM_IRIS, w);
  if (spec > 1.5) return blueLoop(ph);
  if (spec > 0.5) return mix(WARM_DARK_A, WARM_DARK_B, 0.35 + 0.65 * w);
  return blueLoop(ph);
}

vec3 spectrumPrismDark(float spec, float ph) {
  float w = 0.5 + 0.5 * sin(ph * 6.2831853 + 1.1);
  if (spec > 4.5) return mix(MONO_DARK_LO, MONO_DARK_HI, w);
  if (spec > 3.5) return mix(vec3(0.949, 0.722, 0.294), WARM_DARK_C, w);
  if (spec > 2.5) return mix(PRISM_IRIS, vec3(0.710, 0.560, 0.960), w);
  if (spec > 1.5) return mix(PRISM_COBALT, SKY_BLUE, w);
  if (spec > 0.5) return mix(WARM_DARK_B, WARM_DARK_C, w);
  return prismLoop(ph);
}

vec3 spectrumInkLight(float spec, float ph, float washPhase) {
  float w = 0.5 + 0.5 * sin(ph * 6.2831853);
  float sw = 0.5 + 0.5 * sin(washPhase);
  if (spec > 4.5) return mix(MONO_LIGHT_LO, MONO_LIGHT_HI, 0.5 * (w + sw));
  if (spec > 3.5) return mix(DAY_AMBER, vec3(0.706, 0.325, 0.035), w);
  if (spec > 2.5) return mix(DAY_IRIS, vec3(0.310, 0.275, 0.898), w);
  if (spec > 1.5) return mix(DAY_COBALT, DAY_CERULEAN, sw);
  if (spec > 0.5) return mix(DAY_TERRACOTTA, mix(DAY_AMBER, DAY_SIENNA, sw), 0.45 + 0.45 * w);
  return daylightInkLoop(ph);
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(uRes, vec2(1.0));
  float reach = max(uReach, 0.08);
  float surgeUp = max(uSurge, 0.0);
  float yCut = uv.y / reach - 0.24;
  if (yCut > 1.6 + 0.22 * surgeUp) {
    outColor = vec4(0.0);
    return;
  }

  float topFeather = 1.0 - smoothstep(1.12 + 0.14 * surgeUp, 1.58 + 0.22 * surgeUp, yCut);
  vec2 px = gl_FragCoord.xy / max(uDpr, 0.5);
  vec2 res = uRes / max(uDpr, 0.5);
  float t = uTime;

  vec2 p = (px - res * 0.5) / max(res.y, 1.0);
  vec2 q = p + 0.09 * vec2(
    fbm(p * 2.0 + vec2(t * 0.16, 0.0)),
    fbm(p * 2.0 + vec2(3.1, -t * 0.13))
  ) - 0.045;

  float y = uv.y / reach;
  float waveA = sin(uv.x * 5.2 - t * 0.62);
  float waveB = sin(uv.x * 8.4 + t * 0.44 + 1.4);
  float curtain = 0.5 + 0.32 * waveA + 0.18 * waveB;
  float jut = (fbm(vec2(px.x / 220.0 + t * 0.16, t * 0.10)) - 0.5) * 0.68
            + (waveA * 0.65 + waveB * 0.35) * 0.24;

  float mouseDelta = uv.x - uMouseX;
  float mouseLift = exp(-mouseDelta * mouseDelta * 14.0) * 0.16;

  float h = y + 0.34 * jut + 0.10 * (fbm(vec2(px.x / 92.0 - t * 0.19, t * 0.13 + 3.0)) - 0.5) - mouseLift;
  float edgeMask = mix(0.32, 1.0, smoothstep(0.0, 0.28, uv.x) * (1.0 - smoothstep(0.72, 1.0, uv.x)));
  float glow = exp(-max(h, 0.0) * max(h, 0.0) * 3.8) * (0.78 + 0.42 * curtain) * (1.0 + mouseLift * 1.4) * edgeMask;

  float basePhase = uv.x * 0.92 + t * 0.12 + 0.22 * fbm(q * 1.5);
  vec3 base = spectrumBaseDark(uSpectrum, basePhase);
  float n = fbm(q * 3.0 + t * 0.15);
  float field = (1.0 - exp(-1.85 * glow * (0.75 + 0.45 * n))) / (1.0 - exp(-1.85 * 1.2));

  float pPhase = uv.x * 1.18 - t * 0.16 + 0.28 * fbm(q * 2.1 + vec2(0.0, t * 0.11)) + 0.14 * y;
  float effPrism = uSpectrum > 4.5 ? uPrism * 0.28 : uPrism;
  vec3 pCol = spectrumPrismDark(uSpectrum, pPhase);

  float wing = smoothstep(0.06, 0.42, field) * (1.0 - 0.50 * smoothstep(0.72, 0.98, field));
  float caustics = 0.52 + 0.48 * smoothstep(-0.24, 0.26, jut);
  base = mix(base, pCol, clamp(effPrism * 1.18 * wing * caustics, 0.0, 0.72));

  vec3 dotPrismTint = pCol;
  float dotPrismMix = clamp(effPrism * 1.25 * (0.45 + 0.55 * caustics), 0.0, 0.78);
  float dotBoost = mouseLift * 1.4;
  float surgeArc = 0.0;
  float surgeDy = 0.0;

  if (uSurge > 0.0001) {
    float sp = clamp(uSurge, 0.0, 1.0);
    float sEnv = sin(sp * 3.14159265) * (1.0 - 0.30 * sp);
    float xRel = (uv.x - 0.5) * 2.0;
    float xSpan = smoothstep(0.0, 0.22, uv.x) * (1.0 - smoothstep(0.78, 1.0, uv.x));
    float frontY = 1.12 * (1.0 - pow(1.0 - sp, 1.45)) - 0.15 * xRel * xRel + 0.06 * jut;
    float dy = y - frontY;
    float arc = (dy >= 0.0 ? exp(-dy * dy * 24.0) : exp(-dy * dy * 5.2)) * sEnv * xSpan;
    surgeArc = arc;
    surgeDy = dy - sp * 0.35;
    vec3 surgeLead = uSpectrum > 4.5 ? MONO_DARK_HI : (uSpectrum > 0.5 && uSpectrum < 1.5 ? WARM_DARK_C : SKY_BLUE);
    vec3 surgeTrail = spectrumPrismDark(uSpectrum, pPhase + surgeDy * 1.3);
    vec3 surgeCol = mix(surgeLead, surgeTrail, 0.62);
    field = clamp(field + arc * 0.28, 0.0, 1.0);
    base = mix(base, surgeCol, clamp(arc * 0.78, 0.0, 0.85));
    dotBoost += arc * 0.36;
    dotPrismTint = mix(dotPrismTint, surgeCol, clamp(arc * 0.85, 0.0, 1.0));
    dotPrismMix = max(dotPrismMix, clamp(arc * 0.82, 0.0, 0.85));
  }

  float hot = 0.75 * smoothstep(0.65, 1.0, field);
  field *= topFeather;
  dotBoost *= topFeather;

  float band = smoothstep(0.28, 0.55, field) * (1.0 - smoothstep(0.70, 0.98, field));
  float dotMsk = clamp(band * 0.85 * smoothstep(0.10, 0.32, -jut) + dotBoost, 0.0, 1.0);
  float dA = halftone(px, res, uv.y, t, 7.0, dotMsk);
  float grain = hash(px + fract(t * 7.0) * 91.0) - 0.5;

  vec3 c;
  vec3 dc;
  float a;
  float da;

  if (uDark > 0.5) {
    vec3 fill = base * (1.0 + 0.25 * hot) * mix(0.78, 1.18, clamp(uIntensity, 0.0, 1.0));
    c = fill + grain * 0.045;
    dc = min(fill * 1.6, 1.0);
    dc = mix(dc, min(dotPrismTint * 1.22 + 0.08, 1.0), dotPrismMix);
    float breathMod = mix(0.76, 1.24, clamp(uIntensity, 0.0, 1.0));
    a = clamp(field * 0.68 * breathMod * uPresence, 0.0, 0.74);
    da = clamp(dA * sqrt(a) * 0.82, 0.0, 0.78);
  } else {
    float washPh = uv.x * 3.1 + t * 0.44 + 1.3 * n;
    vec3 prismInk = spectrumInkLight(uSpectrum, pPhase, washPh);
    vec3 washBase = uSpectrum > 0.5
      ? spectrumInkLight(uSpectrum, basePhase, washPh)
      : mix(DAY_COBALT, DAY_CERULEAN, 0.5 + 0.5 * sin(washPh));
    float causticsL = 0.48 + 0.52 * smoothstep(-0.24, 0.26, jut);
    float dichroicW = clamp((0.48 + 0.46 * effPrism) * (0.58 + 0.42 * causticsL), 0.0, 0.92);
    vec3 inkRgb = mix(washBase, prismInk, dichroicW);
    if (surgeArc > 0.0001) {
      vec3 surgeInk = mix(washBase, spectrumInkLight(uSpectrum, pPhase + surgeDy * 1.3, washPh), 0.68);
      inkRgb = mix(inkRgb, surgeInk, clamp(surgeArc * 0.82, 0.0, 0.88));
    }
    c = clamp(inkRgb + grain * 0.02, 0.0, 1.0);
    dc = clamp(mix(washBase * 0.86, prismInk * 0.92, clamp(0.28 + dotPrismMix * 0.65, 0.0, 0.90)), 0.0, 1.0);
    float effPres = pow(clamp(uPresence, 0.0, 1.0), 0.68);
    float washGain = mix(0.74, 1.14, clamp(uIntensity, 0.0, 1.0));
    a = clamp(field * 0.54 * washGain * effPres, 0.0, 0.62);
    da = clamp(dA * (0.46 + 0.42 * sqrt(a)) * effPres, 0.0, 0.64);
  }

  float outAlpha = clamp(a + da * (1.0 - a), 0.0, 1.0);
  vec3 premulRgb = clamp(c, 0.0, 1.0) * a * (1.0 - da) + clamp(dc, 0.0, 1.0) * da;

  if (outAlpha > 0.0015) {
    vec2 dp = gl_FragCoord.xy + fract(t * 3.0) * vec2(37.0, 19.0);
    float tpdf = ign(dp) - ign(dp.yx + vec2(11.3, 27.1));
    premulRgb += (tpdf / 255.0) * min(1.0, outAlpha * 2.5);
    outAlpha = clamp(outAlpha + tpdf * (0.5 / 255.0), 0.0, 1.0);
  }

  outColor = clamp(vec4(premulRgb, outAlpha), 0.0, 1.0);
}`;
      class CosmicHorizonRenderer {
        constructor(canvas) {
          this.canvas = canvas;
          this.gl = null;
          this.program = null;
          this.u = {};
          this.dpr = 1;
          this.width = 0;
          this.height = 0;
          this._init();
        }
        _init() {
          const gl = this.canvas.getContext("webgl2", {
            alpha: true,
            premultipliedAlpha: true,
            antialias: false,
            preserveDrawingBuffer: false,
            failIfMajorPerformanceCaveat: true,
            powerPreference: "low-power"
          });
          if (!gl) return;
          this.gl = gl;
          this._buildProgram();
        }
        _buildProgram() {
          const gl = this.gl;
          if (!gl || gl.isContextLost()) {
            this.program = null;
            return;
          }
          const compile = (type, src) => {
            const sh = gl.createShader(type);
            gl.shaderSource(sh, src);
            gl.compileShader(sh);
            if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
              const err = gl.getShaderInfoLog(sh) || "shader compile error";
              gl.deleteShader(sh);
              throw new Error(err);
            }
            return sh;
          };
          try {
            const vs = compile(gl.VERTEX_SHADER, VERT_SHADER);
            const fs = compile(gl.FRAGMENT_SHADER, COSMIC_HORIZON_FRAG_SHADER);
            const program = gl.createProgram();
            gl.attachShader(program, vs);
            gl.attachShader(program, fs);
            gl.linkProgram(program);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
              const err = gl.getProgramInfoLog(program) || "program link error";
              gl.deleteProgram(program);
              throw new Error(err);
            }
            gl.useProgram(program);
            const names = ["uRes", "uDpr", "uTime", "uDark", "uReach", "uIntensity", "uPresence", "uPrism", "uSurge", "uSpectrum", "uMouseX"];
            for (const name of names) {
              this.u[name] = gl.getUniformLocation(program, name);
            }
            this.program = program;
          } catch (e) {
            console.warn("[Smoked Prism] WebGL2 init failed, falling back to CSS cosmic horizon:", e);
            this.gl = null;
            this.program = null;
          }
        }
        restore() {
          this.width = 0;
          this.height = 0;
          this.program = null;
          this._buildProgram();
        }
        get available() {
          return Boolean(this.gl && this.program && !this.gl.isContextLost());
        }
        resize(cssWidth, cssHeight) {
          if (!this.gl || this.gl.isContextLost()) return;
          const rawDpr = Math.min(window.devicePixelRatio || 1, 2);
          const scale = rawDpr <= 1 ? 0.72 : Math.min(1.25, rawDpr * 0.65);
          const w = Math.min(1440, Math.max(1, Math.round(cssWidth * scale)));
          const h = Math.min(600, Math.max(1, Math.round(cssHeight * scale)));
          if (w !== this.width || h !== this.height) {
            this.width = w;
            this.height = h;
            this.dpr = scale;
            this.canvas.width = w;
            this.canvas.height = h;
            this.gl.viewport(0, 0, w, h);
          }
        }
        draw(params) {
          const gl = this.gl;
          if (!gl || !this.program || gl.isContextLost() || this.width <= 0 || this.height <= 0) return;
          try {
            gl.viewport(0, 0, this.width, this.height);
            gl.disable(gl.BLEND);
            gl.disable(gl.DEPTH_TEST);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.useProgram(this.program);
            gl.uniform2f(this.u.uRes, this.width, this.height);
            gl.uniform1f(this.u.uDpr, this.dpr);
            gl.uniform1f(this.u.uTime, params.time);
            gl.uniform1f(this.u.uDark, params.dark ? 1 : 0);
            gl.uniform1f(this.u.uReach, params.reach);
            gl.uniform1f(this.u.uIntensity, params.intensity);
            gl.uniform1f(this.u.uPresence, params.presence);
            gl.uniform1f(this.u.uPrism, params.prism);
            gl.uniform1f(this.u.uSurge, params.surge);
            gl.uniform1f(this.u.uSpectrum, params.spectrum);
            gl.uniform1f(this.u.uMouseX, params.mouseX);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
          } catch (e) {
            console.warn("[Smoked Prism] WebGL2 draw failed:", e);
          }
        }
        clear() {
          if (!this.gl || this.gl.isContextLost()) return;
          if (this.width > 0 && this.height > 0) {
            this.gl.viewport(0, 0, this.width, this.height);
          }
          this.gl.clearColor(0, 0, 0, 0);
          this.gl.clear(this.gl.COLOR_BUFFER_BIT);
        }
        hasVisibleOutput() {
          const gl = this.gl;
          if (!gl || gl.isContextLost() || this.width < 4 || this.height < 4) return false;
          try {
            const sampleW = Math.min(16, this.width);
            const sampleH = Math.min(8, this.height);
            const x = Math.max(0, Math.floor((this.width - sampleW) * 0.5));
            const y = Math.min(this.height - sampleH, Math.max(0, Math.floor(this.height * 0.08)));
            const buf = new Uint8Array(sampleW * sampleH * 4);
            gl.readPixels(x, y, sampleW, sampleH, gl.RGBA, gl.UNSIGNED_BYTE, buf);
            for (let i = 3; i < buf.length; i += 4) {
              if (buf[i] > 0) return true;
            }
            return false;
          } catch {
            return false;
          }
        }
        dispose() {
          if (this.gl) {
            try {
              if (this.program && !this.gl.isContextLost()) {
                this.gl.deleteProgram(this.program);
              }
              if (!this.gl.isContextLost()) {
                const loseExt = this.gl.getExtension("WEBGL_lose_context");
                if (loseExt) loseExt.loseContext();
              }
            } catch (err) {
              console.debug("[Smoked Prism] WebGL2 cleanup skipped:", err);
            }
          }
          this.canvas.width = 0;
          this.canvas.height = 0;
          this.gl = null;
          this.program = null;
        }
      }
      function opTrunc(str, max) {
        const s = String(str == null ? "" : str);
        return s.length > max ? s.slice(0, Math.max(1, max - 1)) + "…" : s;
      }
      function opFmtNum(n) {
        const v = Number(n) || 0;
        if (v >= 1e6) return `${(v / 1e6).toFixed(1)}M`;
        if (v >= 1e4) return `${(v / 1e3).toFixed(1)}k`;
        if (v >= 1e3) return `${(v / 1e3).toFixed(2).replace(/\.00$/, "")}k`;
        return String(Math.round(v));
      }
      function opFmtBytes(bytes) {
        const b = Number(bytes) || 0;
        if (b >= 1024 * 1024 * 1024) return `${(b / (1024 * 1024 * 1024)).toFixed(1)} GB`;
        if (b >= 1024 * 1024) return `${(b / (1024 * 1024)).toFixed(1)} MB`;
        if (b >= 1024) return `${(b / 1024).toFixed(0)} KB`;
        return `${b} B`;
      }
      function opDateKey(ms) {
        const d = new Date(ms);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      }
      function opWeekStartKey(ms) {
        const d = new Date(ms);
        const dow = (d.getDay() + 6) % 7;
        d.setHours(0, 0, 0, 0);
        d.setDate(d.getDate() - dow);
        return opDateKey(d.getTime());
      }
      function opMonthKey(ms) {
        const d = new Date(ms);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        return `${y}-${m}`;
      }
      function opParseDateVal(val) {
        if (!val) return 0;
        if (val instanceof Date) {
          const ts2 = val.getTime();
          return Number.isFinite(ts2) && ts2 > 0 && val.getFullYear() >= 2e3 && val.getFullYear() <= 2035 ? ts2 : 0;
        }
        const s = String(val).trim().replace(/^["']|["']$/g, "");
        const m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[T\s](\d{1,2}):(\d{2}))?/);
        if (!m) return 0;
        const y = Number(m[1]);
        const mo = Number(m[2]);
        const d = Number(m[3]);
        if (y < 2e3 || y > 2035 || mo < 1 || mo > 12 || d < 1 || d > 31) return 0;
        const ts = new Date(y, mo - 1, d, Number(m[4] || 12), Number(m[5] || 0)).getTime();
        return Number.isFinite(ts) && ts > 0 ? ts : 0;
      }
      function opParseFilenameDate(basename) {
        if (!basename) return 0;
        let m = basename.match(/(?:^|[^0-9])(20[12]\d)[-_.]?(0[1-9]|1[0-2])[-_.]?(0[1-9]|[12]\d|3[01])(?:[^0-9]|$)/);
        if (m) {
          const ts = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0).getTime();
          return Number.isFinite(ts) && ts > 0 ? ts : 0;
        }
        m = basename.match(/^(2[0-9])[-_.]?(0[1-9]|1[0-2])[-_.]?(0[1-9]|[12]\d|3[01])(?:\D|$)/);
        if (m) {
          const ts = new Date(2e3 + Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0).getTime();
          return Number.isFinite(ts) && ts > 0 ? ts : 0;
        }
        return 0;
      }
      function opExtractFmDates(cache) {
        const fm = cache && cache.frontmatter;
        if (!fm) return { fmCreated: 0, fmUpdated: 0 };
        const fmCreated = opParseDateVal(
          fm.created ?? fm.date ?? fm.created_at ?? fm.createdAt ?? fm.create_time ?? fm["创建日期"] ?? fm["创建时间"]
        );
        const fmUpdated = opParseDateVal(
          fm.updated ?? fm.modified ?? fm.updated_at ?? fm.updatedAt ?? fm.update_time ?? fm["更新日期"] ?? fm["更新时间"]
        );
        return { fmCreated, fmUpdated };
      }
      function opCountWords(markdown) {
        if (!markdown) return 0;
        const body = String(markdown).replace(/^---[\s\S]*?\r?\n---(?:\r?\n|$)/, "");
        const cjkMatches = body.match(/[\u4e00-\u9fff\u3400-\u4dbf\u3040-\u30ff\uac00-\ud7af]/g);
        const cjk = cjkMatches ? cjkMatches.length : 0;
        const stripped = body.replace(/[\u4e00-\u9fff\u3400-\u4dbf\u3040-\u30ff\uac00-\ud7af]/g, " ");
        const latinMatches = stripped.match(/[A-Za-z0-9_'-]+/g);
        return cjk + (latinMatches ? latinMatches.length : 0);
      }
      class VaultAnalyticsEngine {
        constructor(app) {
          this.app = app;
          this._wordCache = /* @__PURE__ */ new Map();
          this._records = [];
          this._folders = [];
          this._batchMeta = { batchMinuteCount: 0, recoveredCount: 0, unrecoveredCount: 0 };
          this._lastScanAt = 0;
        }
        async scanVault(force = false) {
          const files = this.app.vault.getMarkdownFiles();
          const resolved = this.app.metadataCache.resolvedLinks || {};
          const unresolved = this.app.metadataCache.unresolvedLinks || {};
          const incoming = /* @__PURE__ */ Object.create(null);
          for (const src of Object.keys(resolved)) {
            const targets = resolved[src] || {};
            for (const dst of Object.keys(targets)) {
              incoming[dst] = (incoming[dst] || 0) + (Number(targets[dst]) || 1);
            }
          }
          const activePaths = /* @__PURE__ */ new Set();
          for (let i = 0; i < files.length; i++) {
            activePaths.add(files[i].path);
          }
          for (const key of this._wordCache.keys()) {
            if (!activePaths.has(key)) this._wordCache.delete(key);
          }
          const BATCH = 25;
          const records = new Array(files.length);
          for (let start = 0; start < files.length; start += BATCH) {
            const slice = files.slice(start, start + BATCH);
            const chunk = await Promise.all(
              slice.map(async (file) => {
                const stat = file.stat || { ctime: Date.now(), mtime: Date.now(), size: 0 };
                const cached = this._wordCache.get(file.path);
                let words = 0;
                if (!force && cached && cached.mtime === stat.mtime) {
                  words = cached.words;
                } else {
                  if ((stat.size || 0) > 200 * 1024) {
                    words = Math.max(1, Math.round(stat.size / 4));
                  } else {
                    try {
                      const txt = await this.app.vault.cachedRead(file);
                      words = opCountWords(txt);
                    } catch {
                      words = Math.max(0, Math.round((stat.size || 0) / 5));
                    }
                  }
                  this._wordCache.set(file.path, { mtime: stat.mtime, words });
                }
                const parts = file.path.split("/");
                const topFolder = parts.length > 1 ? parts[0] : "Root";
                const cache = this.app.metadataCache.getFileCache(file);
                const tagSet = /* @__PURE__ */ new Set();
                if (cache && Array.isArray(cache.tags)) {
                  for (const t of cache.tags) {
                    const norm = String(t.tag || "").replace(/^#/, "").trim();
                    if (norm) tagSet.add(norm);
                  }
                }
                if (cache && cache.frontmatter) {
                  const fmTags = cache.frontmatter.tags ?? cache.frontmatter.tag;
                  const list = Array.isArray(fmTags) ? fmTags : typeof fmTags === "string" ? fmTags.split(/[,\s]+/) : [];
                  for (const t of list) {
                    const norm = String(t || "").replace(/^#/, "").trim();
                    if (norm) tagSet.add(norm);
                  }
                }
                const outObj = resolved[file.path] || {};
                let outLinks = 0;
                for (const k of Object.keys(outObj)) outLinks += Number(outObj[k]) || 1;
                const inLinks = incoming[file.path] || 0;
                const unresObj = unresolved[file.path] || {};
                let brokenLinks = 0;
                for (const k of Object.keys(unresObj)) brokenLinks += Number(unresObj[k]) || 1;
                const { fmCreated, fmUpdated } = opExtractFmDates(cache);
                const fnDate = opParseFilenameDate(file.basename);
                const mtime = stat.mtime || stat.ctime || Date.now();
                const ctime = stat.ctime || mtime;
                return {
                  path: file.path,
                  name: file.basename,
                  folder: topFolder,
                  ctime,
                  mtime,
                  fmCreated,
                  fmUpdated,
                  fnDate,
                  minBucket: Math.floor(mtime / 6e4),
                  size: stat.size || 0,
                  words,
                  outLinks,
                  inLinks,
                  brokenLinks,
                  tags: Array.from(tagSet)
                };
              })
            );
            for (let j = 0; j < chunk.length; j++) {
              records[start + j] = chunk[j];
            }
            if (start + BATCH < files.length) {
              await new Promise((resolve) => window.setTimeout(resolve, 0));
            }
          }
          const minCount = /* @__PURE__ */ new Map();
          for (const r of records) {
            minCount.set(r.minBucket, (minCount.get(r.minBucket) || 0) + 1);
          }
          const batchMins = /* @__PURE__ */ new Set();
          for (const [b, c] of minCount.entries()) {
            if (c >= 40) batchMins.add(b);
          }
          let recoveredCount = 0;
          let unrecoveredCount = 0;
          for (const r of records) {
            const isBatch = batchMins.has(r.minBucket);
            r.createdAt = r.fmCreated || r.fnDate || (isBatch ? r.fmUpdated || r.ctime : r.ctime);
            if (isBatch) {
              r.activeAt = r.fmUpdated || r.fmCreated || r.fnDate || r.mtime;
              r.isUnrecoveredBatch = !r.fmUpdated && !r.fmCreated && !r.fnDate;
              if (!r.isUnrecoveredBatch && r.activeAt !== r.mtime) recoveredCount++;
              if (r.isUnrecoveredBatch) unrecoveredCount++;
            } else {
              r.activeAt = r.fmUpdated ? Math.max(r.fmUpdated, r.mtime) : r.mtime;
              r.isUnrecoveredBatch = false;
            }
          }
          this._batchMeta = {
            batchMinuteCount: batchMins.size,
            recoveredCount,
            unrecoveredCount
          };
          const folderCount = /* @__PURE__ */ new Map();
          for (const r of records) {
            folderCount.set(r.folder, (folderCount.get(r.folder) || 0) + 1);
          }
          this._folders = Array.from(folderCount.entries()).sort((a, b) => b[1] - a[1]).map(([name]) => name);
          this._records = records;
          this._lastScanAt = Date.now();
          return records;
        }
        getFolders() {
          return this._folders.slice();
        }
        compute(filters = {}) {
          const now = Date.now();
          const DAY = 864e5;
          const range = filters.timeRange || "all";
          const folderFilter = filters.folder || "all";
          const dateMode = filters.dateMode === "created" ? "created" : "active";
          const smartDateGuard = filters.smartDateGuard !== false;
          const getTime = (r) => dateMode === "created" ? r.createdAt : r.activeAt;
          const cutoff = range === "30d" ? now - 30 * DAY : range === "90d" ? now - 90 * DAY : range === "1y" ? now - 365 * DAY : 0;
          const list = this._records.filter((r) => {
            if (folderFilter !== "all" && r.folder !== folderFilter) return false;
            if (cutoff > 0) {
              if (smartDateGuard && r.isUnrecoveredBatch) return false;
              if (getTime(r) < cutoff) return false;
            }
            return true;
          });
          const totalNotes = list.length;
          let totalWords = 0;
          let totalFileSize = 0;
          let totalLinks = 0;
          let brokenLinkCount = 0;
          let islandNotes = 0;
          let taggedNotes = 0;
          let staleNotes = 0;
          let fresh90Notes = 0;
          const uniqueTags = /* @__PURE__ */ new Map();
          const folderAgg = /* @__PURE__ */ new Map();
          const dayNotes = /* @__PURE__ */ new Map();
          const dayWords = /* @__PURE__ */ new Map();
          const weekAgg = /* @__PURE__ */ new Map();
          const monthAgg = /* @__PURE__ */ new Map();
          const dowAgg = Array.from({ length: 7 }, (_, i) => ({ dow: i, count: 0, words: 0 }));
          const freshBands = [0, 0, 0, 0, 0];
          const wordHist = [0, 0, 0, 0, 0];
          let minTime = now;
          let hasTemporalSample = false;
          let weeklyWords = 0;
          let monthlyNotes = 0;
          const weekAgo = now - 7 * DAY;
          const monthAgo = now - 30 * DAY;
          for (const r of list) {
            totalWords += r.words;
            totalFileSize += r.size;
            const deg = r.outLinks + r.inLinks;
            totalLinks += r.outLinks;
            brokenLinkCount += r.brokenLinks;
            if (deg === 0) islandNotes++;
            if (r.tags.length > 0) taggedNotes++;
            const ts = getTime(r);
            const excludeFromSeries = smartDateGuard && r.isUnrecoveredBatch;
            const ageDays = Math.max(0, (now - ts) / DAY);
            if (ageDays <= 7) freshBands[0]++;
            else if (ageDays <= 30) freshBands[1]++;
            else if (ageDays <= 90) freshBands[2]++;
            else if (ageDays <= 180) freshBands[3]++;
            else freshBands[4]++;
            if (ageDays <= 90) fresh90Notes++;
            if (ageDays > 180) staleNotes++;
            if (r.words < 100) wordHist[0]++;
            else if (r.words < 300) wordHist[1]++;
            else if (r.words < 1e3) wordHist[2]++;
            else if (r.words < 3e3) wordHist[3]++;
            else wordHist[4]++;
            if (!excludeFromSeries) {
              hasTemporalSample = true;
              if (ts < minTime) minTime = ts;
              if (ts >= weekAgo) weeklyWords += r.words;
              if (ts >= monthAgo) monthlyNotes++;
              const dk = opDateKey(ts);
              dayNotes.set(dk, (dayNotes.get(dk) || 0) + 1);
              dayWords.set(dk, (dayWords.get(dk) || 0) + r.words);
              const wk = opWeekStartKey(ts);
              const wPrev = weekAgg.get(wk) || { notes: 0, words: 0 };
              wPrev.notes += 1;
              wPrev.words += r.words;
              weekAgg.set(wk, wPrev);
              const mk = opMonthKey(ts);
              const mPrev = monthAgg.get(mk) || { notes: 0, words: 0 };
              mPrev.notes += 1;
              mPrev.words += r.words;
              monthAgg.set(mk, mPrev);
              const d = new Date(ts);
              const dow = (d.getDay() + 6) % 7;
              dowAgg[dow].count += 1;
              dowAgg[dow].words += r.words;
            }
            const fPrev = folderAgg.get(r.folder) || { count: 0, links: 0, recentCount: 0 };
            fPrev.count += 1;
            fPrev.links += deg;
            if (!excludeFromSeries && ageDays <= 7) fPrev.recentCount += 1;
            folderAgg.set(r.folder, fPrev);
            for (const tag of r.tags) {
              const tPrev = uniqueTags.get(tag) || { count: 0, ageSum: 0 };
              tPrev.count += 1;
              tPrev.ageSum += ageDays;
              uniqueTags.set(tag, tPrev);
            }
          }
          const spanDays = hasTemporalSample ? Math.max(1, Math.ceil((now - minTime) / DAY)) : 1;
          const effectiveDays = range === "30d" ? 30 : range === "90d" ? 90 : range === "1y" ? 365 : spanDays;
          const spanWeeks = Math.max(1, effectiveDays / 7);
          const notesPerWeek = totalNotes > 0 ? Number((totalNotes / spanWeeks).toFixed(1)) : 0;
          const linkedRate = totalNotes > 0 ? Math.round((totalNotes - islandNotes) / totalNotes * 100) : 0;
          const orphanRate = totalNotes > 0 ? Math.round(islandNotes / totalNotes * 100) : 0;
          const staleRate = totalNotes > 0 ? Math.round(staleNotes / totalNotes * 100) : 0;
          const linkDensity = totalNotes > 0 ? Number((totalLinks / totalNotes).toFixed(1)) : 0;
          const today0 = new Date(now);
          today0.setHours(0, 0, 0, 0);
          const curWeekStartMs = (() => {
            const d = new Date(today0.getTime());
            const dow = (d.getDay() + 6) % 7;
            d.setDate(d.getDate() - dow);
            return d.getTime();
          })();
          let trendGranularity = "week";
          if (range === "30d") {
            trendGranularity = "day";
          } else if (range === "90d") {
            trendGranularity = "week";
          } else if (range === "1y") {
            trendGranularity = "month";
          } else {
            trendGranularity = spanDays <= 45 ? "day" : spanDays <= 180 ? "week" : "month";
          }
          const trend = [];
          if (trendGranularity === "day") {
            const nDays = range === "30d" ? 30 : Math.min(45, Math.max(7, spanDays + 1));
            for (let i = nDays - 1; i >= 0; i--) {
              const dk = opDateKey(today0.getTime() - i * DAY);
              trend.push({
                label: dk.slice(5),
                fullLabel: dk,
                notesCount: dayNotes.get(dk) || 0,
                wordsCount: dayWords.get(dk) || 0
              });
            }
          } else if (trendGranularity === "week") {
            const nWeeks = range === "90d" ? 13 : Math.min(26, Math.max(4, Math.ceil(spanDays / 7) + 1));
            for (let i = nWeeks - 1; i >= 0; i--) {
              const wk = opDateKey(curWeekStartMs - i * 7 * DAY);
              const agg = weekAgg.get(wk) || { notes: 0, words: 0 };
              trend.push({
                label: wk.slice(5),
                fullLabel: wk,
                notesCount: agg.notes,
                wordsCount: agg.words
              });
            }
          } else {
            const nMonths = range === "1y" ? 12 : Math.min(24, Math.max(6, Math.ceil(spanDays / 30)));
            const nowD = new Date(today0.getTime());
            for (let i = nMonths - 1; i >= 0; i--) {
              const md = new Date(nowD.getFullYear(), nowD.getMonth() - i, 1);
              const mk = opMonthKey(md.getTime());
              const agg = monthAgg.get(mk) || { notes: 0, words: 0 };
              trend.push({
                label: mk.slice(2),
                fullLabel: mk,
                notesCount: agg.notes,
                wordsCount: agg.words
              });
            }
          }
          const outputTrend = trend.map((b) => ({
            week: b.label,
            fullLabel: b.fullLabel,
            words: b.wordsCount
          }));
          const heatmapDays = range === "30d" ? 35 : range === "90d" ? 91 : 365;
          const heatmap = [];
          const heatmapWords = [];
          for (let i = heatmapDays - 1; i >= 0; i--) {
            const dKey = opDateKey(today0.getTime() - i * DAY);
            heatmap.push([dKey, dayNotes.get(dKey) || 0]);
            heatmapWords.push([dKey, dayWords.get(dKey) || 0]);
          }
          const sortedFolders = Array.from(folderAgg.entries()).sort((a, b) => b[1].count - a[1].count);
          const distribution = [];
          let otherCount = 0;
          for (let i = 0; i < sortedFolders.length; i++) {
            if (i < 5) distribution.push({ name: sortedFolders[i][0], value: sortedFolders[i][1].count });
            else otherCount += sortedFolders[i][1].count;
          }
          if (otherCount > 0) distribution.push({ name: "Other", value: otherCount });
          const sortedTags = Array.from(uniqueTags.entries()).sort((a, b) => b[1].count - a[1].count);
          let totalTagUsages = 0;
          for (const [, v] of sortedTags) totalTagUsages += v.count;
          let cum = 0;
          const pareto = sortedTags.slice(0, 10).map(([tag, info]) => {
            cum += info.count;
            return {
              tag,
              count: info.count,
              cumulativePercent: totalTagUsages > 0 ? Math.round(cum / totalTagUsages * 100) : 0
            };
          });
          const linkScore = totalNotes > 0 ? (totalNotes - islandNotes) / totalNotes * 40 : 0;
          const freshScore = totalNotes > 0 ? fresh90Notes / totalNotes * 30 : 0;
          const brokenPenalty = totalNotes > 0 ? Math.min(20, brokenLinkCount / Math.max(1, totalNotes) * 40) : 0;
          const cleanLinkScore = 20 - brokenPenalty;
          const tagScore = totalNotes > 0 ? taggedNotes / totalNotes * 10 : 0;
          const healthScore = totalNotes > 0 ? Math.max(0, Math.min(100, Math.round(linkScore + freshScore + cleanLinkScore + tagScore))) : 0;
          const linkDensityByFolder = sortedFolders.slice(0, 7).map(([folder, info]) => ({
            folder,
            density: Number((info.links / Math.max(1, info.count)).toFixed(2)),
            count: info.count
          }));
          const tagHealth = sortedTags.slice(0, 16).map(([tag, info]) => ({
            tag,
            count: info.count,
            avgFreshnessDays: Math.round(info.ageSum / Math.max(1, info.count))
          }));
          let reviewSet = /* @__PURE__ */ new Set();
          for (const r of list) {
            if (r.outLinks + r.inLinks === 0 || /inbox/i.test(r.folder)) {
              reviewSet.add(r.path);
            }
          }
          const orbitNodes = sortedFolders.slice(0, 7).map(([folder, info]) => ({
            folder,
            count: info.count,
            recentCount: info.recentCount || 0,
            share: totalNotes > 0 ? info.count / totalNotes : 0
          }));
          const orphanNotes = list.filter((r) => r.outLinks + r.inLinks === 0).sort((a, b) => b.words - a.words || getTime(b) - getTime(a)).slice(0, 12).map((r) => ({
            path: r.path,
            name: r.name,
            folder: r.folder,
            wordCount: r.words,
            updatedAt: opDateKey(getTime(r))
          }));
          const activeDates = Array.from(dayNotes.keys()).sort();
          let currentStreak = 0;
          let longestStreak = 0;
          if (activeDates.length > 0) {
            let run = 1;
            longestStreak = 1;
            for (let i = 1; i < activeDates.length; i++) {
              const prevMs = (/* @__PURE__ */ new Date(activeDates[i - 1] + "T00:00:00")).getTime();
              const curMs = (/* @__PURE__ */ new Date(activeDates[i] + "T00:00:00")).getTime();
              if (Math.round((curMs - prevMs) / DAY) === 1) {
                run++;
                if (run > longestStreak) longestStreak = run;
              } else {
                run = 1;
              }
            }
            const todayKey = opDateKey(now);
            const yestKey = opDateKey(now - DAY);
            let checkMs = dayNotes.has(todayKey) ? (/* @__PURE__ */ new Date(todayKey + "T00:00:00")).getTime() : dayNotes.has(yestKey) ? (/* @__PURE__ */ new Date(yestKey + "T00:00:00")).getTime() : 0;
            while (checkMs > 0 && dayNotes.has(opDateKey(checkMs))) {
              currentStreak++;
              checkMs -= DAY;
            }
          }
          const activeDayCount = Math.max(1, dayNotes.size);
          const dailyAvgWords = totalNotes > 0 ? Math.round(totalWords / activeDayCount) : 0;
          const creationTimeline = list.filter((r) => !(smartDateGuard && r.isUnrecoveredBatch)).slice().sort((a, b) => getTime(b) - getTime(a)).slice(0, 10).map((r) => ({
            path: r.path,
            date: opDateKey(getTime(r)),
            name: r.name,
            words: r.words,
            folder: r.folder
          }));
          return {
            metrics: {
              totalNotes,
              totalWords,
              islandNotes,
              linkDensity,
              notesPerWeek,
              totalFileSize,
              totalLinks,
              totalUniqueTags: uniqueTags.size,
              linkedRate,
              orphanRate,
              brokenLinkCount,
              staleRate
            },
            batchMeta: Object.assign({}, this._batchMeta),
            dateMode,
            trend,
            trendGranularity,
            heatmap,
            heatmapWords,
            heatmapDays,
            orbit: {
              nodes: orbitNodes,
              newArrivals7d: freshBands[0],
              needsReviewCount: reviewSet.size,
              latestNote: creationTimeline[0] || null
            },
            distribution,
            pareto,
            freshnessBar: [
              { band: "≤7d", count: freshBands[0] },
              { band: "8-30d", count: freshBands[1] },
              { band: "31-90d", count: freshBands[2] },
              { band: "91-180d", count: freshBands[3] },
              { band: ">180d", count: freshBands[4] }
            ],
            health: {
              healthScore,
              wordCountHistogram: [
                { range: "<100", count: wordHist[0] },
                { range: "100-300", count: wordHist[1] },
                { range: "300-1k", count: wordHist[2] },
                { range: "1k-3k", count: wordHist[3] },
                { range: ">3k", count: wordHist[4] }
              ],
              linkDensityByFolder,
              tagHealth,
              orphanNotes
            },
            writing: {
              currentStreak,
              longestStreak,
              weeklyWords,
              monthlyNotes,
              dailyAvgWords,
              weeklyTrend24: outputTrend,
              dayOfWeek: dowAgg,
              creationTimeline
            }
          };
        }
      }
      const OrrerySvgCharts = {
        renderBrandSymbol(doc, size = 24, tone = "current") {
          const d = doc || activeDocument;
          return svgEl(d, "svg", {
            width: size,
            height: size,
            viewBox: "33 34.5 190 190",
            fill: "none",
            class: tone === "inverse" ? "op-dash-brand-svg is-inverse" : "op-dash-brand-svg",
            "aria-hidden": "true"
          }, [
            svgEl(d, "circle", { cx: 128, cy: 129.5, r: 75, stroke: "currentColor", "stroke-width": 20.5, fill: "none" }),
            svgEl(d, "path", {
              d: "M87 139.5C82.75 114.5 96.5 93.5 116.75 86.75C130.5 82.25 145 84.75 155 91.75",
              stroke: "currentColor",
              "stroke-width": 12.5,
              "stroke-linecap": "round",
              fill: "none"
            }),
            svgEl(d, "circle", { cx: 163, cy: 103.5, r: 13, fill: "var(--op-accent)", stroke: "var(--op-fg)", "stroke-width": 0.75 }),
            svgEl(d, "ellipse", { cx: 159, cy: 99.5, rx: 4.25, ry: 3, fill: "#ECFEFF", "fill-opacity": 0.48 })
          ]);
        },
        renderOrbitMap(doc, nodes, selectedFolder, labels) {
          const d = doc || activeDocument;
          const W = 700;
          const H = 296;
          const cx = 350;
          const cy = 152;
          const slots = [
            { x: 242, y: 66, tone: "accent" },
            { x: 514, y: 74, tone: "iris" },
            { x: 586, y: 170, tone: "cobalt" },
            { x: 478, y: 246, tone: "accent" },
            { x: 298, y: 260, tone: "cobalt" },
            { x: 146, y: 214, tone: "iris" },
            { x: 118, y: 120, tone: "accent" }
          ];
          const items = (nodes || []).slice(0, slots.length);
          const maxCount = Math.max(1, ...items.map((n) => n.count));
          const firstSlot = items.length ? slots[0] : null;
          const activeSlot = (() => {
            if (selectedFolder && selectedFolder !== "all") {
              const idx = items.findIndex((n) => n.folder === selectedFolder);
              if (idx >= 0) return slots[idx];
            }
            return firstSlot;
          })();
          const beamNode = activeSlot ? svgEl(d, "path", {
            d: `M ${cx} ${cy} Q ${Math.round((cx + activeSlot.x) / 2)} ${Math.round(Math.min(cy, activeSlot.y) - 24)}, ${activeSlot.x} ${activeSlot.y}`,
            fill: "none",
            stroke: "var(--op-accent)",
            "stroke-opacity": 0.65,
            "stroke-width": 1.6,
            "stroke-dasharray": "3 5"
          }) : null;
          const nodeEls = items.map((n, i) => {
            const s = slots[i];
            const isSelected = selectedFolder === n.folder;
            const r = 7 + Math.round(n.count / maxCount * 5.5);
            const fill = s.tone === "cobalt" ? "var(--op-prism-cobalt)" : s.tone === "iris" ? "var(--op-prism-iris)" : "var(--op-accent)";
            const anchor = s.x > 420 ? "start" : s.x < 210 ? "end" : "middle";
            const dx = s.x > 420 ? r + 9 : s.x < 210 ? -(r + 9) : 0;
            const dyName = s.x > 420 || s.x < 210 ? -2 : s.y < cy ? -(r + 16) : r + 15;
            const dySub = dyName + 12;
            const tip = `${n.folder}: ${n.count} ${labels.notes} (${Math.round((n.share || 0) * 100)}%)`;
            return svgEl(d, "g", {
              class: "op-dash-orbit-node",
              transform: `translate(${s.x} ${s.y})`,
              "data-orbit-folder": n.folder,
              "data-tip": tip
            }, [
              svgEl(d, "circle", { r: r + 8, fill, "fill-opacity": isSelected ? "0.32" : "0.16" }),
              isSelected ? svgEl(d, "circle", { r: r + 4, fill: "none", stroke: "var(--op-fg)", "stroke-width": 1.4, "stroke-opacity": 0.75 }) : null,
              svgEl(d, "circle", { r, fill, stroke: "var(--op-bg)", "stroke-width": 2, filter: "url(#opOrbitGlow)" }),
              svgEl(d, "text", { x: dx, y: dyName, "text-anchor": anchor, fill: "var(--op-fg)", "font-size": 11.5, "font-weight": 600 }, [opTrunc(n.folder, 18)]),
              svgEl(d, "text", { x: dx, y: dySub, "text-anchor": anchor, fill: "var(--op-fg-muted)", "font-size": 9.5 }, [`${n.count} ${labels.notes}`])
            ]);
          });
          const coreLogo = svgEl(d, "svg", {
            width: 52,
            height: 52,
            viewBox: "33 34.5 190 190",
            fill: "none",
            class: "op-dash-orbit-core-svg"
          }, [
            svgEl(d, "circle", { cx: 128, cy: 129.5, r: 75, stroke: "currentColor", "stroke-width": 20.5, fill: "none" }),
            svgEl(d, "path", {
              d: "M87 139.5C82.75 114.5 96.5 93.5 116.75 86.75C130.5 82.25 145 84.75 155 91.75",
              stroke: "currentColor",
              "stroke-width": 12.5,
              "stroke-linecap": "round",
              fill: "none"
            }),
            svgEl(d, "circle", { cx: 163, cy: 103.5, r: 13, fill: "var(--op-accent)", stroke: "var(--op-fg)", "stroke-width": 0.75 }),
            svgEl(d, "ellipse", { cx: 159, cy: 99.5, rx: 4.25, ry: 3, fill: "#ECFEFF", "fill-opacity": 0.48 })
          ]);
          return svgEl(d, "svg", { class: "op-dash-svg", viewBox: `0 0 ${W} ${H}`, role: "img" }, [
            svgEl(d, "defs", null, [
              svgEl(d, "filter", { id: "opOrbitGlow", x: "-80%", y: "-80%", width: "260%", height: "260%" }, [
                svgEl(d, "feGaussianBlur", { stdDeviation: 4, result: "blur" }),
                svgEl(d, "feMerge", null, [
                  svgEl(d, "feMergeNode", { in: "blur" }),
                  svgEl(d, "feMergeNode", { in: "SourceGraphic" })
                ])
              ]),
              svgEl(d, "radialGradient", { id: "opOrbitCoreBg", cx: "50%", cy: "46%", r: "54%" }, [
                svgEl(d, "stop", { offset: "0%", "stop-color": "color-mix(in srgb, var(--op-accent) 26%, var(--op-card))" }),
                svgEl(d, "stop", { offset: "72%", "stop-color": "color-mix(in srgb, var(--op-bg) 82%, var(--op-card))" }),
                svgEl(d, "stop", { offset: "100%", "stop-color": "transparent" })
              ])
            ]),
            svgEl(d, "g", { fill: "none", stroke: "var(--op-border-2)", "stroke-opacity": 0.55, "stroke-width": 1 }, [
              svgEl(d, "ellipse", { cx, cy, rx: 250, ry: 96 }),
              svgEl(d, "ellipse", { cx, cy, rx: 192, ry: 118, transform: `rotate(16 ${cx} ${cy})` }),
              svgEl(d, "ellipse", { cx, cy, rx: 224, ry: 66, transform: `rotate(-15 ${cx} ${cy})` }),
              svgEl(d, "ellipse", { cx, cy, rx: 122, ry: 138, transform: `rotate(64 ${cx} ${cy})` })
            ]),
            beamNode,
            svgEl(d, "circle", {
              cx,
              cy,
              r: 50,
              fill: "url(#opOrbitCoreBg)",
              stroke: "color-mix(in srgb, var(--op-accent) 32%, var(--op-border-1))",
              "stroke-width": 1.2
            }),
            svgEl(d, "g", { transform: `translate(${cx - 26} ${cy - 26})` }, [coreLogo]),
            ...nodeEls
          ]);
        },
        renderTagScatter(doc, tagHealth, labels) {
          const d = doc || activeDocument;
          const list = tagHealth || [];
          if (list.length === 0) return null;
          const W = 460;
          const H = 224;
          const pad = { l: 42, r: 44, t: 28, b: 34 };
          const iw = W - pad.l - pad.r;
          const ih = H - pad.t - pad.b;
          const maxCount = Math.max(2, ...list.map((item) => item.count));
          const maxAge = Math.max(14, ...list.map((item) => item.avgFreshnessDays));
          const midX = (pad.l + iw * 0.45).toFixed(1);
          const midY = (pad.t + ih * 0.5).toFixed(1);
          const grid = [];
          for (const f of [0, 0.5, 1]) {
            const y = (pad.t + ih * (1 - f)).toFixed(1);
            grid.push(svgEl(d, "line", { x1: pad.l, y1: y, x2: W - pad.r + 16, y2: y, stroke: "var(--op-border-1)", "stroke-dasharray": "3 4" }));
            grid.push(svgEl(d, "text", { x: pad.l - 7, y: Number(y) + 3, "text-anchor": "end", fill: "var(--op-fg-faint)", "font-size": 9.5 }, [`${Math.round(maxAge * f)}d`]));
          }
          const placedBoxes = [];
          const circles = [];
          const tagLabels = [];
          for (let i = 0; i < list.length; i++) {
            const item = list[i];
            const x = pad.l + item.count / maxCount * iw;
            const y = pad.t + ih - item.avgFreshnessDays / maxAge * ih;
            const r = 6 + Math.round(item.count / maxCount * 10);
            const staleFrac = item.avgFreshnessDays / maxAge;
            const fill = staleFrac > 0.6 ? "var(--op-prism-coral)" : staleFrac > 0.3 ? "var(--op-prism-amber)" : "var(--op-prism-cobalt)";
            const tip = `#${item.tag} · ${item.count} ${labels.notes} · ${item.avgFreshnessDays}${labels.daysUnit}`;
            circles.push(svgEl(d, "circle", {
              cx: x.toFixed(1),
              cy: y.toFixed(1),
              r,
              fill,
              "fill-opacity": 0.72,
              stroke: "var(--op-bg)",
              "stroke-width": 1.3,
              "data-tip": tip
            }));
            if (tagLabels.length < 5) {
              const shortTag = "#" + opTrunc(item.tag, 12);
              const halfW = shortTag.length * 3.4 + 6;
              const lx1 = x - halfW;
              const lx2 = x + halfW;
              const ly1 = y - r - 14;
              const ly2 = y - r;
              const overlaps = placedBoxes.some((b) => !(lx2 < b.x1 || lx1 > b.x2 || ly2 < b.y1 || ly1 > b.y2));
              if (!overlaps && lx1 >= 6 && lx2 <= W - 4 && ly1 >= 4) {
                placedBoxes.push({ x1: lx1, x2: lx2, y1: ly1, y2: ly2 });
                tagLabels.push(svgEl(d, "text", {
                  x: x.toFixed(1),
                  y: (y - r - 4).toFixed(1),
                  "text-anchor": "middle",
                  fill: "var(--op-fg-2)",
                  "font-size": 9.5
                }, [shortTag]));
              }
            }
          }
          return svgEl(d, "svg", { class: "op-dash-svg", viewBox: `0 0 ${W} ${H}`, role: "img" }, [
            ...grid,
            svgEl(d, "line", { x1: midX, y1: pad.t, x2: midX, y2: pad.t + ih, stroke: "var(--op-border-2)", "stroke-dasharray": "2 4", "stroke-opacity": 0.5 }),
            svgEl(d, "line", { x1: pad.l, y1: midY, x2: W - pad.r + 16, y2: midY, stroke: "var(--op-border-2)", "stroke-dasharray": "2 4", "stroke-opacity": 0.5 }),
            svgEl(d, "text", { x: (pad.l + iw / 2).toFixed(1), y: H - 8, "text-anchor": "middle", fill: "var(--op-fg-faint)", "font-size": 9.5 }, [labels.scatterXAxis]),
            svgEl(d, "text", { x: W - pad.r + 16, y: H - 8, "text-anchor": "end", fill: "var(--op-fg-faint)", "font-size": 9.5 }, [String(maxCount)]),
            svgEl(d, "text", { x: pad.l, y: H - 8, "text-anchor": "start", fill: "var(--op-fg-faint)", "font-size": 9.5 }, ["0"]),
            ...circles,
            ...tagLabels
          ]);
        },
        renderRingGauge(doc, pct, subText, colorExpr, size = 152) {
          const d = doc || activeDocument;
          const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
          const cx = 80;
          const cy = 80;
          const r = 60;
          const circ = 2 * Math.PI * r;
          const offset = circ * (1 - clamped / 100);
          const svg = svgEl(d, "svg", { class: "op-dash-svg op-dash-ring-svg", viewBox: "0 0 160 160", role: "img" }, [
            svgEl(d, "defs", null, [
              svgEl(d, "linearGradient", { id: "opDashRingGrad", x1: "0%", y1: "0%", x2: "100%", y2: "100%" }, [
                svgEl(d, "stop", { offset: "0%", "stop-color": "var(--op-prism-cobalt)" }),
                svgEl(d, "stop", { offset: "55%", "stop-color": colorExpr || "var(--op-accent)" }),
                svgEl(d, "stop", { offset: "100%", "stop-color": "var(--op-prism-iris)" })
              ])
            ]),
            svgEl(d, "circle", { cx, cy, r, fill: "none", stroke: "var(--op-border-1)", "stroke-width": 12 }),
            svgEl(d, "circle", {
              cx,
              cy,
              r,
              fill: "none",
              stroke: "url(#opDashRingGrad)",
              "stroke-width": 12,
              "stroke-linecap": "round",
              "stroke-dasharray": circ.toFixed(1),
              "stroke-dashoffset": offset.toFixed(1),
              transform: `rotate(-90 ${cx} ${cy})`,
              "data-tip": `${clamped}%`
            }),
            svgEl(d, "text", { x: cx, y: 77, "text-anchor": "middle", fill: "var(--op-fg)", "font-size": 28, "font-weight": 700 }, [`${clamped}%`]),
            svgEl(d, "text", { x: cx, y: 99, "text-anchor": "middle", fill: "var(--op-fg-muted)", "font-size": 11 }, [subText])
          ]);
          if (size && size !== 152) {
            svg.style.setProperty("--op-ring-size", `${size}px`);
          }
          return svg;
        },
        renderMiniScoreRing(doc, score) {
          const d = doc || activeDocument;
          const clamped = Math.max(0, Math.min(100, Number(score) || 0));
          const cx = 44;
          const cy = 44;
          const r = 34;
          const circ = 2 * Math.PI * r;
          const offset = circ * (1 - clamped / 100);
          return svgEl(d, "svg", { width: 88, height: 88, viewBox: "0 0 88 88", class: "op-dash-score-svg", role: "img" }, [
            svgEl(d, "defs", null, [
              svgEl(d, "linearGradient", { id: "opDashScoreGrad", x1: "0%", y1: "0%", x2: "100%", y2: "100%" }, [
                svgEl(d, "stop", { offset: "0%", "stop-color": "var(--op-prism-cobalt)" }),
                svgEl(d, "stop", { offset: "50%", "stop-color": "var(--op-accent)" }),
                svgEl(d, "stop", { offset: "100%", "stop-color": "var(--op-prism-amber)" })
              ])
            ]),
            svgEl(d, "circle", { cx, cy, r, fill: "none", stroke: "var(--op-border-1)", "stroke-width": 8 }),
            svgEl(d, "circle", {
              cx,
              cy,
              r,
              fill: "none",
              stroke: "url(#opDashScoreGrad)",
              "stroke-width": 8,
              "stroke-linecap": "round",
              "stroke-dasharray": circ.toFixed(1),
              "stroke-dashoffset": offset.toFixed(1),
              transform: `rotate(-90 ${cx} ${cy})`
            }),
            svgEl(d, "text", { x: cx, y: 49, "text-anchor": "middle", fill: "var(--op-fg)", "font-size": 21, "font-weight": 700 }, [String(clamped)])
          ]);
        },
        renderTrendChart(doc, trend, labels) {
          const d = doc || activeDocument;
          const W = 640;
          const H = 220;
          const pad = { l: 38, r: 44, t: 20, b: 30 };
          const iw = W - pad.l - pad.r;
          const ih = H - pad.t - pad.b;
          const list = trend && trend.length ? trend : [{ label: "--", notesCount: 0, wordsCount: 0 }];
          const maxNotes = Math.max(4, ...list.map((item) => item.notesCount));
          const maxWords = Math.max(200, ...list.map((item) => item.wordsCount));
          const step = iw / list.length;
          const barW = Math.max(5, Math.min(22, step * 0.46));
          const tickEvery = Math.max(1, Math.ceil(list.length / 7));
          const gridLines = [];
          for (const f of [0, 0.25, 0.5, 0.75, 1]) {
            const y = (pad.t + ih * (1 - f)).toFixed(1);
            const val = Math.round(maxNotes * f);
            gridLines.push(svgEl(d, "line", { x1: pad.l, y1: y, x2: W - pad.r, y2: y, stroke: "var(--op-border-1)", "stroke-dasharray": "3 4" }));
            gridLines.push(svgEl(d, "text", { x: pad.l - 6, y: Number(y) + 3, "text-anchor": "end", fill: "var(--op-fg-faint)", "font-size": 10 }, [String(val)]));
          }
          const rightLabels = [0, 0.5, 1].map((f) => {
            const y = (pad.t + ih * (1 - f)).toFixed(1);
            return svgEl(d, "text", { x: W - pad.r + 6, y: Number(y) + 3, fill: "var(--op-fg-faint)", "font-size": 10 }, [opFmtNum(Math.round(maxWords * f))]);
          });
          const pts = [];
          const bars = [];
          const xTicks = [];
          for (let i = 0; i < list.length; i++) {
            const item = list[i];
            const lbl = item.label || item.week || "--";
            const tipLbl = item.fullLabel || lbl;
            const cx = pad.l + step * (i + 0.5);
            const bh = item.notesCount / maxNotes * ih;
            const by = pad.t + ih - bh;
            const tip = `${tipLbl} · ${item.notesCount} ${labels.notes} · ${opFmtNum(item.wordsCount)} ${labels.words}`;
            bars.push(svgEl(d, "rect", {
              x: (cx - barW / 2).toFixed(1),
              y: by.toFixed(1),
              width: barW.toFixed(1),
              height: Math.max(2, bh).toFixed(1),
              rx: 4,
              fill: "url(#opDashBarGrad)",
              opacity: 0.88,
              "data-tip": tip
            }));
            const wy = pad.t + ih - item.wordsCount / maxWords * ih;
            pts.push({ x: cx, y: wy, tip });
            if (i % tickEvery === 0 || i === list.length - 1 && (list.length - 1) % tickEvery >= Math.ceil(tickEvery / 2)) {
              xTicks.push(svgEl(d, "text", { x: cx.toFixed(1), y: H - 8, "text-anchor": "middle", fill: "var(--op-fg-faint)", "font-size": 10 }, [lbl]));
            }
          }
          let lineD = "";
          for (let i = 0; i < pts.length; i++) {
            if (i === 0) {
              lineD += `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
            } else {
              const p0 = pts[i - 1];
              const p1 = pts[i];
              const mx = ((p0.x + p1.x) / 2).toFixed(1);
              lineD += ` C ${mx} ${p0.y.toFixed(1)}, ${mx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
            }
          }
          const baseY = (pad.t + ih).toFixed(1);
          const areaD = pts.length > 0 ? `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${baseY} L ${pts[0].x.toFixed(1)} ${baseY} Z` : "";
          const dots = pts.map((p) => svgEl(d, "circle", {
            cx: p.x.toFixed(1),
            cy: p.y.toFixed(1),
            r: 3.4,
            fill: "var(--op-prism-iris)",
            stroke: "var(--op-bg)",
            "stroke-width": 1.5,
            "data-tip": p.tip
          }));
          return svgEl(d, "svg", { class: "op-dash-svg", viewBox: `0 0 ${W} ${H}`, role: "img" }, [
            svgEl(d, "defs", null, [
              svgEl(d, "linearGradient", { id: "opDashBarGrad", x1: "0%", y1: "0%", x2: "0%", y2: "100%" }, [
                svgEl(d, "stop", { offset: "0%", "stop-color": "var(--op-prism-cobalt)", "stop-opacity": 0.9 }),
                svgEl(d, "stop", { offset: "100%", "stop-color": "var(--op-prism-cobalt)", "stop-opacity": 0.22 })
              ]),
              svgEl(d, "linearGradient", { id: "opDashAreaGrad", x1: "0%", y1: "0%", x2: "0%", y2: "100%" }, [
                svgEl(d, "stop", { offset: "0%", "stop-color": "var(--op-prism-iris)", "stop-opacity": 0.34 }),
                svgEl(d, "stop", { offset: "100%", "stop-color": "var(--op-prism-iris)", "stop-opacity": 0.02 })
              ])
            ]),
            ...gridLines,
            ...rightLabels,
            areaD ? svgEl(d, "path", { d: areaD, fill: "url(#opDashAreaGrad)" }) : null,
            ...bars,
            lineD ? svgEl(d, "path", { d: lineD, fill: "none", stroke: "var(--op-prism-iris)", "stroke-width": 2.2, "stroke-linecap": "round" }) : null,
            ...dots,
            ...xTicks
          ]);
        },
        renderHeatmap(doc, entries, unitLabel, monthNames) {
          const d = doc || activeDocument;
          const list = entries || [];
          const firstDate = list.length ? /* @__PURE__ */ new Date(list[0][0] + "T00:00:00") : /* @__PURE__ */ new Date();
          const startOffset = (firstDate.getDay() + 6) % 7;
          const cols = Math.max(1, Math.ceil((list.length + startOffset) / 7));
          const cell = cols <= 7 ? 24 : cols <= 16 ? 18 : 11.5;
          const gap = cols <= 16 ? 4.5 : 3;
          const pitch = cell + gap;
          const ox = 28;
          const oy = 20;
          const W = Math.max(260, ox + cols * pitch + 8);
          const H = oy + 7 * pitch + 6;
          const nonZero = list.map((item) => item[1]).filter((v) => v > 0).sort((a, b) => a - b);
          const maxVal = nonZero.length ? Math.max(1, nonZero[Math.min(nonZero.length - 1, Math.floor(nonZero.length * 0.92))]) : 1;
          const rects = [];
          const monthLabels = [];
          let lastMonth = -1;
          for (let i = 0; i < list.length; i++) {
            const [dateStr, val] = list[i];
            const idx = i + startOffset;
            const col = Math.floor(idx / 7);
            const row = idx % 7;
            const x = (ox + col * pitch).toFixed(1);
            const y = (oy + row * pitch).toFixed(1);
            const dt = /* @__PURE__ */ new Date(dateStr + "T00:00:00");
            const m = dt.getMonth();
            if (row === 0 && m !== lastMonth) {
              lastMonth = m;
              monthLabels.push(svgEl(d, "text", { x, y: 12, fill: "var(--op-fg-faint)", "font-size": 10 }, [String(monthNames[m] || m + 1)]));
            }
            let fill = "color-mix(in srgb, var(--op-fg) 6%, transparent)";
            if (val > 0) {
              const ratio = Math.min(1, val / maxVal);
              const pct = ratio > 0.75 ? 92 : ratio > 0.45 ? 70 : ratio > 0.2 ? 48 : 28;
              fill = `color-mix(in srgb, var(--op-accent) ${pct}%, transparent)`;
            }
            const tip = `${dateStr} · ${opFmtNum(val)} ${unitLabel}`;
            rects.push(svgEl(d, "rect", {
              x,
              y,
              width: cell,
              height: cell,
              rx: 3,
              fill,
              stroke: "var(--op-border-1)",
              "stroke-width": 0.6,
              "data-tip": tip
            }));
          }
          const dowNames = ["M", "T", "W", "T", "F", "S", "S"];
          const dowLabels = [0, 2, 4].map(
            (r) => svgEl(d, "text", {
              x: 16,
              y: (oy + r * pitch + cell * 0.78).toFixed(1),
              "text-anchor": "end",
              fill: "var(--op-fg-faint)",
              "font-size": 9.5
            }, [dowNames[r]])
          );
          return svgEl(d, "svg", {
            class: "op-dash-svg op-dash-heatmap-svg",
            viewBox: `0 0 ${W.toFixed(0)} ${H.toFixed(0)}`,
            role: "img"
          }, [
            ...monthLabels,
            ...dowLabels,
            ...rects
          ]);
        },
        renderFolderDonut(container, distribution) {
          const d = container.ownerDocument || activeDocument;
          const items = distribution && distribution.length ? distribution : [{ name: "Vault", value: 1 }];
          const palette = [
            "var(--op-prism-cobalt)",
            "var(--op-prism-iris)",
            "var(--op-prism-amber)",
            "var(--op-prism-coral)",
            "color-mix(in srgb, var(--op-prism-cobalt) 55%, var(--op-prism-iris))",
            "var(--op-fg-muted)"
          ];
          let total = 0;
          for (const it of items) total += it.value;
          total = Math.max(1, total);
          const cx = 86;
          const cy = 86;
          const r = 62;
          const circ = 2 * Math.PI * r;
          let acc = 0;
          const segs = items.map((it, idx) => {
            const frac = it.value / total;
            const len = Math.max(2, frac * circ);
            const offset = -acc * circ;
            acc += frac;
            const color = palette[idx % palette.length];
            const pct = Math.round(frac * 100);
            return svgEl(d, "circle", {
              cx,
              cy,
              r,
              fill: "none",
              stroke: color,
              "stroke-width": 18,
              "stroke-dasharray": `${len.toFixed(1)} ${circ.toFixed(1)}`,
              "stroke-dashoffset": offset.toFixed(1),
              transform: `rotate(-90 ${cx} ${cy})`,
              "data-tip": `${it.name}: ${it.value} (${pct}%)`
            });
          });
          const svg = svgEl(d, "svg", { class: "op-dash-donut-svg", viewBox: "0 0 172 172", role: "img" }, [
            svgEl(d, "circle", { cx, cy, r, fill: "none", stroke: "var(--op-border-1)", "stroke-width": 18 }),
            ...segs,
            svgEl(d, "text", { x: cx, y: 82, "text-anchor": "middle", fill: "var(--op-fg)", "font-size": 20, "font-weight": 700 }, [opFmtNum(total)]),
            svgEl(d, "text", { x: cx, y: 100, "text-anchor": "middle", fill: "var(--op-fg-muted)", "font-size": 10.5 }, ["Notes"])
          ]);
          const row = container.createDiv({ cls: "op-dash-donut-row" });
          row.appendChild(svg);
          const listEl = row.createDiv({ cls: "op-dash-donut-list" });
          items.forEach((it, idx) => {
            const pct = Math.round(it.value / total * 100);
            const color = palette[idx % palette.length];
            const itemEl = listEl.createDiv({ cls: "op-dash-donut-item" });
            const nameWrap = itemEl.createSpan({ cls: "op-dash-donut-name" });
            const dot = nameWrap.createSpan({ cls: "op-dash-legend-dot" });
            dot.setCssProps({ "--op-dot-color": color });
            nameWrap.createSpan({ text: opTrunc(it.name, 22) });
            itemEl.createSpan({ cls: "op-dash-donut-val", text: `${it.value} · ${pct}%` });
          });
          return row;
        },
        renderParetoChart(doc, pareto) {
          const d = doc || activeDocument;
          if (!pareto || pareto.length === 0) return null;
          const W = 480;
          const H = 224;
          const pad = { l: 34, r: 36, t: 18, b: 42 };
          const iw = W - pad.l - pad.r;
          const ih = H - pad.t - pad.b;
          const maxC = Math.max(1, ...pareto.map((item) => item.count));
          const step = iw / pareto.length;
          const barW = Math.max(12, Math.min(26, step * 0.56));
          const bars = [];
          const pts = [];
          const labels = [];
          for (let i = 0; i < pareto.length; i++) {
            const item = pareto[i];
            const cx = pad.l + step * (i + 0.5);
            const bh = item.count / maxC * ih;
            const by = pad.t + ih - bh;
            const tip = `#${item.tag}: ${item.count} (${item.cumulativePercent}%)`;
            bars.push(svgEl(d, "rect", {
              x: (cx - barW / 2).toFixed(1),
              y: by.toFixed(1),
              width: barW.toFixed(1),
              height: Math.max(2, bh).toFixed(1),
              rx: 4,
              fill: "url(#opDashParetoGrad)",
              "data-tip": tip
            }));
            const py = pad.t + ih - item.cumulativePercent / 100 * ih;
            pts.push(`${cx.toFixed(1)},${py.toFixed(1)}`);
            labels.push(svgEl(d, "text", {
              x: cx.toFixed(1),
              y: H - 18,
              "text-anchor": "middle",
              fill: "var(--op-fg-faint)",
              "font-size": 9.5
            }, [opTrunc("#" + item.tag, 8)]));
          }
          const linePts = pareto.map((item, i) => {
            const cx = pad.l + step * (i + 0.5);
            const py = pad.t + ih - item.cumulativePercent / 100 * ih;
            return svgEl(d, "circle", {
              cx: cx.toFixed(1),
              cy: py.toFixed(1),
              r: 3,
              fill: "var(--op-prism-amber)",
              stroke: "var(--op-bg)",
              "stroke-width": 1.2,
              "data-tip": `#${item.tag}: ${item.cumulativePercent}%`
            });
          });
          return svgEl(d, "svg", { class: "op-dash-svg", viewBox: `0 0 ${W} ${H}`, role: "img" }, [
            svgEl(d, "defs", null, [
              svgEl(d, "linearGradient", { id: "opDashParetoGrad", x1: "0%", y1: "0%", x2: "0%", y2: "100%" }, [
                svgEl(d, "stop", { offset: "0%", "stop-color": "var(--op-accent)", "stop-opacity": 0.92 }),
                svgEl(d, "stop", { offset: "100%", "stop-color": "var(--op-prism-cobalt)", "stop-opacity": 0.24 })
              ])
            ]),
            svgEl(d, "line", { x1: pad.l, y1: pad.t + ih, x2: W - pad.r, y2: pad.t + ih, stroke: "var(--op-border-1)" }),
            svgEl(d, "text", { x: W - pad.r + 5, y: pad.t + 4, fill: "var(--op-fg-faint)", "font-size": 9.5 }, ["100%"]),
            svgEl(d, "text", { x: W - pad.r + 5, y: pad.t + ih + 3, fill: "var(--op-fg-faint)", "font-size": 9.5 }, ["0%"]),
            ...bars,
            pts.length > 1 ? svgEl(d, "polyline", {
              points: pts.join(" "),
              fill: "none",
              stroke: "var(--op-prism-amber)",
              "stroke-width": 2,
              "stroke-linecap": "round",
              "stroke-linejoin": "round"
            }) : null,
            ...linePts,
            ...labels
          ]);
        },
        renderHistogram(doc, buckets) {
          const d = doc || activeDocument;
          const W = 460;
          const H = 205;
          const pad = { l: 34, r: 16, t: 20, b: 30 };
          const iw = W - pad.l - pad.r;
          const ih = H - pad.t - pad.b;
          const list = buckets || [];
          const maxC = Math.max(1, ...list.map((item) => item.count));
          const step = iw / Math.max(1, list.length);
          const barW = Math.max(22, Math.min(44, step * 0.56));
          const grid = [];
          for (const f of [0, 0.5, 1]) {
            const y = (pad.t + ih * (1 - f)).toFixed(1);
            grid.push(svgEl(d, "line", { x1: pad.l, y1: y, x2: W - pad.r, y2: y, stroke: "var(--op-border-1)", "stroke-dasharray": "3 4" }));
            grid.push(svgEl(d, "text", { x: pad.l - 6, y: Number(y) + 3, "text-anchor": "end", fill: "var(--op-fg-faint)", "font-size": 10 }, [String(Math.round(maxC * f))]));
          }
          const bars = [];
          list.forEach((item, i) => {
            const cx = pad.l + step * (i + 0.5);
            const bh = item.count / maxC * ih;
            const by = pad.t + ih - bh;
            const tip = `${item.range}: ${item.count}`;
            bars.push(svgEl(d, "rect", {
              x: (cx - barW / 2).toFixed(1),
              y: by.toFixed(1),
              width: barW.toFixed(1),
              height: Math.max(2, bh).toFixed(1),
              rx: 5,
              fill: "url(#opDashHistGrad)",
              "data-tip": tip
            }));
            bars.push(svgEl(d, "text", { x: cx.toFixed(1), y: (by - 5).toFixed(1), "text-anchor": "middle", fill: "var(--op-fg-2)", "font-size": 10 }, [String(item.count)]));
            bars.push(svgEl(d, "text", { x: cx.toFixed(1), y: H - 8, "text-anchor": "middle", fill: "var(--op-fg-faint)", "font-size": 10.5 }, [item.range]));
          });
          return svgEl(d, "svg", { class: "op-dash-svg", viewBox: `0 0 ${W} ${H}`, role: "img" }, [
            svgEl(d, "defs", null, [
              svgEl(d, "linearGradient", { id: "opDashHistGrad", x1: "0%", y1: "0%", x2: "0%", y2: "100%" }, [
                svgEl(d, "stop", { offset: "0%", "stop-color": "var(--op-prism-iris)", "stop-opacity": 0.92 }),
                svgEl(d, "stop", { offset: "100%", "stop-color": "var(--op-prism-cobalt)", "stop-opacity": 0.24 })
              ])
            ]),
            ...grid,
            ...bars
          ]);
        },
        renderWeeklyBars(doc, weeklyTrend24, unitLabel) {
          const d = doc || activeDocument;
          const W = 560;
          const H = 212;
          const pad = { l: 40, r: 14, t: 18, b: 30 };
          const iw = W - pad.l - pad.r;
          const ih = H - pad.t - pad.b;
          const list = weeklyTrend24 || [];
          const maxW = Math.max(100, ...list.map((item) => item.words));
          const step = iw / Math.max(1, list.length);
          const barW = Math.max(6, Math.min(14, step * 0.58));
          const grid = [];
          for (const f of [0, 0.5, 1]) {
            const y = (pad.t + ih * (1 - f)).toFixed(1);
            grid.push(svgEl(d, "line", { x1: pad.l, y1: y, x2: W - pad.r, y2: y, stroke: "var(--op-border-1)", "stroke-dasharray": "3 4" }));
            grid.push(svgEl(d, "text", { x: pad.l - 6, y: Number(y) + 3, "text-anchor": "end", fill: "var(--op-fg-faint)", "font-size": 10 }, [opFmtNum(Math.round(maxW * f))]));
          }
          const bars = [];
          const ticks = [];
          const tickEvery = Math.max(1, Math.ceil(list.length / 7));
          for (let i = 0; i < list.length; i++) {
            const item = list[i];
            const lbl = item.week || "--";
            const tipLbl = item.fullLabel || lbl;
            const cx = pad.l + step * (i + 0.5);
            const bh = item.words / maxW * ih;
            const by = pad.t + ih - bh;
            const tip = `${tipLbl}: ${opFmtNum(item.words)} ${unitLabel}`;
            bars.push(svgEl(d, "rect", {
              x: (cx - barW / 2).toFixed(1),
              y: by.toFixed(1),
              width: barW.toFixed(1),
              height: Math.max(2, bh).toFixed(1),
              rx: 3,
              fill: "url(#opDashWeekGrad)",
              "data-tip": tip
            }));
            if (i % tickEvery === 0 || i === list.length - 1 && (list.length - 1) % tickEvery >= Math.ceil(tickEvery / 2)) {
              ticks.push(svgEl(d, "text", { x: cx.toFixed(1), y: H - 8, "text-anchor": "middle", fill: "var(--op-fg-faint)", "font-size": 9.5 }, [lbl]));
            }
          }
          return svgEl(d, "svg", { class: "op-dash-svg", viewBox: `0 0 ${W} ${H}`, role: "img" }, [
            svgEl(d, "defs", null, [
              svgEl(d, "linearGradient", { id: "opDashWeekGrad", x1: "0%", y1: "0%", x2: "0%", y2: "100%" }, [
                svgEl(d, "stop", { offset: "0%", "stop-color": "var(--op-accent)", "stop-opacity": 0.95 }),
                svgEl(d, "stop", { offset: "100%", "stop-color": "var(--op-prism-cobalt)", "stop-opacity": 0.2 })
              ])
            ]),
            ...grid,
            ...bars,
            ...ticks
          ]);
        },
        renderRadarChart(doc, dayOfWeek, dowLabels, unitLabel) {
          const d = doc || activeDocument;
          const W = 320;
          const H = 228;
          const cx = W / 2;
          const cy = H / 2 + 4;
          const R = 76;
          const items = dayOfWeek && dayOfWeek.length === 7 ? dayOfWeek : Array.from({ length: 7 }, (_, i) => ({ dow: i, count: 0, words: 0 }));
          const maxV = Math.max(1, ...items.map((item) => item.count));
          const rings = [0.33, 0.66, 1].map((s) => {
            const pts = items.map((_, i) => {
              const ang = Math.PI * 2 * i / 7 - Math.PI / 2;
              return `${(cx + R * s * Math.cos(ang)).toFixed(1)},${(cy + R * s * Math.sin(ang)).toFixed(1)}`;
            }).join(" ");
            return svgEl(d, "polygon", { points: pts, fill: "none", stroke: "var(--op-border-1)", "stroke-width": 1 });
          });
          const spokes = [];
          items.forEach((_, i) => {
            const ang = Math.PI * 2 * i / 7 - Math.PI / 2;
            const lx = cx + R * Math.cos(ang);
            const ly = cy + R * Math.sin(ang);
            const tx = cx + (R + 18) * Math.cos(ang);
            const ty = cy + (R + 16) * Math.sin(ang) + 3;
            spokes.push(svgEl(d, "line", { x1: cx, y1: cy, x2: lx.toFixed(1), y2: ly.toFixed(1), stroke: "var(--op-border-1)", "stroke-width": 1 }));
            spokes.push(svgEl(d, "text", { x: tx.toFixed(1), y: ty.toFixed(1), "text-anchor": "middle", fill: "var(--op-fg-muted)", "font-size": 10.5 }, [dowLabels[i] || ""]));
          });
          const polyPts = [];
          const dots = [];
          for (let i = 0; i < 7; i++) {
            const item = items[i];
            const frac = Math.max(0.08, item.count / maxV);
            const ang = Math.PI * 2 * i / 7 - Math.PI / 2;
            const px = cx + R * frac * Math.cos(ang);
            const py = cy + R * frac * Math.sin(ang);
            polyPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
            const tip = `${dowLabels[i]}: ${item.count} · ${opFmtNum(item.words)} ${unitLabel}`;
            dots.push(svgEl(d, "circle", {
              cx: px.toFixed(1),
              cy: py.toFixed(1),
              r: 3.4,
              fill: "var(--op-accent)",
              stroke: "var(--op-bg)",
              "stroke-width": 1.3,
              "data-tip": tip
            }));
          }
          return svgEl(d, "svg", { class: "op-dash-svg op-dash-radar-svg", viewBox: `0 0 ${W} ${H}`, role: "img" }, [
            ...rings,
            ...spokes,
            svgEl(d, "polygon", {
              points: polyPts.join(" "),
              fill: "color-mix(in srgb, var(--op-accent) 26%, transparent)",
              stroke: "var(--op-accent)",
              "stroke-width": 2,
              "stroke-linejoin": "round"
            }),
            ...dots
          ]);
        }
      };
      const DASH_COPY = {
        zh: {
          title: "Orrery Dashboard",
          subtitle: "知识轨道与本地洞察 · 灵感致谢 Orrery Desktop",
          openAstrolabe: "知识星盘",
          openPostcard: "明信片",
          ctaDesktop: "Orrery 官网",
          tabs: { overview: "总览", health: "健康度", writing: "写作节奏" },
          ranges: { all: "全部", "30d": "近 30 天", "90d": "近 90 天", "1y": "近 1 年" },
          dateModes: { active: "活跃", created: "创建" },
          dateModeTip: "切换按「最近活跃时间」或「笔记创建日期」统计（已自动纠偏批量同步时间戳）",
          batchPillPrefix: "日期已纠偏 ",
          batchPillSuffix: " 篇",
          allFolders: "全部目录",
          refresh: "刷新",
          scanning: "正在扫描知识库笔记…",
          orbitTitle: "今日知识轨道",
          orbitHint: "点击行星筛选目录",
          orbitFilteredPrefix: "已筛选：",
          pulseNewTitle: "近 7 天活跃",
          pulseNewDesc: "本周新建与修订",
          pulseLinksTitle: "双向连接",
          pulseLinksDesc: "笔记已建链",
          pulseReviewTitle: "待整理节点",
          pulseReviewDesc: "收件箱与孤立笔记",
          pulseContinueTitle: "继续写作",
          pulseContinueBtn: "打开笔记 ↗",
          pulseNoNote: "暂无笔记",
          notes: "笔记数",
          words: "总字数",
          links: "双向链接",
          tags: "唯一标签",
          vaultSize: "库体积",
          notesPerWeek: "每周产出",
          perNoteAvg: "篇均",
          linkDensitySub: "篇均链接",
          linkedRatio: "已建链",
          totalSpan: "全库估算",
          weeklyAvgSub: "近30天",
          trendTitleByGran: { day: "近 30 天产出趋势（按日）", week: "阶段产出趋势（按周）", month: "长期产出趋势（按月）" },
          trendMeta: "柱状：笔记数 / 曲线：字数",
          coverageTitle: "知识连接覆盖率",
          linkedLabel: "已建链笔记",
          orphanLabel: "孤立笔记",
          heatmapTitleByDays: { 35: "近 30 天创作热力图", 91: "近 90 天创作热力图", 365: "365 天创作热力图" },
          heatmapModeNotes: "按篇数",
          heatmapModeWords: "按字数",
          less: "少",
          more: "多",
          folderTitle: "目录结构分布",
          paretoTitle: "标签帕累托分布",
          paretoEmpty: "当前筛选下暂无标签数据",
          healthScoreTitle: "第二大脑健康分",
          gradeBest: "状态极佳",
          gradeGood: "健康良好",
          gradeCare: "建议整理",
          orphanRate: "孤立笔记率",
          brokenLinks: "未解析断链",
          staleRate: "半年未更新率",
          freshnessTitle: "知识新鲜度分布",
          freshLabels: ["7天内", "8-30天", "31-90天", "91-180天", "180天以上"],
          histTitle: "单篇字数分布",
          linkFolderTitle: "各目录链接密度",
          avgLinksUnit: "链/篇",
          tagScatterTitle: "标签健康象限图",
          tagScatterSub: "右上 = 高频但陈旧 · 左下 = 较新但稀疏",
          scatterXAxis: "使用频次（篇）",
          orphanTableTitle: "待连接孤立笔记（点击直达）",
          orphanEmpty: "当前条件下没有孤立笔记，知识网络很紧实！",
          currentStreak: "当前连续写作",
          longestStreak: "历史最长连续",
          weeklyWords: "近 7 天字数",
          monthlyNotes: "近 30 天活跃",
          dailyAvg: "活跃日均字数",
          daysUnit: "天",
          writingTrendByGran: { day: "近 30 天逐日字数", week: "周期字数产出（按周）", month: "月度字数产出（按月）" },
          radarTitle: "一周创作节律雷达",
          dow: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
          timelineTitle: "最近创作与更新（点击打开）",
          timelineEmpty: "当前筛选下暂无笔记记录",
          footerLeft: "Orrery Smoked Prism · 知识轨道与分析灵感致谢 Orrery Desktop",
          months: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"]
        },
        en: {
          title: "Orrery Dashboard",
          subtitle: "Knowledge Orbit & local insights · Inspired by Orrery Desktop",
          openAstrolabe: "Knowledge Astrolabe",
          openPostcard: "Postcard",
          ctaDesktop: "Orrery",
          tabs: { overview: "Overview", health: "Health", writing: "Writing" },
          ranges: { all: "All", "30d": "30D", "90d": "90D", "1y": "1Y" },
          dateModes: { active: "Active", created: "Created" },
          dateModeTip: "Switch timeline between active updates and original creation dates (batch-sync guard enabled)",
          batchPillPrefix: "Recovered ",
          batchPillSuffix: " dates",
          allFolders: "All folders",
          refresh: "Refresh",
          scanning: "Scanning vault notes…",
          orbitTitle: "Today in orbit",
          orbitHint: "Click a planet to filter",
          orbitFilteredPrefix: "Focused: ",
          pulseNewTitle: "New arrivals",
          pulseNewDesc: "Updated in the last 7 days",
          pulseLinksTitle: "Active links",
          pulseLinksDesc: "notes connected",
          pulseReviewTitle: "Needs review",
          pulseReviewDesc: "Inbox & orphan notes",
          pulseContinueTitle: "Continue writing",
          pulseContinueBtn: "Open note ↗",
          pulseNoNote: "No notes yet",
          notes: "Notes",
          words: "Words",
          links: "Links",
          tags: "Tags",
          vaultSize: "Vault size",
          notesPerWeek: "Notes / wk",
          perNoteAvg: "avg",
          linkDensitySub: "links/note",
          linkedRatio: "linked",
          totalSpan: "total files",
          weeklyAvgSub: "30d:",
          trendTitleByGran: { day: "30-day output trend (daily)", week: "Output trend (weekly)", month: "Output trend (monthly)" },
          trendMeta: "Bars: Notes / Curve: Words",
          coverageTitle: "Link coverage",
          linkedLabel: "Linked notes",
          orphanLabel: "Orphan notes",
          heatmapTitleByDays: { 35: "30-day activity heatmap", 91: "90-day activity heatmap", 365: "365-day activity heatmap" },
          heatmapModeNotes: "Notes",
          heatmapModeWords: "Words",
          less: "Less",
          more: "More",
          folderTitle: "Folder distribution",
          paretoTitle: "Tag Pareto distribution",
          paretoEmpty: "No tags found in current filter",
          healthScoreTitle: "Vault health score",
          gradeBest: "Excellent",
          gradeGood: "Healthy",
          gradeCare: "Needs care",
          orphanRate: "Orphan rate",
          brokenLinks: "Broken links",
          staleRate: "Stale (>180d)",
          freshnessTitle: "Vault freshness breakdown",
          freshLabels: ["≤7d", "8-30d", "31-90d", "91-180d", ">180d"],
          histTitle: "Word count histogram",
          linkFolderTitle: "Link density by folder",
          avgLinksUnit: "links/note",
          tagScatterTitle: "Tag health quadrant",
          tagScatterSub: "Top-right = popular & stale · Bottom-left = fresh & sparse",
          scatterXAxis: "Usage (notes)",
          orphanTableTitle: "Orphan notes (click to open)",
          orphanEmpty: "Zero orphan notes match the current filter.",
          currentStreak: "Current streak",
          longestStreak: "Longest streak",
          weeklyWords: "Weekly words",
          monthlyNotes: "Monthly active",
          dailyAvg: "Daily average words",
          daysUnit: "d",
          writingTrendByGran: { day: "Daily word output", week: "Weekly word output", month: "Monthly word output" },
          radarTitle: "Day-of-week rhythm radar",
          dow: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          timelineTitle: "Recent activity timeline (click to open)",
          timelineEmpty: "No notes match the current filter.",
          footerLeft: "Orrery Smoked Prism · Knowledge Orbit & analytics inspired by Orrery Desktop",
          months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        }
      };
      const SETTINGS_COPY = {
        zh: {
          langName: "界面语言",
          langDesc: "默认自动跟随 Obsidian 语言设置。",
          langOpts: { auto: "跟随 Obsidian", zh: "简体中文", en: "English" },
          uiModeOpts: {
            auto: "自动避让",
            always: "始终开启",
            "dashboard-only": "仅仪表盘"
          },
          defaultThemeLabel: "Default",
          statusTitleActive: "光学界面已生效",
          statusTitleYield: "已自动避让第三方主题",
          statusTitleDashOnly: "仅仪表盘模式",
          statusSubActive: (theme) => `当前主题：${theme} · 切第三方主题时自动退让`,
          statusSubYield: (theme) => `当前主题：${theme} · 仅保留 Orrery 仪表盘`,
          statusSubDashOnly: "全局外观与光效已关闭，仅保留仪表盘",
          toggleNoticeOn: "Orrery 光学界面已开启",
          toggleNoticeOff: "已切换为仅仪表盘模式（全局光学界面已关闭）",
          openBtn: "打开仪表盘",
          appearanceSection: "外观与排版",
          stageBadge: "实时光学预览",
          stageNav1: "今日轨道",
          stageNav2: "灵感笔记",
          stageNav3: "每周复盘",
          stageTitle: "光学笔记 · 实时预览",
          stageLink: "[[知识轨道]]",
          stageCardBadge: "棱镜边框",
          paletteName: "材质色板",
          paletteHint: "冷调黑曜石或暖炭黑，明暗双主题自动适配",
          paletteCards: {
            obsidianTitle: "烟熏黑曜石",
            obsidianSub: "黑曜石 / 日光水晶",
            warmTitle: "暖炭黑",
            warmSub: "暖炭黑 / 暖雪花石"
          },
          accentName: "棱镜强调色",
          accentHint: "高亮光条、焦点光晕与扫光基调",
          accentOpts: { follow: "棱镜光谱", cobalt: "冰晶钴蓝", iris: "鸢尾紫光", amber: "暖珀金", mono: "极简单色" },
          horizonName: "底部宇宙极光",
          horizonOpts: { balanced: "微光", subtle: "极轻", cosmic: "浓郁", off: "关闭" },
          cornersName: "圆角风格",
          cornersOpts: { sharp: "利落", balanced: "平衡", soft: "柔和" },
          typoName: "粗体与斜体配色",
          typoHint: "默认跟随正文不上色，按需下拉选色或点右侧色块自定义",
          typoPreviewBody: "普通正文文本 · ",
          typoPreviewBold: "重点粗体内容",
          typoPreviewMid: " · ",
          typoPreviewItalic: "轻盈斜体批注",
          boldLabel: "粗体颜色",
          italicLabel: "斜体颜色",
          customPickerLabel: "自定义颜色",
          boldColorOpts: {
            inherit: "无（跟随正文）",
            prism: "暖珀金（推荐）",
            accent: "跟随主题强调色",
            cobalt: "冰晶钴蓝",
            iris: "鸢尾紫光",
            amber: "琥珀金",
            coral: "珊瑚红",
            emerald: "翠绿",
            custom: "自定义颜色"
          },
          italicColorOpts: {
            inherit: "无（跟随正文）",
            prism: "淡雾鸢尾紫（推荐）",
            accent: "跟随主题强调色",
            cobalt: "冰晶钴蓝",
            iris: "鸢尾紫光",
            amber: "琥珀金",
            coral: "珊瑚红",
            emerald: "翠绿",
            custom: "自定义颜色"
          },
          foldOpticsTitle: "光效与微交互细节",
          foldOpticsSummary: (ambientLabel, enabledCount) => `${ambientLabel} · ${enabledCount} 项已开`,
          foldDashTitle: "仪表盘入口与语言",
          foldDashSummary: (tabLabel, langLabel) => `${tabLabel} · ${langLabel}`,
          tabName: "默认打开页签",
          tabDesc: "打开仪表盘时展示的数据视图。",
          tabOpts: { overview: "总览", health: "健康度", writing: "写作节奏" },
          ribbonName: "左侧栏快捷图标",
          ribbonDesc: "在左侧工具栏显示入口（开关后重载生效）。",
          emptyBtnName: "新标签页首页",
          emptyBtnDesc: "控制打开空白新标签页时展示星轨书桌、快捷按钮或原生空白页。",
          emptyTabModeOpts: {
            "start-page": "星轨书桌首页（推荐）",
            "quick-button": "仅显示看板快捷按钮",
            off: "保持默认空白页"
          },
          ambientName: "棱镜光晕强度",
          ambientDesc: "调节环境氛围光与棱镜细边亮度。",
          ambientOpts: { full: "100% 饱满", med: "74% 适中", low: "42% 轻柔", off: "关闭" },
          ambientShort: { full: "饱满", med: "适中", low: "轻柔", off: "关闭" },
          rimName: "棱镜扫光边框",
          rimDesc: "桌面光标靠近、手机点按卡片时折射彩虹细边。",
          interHorizonName: "极光光标跟随",
          interHorizonDesc: "底部极光随鼠标轻轻偏移，切换笔记时柔和涌动。",
          glideName: "侧边栏滑行胶囊",
          glideDesc: "切换笔记或设置项时显示阻尼高亮条。",
          hudName: "阅读进度胶囊",
          hudDesc: "在底部状态栏显示当前长笔记滚动进度。",
          motionName: "减弱动效",
          motionDesc: "暂停呼吸与过渡动画，保持静止专注。",
          webglName: "实验性 WebGL2 着色器",
          webglDesc: "改用显卡实时绘制极光，不支持时自动回退。",
          footerLeft: "个人开源插件 · 100% 本地运行",
          footerLink: "灵感致谢 Orrery Desktop ↗"
        },
        en: {
          langName: "Interface language",
          langDesc: "Follows Obsidian language automatically by default.",
          langOpts: { auto: "Follow Obsidian", zh: "简体中文", en: "English" },
          uiModeOpts: {
            auto: "Auto yield",
            always: "Always on",
            "dashboard-only": "Dashboard only"
          },
          defaultThemeLabel: "Default",
          statusTitleActive: "Optical UI active",
          statusTitleYield: "Yielding to active theme",
          statusTitleDashOnly: "Dashboard only mode",
          statusSubActive: (theme) => `Theme: ${theme} · Yields cleanly to third-party themes`,
          statusSubYield: (theme) => `Theme: ${theme} · Keeping Orrery dashboard active`,
          statusSubDashOnly: "Global UI and optics off; dashboard stays available",
          toggleNoticeOn: "Orrery optical UI enabled",
          toggleNoticeOff: "Switched to dashboard only (global optical UI off)",
          openBtn: "Open dashboard",
          appearanceSection: "Appearance & typography",
          stageBadge: "Live optical preview",
          stageNav1: "Today orbit",
          stageNav2: "Field notes",
          stageNav3: "Weekly log",
          stageTitle: "Optical note preview",
          stageLink: "[[Knowledge orbit]]",
          stageCardBadge: "Prism card",
          paletteName: "Surface palette",
          paletteHint: "Cool obsidian or warm charcoal, calibrated for dark and light",
          paletteCards: {
            obsidianTitle: "Smoked Obsidian",
            obsidianSub: "Obsidian / Daylight Crystal",
            warmTitle: "Warm Charcoal",
            warmSub: "Charcoal / Warm Alabaster"
          },
          accentName: "Prism accent",
          accentHint: "Sets active bars, focus halos, and prismatic rim hue",
          accentOpts: { follow: "Prism spectrum", cobalt: "Cobalt", iris: "Iris", amber: "Amber", mono: "Mono" },
          horizonName: "Cosmic horizon",
          horizonOpts: { balanced: "Balanced", subtle: "Subtle", cosmic: "Cosmic", off: "Off" },
          cornersName: "Corner geometry",
          cornersOpts: { sharp: "Sharp", balanced: "Balanced", soft: "Soft" },
          typoName: "Bold & italic colors",
          typoHint: "Matches body text by default; choose a preset or pick a custom color",
          typoPreviewBody: "Body text · ",
          typoPreviewBold: "Bold emphasis",
          typoPreviewMid: " · ",
          typoPreviewItalic: "Italic note",
          boldLabel: "Bold color",
          italicLabel: "Italic color",
          customPickerLabel: "Custom color",
          boldColorOpts: {
            inherit: "None (body text)",
            prism: "Warm gold (recommended)",
            accent: "Follow accent",
            cobalt: "Cobalt",
            iris: "Iris",
            amber: "Amber",
            coral: "Coral",
            emerald: "Emerald",
            custom: "Custom color"
          },
          italicColorOpts: {
            inherit: "None (body text)",
            prism: "Soft iris (recommended)",
            accent: "Follow accent",
            cobalt: "Cobalt",
            iris: "Iris",
            amber: "Amber",
            coral: "Coral",
            emerald: "Emerald",
            custom: "Custom color"
          },
          foldOpticsTitle: "Optics & motion details",
          foldOpticsSummary: (ambientLabel, enabledCount) => `${ambientLabel} · ${enabledCount} enabled`,
          foldDashTitle: "Dashboard entry & language",
          foldDashSummary: (tabLabel, langLabel) => `${tabLabel} · ${langLabel}`,
          tabName: "Default tab",
          tabDesc: "Initial dashboard view when opened.",
          tabOpts: { overview: "Overview", health: "Health", writing: "Writing" },
          ribbonName: "Left ribbon icon",
          ribbonDesc: "Show dashboard shortcut in the left ribbon (reload to apply).",
          emptyBtnName: "New tab page",
          emptyBtnDesc: "Choose what appears when opening an empty tab.",
          emptyTabModeOpts: {
            "start-page": "Astral desk start page (recommended)",
            "quick-button": "Quick dashboard button only",
            off: "Default empty tab"
          },
          ambientName: "Ambient & rim intensity",
          ambientDesc: "Scale ambient glow and prismatic border brightness.",
          ambientOpts: { full: "Full (100%)", med: "Medium (74%)", low: "Subtle (42%)", off: "Off" },
          ambientShort: { full: "Full", med: "Medium", low: "Subtle", off: "Off" },
          rimName: "Prismatic rim sheen",
          rimDesc: "Cursor refraction on desktop and fingertip burst on mobile.",
          interHorizonName: "Pointer-tracking aurora",
          interHorizonDesc: "Shift aurora gently with pointer movement and swell on note switch.",
          glideName: "Sidebar glide pill",
          glideDesc: "Spring-gliding capsule when switching notes or settings tabs.",
          hudName: "Reading progress HUD",
          hudDesc: "Show a compact reading progress pill in the status bar.",
          motionName: "Reduce motion",
          motionDesc: "Pause animations and transitions for static minimalist focus.",
          webglName: "Experimental WebGL2 shader",
          webglDesc: "Hardware WebGL2 aurora with automatic CSS fallback.",
          footerLeft: "Independent open source · 100% local",
          footerLink: "Inspired by Orrery Desktop ↗"
        }
      };
      function opDetectLang(pref) {
        if (pref === "zh" || pref === "en") return pref;
        try {
          const loc = typeof getLanguage4 === "function" && getLanguage4() || window.moment && typeof window.moment.locale === "function" && window.moment.locale() || navigator.language || "en";
          return String(loc).toLowerCase().startsWith("zh") ? "zh" : "en";
        } catch {
          return "en";
        }
      }
      class OrreryDashboardView extends ItemView2 {
        constructor(leaf, plugin) {
          super(leaf);
          this.plugin = plugin;
          this.activeTab = plugin.pluginSettings && plugin.pluginSettings.dashboardDefaultTab || "overview";
          this.filters = { timeRange: "all", folder: "all", dateMode: "active" };
          this.heatmapMode = "notes";
          this._tooltipEl = null;
          this._mounted = false;
        }
        getViewType() {
          return ORRERY_DASHBOARD_VIEW_TYPE;
        }
        getDisplayText() {
          return "Orrery dashboard";
        }
        getIcon() {
          return "layout-dashboard";
        }
        async onOpen() {
          this._mounted = true;
          this.registerDomEvent(this.contentEl, "scroll", () => {
            if (this._tooltipEl) this._tooltipEl.classList.remove("is-visible");
          }, { passive: true });
          const root = this.contentEl;
          root.empty();
          const lang = opDetectLang(this.plugin.pluginSettings && this.plugin.pluginSettings.language);
          const t = DASH_COPY[lang];
          const shell = root.createDiv({ cls: "op-dash-shell" });
          shell.createDiv({ cls: "op-dash-card op-dash-empty-msg", text: t.scanning });
          await this.plugin.analytics.scanVault(false);
          if (this._mounted) this.render();
        }
        onClose() {
          this._mounted = false;
          this._removeTooltip();
          return Promise.resolve();
        }
        setTab(tab) {
          if (tab && (tab === "overview" || tab === "health" || tab === "writing")) {
            this.activeTab = tab;
            if (this._mounted) this.render();
          }
        }
        _ensureTooltip() {
          const doc = this.contentEl.ownerDocument || activeDocument;
          if (!this._tooltipEl || !this._tooltipEl.isConnected || this._tooltipEl.ownerDocument !== doc) {
            this._removeTooltip();
            this._tooltipEl = doc.body.createDiv({ cls: "op-dash-tooltip" });
          }
          return this._tooltipEl;
        }
        _removeTooltip() {
          if (this._tooltipEl && this._tooltipEl.parentNode) {
            this._tooltipEl.parentNode.removeChild(this._tooltipEl);
          }
          this._tooltipEl = null;
        }
        render() {
          const lang = opDetectLang(this.plugin.pluginSettings && this.plugin.pluginSettings.language);
          const t = DASH_COPY[lang];
          const root = this.contentEl;
          const doc = root.ownerDocument || activeDocument;
          root.empty();
          const data = this.plugin.analytics.compute(this.filters);
          const folders = this.plugin.analytics.getFolders();
          const vaultName = this.app.vault.getName ? this.app.vault.getName() : "Vault";
          const m = data.metrics;
          const avgWordsPerNote = m.totalNotes > 0 ? Math.round(m.totalWords / m.totalNotes) : 0;
          const bm = data.batchMeta || { recoveredCount: 0, unrecoveredCount: 0 };
          const shell = root.createDiv({ cls: "op-dash-shell" });
          const header = shell.createEl("header", { cls: "op-dash-header" });
          const brand = header.createDiv({ cls: "op-dash-brand" });
          const logo = brand.createDiv({ cls: "op-dash-logo", attr: { "aria-hidden": "true" } });
          logo.appendChild(OrrerySvgCharts.renderBrandSymbol(doc, 22));
          const titleWrap = brand.createDiv({ cls: "op-dash-title-wrap" });
          const titleRow = titleWrap.createDiv({ cls: "op-dash-title-row" });
          titleRow.createEl("h1", { cls: "op-dash-title", text: t.title });
          titleRow.createSpan({ cls: "op-dash-vault-pill", text: vaultName });
          if (bm.recoveredCount > 0) {
            titleRow.createSpan({
              cls: "op-dash-vault-pill",
              text: `${t.batchPillPrefix}${opFmtNum(bm.recoveredCount)}${t.batchPillSuffix}`,
              attr: { "data-tip": t.dateModeTip }
            });
          }
          titleWrap.createSpan({ cls: "op-dash-sub", text: t.subtitle });
          const actions = header.createDiv({ cls: "op-dash-actions" });
          if (!Platform5.isMobile) {
            const astrolabeBtn = actions.createEl("button", {
              cls: "op-dash-astrolabe-btn",
              attr: { type: "button", "data-open-cosmos": "" }
            });
            astrolabeBtn.appendChild(
              svgEl(doc, "svg", {
                width: 14,
                height: 14,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": 2,
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "aria-hidden": "true"
              }, [
                svgEl(doc, "circle", { cx: 12, cy: 12, r: 3 }),
                svgEl(doc, "circle", { cx: 19, cy: 5, r: 2 }),
                svgEl(doc, "circle", { cx: 5, cy: 19, r: 2 }),
                svgEl(doc, "path", { d: "M10.4 21.9a10 10 0 0 0 9.941-15.416" }),
                svgEl(doc, "path", { d: "M13.5 2.1a10 10 0 0 0-9.841 15.416" })
              ])
            );
            astrolabeBtn.createSpan({ text: t.openAstrolabe });
          }
          const postcardBtn = actions.createEl("button", {
            cls: "op-dash-astrolabe-btn op-dash-postcard-btn",
            attr: { type: "button", "data-open-postcard": "" }
          });
          postcardBtn.appendChild(
            svgEl(doc, "svg", {
              width: 14,
              height: 14,
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": 2,
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "aria-hidden": "true"
            }, [
              svgEl(doc, "rect", { x: 3, y: 5, width: 18, height: 14, rx: 2 }),
              svgEl(doc, "circle", { cx: 8.5, cy: 10.5, r: 1.5 }),
              svgEl(doc, "polyline", { points: "21 15 16 10 5 21" })
            ])
          );
          postcardBtn.createSpan({ text: t.openPostcard });
          const cta = actions.createEl("a", {
            cls: "op-dash-orrery-pill",
            attr: { href: ORRERY_URL, target: "_blank", rel: "noopener" }
          });
          cta.createSpan({ cls: "op-dash-orrery-dot" });
          cta.createSpan({ text: `${t.ctaDesktop} ↗` });
          const toolbar = shell.createDiv({ cls: "op-dash-toolbar" });
          const tabsEl = toolbar.createDiv({ cls: "op-dash-tabs", attr: { role: "tablist" } });
          for (const [id, label] of [
            ["overview", t.tabs.overview],
            ["health", t.tabs.health],
            ["writing", t.tabs.writing]
          ]) {
            tabsEl.createEl("button", {
              cls: `op-dash-tab ${this.activeTab === id ? "is-active" : ""}`,
              text: label,
              attr: { type: "button", "data-dash-tab": id }
            });
          }
          const filtersEl = toolbar.createDiv({ cls: "op-dash-filters" });
          const modeGroup = filtersEl.createDiv({ cls: "op-dash-range-group" });
          for (const [id, label] of [
            ["active", t.dateModes.active],
            ["created", t.dateModes.created]
          ]) {
            modeGroup.createEl("button", {
              cls: `op-dash-range-btn ${this.filters.dateMode === id ? "is-active" : ""}`,
              text: label,
              attr: { type: "button", "data-dash-datemode": id, "data-tip": t.dateModeTip }
            });
          }
          const rangeGroup = filtersEl.createDiv({ cls: "op-dash-range-group" });
          for (const [id, label] of [
            ["all", t.ranges.all],
            ["30d", t.ranges["30d"]],
            ["90d", t.ranges["90d"]],
            ["1y", t.ranges["1y"]]
          ]) {
            rangeGroup.createEl("button", {
              cls: `op-dash-range-btn ${this.filters.timeRange === id ? "is-active" : ""}`,
              text: label,
              attr: { type: "button", "data-dash-range": id }
            });
          }
          const folderSel = filtersEl.createEl("select", {
            cls: "op-dash-select",
            attr: { "data-dash-folder": "" }
          });
          const allOpt = folderSel.createEl("option", { text: t.allFolders, attr: { value: "all" } });
          if (this.filters.folder === "all") allOpt.selected = true;
          for (const f of folders) {
            const opt = folderSel.createEl("option", { text: opTrunc(f, 24), attr: { value: f } });
            if (this.filters.folder === f) opt.selected = true;
          }
          filtersEl.createEl("button", {
            cls: "op-dash-refresh-btn",
            text: `↻ ${t.refresh}`,
            attr: { type: "button", "data-dash-refresh": "" }
          });
          const trendTitle = t.trendTitleByGran && t.trendTitleByGran[data.trendGranularity] || "Trend";
          const hmTitle = t.heatmapTitleByDays && t.heatmapTitleByDays[data.heatmapDays] || t.heatmapTitleByDays[365];
          const writingTrendTitle = t.writingTrendByGran && t.writingTrendByGran[data.trendGranularity] || t.writingTrendByGran.week;
          if (this.activeTab === "overview") {
            const hmEntries = this.heatmapMode === "words" ? data.heatmapWords : data.heatmap;
            const hmUnit = this.heatmapMode === "words" ? t.words : t.notes;
            const orb = data.orbit || { nodes: [], newArrivals7d: 0, needsReviewCount: 0, latestNote: null };
            const orbitBadge = this.filters.folder !== "all" ? `${t.orbitFilteredPrefix}${this.filters.folder}` : t.orbitHint;
            const latest = orb.latestNote;
            const heroGrid = shell.createDiv({ cls: "op-dash-grid" });
            const orbitCard = heroGrid.createDiv({ cls: "op-dash-card op-dash-col-7 op-dash-orbit-card" });
            const orbitHead = orbitCard.createDiv({ cls: "op-dash-card-head" });
            orbitHead.createEl("h3", { cls: "op-dash-card-title", text: t.orbitTitle });
            orbitHead.createSpan({ cls: "op-dash-card-meta", text: orbitBadge });
            const orbitWrap = orbitCard.createDiv({ cls: "op-dash-orbit-wrap" });
            orbitWrap.appendChild(OrrerySvgCharts.renderOrbitMap(doc, orb.nodes, this.filters.folder, t));
            const pulseCol = heroGrid.createDiv({ cls: "op-dash-col-5" });
            const pulseGrid = pulseCol.createDiv({ cls: "op-dash-pulse-grid" });
            const addPulseCard = (label, ringCls, numText, descText, jumpTab) => {
              const attrs = jumpTab ? { "data-jump-tab": jumpTab } : void 0;
              const card = pulseGrid.createDiv({
                cls: jumpTab ? "op-dash-card op-dash-pulse-card is-clickable" : "op-dash-card op-dash-pulse-card",
                attr: attrs
              });
              const head = card.createDiv({ cls: "op-dash-pulse-head" });
              head.createSpan({ cls: "op-dash-pulse-label", text: label });
              head.createSpan({ cls: `op-dash-pulse-ring ${ringCls}` });
              card.createDiv({ cls: "op-dash-pulse-num", text: numText });
              card.createDiv({ cls: "op-dash-pulse-desc", text: descText });
            };
            addPulseCard(t.pulseNewTitle, "is-teal", opFmtNum(orb.newArrivals7d), t.pulseNewDesc);
            addPulseCard(t.pulseLinksTitle, "is-iris", opFmtNum(m.totalLinks), `${m.linkedRate}% ${t.pulseLinksDesc}`);
            addPulseCard(t.pulseReviewTitle, "is-amber", opFmtNum(orb.needsReviewCount), t.pulseReviewDesc, "health");
            const contCard = pulseGrid.createDiv({ cls: "op-dash-card op-dash-pulse-card" });
            const contHead = contCard.createDiv({ cls: "op-dash-pulse-head" });
            contHead.createSpan({ cls: "op-dash-pulse-label", text: t.pulseContinueTitle });
            if (latest) {
              contCard.createDiv({
                cls: "op-dash-continue-title",
                text: opTrunc(latest.name, 26),
                attr: { title: latest.name }
              });
              contCard.createDiv({
                cls: "op-dash-pulse-desc",
                text: `${opTrunc(latest.folder, 14)} · ${opFmtNum(latest.words)} ${t.words}`
              });
              contCard.createEl("button", {
                cls: "op-dash-continue-btn",
                text: t.pulseContinueBtn,
                attr: { type: "button", "data-open-note": latest.path }
              });
            } else {
              contCard.createDiv({ cls: "op-dash-pulse-desc", text: t.pulseNoNote });
            }
            const kpiRow = shell.createDiv({ cls: "op-dash-kpi-6" });
            this._kpiCard(kpiRow, t.notes, opFmtNum(m.totalNotes), `${t.perNoteAvg} ${opFmtNum(avgWordsPerNote)} ${t.words}`, "notes");
            this._kpiCard(kpiRow, t.words, opFmtNum(m.totalWords), `${m.totalNotes} ${t.notes}`, "words");
            this._kpiCard(kpiRow, t.links, opFmtNum(m.totalLinks), `${m.linkDensity} ${t.linkDensitySub}`, "links");
            this._kpiCard(kpiRow, t.tags, opFmtNum(m.totalUniqueTags), `${m.linkedRate}% ${t.linkedRatio}`, "tags");
            this._kpiCard(kpiRow, t.vaultSize, opFmtBytes(m.totalFileSize), t.totalSpan, "size");
            this._kpiCard(kpiRow, t.notesPerWeek, String(m.notesPerWeek), `${t.weeklyAvgSub} ${data.writing.monthlyNotes}`, "pace");
            const mainGrid = shell.createDiv({ cls: "op-dash-grid" });
            const trendCard = mainGrid.createDiv({ cls: "op-dash-card op-dash-col-8" });
            const trendHead = trendCard.createDiv({ cls: "op-dash-card-head" });
            trendHead.createEl("h3", { cls: "op-dash-card-title", text: trendTitle });
            trendHead.createSpan({ cls: "op-dash-card-meta", text: t.trendMeta });
            trendCard.createDiv({ cls: "op-dash-svg-wrap" }).appendChild(OrrerySvgCharts.renderTrendChart(doc, data.trend, t));
            const covCard = mainGrid.createDiv({ cls: "op-dash-card op-dash-col-4" });
            const covHead = covCard.createDiv({ cls: "op-dash-card-head" });
            covHead.createEl("h3", { cls: "op-dash-card-title", text: t.coverageTitle });
            covHead.createSpan({ cls: "op-dash-card-meta", text: `${m.linkDensity} ${t.avgLinksUnit}` });
            covCard.appendChild(OrrerySvgCharts.renderRingGauge(doc, m.linkedRate, t.linkedRatio));
            const covLegend = covCard.createDiv({ cls: "op-dash-fresh-legend is-center" });
            const linkedItem = covLegend.createSpan({ cls: "op-dash-legend-item" });
            linkedItem.createSpan({ cls: "op-dash-legend-dot" }).setCssProps({ "--op-dot-color": "var(--op-accent)" });
            linkedItem.appendText(`${t.linkedLabel} ${Math.max(0, m.totalNotes - m.islandNotes)}`);
            const orphanItem = covLegend.createSpan({ cls: "op-dash-legend-item" });
            orphanItem.createSpan({ cls: "op-dash-legend-dot" }).setCssProps({ "--op-dot-color": "var(--op-border-2)" });
            orphanItem.appendText(`${t.orphanLabel} ${m.islandNotes}`);
            const hmCard = mainGrid.createDiv({ cls: "op-dash-card op-dash-col-12" });
            const hmHead = hmCard.createDiv({ cls: "op-dash-card-head" });
            hmHead.createEl("h3", { cls: "op-dash-card-title", text: hmTitle });
            const hmPills = hmHead.createDiv({ cls: "op-dash-mode-pills" });
            hmPills.createEl("button", {
              cls: `op-dash-mode-btn ${this.heatmapMode === "notes" ? "is-active" : ""}`,
              text: t.heatmapModeNotes,
              attr: { type: "button", "data-hm-mode": "notes" }
            });
            hmPills.createEl("button", {
              cls: `op-dash-mode-btn ${this.heatmapMode === "words" ? "is-active" : ""}`,
              text: t.heatmapModeWords,
              attr: { type: "button", "data-hm-mode": "words" }
            });
            hmCard.createDiv({ cls: "op-dash-svg-wrap op-dash-svg-scroll" }).appendChild(OrrerySvgCharts.renderHeatmap(doc, hmEntries, hmUnit, t.months));
            const hmLegend = hmCard.createDiv({ cls: "op-dash-fresh-legend is-end" });
            hmLegend.createSpan({ text: t.less });
            for (const idx of [0, 1, 2, 3, 4]) {
              hmLegend.createSpan({ cls: `op-dash-legend-dot is-scale-${idx}` });
            }
            hmLegend.createSpan({ text: t.more });
            const folderCard = mainGrid.createDiv({ cls: "op-dash-card op-dash-col-6" });
            folderCard.createDiv({ cls: "op-dash-card-head" }).createEl("h3", { cls: "op-dash-card-title", text: t.folderTitle });
            OrrerySvgCharts.renderFolderDonut(folderCard, data.distribution);
            const paretoCard = mainGrid.createDiv({ cls: "op-dash-card op-dash-col-6" });
            paretoCard.createDiv({ cls: "op-dash-card-head" }).createEl("h3", { cls: "op-dash-card-title", text: t.paretoTitle });
            const paretoWrap = paretoCard.createDiv({ cls: "op-dash-svg-wrap" });
            const paretoSvg = OrrerySvgCharts.renderParetoChart(doc, data.pareto);
            if (paretoSvg) {
              paretoWrap.appendChild(paretoSvg);
            } else {
              paretoWrap.createDiv({ cls: "op-dash-empty-msg", text: t.paretoEmpty });
            }
          } else if (this.activeTab === "health") {
            const score = data.health.healthScore;
            const grade = score >= 80 ? t.gradeBest : score >= 55 ? t.gradeGood : t.gradeCare;
            const freshColors = [
              "var(--op-prism-cobalt)",
              "var(--op-accent)",
              "var(--op-prism-iris)",
              "var(--op-prism-amber)",
              "var(--op-prism-coral)"
            ];
            const freshTotal = Math.max(1, m.totalNotes);
            const kpiRow = shell.createDiv({ cls: "op-dash-kpi-4" });
            const scoreCard = kpiRow.createDiv({ cls: "op-dash-card op-dash-score-card" });
            scoreCard.appendChild(OrrerySvgCharts.renderMiniScoreRing(doc, score));
            const scoreBody = scoreCard.createDiv({ cls: "op-dash-kpi-body" });
            scoreBody.createSpan({ cls: "op-dash-kpi-label", text: t.healthScoreTitle });
            scoreBody.createSpan({ cls: "op-dash-score-badge", text: grade });
            this._kpiCard(kpiRow, t.orphanRate, `${m.orphanRate}%`, `${m.islandNotes} ${t.orphanLabel}`, "orphan");
            this._kpiCard(kpiRow, t.brokenLinks, opFmtNum(m.brokenLinkCount), t.links, "broken");
            this._kpiCard(kpiRow, t.staleRate, `${m.staleRate}%`, t.freshLabels[4], "stale");
            const healthGrid = shell.createDiv({ cls: "op-dash-grid" });
            const freshCard = healthGrid.createDiv({ cls: "op-dash-card op-dash-col-12" });
            const freshHead = freshCard.createDiv({ cls: "op-dash-card-head" });
            freshHead.createEl("h3", { cls: "op-dash-card-title", text: t.freshnessTitle });
            freshHead.createSpan({ cls: "op-dash-card-meta", text: `${m.totalNotes} ${t.notes}` });
            const freshBar = freshCard.createDiv({ cls: "op-dash-fresh-bar" });
            data.freshnessBar.forEach((b, i) => {
              if (b.count <= 0) return;
              const w = Math.max(2, b.count / freshTotal * 100);
              const seg = freshBar.createDiv({
                cls: "op-dash-fresh-seg",
                attr: { "data-tip": `${t.freshLabels[i]}: ${b.count}` }
              });
              seg.setCssProps({ "--op-seg-w": `${w.toFixed(1)}%`, "--op-seg-bg": freshColors[i] });
            });
            const freshLegend = freshCard.createDiv({ cls: "op-dash-fresh-legend" });
            data.freshnessBar.forEach((b, i) => {
              const item = freshLegend.createSpan({ cls: "op-dash-legend-item" });
              item.createSpan({ cls: "op-dash-legend-dot" }).setCssProps({ "--op-dot-color": freshColors[i] });
              item.appendText(`${t.freshLabels[i]} `);
              item.createEl("b", { text: String(b.count) });
            });
            const histCard = healthGrid.createDiv({ cls: "op-dash-card op-dash-col-6" });
            histCard.createDiv({ cls: "op-dash-card-head" }).createEl("h3", { cls: "op-dash-card-title", text: t.histTitle });
            histCard.createDiv({ cls: "op-dash-svg-wrap" }).appendChild(OrrerySvgCharts.renderHistogram(doc, data.health.wordCountHistogram));
            const densCard = healthGrid.createDiv({ cls: "op-dash-card op-dash-col-6" });
            densCard.createDiv({ cls: "op-dash-card-head" }).createEl("h3", { cls: "op-dash-card-title", text: t.linkFolderTitle });
            if (data.health.linkDensityByFolder.length) {
              const maxDens = Math.max(1, ...data.health.linkDensityByFolder.map((d) => d.density));
              const densList = densCard.createDiv({ cls: "op-dash-list" });
              for (const d of data.health.linkDensityByFolder) {
                const w = Math.max(6, Math.round(d.density / maxDens * 100));
                const row = densList.createDiv({ cls: "op-dash-density-item" });
                const rowHead = row.createDiv({ cls: "op-dash-density-head" });
                const left = rowHead.createSpan();
                left.appendText(`${opTrunc(d.folder, 24)} `);
                left.createSpan({ cls: "op-dash-density-count", text: `(${d.count})` });
                rowHead.createSpan({ cls: "op-dash-density-val", text: `${d.density} ${t.avgLinksUnit}` });
                const track = row.createDiv({ cls: "op-dash-density-track" });
                track.createDiv({ cls: "op-dash-density-fill" }).setCssProps({ "--op-bar-w": `${w}%` });
              }
            } else {
              densCard.createDiv({ cls: "op-dash-empty-msg", text: t.paretoEmpty });
            }
            const scatterCard = healthGrid.createDiv({ cls: "op-dash-card op-dash-col-5" });
            const scatterHead = scatterCard.createDiv({ cls: "op-dash-card-head" });
            scatterHead.createEl("h3", { cls: "op-dash-card-title", text: t.tagScatterTitle });
            scatterHead.createSpan({ cls: "op-dash-card-meta", text: t.tagScatterSub });
            const scatterWrap = scatterCard.createDiv({ cls: "op-dash-svg-wrap" });
            const scatterSvg = OrrerySvgCharts.renderTagScatter(doc, data.health.tagHealth, t);
            if (scatterSvg) {
              scatterWrap.appendChild(scatterSvg);
            } else {
              scatterWrap.createDiv({ cls: "op-dash-empty-msg", text: t.paretoEmpty });
            }
            const orphanCard = healthGrid.createDiv({ cls: "op-dash-card op-dash-col-7" });
            orphanCard.createDiv({ cls: "op-dash-card-head" }).createEl("h3", { cls: "op-dash-card-title", text: t.orphanTableTitle });
            if (data.health.orphanNotes.length) {
              const orphanList = orphanCard.createDiv({ cls: "op-dash-list" });
              for (const n of data.health.orphanNotes) {
                const row = orphanList.createDiv({ cls: "op-dash-note-row", attr: { "data-open-note": n.path } });
                const main = row.createDiv({ cls: "op-dash-note-main" });
                main.createSpan({ cls: "op-dash-chip", text: opTrunc(n.folder, 14) });
                main.createSpan({ cls: "op-dash-note-name", text: opTrunc(n.name, 36) });
                const meta = row.createDiv({ cls: "op-dash-note-meta" });
                meta.createSpan({ text: `${opFmtNum(n.wordCount)} ${t.words}` });
                meta.createSpan({ text: n.updatedAt });
              }
            } else {
              orphanCard.createDiv({ cls: "op-dash-empty-msg", text: t.orphanEmpty });
            }
          } else {
            const w = data.writing;
            const hmEntries = this.heatmapMode === "notes" ? data.heatmap : data.heatmapWords;
            const hmUnit = this.heatmapMode === "notes" ? t.notes : t.words;
            const kpiRow = shell.createDiv({ cls: "op-dash-kpi-5" });
            this._kpiCard(kpiRow, t.currentStreak, `${w.currentStreak}${t.daysUnit}`, `${t.longestStreak} ${w.longestStreak}${t.daysUnit}`, "pace");
            this._kpiCard(kpiRow, t.longestStreak, `${w.longestStreak}${t.daysUnit}`, t.writing || t.tabs.writing, "tags");
            this._kpiCard(kpiRow, t.weeklyWords, opFmtNum(w.weeklyWords), t.words, "words");
            this._kpiCard(kpiRow, t.monthlyNotes, opFmtNum(w.monthlyNotes), t.notes, "notes");
            this._kpiCard(kpiRow, t.dailyAvg, opFmtNum(w.dailyAvgWords), t.words, "links");
            const writingGrid = shell.createDiv({ cls: "op-dash-grid" });
            const hmCard = writingGrid.createDiv({ cls: "op-dash-card op-dash-col-12" });
            const hmHead = hmCard.createDiv({ cls: "op-dash-card-head" });
            hmHead.createEl("h3", { cls: "op-dash-card-title", text: hmTitle });
            const hmPills = hmHead.createDiv({ cls: "op-dash-mode-pills" });
            hmPills.createEl("button", {
              cls: `op-dash-mode-btn ${this.heatmapMode === "words" ? "is-active" : ""}`,
              text: t.heatmapModeWords,
              attr: { type: "button", "data-hm-mode": "words" }
            });
            hmPills.createEl("button", {
              cls: `op-dash-mode-btn ${this.heatmapMode === "notes" ? "is-active" : ""}`,
              text: t.heatmapModeNotes,
              attr: { type: "button", "data-hm-mode": "notes" }
            });
            hmCard.createDiv({ cls: "op-dash-svg-wrap op-dash-svg-scroll" }).appendChild(OrrerySvgCharts.renderHeatmap(doc, hmEntries, hmUnit, t.months));
            const weeklyCard = writingGrid.createDiv({ cls: "op-dash-card op-dash-col-7" });
            weeklyCard.createDiv({ cls: "op-dash-card-head" }).createEl("h3", { cls: "op-dash-card-title", text: writingTrendTitle });
            weeklyCard.createDiv({ cls: "op-dash-svg-wrap" }).appendChild(OrrerySvgCharts.renderWeeklyBars(doc, w.weeklyTrend24, t.words));
            const radarCard = writingGrid.createDiv({ cls: "op-dash-card op-dash-col-5" });
            radarCard.createDiv({ cls: "op-dash-card-head" }).createEl("h3", { cls: "op-dash-card-title", text: t.radarTitle });
            radarCard.createDiv({ cls: "op-dash-svg-wrap" }).appendChild(OrrerySvgCharts.renderRadarChart(doc, w.dayOfWeek, t.dow, t.words));
            const timelineCard = writingGrid.createDiv({ cls: "op-dash-card op-dash-col-12" });
            timelineCard.createDiv({ cls: "op-dash-card-head" }).createEl("h3", { cls: "op-dash-card-title", text: t.timelineTitle });
            if (w.creationTimeline.length) {
              const tlList = timelineCard.createDiv({ cls: "op-dash-list" });
              for (const n of w.creationTimeline) {
                const row = tlList.createDiv({ cls: "op-dash-note-row", attr: { "data-open-note": n.path } });
                const main = row.createDiv({ cls: "op-dash-note-main" });
                main.createSpan({ cls: "op-dash-note-meta", text: n.date });
                main.createSpan({ cls: "op-dash-note-name", text: opTrunc(n.name, 44) });
                const meta = row.createDiv({ cls: "op-dash-note-meta" });
                meta.createSpan({ cls: "op-dash-chip", text: opTrunc(n.folder, 16) });
                meta.createSpan({ text: `${opFmtNum(n.words)} ${t.words}` });
              }
            } else {
              timelineCard.createDiv({ cls: "op-dash-empty-msg", text: t.timelineEmpty });
            }
          }
          const footer = shell.createEl("footer", { cls: "op-dash-footer" });
          footer.createSpan({ text: t.footerLeft });
          footer.createEl("a", {
            text: "www.orrery-ai.com ↗",
            attr: { href: ORRERY_URL, target: "_blank", rel: "noopener" }
          });
          this._bindEvents(root);
        }
        _kpiCard(parent, label, value, sub, kind) {
          const doc = parent.ownerDocument || activeDocument;
          const iconSpecs = {
            notes: [
              ["path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }],
              ["polyline", { points: "14 2 14 8 20 8" }]
            ],
            words: [
              ["polyline", { points: "4 7 4 4 20 4 20 7" }],
              ["line", { x1: 9, y1: 20, x2: 15, y2: 20 }],
              ["line", { x1: 12, y1: 4, x2: 12, y2: 20 }]
            ],
            links: [
              ["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }],
              ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }]
            ],
            tags: [
              ["path", { d: "M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" }],
              ["line", { x1: 7, y1: 7, x2: 7.01, y2: 7 }]
            ],
            size: [
              ["ellipse", { cx: 12, cy: 5, rx: 9, ry: 3 }],
              ["path", { d: "M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" }],
              ["path", { d: "M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" }]
            ],
            pace: [
              ["polyline", { points: "23 6 13.5 15.5 8.5 10.5 1 18" }],
              ["polyline", { points: "17 6 23 6 23 12" }]
            ],
            orphan: [
              ["circle", { cx: 12, cy: 12, r: 9 }],
              ["line", { x1: 12, y1: 8, x2: 12, y2: 12 }],
              ["line", { x1: 12, y1: 16, x2: 12.01, y2: 16 }]
            ],
            broken: [
              ["path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }],
              ["line", { x1: 12, y1: 9, x2: 12, y2: 13 }]
            ],
            stale: [
              ["circle", { cx: 12, cy: 12, r: 10 }],
              ["polyline", { points: "12 6 12 12 16 14" }]
            ]
          };
          const spec = iconSpecs[kind] || iconSpecs.notes;
          const svg = svgEl(doc, "svg", {
            width: 17,
            height: 17,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": 2,
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          }, spec.map(([tag, attrs]) => svgEl(doc, tag, attrs)));
          const card = parent.createDiv({ cls: "op-dash-card op-dash-kpi" });
          card.createDiv({ cls: "op-dash-kpi-icon" }).appendChild(svg);
          const body = card.createDiv({ cls: "op-dash-kpi-body" });
          body.createDiv({ cls: "op-dash-kpi-value", text: value });
          body.createDiv({ cls: "op-dash-kpi-label", text: label });
          body.createDiv({ cls: "op-dash-kpi-sub", text: sub });
          return card;
        }
        _bindEvents(root) {
          root.querySelectorAll("[data-dash-tab]").forEach((btn) => {
            btn.addEventListener("click", () => {
              this.activeTab = btn.getAttribute("data-dash-tab");
              if (this.activeTab === "writing") this.heatmapMode = "words";
              if (this.activeTab === "overview") this.heatmapMode = "notes";
              this.render();
            });
          });
          root.querySelectorAll("[data-dash-range]").forEach((btn) => {
            btn.addEventListener("click", () => {
              this.filters.timeRange = btn.getAttribute("data-dash-range");
              this.render();
            });
          });
          root.querySelectorAll("[data-dash-datemode]").forEach((btn) => {
            btn.addEventListener("click", () => {
              this.filters.dateMode = btn.getAttribute("data-dash-datemode") || "active";
              this.render();
            });
          });
          const folderSel = root.querySelector("[data-dash-folder]");
          if (folderSel) {
            folderSel.addEventListener("change", () => {
              this.filters.folder = folderSel.value || "all";
              this.render();
            });
          }
          const cosmosBtn = root.querySelector("[data-open-cosmos]");
          if (cosmosBtn) {
            cosmosBtn.addEventListener("click", () => {
              void this.plugin.activateCosmos();
            });
          }
          const postcardBtn = root.querySelector("[data-open-postcard]");
          if (postcardBtn) {
            postcardBtn.addEventListener("click", () => {
              this.plugin.openPostcardModal("dashboard");
            });
          }
          const refreshBtn = root.querySelector("[data-dash-refresh]");
          if (refreshBtn) {
            refreshBtn.addEventListener("click", () => {
              void this.plugin.analytics.scanVault(true).then(() => {
                if (this._mounted) this.render();
              });
            });
          }
          root.querySelectorAll("[data-hm-mode]").forEach((btn) => {
            btn.addEventListener("click", () => {
              this.heatmapMode = btn.getAttribute("data-hm-mode") || "notes";
              this.render();
            });
          });
          root.querySelectorAll("[data-open-note]").forEach((row) => {
            row.addEventListener("click", () => {
              const notePath = row.getAttribute("data-open-note");
              if (notePath) void this.app.workspace.openLinkText(notePath, "", false);
            });
          });
          root.querySelectorAll("[data-orbit-folder]").forEach((nodeEl) => {
            nodeEl.addEventListener("click", () => {
              const folder = nodeEl.getAttribute("data-orbit-folder");
              if (!folder) return;
              this.filters.folder = this.filters.folder === folder ? "all" : folder;
              this.render();
            });
          });
          root.querySelectorAll("[data-jump-tab]").forEach((cardEl) => {
            cardEl.addEventListener("click", () => {
              const tab = cardEl.getAttribute("data-jump-tab");
              if (tab) {
                this.activeTab = tab;
                this.render();
              }
            });
          });
          const shell = root.querySelector(".op-dash-shell");
          if (shell) {
            const win = root.ownerDocument && root.ownerDocument.defaultView || activeWindow;
            const showTip = (target, clientX, clientY) => {
              const tip = this._ensureTooltip();
              tip.textContent = target.getAttribute("data-tip") || "";
              const rect = !clientX && !clientY && target.getBoundingClientRect ? target.getBoundingClientRect() : null;
              const x = rect ? rect.left + rect.width / 2 : clientX;
              const y = rect ? rect.top : clientY;
              tip.setCssProps({
                left: `${Math.max(12, Math.min(win.innerWidth - 220, x + 12))}px`,
                top: `${Math.max(12, y - 34)}px`
              });
              tip.classList.add("is-visible");
            };
            shell.addEventListener("pointermove", (evt) => {
              if (evt.pointerType === "touch") return;
              const target = evt.target && evt.target.closest ? evt.target.closest("[data-tip]") : null;
              if (!target) {
                if (this._tooltipEl) this._tooltipEl.classList.remove("is-visible");
                return;
              }
              showTip(target, evt.clientX, evt.clientY);
            });
            shell.addEventListener("pointerleave", () => {
              if (this._tooltipEl) this._tooltipEl.classList.remove("is-visible");
            });
            shell.addEventListener("click", (evt) => {
              const rawTarget = evt.target && evt.target.closest ? evt.target : null;
              if (!rawTarget) return;
              const tipTarget = rawTarget.closest("[data-tip]");
              const isAction = rawTarget.closest("[data-orbit-folder], [data-open-note], [data-jump-tab], button, a, select");
              if (tipTarget && !isAction) {
                showTip(tipTarget, evt.clientX, evt.clientY);
              } else if (this._tooltipEl) {
                this._tooltipEl.classList.remove("is-visible");
              }
            });
          }
        }
      }
      class SmokedPrismSettingTab extends PluginSettingTab {
        constructor(app, plugin) {
          super(app, plugin);
          this.plugin = plugin;
          this._statusDotEl = null;
          this._statusTitleEl = null;
          this._statusSubEl = null;
          this._opticsSummaryEl = null;
          this._dashSummaryEl = null;
          this._openFolds = { cosmos: false, optics: false, dash: false };
        }
        updateUiStatus() {
          if (!this._statusTitleEl || !this._statusTitleEl.isConnected) return;
          const s = SETTINGS_COPY[opDetectLang(this.plugin.pluginSettings.language)];
          const mode = this.plugin.pluginSettings.uiMode || "auto";
          const rawTheme = this.plugin._getObsidianThemeName();
          const themeLabel = rawTheme || s.defaultThemeLabel;
          const active = Boolean(this.plugin._uiActive);
          if (mode === "dashboard-only") {
            this._statusTitleEl.setText(s.statusTitleDashOnly);
            if (this._statusSubEl) this._statusSubEl.setText(s.statusSubDashOnly);
            if (this._statusDotEl) this._statusDotEl.classList.add("is-muted");
          } else if (!active) {
            this._statusTitleEl.setText(s.statusTitleYield);
            if (this._statusSubEl) this._statusSubEl.setText(s.statusSubYield(themeLabel));
            if (this._statusDotEl) this._statusDotEl.classList.add("is-muted");
          } else {
            this._statusTitleEl.setText(s.statusTitleActive);
            if (this._statusSubEl) this._statusSubEl.setText(s.statusSubActive(themeLabel));
            if (this._statusDotEl) this._statusDotEl.classList.remove("is-muted");
          }
        }
        _updateFoldSummaries() {
          const ps = this.plugin.pluginSettings;
          const s = SETTINGS_COPY[opDetectLang(ps.language)];
          if (this._opticsSummaryEl && this._opticsSummaryEl.isConnected) {
            const ambientShort = s.ambientShort && s.ambientShort[ps.ambient] || s.ambientShort.full;
            const flags = Platform5.isMobile ? [ps.enableRimLight, ps.reducedMotion] : [ps.enableRimLight, ps.interactiveHorizon, ps.enableSidebarGlide, ps.enableProgressHud, ps.enableWebGL, ps.reducedMotion];
            const enabledCount = flags.filter(Boolean).length;
            this._opticsSummaryEl.setText(s.foldOpticsSummary(ambientShort, enabledCount));
          }
          if (this._dashSummaryEl && this._dashSummaryEl.isConnected) {
            const tabLabel = s.tabOpts && s.tabOpts[ps.dashboardDefaultTab] || s.tabOpts.overview;
            const langLabel = s.langOpts && s.langOpts[ps.language || "auto"] || s.langOpts.auto;
            this._dashSummaryEl.setText(s.foldDashSummary(tabLabel, langLabel));
          }
        }
        display() {
          const { containerEl } = this;
          containerEl.empty();
          const ps = this.plugin.pluginSettings;
          const s = SETTINGS_COPY[opDetectLang(ps.language)];
          const root = containerEl.createDiv({ cls: "op-set-root" });
          const hero = root.createDiv({ cls: "op-set-hero" });
          const heroInfo = hero.createDiv({ cls: "op-set-hero-info" });
          const statusRow = heroInfo.createDiv({ cls: "op-set-status-row" });
          this._statusDotEl = statusRow.createSpan({ cls: "op-set-dot" });
          this._statusTitleEl = statusRow.createSpan({ cls: "op-set-status-title" });
          this._statusSubEl = heroInfo.createDiv({ cls: "op-set-hero-sub" });
          this.updateUiStatus();
          const heroActions = hero.createDiv({ cls: "op-set-hero-actions" });
          const modeSelect = heroActions.createEl("select", {
            cls: "dropdown op-set-select",
            attr: { "aria-label": s.statusTitleActive }
          });
          for (const [val, label] of [
            ["auto", s.uiModeOpts.auto],
            ["always", s.uiModeOpts.always],
            ["dashboard-only", s.uiModeOpts["dashboard-only"]]
          ]) {
            modeSelect.createEl("option", { text: label, attr: { value: val } });
          }
          modeSelect.value = ps.uiMode || "auto";
          modeSelect.addEventListener("change", () => {
            ps.uiMode = modeSelect.value;
            void this.plugin.saveSettings().then(() => {
              this.updateUiStatus();
            });
          });
          const openBtn = heroActions.createEl("button", {
            cls: "mod-cta op-set-cta",
            text: s.openBtn,
            attr: { type: "button" }
          });
          openBtn.addEventListener("click", () => {
            void this.plugin.activateDashboard(ps.dashboardDefaultTab);
          });
          new Setting2(root).setName(s.appearanceSection).setHeading();
          const studioCard = root.createDiv({ cls: "op-set-card" });
          const stage = studioCard.createDiv({ cls: "op-live-stage" });
          const stageSide = stage.createDiv({ cls: "op-stage-sidebar" });
          const nav1 = stageSide.createDiv({ cls: "op-stage-nav is-active" });
          nav1.createSpan({ cls: "op-stage-nav-bar" });
          nav1.createSpan({ text: s.stageNav1 });
          stageSide.createDiv({ cls: "op-stage-nav", text: s.stageNav2 });
          stageSide.createDiv({ cls: "op-stage-nav", text: s.stageNav3 });
          const stageMain = stage.createDiv({ cls: "op-stage-main" });
          stageMain.createDiv({ cls: "op-stage-aurora", attr: { "aria-hidden": "true" } });
          const stageContent = stageMain.createDiv({ cls: "op-stage-content" });
          const stageTop = stageContent.createDiv({ cls: "op-stage-top" });
          stageTop.createSpan({ cls: "op-stage-title", text: s.stageTitle });
          stageTop.createSpan({ cls: "op-stage-badge", text: s.stageBadge });
          const stageLine = stageContent.createDiv({ cls: "op-stage-typo op-typo-preview" });
          stageLine.appendText(s.typoPreviewBody);
          stageLine.createEl("strong", { text: s.typoPreviewBold });
          stageLine.appendText(s.typoPreviewMid);
          stageLine.createEl("em", { text: s.typoPreviewItalic });
          stageLine.appendText(" · ");
          stageLine.createSpan({ cls: "op-stage-link", text: s.stageLink });
          const stageMiniCard = stageContent.createDiv({ cls: "op-stage-prism-card" });
          stageMiniCard.createSpan({ cls: "op-stage-prism-dot" });
          stageMiniCard.createSpan({ text: s.stageCardBadge });
          const palBlock = studioCard.createDiv({ cls: "op-set-block" });
          const palHead = palBlock.createDiv({ cls: "op-set-block-row" });
          palHead.createSpan({ cls: "op-set-label", text: s.paletteName });
          palHead.createSpan({ cls: "op-set-hint", text: s.paletteHint });
          const palGrid = palBlock.createDiv({ cls: "op-palette-grid" });
          const palButtons = [];
          for (const item of [
            { id: "obsidian", previewCls: "is-obsidian", title: s.paletteCards.obsidianTitle, sub: s.paletteCards.obsidianSub },
            { id: "warm", previewCls: "is-warm", title: s.paletteCards.warmTitle, sub: s.paletteCards.warmSub }
          ]) {
            const btn = palGrid.createEl("button", {
              cls: `op-palette-card ${ps.palette === item.id ? "is-active" : ""}`,
              attr: { type: "button", "aria-pressed": String(ps.palette === item.id) }
            });
            const thumb = btn.createSpan({ cls: `op-palette-preview ${item.previewCls}` });
            thumb.createSpan({ cls: "op-palette-thumb-bar" });
            thumb.createSpan({ cls: "op-palette-thumb-glow" });
            thumb.createSpan({ cls: "op-palette-thumb-light" });
            const meta = btn.createSpan({ cls: "op-palette-meta" });
            meta.createSpan({ cls: "op-palette-title", text: item.title });
            meta.createSpan({ cls: "op-palette-sub", text: item.sub });
            btn.createSpan({ cls: "op-palette-check", text: "✓", attr: { "aria-hidden": "true" } });
            btn.addEventListener("click", () => {
              ps.palette = item.id;
              for (const pair of palButtons) {
                const active = pair.id === item.id;
                pair.el.classList.toggle("is-active", active);
                pair.el.setAttribute("aria-pressed", String(active));
              }
              void this.plugin.saveSettings();
            });
            palButtons.push({ id: item.id, el: btn });
          }
          const accBlock = studioCard.createDiv({ cls: "op-set-block" });
          const accHead = accBlock.createDiv({ cls: "op-set-block-row" });
          accHead.createSpan({ cls: "op-set-label", text: s.accentName });
          accHead.createSpan({ cls: "op-set-hint", text: s.accentHint });
          const accRow = accBlock.createDiv({ cls: "op-swatch-row" });
          const accButtons = [];
          for (const accId of ["follow", "cobalt", "iris", "amber", "mono"]) {
            const active = ps.accent === accId;
            const btn = accRow.createEl("button", {
              cls: `op-swatch-pill ${active ? "is-active" : ""}`,
              attr: { type: "button", "aria-pressed": String(active) }
            });
            btn.createSpan({ cls: `op-swatch-dot is-acc-${accId}` });
            btn.createSpan({ text: s.accentOpts[accId] });
            btn.addEventListener("click", () => {
              ps.accent = accId;
              for (const pair of accButtons) {
                const isCur = pair.id === accId;
                pair.el.classList.toggle("is-active", isCur);
                pair.el.setAttribute("aria-pressed", String(isCur));
              }
              void this.plugin.saveSettings();
            });
            accButtons.push({ id: accId, el: btn });
          }
          const addSegmentedRow = (label, currentVal, entries, onPick) => {
            const block = studioCard.createDiv({ cls: "op-set-block" });
            const row = block.createDiv({ cls: "op-set-block-row" });
            row.createSpan({ cls: "op-set-label", text: label });
            const seg = row.createDiv({ cls: "op-seg-group" });
            const btns = [];
            for (const [val, text, iconCls] of entries) {
              const active = currentVal === val;
              const btn = seg.createEl("button", {
                cls: `op-seg-btn ${active ? "is-active" : ""}`,
                attr: { type: "button", "aria-pressed": String(active) }
              });
              if (iconCls) {
                btn.createSpan({ cls: iconCls, attr: { "aria-hidden": "true" } });
              }
              btn.createSpan({ text });
              btn.addEventListener("click", () => {
                for (const pair of btns) {
                  const isCur = pair.val === val;
                  pair.el.classList.toggle("is-active", isCur);
                  pair.el.setAttribute("aria-pressed", String(isCur));
                }
                onPick(val);
              });
              btns.push({ val, el: btn });
            }
          };
          addSegmentedRow(
            s.horizonName,
            ps.horizon,
            [
              ["balanced", s.horizonOpts.balanced, "op-ico-horizon is-h-balanced"],
              ["subtle", s.horizonOpts.subtle, "op-ico-horizon is-h-subtle"],
              ["cosmic", s.horizonOpts.cosmic, "op-ico-horizon is-h-cosmic"],
              ["off", s.horizonOpts.off, "op-ico-horizon is-h-off"]
            ],
            (val) => {
              ps.horizon = val;
              void this.plugin.saveSettings();
            }
          );
          addSegmentedRow(
            s.cornersName,
            ps.corners,
            [
              ["sharp", s.cornersOpts.sharp, "op-ico-corner is-c-sharp"],
              ["balanced", s.cornersOpts.balanced, "op-ico-corner is-c-balanced"],
              ["soft", s.cornersOpts.soft, "op-ico-corner is-c-soft"]
            ],
            (val) => {
              ps.corners = val;
              void this.plugin.saveSettings();
            }
          );
          const typoBlock = studioCard.createDiv({ cls: "op-set-block" });
          const typoHead = typoBlock.createDiv({ cls: "op-set-block-row" });
          typoHead.createSpan({ cls: "op-set-label", text: s.typoName });
          typoHead.createSpan({ cls: "op-set-hint", text: s.typoHint });
          const typoSettings = typoBlock.createDiv({ cls: "op-typo-settings" });
          const colorOrder = ["inherit", "prism", "accent", "cobalt", "iris", "amber", "coral", "emerald", "custom"];
          const addTypoColorRow = (rowLabel, optsMap, modeKey, customKey, fallbackHex) => {
            const rawMode = ps[modeKey] || "inherit";
            const curMode = rawMode === "default" ? "inherit" : rawMode;
            let ddRef = null;
            const rowSetting = new Setting2(typoSettings).setName(rowLabel);
            rowSetting.settingEl.addClass("op-typo-setting");
            rowSetting.addDropdown((dd) => {
              ddRef = dd;
              for (const optId of colorOrder) {
                dd.addOption(optId, optsMap[optId]);
              }
              dd.setValue(curMode);
              dd.onChange(async (value) => {
                ps[modeKey] = value;
                await this.plugin.saveSettings();
              });
            }).addColorPicker((cp) => {
              cp.setValue(ps[customKey] || fallbackHex);
              cp.onChange(async (value) => {
                ps[modeKey] = "custom";
                ps[customKey] = value;
                if (ddRef) ddRef.setValue("custom");
                await this.plugin.saveSettings();
              });
            });
          };
          addTypoColorRow(s.boldLabel, s.boldColorOpts, "boldColorMode", "boldColorCustom", "#F3C97A");
          addTypoColorRow(s.italicLabel, s.italicColorOpts, "italicColorMode", "italicColorCustom", "#C4A7F2");
          const shouldFocusCosmos = Boolean(this.plugin._focusCosmosSettings);
          if (shouldFocusCosmos) {
            this.plugin._focusCosmosSettings = false;
            this._openFolds.cosmos = true;
          }
          renderCosmosSettingsFold2(
            root,
            this.app,
            this.plugin,
            opDetectLang(ps.language),
            Boolean(this._openFolds.cosmos),
            (isOpen) => {
              this._openFolds.cosmos = isOpen;
            },
            shouldFocusCosmos
          );
          const opticsFold = root.createEl("details", { cls: "op-set-fold" });
          opticsFold.open = Boolean(this._openFolds.optics);
          opticsFold.addEventListener("toggle", () => {
            this._openFolds.optics = opticsFold.open;
          });
          const opticsSum = opticsFold.createEl("summary", { cls: "op-set-fold-summary" });
          opticsSum.createSpan({ text: s.foldOpticsTitle });
          const opticsMetaWrap = opticsSum.createSpan({ cls: "op-fold-summary-right" });
          this._opticsSummaryEl = opticsMetaWrap.createSpan({ cls: "op-fold-summary-meta" });
          opticsMetaWrap.createSpan({ cls: "op-fold-chevron", text: "▾" });
          const opticsBody = opticsFold.createDiv({ cls: "op-fold-body" });
          new Setting2(opticsBody).setName(s.ambientName).setDesc(s.ambientDesc).addDropdown(
            (dd) => dd.addOption("full", s.ambientOpts.full).addOption("med", s.ambientOpts.med).addOption("low", s.ambientOpts.low).addOption("off", s.ambientOpts.off).setValue(ps.ambient).onChange(async (value) => {
              ps.ambient = value;
              await this.plugin.saveSettings();
              this._updateFoldSummaries();
            })
          );
          new Setting2(opticsBody).setName(s.rimName).setDesc(s.rimDesc).addToggle(
            (t) => t.setValue(ps.enableRimLight).onChange(async (value) => {
              ps.enableRimLight = value;
              await this.plugin.saveSettings();
              this._updateFoldSummaries();
            })
          );
          if (!Platform5.isMobile) {
            new Setting2(opticsBody).setName(s.interHorizonName).setDesc(s.interHorizonDesc).addToggle(
              (t) => t.setValue(ps.interactiveHorizon).onChange(async (value) => {
                ps.interactiveHorizon = value;
                await this.plugin.saveSettings();
                this._updateFoldSummaries();
              })
            );
            new Setting2(opticsBody).setName(s.glideName).setDesc(s.glideDesc).addToggle(
              (t) => t.setValue(ps.enableSidebarGlide).onChange(async (value) => {
                ps.enableSidebarGlide = value;
                await this.plugin.saveSettings();
                this._updateFoldSummaries();
              })
            );
            new Setting2(opticsBody).setName(s.hudName).setDesc(s.hudDesc).addToggle(
              (t) => t.setValue(ps.enableProgressHud).onChange(async (value) => {
                ps.enableProgressHud = value;
                await this.plugin.saveSettings();
                this._updateFoldSummaries();
              })
            );
          }
          new Setting2(opticsBody).setName(s.motionName).setDesc(s.motionDesc).addToggle(
            (t) => t.setValue(ps.reducedMotion).onChange(async (value) => {
              ps.reducedMotion = value;
              await this.plugin.saveSettings();
              this._updateFoldSummaries();
            })
          );
          if (!Platform5.isMobile) {
            new Setting2(opticsBody).setName(s.webglName).setDesc(s.webglDesc).addToggle(
              (t) => t.setValue(ps.enableWebGL).onChange(async (value) => {
                ps.enableWebGL = value;
                await this.plugin.saveSettings();
                this._updateFoldSummaries();
              })
            );
          }
          const dashFold = root.createEl("details", { cls: "op-set-fold" });
          dashFold.open = Boolean(this._openFolds.dash);
          dashFold.addEventListener("toggle", () => {
            this._openFolds.dash = dashFold.open;
          });
          const dashSum = dashFold.createEl("summary", { cls: "op-set-fold-summary" });
          dashSum.createSpan({ text: s.foldDashTitle });
          const dashMetaWrap = dashSum.createSpan({ cls: "op-fold-summary-right" });
          this._dashSummaryEl = dashMetaWrap.createSpan({ cls: "op-fold-summary-meta" });
          dashMetaWrap.createSpan({ cls: "op-fold-chevron", text: "▾" });
          const dashBody = dashFold.createDiv({ cls: "op-fold-body" });
          new Setting2(dashBody).setName(s.tabName).setDesc(s.tabDesc).addDropdown(
            (dd) => dd.addOption("overview", s.tabOpts.overview).addOption("health", s.tabOpts.health).addOption("writing", s.tabOpts.writing).setValue(ps.dashboardDefaultTab).onChange(async (value) => {
              ps.dashboardDefaultTab = value;
              await this.plugin.saveSettings();
              this._updateFoldSummaries();
            })
          );
          new Setting2(dashBody).setName(s.ribbonName).setDesc(s.ribbonDesc).addToggle(
            (t) => t.setValue(ps.showDashboardRibbon).onChange(async (value) => {
              ps.showDashboardRibbon = value;
              await this.plugin.saveSettings();
            })
          );
          new Setting2(dashBody).setName(s.emptyBtnName).setDesc(s.emptyBtnDesc).addDropdown(
            (dd) => dd.addOption("start-page", s.emptyTabModeOpts["start-page"]).addOption("quick-button", s.emptyTabModeOpts["quick-button"]).addOption("off", s.emptyTabModeOpts.off).setValue(normalizeEmptyTabMode2(ps.emptyTabMode, ps.showDashboardEmptyAction)).onChange(async (value) => {
              ps.emptyTabMode = normalizeEmptyTabMode2(value);
              ps.showDashboardEmptyAction = ps.emptyTabMode !== "off";
              await this.plugin.saveSettings();
            })
          );
          new Setting2(dashBody).setName(s.langName).setDesc(s.langDesc).addDropdown(
            (dd) => dd.addOption("auto", s.langOpts.auto).addOption("zh", s.langOpts.zh).addOption("en", s.langOpts.en).setValue(ps.language || "auto").onChange(async (value) => {
              ps.language = value;
              await this.plugin.saveSettings();
              this.plugin.refreshOpenDashboards();
              this.display();
            })
          );
          this._updateFoldSummaries();
          const footer = root.createDiv({ cls: "op-set-footer" });
          footer.createSpan({ text: s.footerLeft });
          const linkEl = footer.createEl("a", {
            text: s.footerLink,
            href: ORRERY_URL
          });
          linkEl.setAttr("target", "_blank");
          linkEl.setAttr("rel", "noopener");
        }
      }
      class SmokedPrismPlugin extends ObsidianPlugin {
        async onload() {
          const saved = await this.loadData();
          this.pluginSettings = Object.assign({}, DEFAULT_SETTINGS, saved);
          this.pluginSettings.emptyTabMode = normalizeEmptyTabMode2(
            saved && saved.emptyTabMode,
            saved && saved.showDashboardEmptyAction
          );
          this.pluginSettings.cosmos = normalizeCosmosOrbitSettings2(this.pluginSettings.cosmos);
          this.analytics = new VaultAnalyticsEngine(this.app);
          this._cosmosRibbonEl = null;
          this._focusCosmosSettings = false;
          this.registerView(
            ORRERY_DASHBOARD_VIEW_TYPE,
            (leaf) => new OrreryDashboardView(leaf, this)
          );
          this.registerView(
            ORRERY_COSMOS_VIEW_TYPE2,
            (leaf) => new OrreryCosmosView2(leaf, this)
          );
          if (this.pluginSettings.showDashboardRibbon) {
            this._ribbonEl = this.addRibbonIcon("layout-dashboard", "Open Orrery dashboard", () => {
              void this.activateDashboard();
            });
          }
          this._syncCosmosRibbon();
          if (!Platform5.isMobile) {
            this.addCommand({
              id: "open-knowledge-astrolabe",
              name: "Open knowledge Astrolabe",
              callback: () => {
                void this.activateCosmos();
              }
            });
          }
          this.addCommand({
            id: "open-orrery-dashboard",
            name: "Open dashboard",
            callback: () => {
              void this.activateDashboard();
            }
          });
          this.addCommand({
            id: "open-orrery-dashboard-health",
            name: "Open health dashboard",
            callback: () => {
              void this.activateDashboard("health");
            }
          });
          this.addCommand({
            id: "open-orrery-dashboard-writing",
            name: "Open writing dashboard",
            callback: () => {
              void this.activateDashboard("writing");
            }
          });
          this.addCommand({
            id: "export-vault-postcard",
            name: "Export vault postcard",
            callback: () => {
              this.openPostcardModal(Platform5.isMobile ? "dashboard" : "astrolabe");
            }
          });
          this.addCommand({
            id: "toggle-orrery-ui",
            name: "Toggle optical UI",
            callback: async () => {
              const s = SETTINGS_COPY[opDetectLang(this.pluginSettings.language)];
              if (this._uiActive) {
                this.pluginSettings.uiMode = "dashboard-only";
                await this.saveSettings();
                new Notice3(s.toggleNoticeOff);
              } else {
                const theme = this._getObsidianThemeName();
                this.pluginSettings.uiMode = !theme || /orrery/i.test(theme) ? "auto" : "always";
                await this.saveSettings();
                new Notice3(s.toggleNoticeOn);
              }
              if (this._settingTab) this._settingTab.updateUiStatus();
            }
          });
          this._rimRafId = 0;
          this._horizonRafId = 0;
          this._scrollRafId = 0;
          this._cosmicRafId = 0;
          this._surgeTimer = 0;
          this._lastHorizonMoveAt = 0;
          this._lastMousePct = 54;
          this._lastRimAt = 0;
          this._lastX = -9999;
          this._lastY = -9999;
          this._mouseNormX = 0.5;
          this._smoothMouseX = 0.5;
          this._activeTargets = /* @__PURE__ */ new Set();
          this._surgeAt = 0;
          this._lastCosmicDrawAt = 0;
          this._startAt = performance.now();
          this._windowDocs = /* @__PURE__ */ new Set();
          this._boundWindows = /* @__PURE__ */ new WeakSet();
          this._bodyObservers = [];
          this._tapBurstTimers = /* @__PURE__ */ new WeakMap();
          this._tapBurstTimeoutIds = /* @__PURE__ */ new Set();
          const mainDoc = this._getMainDoc();
          if (mainDoc) this._windowDocs.add(mainDoc);
          this._focused = mainDoc ? !mainDoc.hidden : true;
          this._uiActive = false;
          this._cosmicHost = null;
          this._cosmicCanvas = null;
          this._cssHorizonEl = null;
          this._renderer = null;
          this._ro = null;
          this._onContextLost = null;
          this._onContextRestored = null;
          this._glContextLost = false;
          this._glLostCount = 0;
          this._glDisabledForSession = false;
          this._glRestoreTimer = 0;
          this._lastBodyVisualKey = "";
          this._settingTab = new SmokedPrismSettingTab(this.app, this);
          this.addSettingTab(this._settingTab);
          this._statusEl = null;
          this._trackEl = null;
          this._fillEl = null;
          this._pctEl = null;
          if (!Platform5.isMobile) {
            this._statusEl = this.addStatusBarItem();
            this._statusEl.addClass("op-hud-progress");
            this._statusEl.setAttribute("hidden", "");
            this._trackEl = this._statusEl.createDiv({ cls: "op-hud-track" });
            this._fillEl = this._trackEl.createDiv({ cls: "op-hud-fill" });
            this._pctEl = this._statusEl.createSpan({ text: "0%" });
          }
          this._forEachDoc((doc) => {
            if (doc.body) doc.body.classList.remove("op-optics-gl");
          });
          this._applySettingsToBody();
          this._syncUiActiveState();
          this._onTouchPrismTap = (evt) => {
            if (!this.pluginSettings.enableRimLight || this.pluginSettings.reducedMotion) return;
            const raw = evt.target && evt.target.closest ? evt.target : null;
            if (!raw) return;
            const selector = this._uiActive ? RIM_SELECTORS : DASHBOARD_RIM_SELECTOR;
            const el = raw.closest(selector);
            if (!el || !el.isConnected) return;
            const rect = el.getBoundingClientRect();
            const hasPoint = Boolean(evt.clientX || evt.clientY);
            const cx = hasPoint ? evt.clientX : rect.left + rect.width / 2;
            const cy = hasPoint ? evt.clientY : rect.top + rect.height / 2;
            el.setAttribute("data-op-prism-rim", "1");
            el.style.setProperty("--op-px", `${Math.round(cx - rect.left)}px`);
            el.style.setProperty("--op-py", `${Math.round(cy - rect.top)}px`);
            el.classList.add("op-tap-burst");
            const prev = this._tapBurstTimers.get(el);
            if (prev) {
              window.clearTimeout(prev.fadeId);
              window.clearTimeout(prev.cleanId);
              this._tapBurstTimeoutIds.delete(prev.fadeId);
              this._tapBurstTimeoutIds.delete(prev.cleanId);
            }
            const fadeId = window.setTimeout(() => {
              this._tapBurstTimeoutIds.delete(fadeId);
              if (el.isConnected) el.classList.remove("op-tap-burst");
            }, 200);
            const cleanId = window.setTimeout(() => {
              this._tapBurstTimeoutIds.delete(cleanId);
              if (el.isConnected && !el.classList.contains("op-tap-burst")) {
                el.style.removeProperty("--op-px");
                el.style.removeProperty("--op-py");
                el.removeAttribute("data-op-prism-rim");
              }
            }, 660);
            this._tapBurstTimeoutIds.add(fadeId);
            this._tapBurstTimeoutIds.add(cleanId);
            this._tapBurstTimers.set(el, { fadeId, cleanId });
          };
          this._onPointerMove = (evt) => {
            const evtDoc = evt.target && evt.target.ownerDocument || activeDocument;
            if (!this._focused && evtDoc && !evtDoc.hidden) {
              this._focused = true;
              this._forEachDoc((doc) => {
                if (doc.body) doc.body.classList.remove("op-win-blur");
              });
              if (this._isWebGLActive()) this._kickCosmicLoop();
            }
            if (evt.buttons !== 0) return;
            this._lastX = evt.clientX;
            this._lastY = evt.clientY;
            const now = performance.now();
            const activeView = this._getActiveRootView();
            const viewType = activeView && typeof activeView.getViewType === "function" ? activeView.getViewType() : "";
            const isTextOrEmpty = viewType === "markdown" || viewType === "empty" || viewType === ORRERY_DASHBOARD_VIEW_TYPE;
            const glActive = this._isWebGLActive();
            if (this._uiActive && isTextOrEmpty && this.pluginSettings.interactiveHorizon && !this.pluginSettings.reducedMotion && (glActive || now - this._lastHorizonMoveAt >= 33)) {
              const rootEl = this._cosmicHost || this._getRootSplit();
              if (rootEl) {
                const r = rootEl.getBoundingClientRect();
                if (r.width > 0) {
                  this._mouseNormX = Math.max(0, Math.min(1, (evt.clientX - r.left) / r.width));
                }
              }
              if (!glActive && !this._horizonRafId) {
                this._horizonRafId = window.requestAnimationFrame(() => {
                  this._horizonRafId = 0;
                  this._lastHorizonMoveAt = performance.now();
                  const nextPct = Math.round((8 + this._mouseNormX * 84) * 10) / 10;
                  if (Math.abs(nextPct - this._lastMousePct) >= 0.5) {
                    const cssLayer = this._ensureCssHorizon();
                    if (cssLayer) {
                      cssLayer.style.setProperty("--op-mouse-x", `${nextPct}%`);
                      this._lastMousePct = nextPct;
                    }
                  }
                });
              }
            }
            if (this.pluginSettings.enableRimLight && !this._rimRafId && now - this._lastRimAt >= 33) {
              this._rimRafId = window.requestAnimationFrame(() => this._flushRim());
            }
          };
          this._onPointerLeave = () => {
            this._clearAllRims();
          };
          this._onFocusChange = () => {
            const doc = activeDocument;
            this._focused = Boolean(doc && !doc.hidden && doc.hasFocus());
            this._forEachDoc((winDoc) => {
              if (winDoc.body) winDoc.body.classList.toggle("op-win-blur", !this._focused);
            });
            if (!this._focused) {
              if (this._cosmicRafId) {
                window.cancelAnimationFrame(this._cosmicRafId);
                this._cosmicRafId = 0;
              }
              return;
            }
            if (this._uiActive && this.pluginSettings.enableWebGL && !this._glDisabledForSession) {
              if (this._renderer && this._renderer.gl && this._renderer.gl.isContextLost() && !this._glContextLost) {
                this._unmountCosmicHorizon();
                if (this._glLostCount < 2) {
                  this._mountCosmicHorizon();
                }
              } else if (!this._renderer && !this._glContextLost && this._glLostCount < 2) {
                this._mountCosmicHorizon();
              } else if (this._isWebGLActive()) {
                this._kickCosmicLoop();
              }
            }
          };
          this._onSidebarPointerDown = (evt) => {
            if (!this._uiActive || evt.button !== 0 || !this.pluginSettings.enableSidebarGlide || this.pluginSettings.reducedMotion) return;
            const target = evt.target && evt.target.closest ? evt.target.closest(".nav-file-title, .vertical-tab-nav-item, .obsidian-vertical-tabs-container .tree-item.is-tab:not(.is-slot) > .tree-item-self, .nn-file-item, .nn-nav-item, .nn-navitem") : null;
            if (!target || target.classList.contains("is-active") || target.classList.contains("nn-selected")) return;
            const container = target.closest(".nav-files-container, .vertical-tab-header, .obsidian-vertical-tabs-container, .nn-list-pane, .nn-navigation-pane");
            if (!container) return;
            const active = container.querySelector(
              ".nav-file-title.is-active, .vertical-tab-nav-item.is-active, .tree-item.is-tab:not(.is-slot) > .tree-item-self.is-active, .nn-file-item.nn-selected, .nn-nav-item.nn-selected, .nn-navitem.nn-selected"
            );
            if (!active || active === target) return;
            const fromRect = active.getBoundingClientRect();
            const toRect = target.getBoundingClientRect();
            if (fromRect.height <= 0 || toRect.height <= 0) return;
            const dy = toRect.top - fromRect.top;
            if (Math.abs(dy) < 6 || Math.abs(dy) > 460) return;
            const dx = toRect.left - fromRect.left;
            const doc = target.ownerDocument || activeDocument;
            if (!doc || !doc.body) return;
            const pill = doc.body.createDiv({ cls: "op-sidebar-glide-pill" });
            pill.setCssProps({
              left: `${fromRect.left}px`,
              top: `${fromRect.top}px`,
              width: `${fromRect.width}px`,
              height: `${fromRect.height}px`
            });
            if (typeof pill.animate === "function") {
              pill.animate(
                [
                  { transform: "translate3d(0, 0, 0)" },
                  { transform: `translate3d(${dx}px, ${dy}px, 0)` }
                ],
                {
                  duration: 220,
                  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                  fill: "forwards"
                }
              );
            }
            window.setTimeout(() => {
              if (pill.parentNode) pill.parentNode.removeChild(pill);
            }, 250);
          };
          this._onScroll = () => {
            if (!this._uiActive || !this.pluginSettings.enableProgressHud) return;
            if (!this._scrollRafId) {
              this._scrollRafId = window.requestAnimationFrame(() => {
                this._scrollRafId = 0;
                this._updateProgressHud();
              });
            }
          };
          this._bindWindowEvents(window);
          this.registerEvent(
            this.app.workspace.on("window-open", (winObj, windowEl) => {
              const doc = windowEl && windowEl.ownerDocument || winObj && winObj.doc || activeDocument;
              const win = doc && doc.defaultView || winObj && winObj.win || activeWindow;
              if (doc) this._windowDocs.add(doc);
              if (win) this._bindWindowEvents(win);
              this._applySettingsToBody();
              this._syncUiActiveState();
            })
          );
          this.registerEvent(
            this.app.workspace.on("window-close", (winObj, windowEl) => {
              const doc = windowEl && windowEl.ownerDocument || winObj && winObj.doc;
              if (doc) this._windowDocs.delete(doc);
            })
          );
          this.registerEvent(
            this.app.workspace.on("css-change", () => {
              this._syncUiActiveState();
              if (this._settingTab) this._settingTab.updateUiStatus();
            })
          );
          this.registerEvent(
            this.app.workspace.on("active-leaf-change", () => {
              if (this._uiActive) {
                this._ensureCssHorizon();
                if (this.pluginSettings.enableWebGL && !this._glDisabledForSession && !this._glContextLost) {
                  this._mountCosmicHorizon();
                }
              }
              this._syncEmptyStateClass();
              this._triggerCosmicSurge();
              this._updateProgressHud();
            })
          );
          this.registerEvent(
            this.app.workspace.on("layout-change", () => {
              if (this._uiActive) {
                this._ensureCssHorizon();
                if (this.pluginSettings.enableWebGL && !this._glDisabledForSession && !this._glContextLost) {
                  this._mountCosmicHorizon();
                }
              }
              this._syncEmptyStateClass();
              this._updateProgressHud();
            })
          );
          this.app.workspace.onLayoutReady(() => {
            const doc = this._getMainDoc();
            if (doc) this._windowDocs.add(doc);
            this._applySettingsToBody();
            this._syncUiActiveState();
            this._triggerCosmicSurge();
            if (this._settingTab) this._settingTab.updateUiStatus();
          });
          this._syncEmptyStateClass();
          this._updateProgressHud();
        }
        _getMainDoc() {
          const ws = this.app && this.app.workspace;
          return ws && ws.rootSplit && ws.rootSplit.containerEl && ws.rootSplit.containerEl.ownerDocument || (typeof activeDocument !== "undefined" ? activeDocument : null);
        }
        _getActiveRootView() {
          const ws = this.app && this.app.workspace;
          if (!ws) return null;
          const leaf = ws.rootSplit && ws.getMostRecentLeaf ? ws.getMostRecentLeaf(ws.rootSplit) : null;
          return leaf && leaf.view ? leaf.view : null;
        }
        _forEachDoc(fn) {
          const activeDoc = typeof activeDocument !== "undefined" ? activeDocument : null;
          if (activeDoc) this._windowDocs.add(activeDoc);
          for (const doc of Array.from(this._windowDocs)) {
            if (!doc || doc.defaultView && doc.defaultView.closed) {
              this._windowDocs.delete(doc);
              continue;
            }
            fn(doc);
          }
        }
        _bindWindowEvents(win) {
          if (!win || this._boundWindows.has(win)) return;
          this._boundWindows.add(win);
          const doc = win.document;
          if (!doc) return;
          this._windowDocs.add(doc);
          if (Platform5.isMobile) {
            this.registerDomEvent(doc, "pointerdown", this._onTouchPrismTap, { passive: true });
            return;
          }
          this.registerDomEvent(doc, "pointermove", this._onPointerMove, { passive: true });
          this.registerDomEvent(doc, "pointerleave", this._onPointerLeave, { passive: true });
          this.registerDomEvent(win, "blur", this._onPointerLeave, { passive: true });
          this.registerDomEvent(win, "focus", this._onFocusChange, { passive: true });
          this.registerDomEvent(win, "blur", this._onFocusChange, { passive: true });
          this.registerDomEvent(doc, "visibilitychange", this._onFocusChange, { passive: true });
          this.registerDomEvent(doc, "scroll", this._onScroll, { passive: true, capture: true });
          this.registerDomEvent(doc, "pointerdown", this._onSidebarPointerDown, { passive: true, capture: true });
          if (doc.body && typeof MutationObserver !== "undefined") {
            const obs = new MutationObserver(() => {
              if (!this._isWebGLActive()) return;
              const nextKey = this._getBodyVisualKey();
              if (nextKey === this._lastBodyVisualKey) return;
              this._lastBodyVisualKey = nextKey;
              this._resizeCosmic();
              this._drawCosmicFrame(performance.now(), true);
              this._kickCosmicLoop();
            });
            obs.observe(doc.body, { attributes: true, attributeFilter: ["class"] });
            this._bodyObservers.push(obs);
          }
        }
        async saveSettings() {
          this.pluginSettings.cosmos = normalizeCosmosOrbitSettings2(this.pluginSettings.cosmos);
          await this.saveData(this.pluginSettings);
          this._applySettingsToBody();
          if (this.pluginSettings.enableWebGL) {
            this._glDisabledForSession = false;
            this._glLostCount = 0;
            this._glContextLost = false;
          }
          this._syncUiActiveState();
          this._syncCosmosRibbon();
          this.refreshOpenCosmosViews();
          if (!this.pluginSettings.interactiveHorizon || this.pluginSettings.enableWebGL || this.pluginSettings.reducedMotion) {
            if (this._cssHorizonEl) this._cssHorizonEl.style.removeProperty("--op-mouse-x");
            this._lastMousePct = 54;
            this._mouseNormX = 0.5;
            this._smoothMouseX = 0.5;
            this._forEachDoc((doc) => {
              if (doc.body) doc.body.classList.remove("op-cosmic-surge");
            });
          }
          if (this._isWebGLActive()) {
            this._drawCosmicFrame(performance.now(), true);
            this._kickCosmicLoop();
          }
          if (!this.pluginSettings.enableRimLight) {
            this._clearAllRims();
          }
          this._syncEmptyStateClass(true);
          this._updateProgressHud();
        }
        async getStartSnapshot() {
          const now = Date.now();
          const needsScan = !this.analytics._lastScanAt || now - this.analytics._lastScanAt > 2e4;
          if (needsScan) {
            await this.analytics.scanVault(false);
          }
          const computed = this.analytics.compute({ timeRange: "all", folder: "all", dateMode: "active" });
          const records = (this.analytics._records || []).map((r) => ({
            path: r.path,
            title: r.name,
            folder: r.folder,
            words: r.words || 0,
            activeAt: r.activeAt || r.mtime || 0,
            createdAt: r.createdAt || r.ctime || 0,
            outLinks: r.outLinks || 0,
            inLinks: r.inLinks || 0
          }));
          return {
            records,
            streakDays: computed && computed.writing && computed.writing.currentStreak || 0,
            rhythm: {
              weeklyWords: computed && computed.writing && computed.writing.weeklyWords || 0,
              linkedRate: computed && computed.metrics && computed.metrics.linkedRate || 0,
              totalWords: computed && computed.metrics && computed.metrics.totalWords || 0,
              newArrivals7d: computed && computed.orbit && computed.orbit.newArrivals7d || 0,
              heatmap: computed && computed.heatmap || []
            }
          };
        }
        async getPostcardSceneData(lang) {
          const now = Date.now();
          const needsScan = !this.analytics._lastScanAt || now - this.analytics._lastScanAt > 2e4;
          if (needsScan) {
            await this.analytics.scanVault(false);
          }
          const computed = this.analytics.compute({ timeRange: "all", folder: "all", dateMode: "active" });
          const graph = readObsidianVaultGraph2(this.app);
          const dataset = buildCosmosDatasetFromNoteGraph2(graph, now, lang, this.pluginSettings.cosmos);
          const vaultName = this.app.vault && typeof this.app.vault.getName === "function" ? this.app.vault.getName() : "Vault";
          const d = new Date(now);
          const dateLabel = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
          const stats = {
            vaultName,
            totalNotes: computed.metrics.totalNotes,
            totalWords: computed.metrics.totalWords,
            linkedRate: computed.metrics.linkedRate,
            currentStreak: computed.writing.currentStreak,
            dateLabel,
            heatmap: computed.heatmap
          };
          return buildPostcardSceneFromCosmos2(dataset, stats, lang);
        }
        openPostcardModal(source) {
          const initialContent = Platform5.isMobile ? "hybrid" : source === "astrolabe" ? "astrolabe" : "hybrid";
          new OrreryPostcardModal2(this.app, this, initialContent).open();
        }
        _syncCosmosRibbon() {
          const shouldShow = !Platform5.isMobile && Boolean(this.pluginSettings && this.pluginSettings.cosmos && this.pluginSettings.cosmos.showCosmosRibbon);
          if (shouldShow) {
            if (!this._cosmosRibbonEl || !this._cosmosRibbonEl.isConnected) {
              this._cosmosRibbonEl = this.addRibbonIcon("orbit", "Open knowledge Astrolabe", () => {
                void this.activateCosmos();
              });
            }
          } else if (this._cosmosRibbonEl) {
            this._cosmosRibbonEl.remove();
            this._cosmosRibbonEl = null;
          }
        }
        refreshOpenCosmosViews() {
          const leaves = this.app.workspace.getLeavesOfType(ORRERY_COSMOS_VIEW_TYPE2) || [];
          for (const leaf of leaves) {
            if (leaf.view && typeof leaf.view.refreshFromSettings === "function") {
              leaf.view.refreshFromSettings();
            }
          }
        }
        async activateCosmos(sourceMode) {
          const existing = this.app.workspace.getLeavesOfType(ORRERY_COSMOS_VIEW_TYPE2);
          let leaf = existing && existing.length > 0 ? existing[0] : null;
          if (!leaf) {
            leaf = this.app.workspace.getLeaf(Platform5.isMobile ? true : "tab");
            await leaf.setViewState({ type: ORRERY_COSMOS_VIEW_TYPE2, active: true });
          }
          await this.app.workspace.revealLeaf(leaf);
          if (sourceMode && leaf.view && typeof leaf.view.setSourceMode === "function") {
            leaf.view.setSourceMode(sourceMode);
          }
        }
        openCosmosSettings() {
          this._focusCosmosSettings = true;
          const setting = this.app && this.app.setting;
          if (setting && typeof setting.open === "function") {
            setting.open();
            if (typeof setting.openTabById === "function" && this.manifest && this.manifest.id) {
              setting.openTabById(this.manifest.id);
            }
          }
        }
        refreshOpenDashboards() {
          const leaves = this.app.workspace.getLeavesOfType(ORRERY_DASHBOARD_VIEW_TYPE) || [];
          for (const leaf of leaves) {
            if (leaf.view && typeof leaf.view.render === "function" && leaf.view._mounted) {
              leaf.view.render();
            }
          }
        }
        async activateDashboard(tab) {
          const existing = this.app.workspace.getLeavesOfType(ORRERY_DASHBOARD_VIEW_TYPE);
          let leaf = existing && existing.length > 0 ? existing[0] : null;
          if (!leaf) {
            leaf = this.app.workspace.getLeaf(Platform5.isMobile);
            await leaf.setViewState({ type: ORRERY_DASHBOARD_VIEW_TYPE, active: true });
          }
          await this.app.workspace.revealLeaf(leaf);
          if (tab && leaf.view && typeof leaf.view.setTab === "function") {
            leaf.view.setTab(tab);
          }
        }
        _getObsidianThemeName() {
          const customCss = this.app && this.app.customCss;
          if (customCss && typeof customCss.theme === "string") {
            return customCss.theme.trim();
          }
          if (this.app && this.app.vault && typeof this.app.vault.getConfig === "function") {
            const cfgTheme = this.app.vault.getConfig("cssTheme");
            if (typeof cfgTheme === "string") return cfgTheme.trim();
          }
          return "";
        }
        _shouldEnableOpticalUI() {
          const mode = this.pluginSettings && this.pluginSettings.uiMode || "auto";
          if (mode === "dashboard-only") return false;
          if (mode === "always") return true;
          const theme = this._getObsidianThemeName();
          return !theme || /orrery/i.test(theme);
        }
        _removeCssHorizon() {
          if (this._horizonRafId) {
            window.cancelAnimationFrame(this._horizonRafId);
            this._horizonRafId = 0;
          }
          if (this._cssHorizonEl && this._cssHorizonEl.parentNode) {
            this._cssHorizonEl.parentNode.removeChild(this._cssHorizonEl);
          }
          this._cssHorizonEl = null;
          this._lastMousePct = 54;
          this._mouseNormX = 0.5;
          this._smoothMouseX = 0.5;
        }
        _syncUiActiveState() {
          const nextActive = this._shouldEnableOpticalUI();
          this._uiActive = nextActive;
          this._forEachDoc((doc) => {
            if (doc.body) doc.body.classList.toggle("op-ui-active", nextActive);
          });
          if (!nextActive) {
            this._unmountCosmicHorizon();
            this._removeCssHorizon();
            this._forEachDoc((doc) => {
              if (doc.body) doc.body.classList.remove("op-cosmic-surge", "op-empty-active");
            });
            if (this._surgeTimer) {
              window.clearTimeout(this._surgeTimer);
              this._surgeTimer = 0;
            }
            for (const el of Array.from(this._activeTargets)) {
              if (!el.isConnected || !el.matches(DASHBOARD_RIM_SELECTOR)) {
                if (el.isConnected) {
                  el.style.removeProperty("--op-px");
                  el.style.removeProperty("--op-py");
                }
                this._activeTargets.delete(el);
              }
            }
            this._forEachDoc((doc) => {
              for (const el of doc.querySelectorAll('[data-op-prism-rim="1"]')) {
                if (!el.matches(DASHBOARD_RIM_SELECTOR)) {
                  el.removeAttribute("data-op-prism-rim");
                  el.style.removeProperty("--op-px");
                  el.style.removeProperty("--op-py");
                }
              }
            });
            this._updateProgressHud();
            return;
          }
          this._ensureCssHorizon();
          if (this.pluginSettings.enableWebGL && !this._glDisabledForSession && !this._glContextLost) {
            this._mountCosmicHorizon();
          } else {
            this._unmountCosmicHorizon();
          }
          this._syncEmptyStateClass();
          this._updateProgressHud();
        }
        _getRootSplit() {
          return this.app.workspace && this.app.workspace.rootSplit && this.app.workspace.rootSplit.containerEl || activeDocument.querySelector(".workspace-split.mod-root");
        }
        _isWebGLActive() {
          return Boolean(
            this._uiActive && this.pluginSettings.enableWebGL && !this._glDisabledForSession && !this._glContextLost && this._renderer && this._renderer.available
          );
        }
        _ensureCssHorizon() {
          if (!this._uiActive) return null;
          const rootSplit = this._getRootSplit();
          if (!rootSplit) return null;
          if (this._cssHorizonEl && this._cssHorizonEl.parentElement === rootSplit) {
            return this._cssHorizonEl;
          }
          if (this._cssHorizonEl && this._cssHorizonEl.isConnected) {
            rootSplit.insertBefore(this._cssHorizonEl, rootSplit.firstChild);
            return this._cssHorizonEl;
          }
          const existing = rootSplit.querySelector(":scope > .op-horizon-css");
          if (existing) {
            this._cssHorizonEl = existing;
            return existing;
          }
          const el = rootSplit.createDiv({
            cls: "op-horizon-css",
            attr: { "aria-hidden": "true" }
          });
          rootSplit.insertBefore(el, rootSplit.firstChild);
          this._cssHorizonEl = el;
          return el;
        }
        _getBodyVisualKey() {
          const doc = this._getMainDoc();
          const cl = doc && doc.body ? doc.body.classList : activeDocument.body.classList;
          return [
            cl.contains("theme-light") ? "L" : "D",
            cl.contains("op-palette-warm") ? "W" : "O",
            cl.contains("op-accent-mono") ? "5" : cl.contains("op-accent-amber") ? "4" : cl.contains("op-accent-iris") ? "3" : cl.contains("op-accent-cobalt") ? "2" : "0",
            cl.contains("op-horizon-off") ? "0" : cl.contains("op-horizon-subtle") ? "1" : cl.contains("op-horizon-cosmic") ? "3" : "2",
            cl.contains("op-ambient-off") ? "0" : "1",
            cl.contains("op-motion-reduced") ? "R" : "N",
            cl.contains("op-empty-active") ? "E" : "F"
          ].join("");
        }
        _applySettingsToBody() {
          this._forEachDoc((doc) => {
            if (!doc.body) return;
            const cl = doc.body.classList;
            cl.remove(
              "op-palette-obsidian",
              "op-palette-warm",
              "op-accent-follow",
              "op-accent-cobalt",
              "op-accent-iris",
              "op-accent-amber",
              "op-accent-mono",
              "op-corners-sharp",
              "op-corners-balanced",
              "op-corners-soft",
              "op-bold-prism",
              "op-bold-accent",
              "op-bold-cobalt",
              "op-bold-iris",
              "op-bold-amber",
              "op-bold-coral",
              "op-bold-emerald",
              "op-bold-custom",
              "op-italic-prism",
              "op-italic-accent",
              "op-italic-cobalt",
              "op-italic-iris",
              "op-italic-amber",
              "op-italic-coral",
              "op-italic-emerald",
              "op-italic-custom",
              "op-horizon-balanced",
              "op-horizon-subtle",
              "op-horizon-cosmic",
              "op-horizon-off",
              "op-ambient-full",
              "op-ambient-med",
              "op-ambient-low",
              "op-ambient-off",
              "op-motion-reduced",
              "op-rim-off"
            );
            cl.add(`op-palette-${this.pluginSettings.palette}`);
            cl.add(`op-accent-${this.pluginSettings.accent}`);
            cl.add(`op-corners-${this.pluginSettings.corners}`);
            const rawBoldMode = this.pluginSettings.boldColorMode || "inherit";
            const boldMode = rawBoldMode === "default" ? "inherit" : rawBoldMode;
            if (boldMode !== "inherit") {
              cl.add(`op-bold-${boldMode}`);
            }
            if (boldMode === "custom" && this.pluginSettings.boldColorCustom) {
              doc.body.style.setProperty("--op-custom-bold", this.pluginSettings.boldColorCustom);
            } else {
              doc.body.style.removeProperty("--op-custom-bold");
            }
            const rawItalicMode = this.pluginSettings.italicColorMode || "inherit";
            const italicMode = rawItalicMode === "default" ? "inherit" : rawItalicMode;
            if (italicMode !== "inherit") {
              cl.add(`op-italic-${italicMode}`);
            }
            if (italicMode === "custom" && this.pluginSettings.italicColorCustom) {
              doc.body.style.setProperty("--op-custom-italic", this.pluginSettings.italicColorCustom);
            } else {
              doc.body.style.removeProperty("--op-custom-italic");
            }
            cl.add(`op-horizon-${this.pluginSettings.horizon}`);
            cl.add(`op-ambient-${this.pluginSettings.ambient}`);
            if (this.pluginSettings.reducedMotion) {
              cl.add("op-motion-reduced");
            }
            if (!this.pluginSettings.enableRimLight) {
              cl.add("op-rim-off");
            }
          });
        }
        _mountCosmicHorizon() {
          if (Platform5.isMobile || !this._uiActive || !this.pluginSettings.enableWebGL || this._glDisabledForSession || this._glContextLost) return;
          const rootSplit = this._getRootSplit();
          if (!rootSplit) return;
          if (this._cosmicHost && this._cosmicHost.parentElement === rootSplit && this._renderer && this._renderer.available) {
            return;
          }
          if (this._cosmicHost && this._cosmicHost.isConnected) {
            if (this._renderer && this._renderer.available) {
              rootSplit.insertBefore(this._cosmicHost, rootSplit.firstChild);
              this._resizeCosmic();
              this._drawCosmicFrame(performance.now(), true);
              this._kickCosmicLoop();
              return;
            }
            this._unmountCosmicHorizon();
          }
          const host = rootSplit.createDiv({
            cls: "op-cosmic-host",
            attr: { "aria-hidden": "true" }
          });
          const canvas = host.createEl("canvas", {
            cls: "op-cosmic-canvas",
            attr: { "aria-hidden": "true" }
          });
          rootSplit.insertBefore(host, rootSplit.firstChild);
          const renderer = new CosmicHorizonRenderer(canvas);
          if (!renderer.available) {
            host.remove();
            this._forEachDoc((doc) => {
              if (doc.body) doc.body.classList.remove("op-optics-gl");
            });
            this._ensureCssHorizon();
            return;
          }
          this._onContextLost = (evt) => {
            evt.preventDefault();
            if (this._cosmicRafId) {
              window.cancelAnimationFrame(this._cosmicRafId);
              this._cosmicRafId = 0;
            }
            this._glContextLost = true;
            this._glLostCount += 1;
            host.classList.add("op-is-hidden");
            this._forEachDoc((doc) => {
              if (doc.body) doc.body.classList.remove("op-optics-gl");
            });
            this._ensureCssHorizon();
            if (this._glRestoreTimer) {
              window.clearTimeout(this._glRestoreTimer);
              this._glRestoreTimer = 0;
            }
            if (this._glLostCount >= 2) {
              this._glDisabledForSession = true;
              console.warn("[Smoked Prism] WebGL2 context lost repeatedly; falling back to CSS cosmic horizon for this session.");
              this._unmountCosmicHorizon();
              return;
            }
            console.warn("[Smoked Prism] WebGL2 context lost (e.g. GPU switch or sleep/wake); temporarily using CSS cosmic horizon.");
            this._glRestoreTimer = window.setTimeout(() => {
              this._glRestoreTimer = 0;
              if (this._glContextLost) {
                console.warn("[Smoked Prism] WebGL2 context did not restore in time; unmounting to stay on CSS cosmic horizon.");
                this._unmountCosmicHorizon();
              }
            }, 4e3);
          };
          this._onContextRestored = () => {
            if (this._glRestoreTimer) {
              window.clearTimeout(this._glRestoreTimer);
              this._glRestoreTimer = 0;
            }
            if (!this.pluginSettings.enableWebGL || this._glDisabledForSession || this._renderer !== renderer) {
              this._unmountCosmicHorizon();
              return;
            }
            renderer.restore();
            if (!renderer.available) {
              this._glDisabledForSession = true;
              this._unmountCosmicHorizon();
              return;
            }
            this._glContextLost = false;
            host.classList.remove("op-is-hidden");
            this._forEachDoc((doc) => {
              if (doc.body) doc.body.classList.add("op-optics-gl");
            });
            this._lastBodyVisualKey = this._getBodyVisualKey();
            this._resizeCosmic();
            this._drawCosmicFrame(performance.now(), true);
            const restoredProfile = this._readCosmicProfile();
            if (restoredProfile.presence > 0.01 && renderer.width > 4 && renderer.height > 4 && !renderer.hasVisibleOutput()) {
              console.warn("[Smoked Prism] Restored WebGL2 context rendered blank; falling back to CSS cosmic horizon for this session.");
              this._glDisabledForSession = true;
              this._unmountCosmicHorizon();
              return;
            }
            this._kickCosmicLoop();
          };
          canvas.addEventListener("webglcontextlost", this._onContextLost, false);
          canvas.addEventListener("webglcontextrestored", this._onContextRestored, false);
          this._cosmicHost = host;
          this._cosmicCanvas = canvas;
          this._renderer = renderer;
          this._glContextLost = false;
          this._forEachDoc((doc) => {
            if (doc.body) doc.body.classList.add("op-optics-gl");
          });
          this._lastBodyVisualKey = this._getBodyVisualKey();
          this._ro = new ResizeObserver(() => {
            this._resizeCosmic();
            this._drawCosmicFrame(performance.now(), true);
          });
          this._ro.observe(host);
          this._resizeCosmic();
          this._drawCosmicFrame(performance.now(), true);
          const profile = this._readCosmicProfile();
          if (profile.presence > 0.01 && renderer.width > 4 && renderer.height > 4 && !renderer.hasVisibleOutput()) {
            console.warn("[Smoked Prism] WebGL2 rendered blank output; falling back to CSS cosmic horizon.");
            this._unmountCosmicHorizon();
            return;
          }
          this._kickCosmicLoop();
        }
        _unmountCosmicHorizon() {
          if (this._glRestoreTimer) {
            window.clearTimeout(this._glRestoreTimer);
            this._glRestoreTimer = 0;
          }
          this._glContextLost = false;
          if (this._cosmicRafId) {
            window.cancelAnimationFrame(this._cosmicRafId);
            this._cosmicRafId = 0;
          }
          if (this._ro) {
            this._ro.disconnect();
            this._ro = null;
          }
          if (this._cosmicCanvas) {
            if (this._onContextLost) {
              this._cosmicCanvas.removeEventListener("webglcontextlost", this._onContextLost, false);
              this._onContextLost = null;
            }
            if (this._onContextRestored) {
              this._cosmicCanvas.removeEventListener("webglcontextrestored", this._onContextRestored, false);
              this._onContextRestored = null;
            }
          }
          if (this._renderer) {
            this._renderer.dispose();
            this._renderer = null;
          }
          if (this._cosmicHost && this._cosmicHost.parentNode) {
            this._cosmicHost.parentNode.removeChild(this._cosmicHost);
          }
          this._cosmicHost = null;
          this._cosmicCanvas = null;
          this._forEachDoc((doc) => {
            if (doc.body) doc.body.classList.remove("op-optics-gl");
          });
        }
        _resizeCosmic() {
          if (!this._cosmicHost || !this._renderer) return;
          const rect = this._cosmicHost.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            this._renderer.resize(rect.width, rect.height);
          }
        }
        _triggerCosmicSurge() {
          if (!this._uiActive) return;
          if (this._isWebGLActive()) {
            this._surgeAt = performance.now();
            this._kickCosmicLoop();
            return;
          }
          if (this.pluginSettings.reducedMotion || !Platform5.isMobile && !this.pluginSettings.interactiveHorizon) return;
          this._forEachDoc((doc) => {
            if (doc.body) doc.body.classList.add("op-cosmic-surge");
          });
          if (this._surgeTimer) window.clearTimeout(this._surgeTimer);
          this._surgeTimer = window.setTimeout(() => {
            this._surgeTimer = 0;
            this._forEachDoc((doc) => {
              if (doc.body) doc.body.classList.remove("op-cosmic-surge");
            });
          }, 850);
        }
        _syncEmptyStateClass(forceRefresh = false) {
          const activeView = this._getActiveRootView();
          const isEmpty = Boolean(activeView && activeView.getViewType() === "empty");
          this._forEachDoc((doc) => {
            if (doc.body) doc.body.classList.toggle("op-empty-active", Boolean(this._uiActive && isEmpty));
          });
          const mode = normalizeEmptyTabMode2(
            this.pluginSettings.emptyTabMode,
            this.pluginSettings.showDashboardEmptyAction
          );
          const leaves = this.app.workspace.getLeavesOfType("empty") || [];
          for (const leaf of leaves) {
            const container = leaf.view && leaf.view.contentEl;
            if (!container) continue;
            const list = container.querySelector(".empty-state-action-list");
            const existingBtn = list ? list.querySelector(".op-empty-dash-btn") : null;
            if (mode === "start-page") {
              if (existingBtn) existingBtn.remove();
              mountStartSurface2(container, this.app, this, forceRefresh);
              continue;
            }
            unmountStartSurface2(container);
            if (!list) continue;
            if (mode !== "quick-button") {
              if (existingBtn) existingBtn.remove();
              continue;
            }
            if (!existingBtn) {
              const btn = list.createDiv({
                cls: "empty-state-action op-empty-dash-btn",
                text: "Orrery dashboard"
              });
              btn.addEventListener("click", () => {
                void this.activateDashboard();
              });
            }
          }
        }
        _readSpectrumCode() {
          const doc = this._getMainDoc();
          const cl = doc && doc.body ? doc.body.classList : activeDocument.body.classList;
          if (cl.contains("op-accent-mono")) return 5;
          if (cl.contains("op-accent-amber")) return 4;
          if (cl.contains("op-accent-iris")) return 3;
          if (cl.contains("op-accent-cobalt")) return 2;
          if (cl.contains("op-palette-warm")) return 1;
          return 0;
        }
        _readCosmicProfile() {
          const doc = this._getMainDoc();
          const cl = doc && doc.body ? doc.body.classList : activeDocument.body.classList;
          const dark = !cl.contains("theme-light");
          const reduced = cl.contains("op-motion-reduced");
          const activeView = this._getActiveRootView();
          const isEmpty = Boolean(activeView && activeView.getViewType() === "empty");
          let presence = dark ? isEmpty ? 0.58 : 0.42 : isEmpty ? 0.62 : 0.46;
          let reach = isEmpty ? 0.72 : 0.62;
          let intensity = dark ? isEmpty ? 0.68 : 0.58 : isEmpty ? 0.64 : 0.54;
          let prism = dark ? isEmpty ? 0.44 : 0.32 : isEmpty ? 0.46 : 0.34;
          if (cl.contains("op-horizon-off") || cl.contains("op-ambient-off")) {
            presence = 0;
            intensity = 0;
          } else if (cl.contains("op-horizon-subtle")) {
            presence *= 0.54;
            reach *= 0.86;
            intensity *= 0.86;
            prism *= 0.78;
          } else if (cl.contains("op-horizon-cosmic")) {
            presence = Math.min(dark ? 0.78 : 0.82, presence * 1.55);
            reach = Math.min(0.84, reach * 1.24);
            intensity = Math.min(0.92, intensity * 1.24);
            prism = Math.min(0.76, prism * 1.55);
          }
          return { dark, reduced, presence, reach, intensity, prism, spectrum: this._readSpectrumCode() };
        }
        _drawCosmicFrame(now, force = false) {
          if (!this._renderer || !this._renderer.available) return;
          if (this._renderer.width <= 0 || this._renderer.height <= 0) {
            this._resizeCosmic();
          }
          if (!force && now - this._lastCosmicDrawAt < FRAME_INTERVAL_ACTIVE_MS) return;
          this._lastCosmicDrawAt = now;
          const p = this._readCosmicProfile();
          if (p.presence <= 1e-3) {
            this._renderer.clear();
            return;
          }
          let surge = 0;
          if (this._surgeAt > 0 && !p.reduced) {
            const elapsed = now - this._surgeAt;
            if (elapsed >= 0 && elapsed < SURGE_DURATION_MS) {
              surge = elapsed / SURGE_DURATION_MS;
            } else {
              this._surgeAt = 0;
            }
          }
          const elapsedSec = p.reduced ? 4.2 : (now - this._startAt) * 1e-3;
          const breathe = p.reduced ? 0 : 0.04 * Math.sin(elapsedSec * 1.15);
          const surgeBoost = surge > 0 ? (p.dark ? 0.1 : 0.12) * Math.sin(surge * Math.PI) : 0;
          const targetMouseX = this.pluginSettings.interactiveHorizon && !p.reduced ? this._mouseNormX : 0.5;
          this._smoothMouseX = force ? targetMouseX : this._smoothMouseX + (targetMouseX - this._smoothMouseX) * 0.16;
          this._renderer.draw({
            time: elapsedSec,
            dark: p.dark,
            reach: p.reach,
            intensity: Math.max(0.05, Math.min(1, p.intensity + breathe)),
            presence: Math.min(1, p.presence + surgeBoost),
            prism: p.prism,
            surge,
            spectrum: p.spectrum,
            mouseX: this._smoothMouseX
          });
        }
        _kickCosmicLoop() {
          if (this._cosmicRafId || !this._renderer || !this._renderer.available) return;
          const tick = (now) => {
            this._cosmicRafId = 0;
            if (!this._renderer || !this._renderer.available) return;
            const doc = this._getMainDoc();
            const cl = doc && doc.body ? doc.body.classList : activeDocument.body.classList;
            const reduced = cl.contains("op-motion-reduced");
            const hiddenOrOff = doc && doc.hidden || cl.contains("op-horizon-off") || cl.contains("op-ambient-off");
            if (reduced || !this._focused) {
              this._drawCosmicFrame(now, true);
              return;
            }
            if (!hiddenOrOff) {
              this._drawCosmicFrame(now, false);
              this._cosmicRafId = window.requestAnimationFrame(tick);
            }
          };
          this._cosmicRafId = window.requestAnimationFrame(tick);
        }
        _flushRim() {
          this._rimRafId = 0;
          if (Platform5.isMobile || !this.pluginSettings.enableRimLight) return;
          this._lastRimAt = performance.now();
          const x = this._lastX;
          const y = this._lastY;
          const nextActive = /* @__PURE__ */ new Set();
          const selector = this._uiActive ? RIM_SELECTORS : DASHBOARD_RIM_SELECTOR;
          const candidates = activeDocument.querySelectorAll(selector);
          for (let i = 0; i < candidates.length; i++) {
            const el = candidates[i];
            if (!el.isConnected) continue;
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            const nearX = x >= rect.left - PROXIMITY_PAD && x <= rect.right + PROXIMITY_PAD;
            const nearY = y >= rect.top - PROXIMITY_PAD && y <= rect.bottom + PROXIMITY_PAD;
            if (!nearX || !nearY) continue;
            if (el.getAttribute("data-op-prism-rim") !== "1") {
              el.setAttribute("data-op-prism-rim", "1");
            }
            el.style.setProperty("--op-px", `${Math.round(x - rect.left)}px`);
            el.style.setProperty("--op-py", `${Math.round(y - rect.top)}px`);
            nextActive.add(el);
          }
          for (const prev of this._activeTargets) {
            if (!nextActive.has(prev)) {
              prev.style.removeProperty("--op-px");
              prev.style.removeProperty("--op-py");
            }
          }
          this._activeTargets = nextActive;
        }
        _clearAllRims() {
          if (this._rimRafId) {
            window.cancelAnimationFrame(this._rimRafId);
            this._rimRafId = 0;
          }
          for (const el of this._activeTargets) {
            if (el.isConnected) {
              el.style.removeProperty("--op-px");
              el.style.removeProperty("--op-py");
            }
          }
          this._activeTargets.clear();
        }
        _updateProgressHud() {
          if (Platform5.isMobile || !this._statusEl) return;
          if (!this._uiActive || !this.pluginSettings.enableProgressHud) {
            this._statusEl.setAttribute("hidden", "");
            return;
          }
          const view = this._getActiveRootView();
          if (!view || view.getViewType() !== "markdown") {
            this._statusEl.setAttribute("hidden", "");
            return;
          }
          const container = view.contentEl;
          if (!container) {
            this._statusEl.setAttribute("hidden", "");
            return;
          }
          const scroller = container.querySelector(".markdown-source-view.mod-cm6 .cm-scroller") || container.querySelector(".markdown-preview-view");
          if (!scroller) {
            this._statusEl.setAttribute("hidden", "");
            return;
          }
          const maxScroll = scroller.scrollHeight - scroller.clientHeight;
          if (maxScroll <= 40) {
            this._statusEl.setAttribute("hidden", "");
            return;
          }
          const pct = Math.max(0, Math.min(100, Math.round(scroller.scrollTop / maxScroll * 100)));
          this._statusEl.removeAttribute("hidden");
          this._fillEl.setCssProps({ width: `${pct}%` });
          this._pctEl.setText(`${pct}%`);
        }
        onunload() {
          for (const obs of this._bodyObservers) {
            obs.disconnect();
          }
          this._bodyObservers = [];
          if (this._surgeTimer) {
            window.clearTimeout(this._surgeTimer);
            this._surgeTimer = 0;
          }
          if (this._glRestoreTimer) {
            window.clearTimeout(this._glRestoreTimer);
            this._glRestoreTimer = 0;
          }
          for (const id of this._tapBurstTimeoutIds) {
            window.clearTimeout(id);
          }
          this._tapBurstTimeoutIds.clear();
          if (this._horizonRafId) window.cancelAnimationFrame(this._horizonRafId);
          if (this._rimRafId) window.cancelAnimationFrame(this._rimRafId);
          if (this._scrollRafId) window.cancelAnimationFrame(this._scrollRafId);
          this._unmountCosmicHorizon();
          if (this._cssHorizonEl && this._cssHorizonEl.parentNode) {
            this._cssHorizonEl.parentNode.removeChild(this._cssHorizonEl);
          }
          this._cssHorizonEl = null;
          const split = this._getRootSplit();
          if (split) split.style.removeProperty("--op-mouse-x");
          this._forEachDoc((doc) => {
            for (const el of doc.querySelectorAll('[data-op-prism-rim="1"]')) {
              el.classList.remove("op-tap-burst");
              el.removeAttribute("data-op-prism-rim");
              el.style.removeProperty("--op-px");
              el.style.removeProperty("--op-py");
            }
            for (const el of doc.querySelectorAll(".op-horizon-css, .op-sidebar-glide-pill, .op-empty-dash-btn, .op-dash-tooltip, .op-start-surface")) {
              el.remove();
            }
            for (const el of doc.querySelectorAll(".op-has-start-surface")) {
              el.classList.remove("op-has-start-surface");
            }
            if (doc.body) {
              doc.body.classList.remove(...MANAGED_BODY_CLASSES);
              doc.body.style.removeProperty("--op-custom-bold");
              doc.body.style.removeProperty("--op-custom-italic");
            }
          });
          this._cosmosRibbonEl = null;
          this._windowDocs.clear();
        }
      }
      SmokedPrismPlugin.VaultAnalyticsEngine = VaultAnalyticsEngine;
      SmokedPrismPlugin.OrrerySvgCharts = OrrerySvgCharts;
      SmokedPrismPlugin.OrreryDashboardView = OrreryDashboardView;
      SmokedPrismPlugin.OrreryCosmosView = OrreryCosmosView2;
      return SmokedPrismPlugin;
    })();
  }
});

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => main_default
});
module.exports = __toCommonJS(main_exports);
var import_prism_core = __toESM(require_prism_core());
var main_default = import_prism_core.default;
