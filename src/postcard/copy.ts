import type {
  PostcardContentMode,
  PostcardLanguage,
  PostcardPrivacy,
  PostcardRatio,
  PostcardStyle,
  PostcardThemeId
} from './postcard-model';

export interface PostcardCopy {
  modalTitle: string;
  closeLabel: string;
  previewLoading: string;
  previewEmptyHint: string;
  metaCaption: (width: number, height: number, styleLabel: string, privacyLabel: string) => string;
  sectionStyle: string;
  sectionStyleHint: string;
  sectionContent: string;
  sectionContentHint: string;
  sectionRatio: string;
  sectionRatioHint: string;
  sectionTheme: string;
  sectionThemeHint: string;
  sectionPrivacy: string;
  sectionPrivacyHint: string;
  sectionCaption: string;
  sectionCaptionHint: string;
  captionPlaceholder: string;
  watermarkLabel: string;
  actionSavePng: string;
  actionCopyImage: string;
  noticeSavedDownload: (filename: string) => string;
  noticeSavedVault: (path: string) => string;
  noticeSaveFailed: string;
  noticeCopied: string;
  noticeCopyFallback: string;
  styles: Record<PostcardStyle, string>;
  contents: Record<PostcardContentMode, string>;
  ratios: Record<PostcardRatio, string>;
  themes: Record<PostcardThemeId, string>;
  privacy: Record<PostcardPrivacy, { label: string; desc: string }>;
}

export const POSTCARD_COPY: Record<PostcardLanguage, PostcardCopy> = {
  zh: {
    modalTitle: 'Orrery 脱敏星盘明信片',
    closeLabel: '关闭明信片工坊',
    previewLoading: '正在本地测绘星盘数据...',
    previewEmptyHint: '当前库暂无笔记，仍可导出纯净轨道留白明信片。',
    metaCaption: (width, height, styleLabel, privacyLabel) =>
      `${width} × ${height} PNG · ${styleLabel} · 隐私档位：${privacyLabel}`,
    sectionStyle: '版式模板',
    sectionStyleHint: '3 款精修',
    sectionContent: '画面内容',
    sectionContentHint: '实时重绘',
    sectionRatio: '构图比例',
    sectionRatioHint: '适配平台',
    sectionTheme: '光影纸感',
    sectionThemeHint: '深浅双校',
    sectionPrivacy: '隐私脱敏档位',
    sectionPrivacyHint: '防掉马核心',
    sectionCaption: '明信片题记',
    sectionCaptionHint: '可选留白',
    captionPlaceholder: '写一句给自己的题记...',
    watermarkLabel: '显示极淡 Orrery 铭牌',
    actionSavePng: '保存高清 PNG',
    actionCopyImage: '复制图片到剪贴板',
    noticeSavedDownload: (filename) => `已导出明信片：${filename}`,
    noticeSavedVault: (path) => `已保存明信片至仓库：${path}`,
    noticeSaveFailed: '导出 PNG 失败，请重试。',
    noticeCopied: '已复制 PNG 到剪贴板。',
    noticeCopyFallback: '当前环境不支持直接复制图片，请点击「保存高清 PNG」。',
    styles: {
      observatory: '深空天文台',
      ticket: '棱镜收藏卡',
      gallery: '画廊装裱'
    },
    contents: {
      astrolabe: '知识星盘',
      hybrid: '星盘+热力',
      heatmap: '年度热力',
      receipt: '体检处方单'
    },
    ratios: {
      '16:9': '16:9 横版',
      '3:4': '3:4 竖卡',
      '1:1': '1:1 方卡'
    },
    themes: {
      obsidian: '黑曜石',
      warm: '暖炭琥珀',
      daylight: '日光水晶',
      alabaster: '暖雪花石'
    },
    privacy: {
      pure: {
        label: '完全隐私（纯星海）',
        desc: '隐藏库名、目录与全部笔记标题，只留星轨与总数'
      },
      structure: {
        label: '结构脱敏（仅显大类）',
        desc: '仅标出项目、领域、资料等通用环名，不露具体名称'
      },
      full: {
        label: '原貌展示（含目录名）',
        desc: '展示库名与核心星域目录名，适合公开教程或演示库'
      }
    }
  },
  en: {
    modalTitle: 'Orrery Astrolabe postcard studio',
    closeLabel: 'Close postcard studio',
    previewLoading: 'Mapping local vault star chart...',
    previewEmptyHint: 'No notes yet. You can still export a quiet orbital postcard.',
    metaCaption: (width, height, styleLabel, privacyLabel) =>
      `${width} × ${height} PNG · ${styleLabel} · ${privacyLabel}`,
    sectionStyle: 'Template style',
    sectionStyleHint: '3 styles',
    sectionContent: 'Artwork',
    sectionContentHint: 'Live preview',
    sectionRatio: 'Aspect ratio',
    sectionRatioHint: 'Share ready',
    sectionTheme: 'Theme finish',
    sectionThemeHint: '4 calibrated',
    sectionPrivacy: 'Privacy mode',
    sectionPrivacyHint: 'Zero leaks',
    sectionCaption: 'Caption',
    sectionCaptionHint: 'Optional',
    captionPlaceholder: 'Add a quiet note to yourself...',
    watermarkLabel: 'Show subtle Orrery mark',
    actionSavePng: 'Save PNG',
    actionCopyImage: 'Copy image',
    noticeSavedDownload: (filename) => `Exported postcard: ${filename}`,
    noticeSavedVault: (path) => `Saved postcard to vault: ${path}`,
    noticeSaveFailed: 'Could not export PNG. Please try again.',
    noticeCopied: 'Copied PNG image to clipboard.',
    noticeCopyFallback: 'Image clipboard copy is unavailable here. Use Save PNG instead.',
    styles: {
      observatory: 'Observatory',
      ticket: 'Prism ticket',
      gallery: 'Gallery frame'
    },
    contents: {
      astrolabe: 'Astrolabe',
      hybrid: 'Hybrid',
      heatmap: 'Heatmap',
      receipt: 'Health receipt'
    },
    ratios: {
      '16:9': '16:9 wide',
      '3:4': '3:4 portrait',
      '1:1': '1:1 square'
    },
    themes: {
      obsidian: 'Obsidian',
      warm: 'Warm amber',
      daylight: 'Daylight',
      alabaster: 'Alabaster'
    },
    privacy: {
      pure: {
        label: 'Pure galaxy',
        desc: 'Hides vault name, folders, and note titles. Shows only orbits and totals.'
      },
      structure: {
        label: 'Structure only',
        desc: 'Shows generic PARA ring labels and lettered areas without private names.'
      },
      full: {
        label: 'Full vault',
        desc: 'Shows vault name and top area names. Best for public demos.'
      }
    }
  }
};
