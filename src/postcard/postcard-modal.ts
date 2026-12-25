import { Modal, Notice, Platform, getLanguage, normalizePath, type App } from 'obsidian';
import type { CosmosOrbitSettings } from '../cosmos/types';
import { POSTCARD_COPY, type PostcardCopy } from './copy';
import {
  buildPostcardFilename,
  getPostcardDimensions,
  resolvePostcardTheme,
  type PostcardContentMode,
  type PostcardLanguage,
  type PostcardPrivacy,
  type PostcardRatio,
  type PostcardRenderOptions,
  type PostcardSceneData,
  type PostcardStyle,
  type PostcardThemeId
} from './postcard-model';
import { renderPostcardCanvas } from './postcard-renderer';

export interface PostcardHostPlugin {
  pluginSettings: {
    language?: string;
    palette?: string;
    cosmos: CosmosOrbitSettings;
  };
  getPostcardSceneData(lang: PostcardLanguage): Promise<PostcardSceneData>;
}

const STYLE_ORDER: readonly PostcardStyle[] = ['observatory', 'ticket', 'gallery'];
const CONTENT_ORDER: readonly PostcardContentMode[] = ['astrolabe', 'hybrid', 'heatmap', 'receipt'];
const RATIO_ORDER: readonly PostcardRatio[] = ['16:9', '3:4', '1:1'];
const THEME_ORDER: readonly PostcardThemeId[] = ['obsidian', 'warm', 'daylight', 'alabaster'];
const PRIVACY_ORDER: readonly PostcardPrivacy[] = ['pure', 'structure', 'full'];

function resolveLanguage(raw?: string): PostcardLanguage {
  const value = (raw && raw !== 'auto' ? raw : getLanguage() || 'en').toLowerCase();
  return value.startsWith('zh') ? 'zh' : 'en';
}

function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export class OrreryPostcardModal extends Modal {
  private readonly host: PostcardHostPlugin;
  private readonly opts: PostcardRenderOptions;
  private readonly copy: PostcardCopy;
  private scene: PostcardSceneData | null = null;
  private canvasEl: HTMLCanvasElement | null = null;
  private metaEl: HTMLElement | null = null;
  private statusEl: HTMLElement | null = null;
  private closed = false;
  private pendingRaf = 0;

  private readonly styleButtons = new Map<PostcardStyle, HTMLButtonElement>();
  private readonly contentButtons = new Map<PostcardContentMode, HTMLButtonElement>();
  private readonly ratioButtons = new Map<PostcardRatio, HTMLButtonElement>();
  private readonly themeButtons = new Map<PostcardThemeId, HTMLButtonElement>();
  private readonly privacyButtons = new Map<PostcardPrivacy, HTMLButtonElement>();

  constructor(
    app: App,
    host: PostcardHostPlugin,
    initialContent?: PostcardContentMode,
    initialRatio?: PostcardRatio
  ) {
    super(app);
    this.host = host;
    const lang = resolveLanguage(host.pluginSettings.language);
    this.copy = POSTCARD_COPY[lang];
    const doc = this.contentEl.ownerDocument;
    const isLight = doc.body.classList.contains('theme-light');
    this.opts = {
      style: 'observatory',
      content: initialContent ?? 'astrolabe',
      ratio: initialRatio ?? (initialContent === 'receipt' ? '3:4' : '16:9'),
      privacy: 'pure',
      theme: resolvePostcardTheme(!isLight, host.pluginSettings.palette),
      caption: '',
      showWatermark: true,
      lang
    };
  }

  onOpen(): void {
    this.closed = false;
    this.modalEl.addClass('op-pc-modal');
    this.setTitle(this.copy.modalTitle);

    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass('op-pc-root');

    const layout = contentEl.createDiv({ cls: 'op-pc-layout' });
    this.buildPreviewStage(layout);
    this.buildControlsColumn(layout);

    this.syncActiveButtons();
    void this.loadScene();
  }

  onClose(): void {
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

  private buildPreviewStage(parent: HTMLElement): void {
    const stage = parent.createDiv({ cls: 'op-pc-stage' });
    const wrap = stage.createDiv({ cls: 'op-pc-canvas-wrap' });
    this.canvasEl = wrap.createEl('canvas', {
      cls: 'op-pc-canvas',
      attr: { 'aria-label': this.copy.modalTitle }
    });
    this.statusEl = stage.createDiv({
      cls: 'op-pc-status',
      text: this.copy.previewLoading
    });
    this.metaEl = stage.createDiv({ cls: 'op-pc-meta-caption' });
    this.updateMetaCaption();
  }

  private buildControlsColumn(parent: HTMLElement): void {
    const controls = parent.createDiv({ cls: 'op-pc-controls' });

    // Style selector
    const styleGrid = this.createControlSection(
      controls,
      this.copy.sectionStyle,
      this.copy.sectionStyleHint,
      'op-pc-grid-3',
      'radiogroup'
    );
    for (const style of STYLE_ORDER) {
      const btn = styleGrid.createEl('button', {
        cls: 'op-pc-btn',
        text: this.copy.styles[style],
        attr: { type: 'button', role: 'radio', 'aria-checked': 'false' }
      });
      btn.addEventListener('click', () => {
        this.opts.style = style;
        this.syncActiveButtons();
        this.scheduleRender();
      });
      this.styleButtons.set(style, btn);
    }

    // Content selector
    const contentGrid = this.createControlSection(
      controls,
      this.copy.sectionContent,
      this.copy.sectionContentHint,
      'op-pc-grid-2',
      'radiogroup'
    );
    for (const content of CONTENT_ORDER) {
      const btn = contentGrid.createEl('button', {
        cls: 'op-pc-btn',
        text: this.copy.contents[content],
        attr: { type: 'button', role: 'radio', 'aria-checked': 'false' }
      });
      btn.addEventListener('click', () => {
        this.opts.content = content;
        this.syncActiveButtons();
        this.scheduleRender();
      });
      this.contentButtons.set(content, btn);
    }

    // Ratio selector
    const ratioGrid = this.createControlSection(
      controls,
      this.copy.sectionRatio,
      this.copy.sectionRatioHint,
      'op-pc-grid-3',
      'radiogroup'
    );
    for (const ratio of RATIO_ORDER) {
      const btn = ratioGrid.createEl('button', {
        cls: 'op-pc-btn',
        text: this.copy.ratios[ratio],
        attr: { type: 'button', role: 'radio', 'aria-checked': 'false' }
      });
      btn.addEventListener('click', () => {
        this.opts.ratio = ratio;
        this.syncActiveButtons();
        this.scheduleRender();
      });
      this.ratioButtons.set(ratio, btn);
    }

    // Theme swatches (4 calibrated finishes)
    const themeGrid = this.createControlSection(
      controls,
      this.copy.sectionTheme,
      this.copy.sectionThemeHint,
      'op-pc-grid-2',
      'radiogroup'
    );
    for (const theme of THEME_ORDER) {
      const btn = themeGrid.createEl('button', {
        cls: 'op-pc-btn op-pc-theme-btn',
        attr: { type: 'button', role: 'radio', 'aria-checked': 'false' }
      });
      btn.createSpan({
        cls: `op-pc-swatch op-pc-swatch--${theme}`,
        attr: { 'aria-hidden': 'true' }
      });
      btn.createSpan({ text: this.copy.themes[theme] });
      btn.addEventListener('click', () => {
        this.opts.theme = theme;
        this.syncActiveButtons();
        this.scheduleRender();
      });
      this.themeButtons.set(theme, btn);
    }

    // Privacy 3-tier selector
    const privacyGroup = this.createControlSection(
      controls,
      this.copy.sectionPrivacy,
      this.copy.sectionPrivacyHint,
      'op-pc-stack',
      'radiogroup'
    );
    for (const tier of PRIVACY_ORDER) {
      const item = this.copy.privacy[tier];
      const btn = privacyGroup.createEl('button', {
        cls: 'op-pc-btn op-pc-stack-btn',
        attr: { type: 'button', role: 'radio', 'aria-checked': 'false' }
      });
      btn.createSpan({ cls: 'op-pc-stack-title', text: item.label });
      btn.createSpan({ cls: 'op-pc-stack-sub', text: item.desc });
      btn.addEventListener('click', () => {
        this.opts.privacy = tier;
        this.syncActiveButtons();
        this.scheduleRender();
      });
      this.privacyButtons.set(tier, btn);
    }

    // Caption & Watermark
    const captionGroup = controls.createDiv({ cls: 'op-pc-ctrl-group' });
    const captionHead = captionGroup.createDiv({ cls: 'op-pc-ctrl-label' });
    captionHead.createSpan({ text: this.copy.sectionCaption });
    captionHead.createSpan({ cls: 'op-pc-ctrl-hint', text: this.copy.sectionCaptionHint });

    const captionInputId = 'op-pc-caption-input';
    const captionInput = captionGroup.createEl('input', {
      cls: 'op-pc-input',
      attr: {
        id: captionInputId,
        type: 'text',
        maxlength: '32',
        placeholder: this.copy.captionPlaceholder,
        'aria-label': this.copy.sectionCaption
      }
    });
    captionInput.addEventListener('input', () => {
      this.opts.caption = captionInput.value;
      this.scheduleRender();
    });

    const toggleRow = captionGroup.createEl('label', { cls: 'op-pc-toggle-row' });
    toggleRow.createSpan({ text: this.copy.watermarkLabel });
    const watermarkCheck = toggleRow.createEl('input', {
      cls: 'op-pc-checkbox',
      attr: { type: 'checkbox' }
    });
    watermarkCheck.checked = this.opts.showWatermark;
    watermarkCheck.addEventListener('change', () => {
      this.opts.showWatermark = watermarkCheck.checked;
      this.scheduleRender();
    });

    // Primary export actions
    const actions = controls.createDiv({ cls: 'op-pc-actions' });
    const saveBtn = actions.createEl('button', {
      cls: 'op-pc-export-primary mod-cta',
      text: this.copy.actionSavePng,
      attr: { type: 'button' }
    });
    saveBtn.addEventListener('click', () => {
      void this.handleSavePng();
    });

    const copyBtn = actions.createEl('button', {
      cls: 'op-pc-export-secondary',
      text: this.copy.actionCopyImage,
      attr: { type: 'button' }
    });
    copyBtn.addEventListener('click', () => {
      void this.handleCopyImage();
    });
  }

  private createControlSection(
    parent: HTMLElement,
    title: string,
    hint: string,
    bodyCls: string,
    role?: string
  ): HTMLElement {
    const group = parent.createDiv({ cls: 'op-pc-ctrl-group' });
    const head = group.createDiv({ cls: 'op-pc-ctrl-label' });
    head.createSpan({ text: title });
    head.createSpan({ cls: 'op-pc-ctrl-hint', text: hint });
    return group.createDiv({
      cls: bodyCls,
      attr: role ? { role, 'aria-label': title } : undefined
    });
  }

  private syncActiveButtons(): void {
    this.styleButtons.forEach((btn, key) => {
      const active = this.opts.style === key;
      btn.toggleClass('is-active', active);
      btn.setAttr('aria-checked', String(active));
    });
    this.contentButtons.forEach((btn, key) => {
      const active = this.opts.content === key;
      btn.toggleClass('is-active', active);
      btn.setAttr('aria-checked', String(active));
    });
    this.ratioButtons.forEach((btn, key) => {
      const active = this.opts.ratio === key;
      btn.toggleClass('is-active', active);
      btn.setAttr('aria-checked', String(active));
    });
    this.themeButtons.forEach((btn, key) => {
      const active = this.opts.theme === key;
      btn.toggleClass('is-active', active);
      btn.setAttr('aria-checked', String(active));
    });
    this.privacyButtons.forEach((btn, key) => {
      const active = this.opts.privacy === key;
      btn.toggleClass('is-active', active);
      btn.setAttr('aria-checked', String(active));
    });
  }

  private updateMetaCaption(): void {
    if (!this.metaEl) return;
    const dims = getPostcardDimensions(this.opts.ratio);
    const styleLabel = this.copy.styles[this.opts.style];
    const privacyLabel = this.copy.privacy[this.opts.privacy].label;
    this.metaEl.setText(this.copy.metaCaption(dims.width, dims.height, styleLabel, privacyLabel));
  }

  private async loadScene(): Promise<void> {
    try {
      const data = await this.host.getPostcardSceneData(this.opts.lang);
      if (this.closed) return;
      this.scene = data;
      if (this.statusEl) {
        if (data.stats.totalNotes === 0) {
          this.statusEl.setText(this.copy.previewEmptyHint);
          this.statusEl.removeClass('is-hidden');
        } else {
          this.statusEl.addClass('is-hidden');
        }
      }
      this.renderNow();
    } catch {
      if (this.closed) return;
      if (this.statusEl) {
        this.statusEl.setText(this.copy.noticeSaveFailed);
        this.statusEl.removeClass('is-hidden');
      }
    }
  }

  private scheduleRender(): void {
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

  private renderNow(): void {
    if (this.closed || !this.canvasEl || !this.scene) return;
    renderPostcardCanvas(this.canvasEl, this.scene, this.opts);
    this.updateMetaCaption();
  }

  private async handleSavePng(): Promise<void> {
    if (!this.canvasEl || !this.scene) return;
    this.renderNow();
    const blob = await canvasToPngBlob(this.canvasEl);
    if (!blob) {
      new Notice(this.copy.noticeSaveFailed);
      return;
    }
    const filename = buildPostcardFilename(this.opts, this.scene.stats.dateLabel);

    if (!Platform.isMobile) {
      try {
        const doc = this.contentEl.ownerDocument;
        const win = doc.defaultView ?? window;
        const url = win.URL.createObjectURL(blob);
        const anchor = doc.createElement('a');
        anchor.download = filename;
        anchor.href = url;
        doc.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        win.setTimeout(() => win.URL.revokeObjectURL(url), 1500);
        new Notice(this.copy.noticeSavedDownload(filename));
        return;
      } catch {
        // Fall through to vault binary fallback
      }
    }

    await this.saveBlobToVault(blob, filename);
  }

  private async saveBlobToVault(blob: Blob, filename: string): Promise<void> {
    try {
      const buffer = await blob.arrayBuffer();
      const base = filename.replace(/\.png$/i, '');
      let targetPath = normalizePath(filename);
      let attempt = 1;
      while (this.app.vault.getAbstractFileByPath(targetPath) !== null) {
        attempt += 1;
        targetPath = normalizePath(`${base}-${attempt}.png`);
      }
      await this.app.vault.createBinary(targetPath, buffer);
      new Notice(this.copy.noticeSavedVault(targetPath));
    } catch {
      new Notice(this.copy.noticeSaveFailed);
    }
  }

  private async handleCopyImage(): Promise<void> {
    if (!this.canvasEl || !this.scene) return;
    this.renderNow();
    const blob = await canvasToPngBlob(this.canvasEl);
    if (!blob) {
      new Notice(this.copy.noticeSaveFailed);
      return;
    }
    const win = this.contentEl.ownerDocument.defaultView ?? window;
    const clipboard = win.navigator?.clipboard;
    if (!clipboard || typeof clipboard.write !== 'function' || typeof ClipboardItem !== 'function') {
      new Notice(this.copy.noticeCopyFallback);
      return;
    }
    try {
      await clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      new Notice(this.copy.noticeCopied);
    } catch {
      new Notice(this.copy.noticeCopyFallback);
    }
  }
}
