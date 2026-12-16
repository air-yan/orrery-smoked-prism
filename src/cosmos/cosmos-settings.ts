import { Notice, Platform, Setting, type App } from 'obsidian';
import { COSMOS_SETTINGS_COPY } from './copy';
import { VaultFolderSuggest } from './folder-suggest';
import { listObsidianVaultFolders } from './obsidian-graph';
import {
  createDefaultCosmosOrbitSettings,
  detectVaultParaFolders,
  normalizeCosmosOrbitSettings,
  normalizeVaultFolderPath
} from './orbit-config';
import {
  COSMOS_RING_ORDER,
  COSMOS_SLOT_ORDER,
  type CosmosLanguage,
  type CosmosOrbitSettings,
  type CosmosSlotId,
  type CosmosSourceMode
} from './types';

export interface CosmosSettingsHostPlugin {
  pluginSettings: {
    cosmos: CosmosOrbitSettings;
    language?: string;
  };
  saveSettings(): Promise<void>;
  activateCosmos(sourceMode?: CosmosSourceMode): Promise<void>;
}

function formatSummaryMeta(settings: CosmosOrbitSettings, lang: CosmosLanguage): string {
  const sc = COSMOS_SETTINGS_COPY[lang];
  const visibleCount = COSMOS_RING_ORDER.filter((id) => settings.rings[id].visible).length;
  const mappedSlots = COSMOS_SLOT_ORDER.filter((slot) => settings.folders[slot].length > 0).length;
  if (mappedSlots > 0) {
    return sc.foldSummaryMapped(visibleCount, COSMOS_RING_ORDER.length, mappedSlots);
  }
  return sc.foldSummaryAuto(visibleCount, COSMOS_RING_ORDER.length);
}

export function renderCosmosSettingsFold(
  containerEl: HTMLElement,
  app: App,
  plugin: CosmosSettingsHostPlugin,
  lang: CosmosLanguage,
  openState: boolean,
  onToggleOpen: (isOpen: boolean) => void,
  shouldHighlightScroll = false
): HTMLDetailsElement {
  const sc = COSMOS_SETTINGS_COPY[lang];
  plugin.pluginSettings.cosmos = normalizeCosmosOrbitSettings(plugin.pluginSettings.cosmos);

  const fold = containerEl.createEl('details', { cls: 'op-set-fold op-orbit-fold' });
  fold.open = openState || shouldHighlightScroll;
  if (shouldHighlightScroll && !openState) {
    onToggleOpen(true);
  }

  fold.addEventListener('toggle', () => {
    onToggleOpen(fold.open);
  });

  const summary = fold.createEl('summary', { cls: 'op-set-fold-summary' });
  summary.createSpan({ text: sc.sectionTitle });
  const metaWrap = summary.createSpan({ cls: 'op-fold-summary-right' });
  const summaryMetaEl = metaWrap.createSpan({ cls: 'op-fold-summary-meta' });
  metaWrap.createSpan({ cls: 'op-fold-chevron', text: '▾', attr: { 'aria-hidden': 'true' } });

  const bodyEl = fold.createDiv({ cls: 'op-fold-body op-orbit-body' });
  const activeSuggests: VaultFolderSuggest[] = [];

  const updateMeta = (): void => {
    summaryMetaEl.setText(formatSummaryMeta(plugin.pluginSettings.cosmos, lang));
  };

  const commitSettings = (rerenderBody: boolean): void => {
    plugin.pluginSettings.cosmos = normalizeCosmosOrbitSettings(plugin.pluginSettings.cosmos);
    updateMeta();
    void plugin.saveSettings();
    if (rerenderBody) {
      renderBody();
    }
  };

  const addFolderToSlot = (slot: CosmosSlotId, rawFolder: string): boolean => {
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

  const removeFolderFromSlot = (slot: CosmosSlotId, folder: string): void => {
    const lower = folder.toLowerCase();
    plugin.pluginSettings.cosmos.folders[slot] = plugin.pluginSettings.cosmos.folders[slot].filter(
      (item) => item.toLowerCase() !== lower
    );
    commitSettings(true);
  };

  const renderBody = (): void => {
    for (const suggest of activeSuggests) {
      suggest.close();
    }
    activeSuggests.length = 0;
    bodyEl.empty();

    const cosmos = plugin.pluginSettings.cosmos;
    const detected = detectVaultParaFolders(listObsidianVaultFolders(app));

    bodyEl.createEl('p', { cls: 'op-orbit-intro', text: sc.sectionDesc });

    const actionStrip = bodyEl.createDiv({ cls: 'op-orbit-actions' });

    const detectBtn = actionStrip.createEl('button', {
      cls: 'op-orbit-btn',
      text: sc.autoDetectBtn,
      attr: { type: 'button' }
    });
    detectBtn.addEventListener('click', () => {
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
        new Notice(sc.detectedNone);
        return;
      }
      commitSettings(true);
      new Notice(sc.detectedSummary(detectedTotal));
    });

    const resetBtn = actionStrip.createEl('button', {
      cls: 'op-orbit-btn',
      text: sc.resetDefaultsBtn,
      attr: { type: 'button' }
    });
    resetBtn.addEventListener('click', () => {
      plugin.pluginSettings.cosmos = createDefaultCosmosOrbitSettings();
      commitSettings(true);
    });

    if (!Platform.isMobile) {
      const openBtn = actionStrip.createEl('button', {
        cls: 'mod-cta op-orbit-cta',
        text: sc.openCosmosBtn,
        attr: { type: 'button' }
      });
      openBtn.addEventListener('click', () => {
        void plugin.activateCosmos();
      });
    }

    const folderSec = bodyEl.createDiv({ cls: 'op-orbit-section' });
    const folderHead = folderSec.createDiv({ cls: 'op-orbit-section-head' });
    folderHead.createSpan({ cls: 'op-orbit-section-title', text: sc.foldersGroupTitle });
    folderHead.createSpan({ cls: 'op-orbit-section-desc', text: sc.foldersGroupDesc });

    const slotGrid = folderSec.createDiv({ cls: 'op-orbit-slot-grid' });

    for (const slot of COSMOS_SLOT_ORDER) {
      const slotCopy = sc.slots[slot];
      const mapped = cosmos.folders[slot];
      const mappedLower = new Set(mapped.map((f) => f.toLowerCase()));
      const suggestions = detected[slot].filter((f) => !mappedLower.has(f.toLowerCase()));

      const card = slotGrid.createDiv({ cls: 'op-orbit-slot-card' });

      const topRow = card.createDiv({ cls: 'op-orbit-slot-head' });
      const titleGroup = topRow.createDiv({ cls: 'op-orbit-slot-title-wrap' });
      titleGroup.createSpan({
        cls: `op-orbit-dot is-slot-${slot}`,
        attr: { 'aria-hidden': 'true' }
      });
      titleGroup.createSpan({ cls: 'op-orbit-slot-title', text: slotCopy.label });
      topRow.createSpan({ cls: 'op-orbit-slot-badge', text: slotCopy.ringHint });

      card.createDiv({ cls: 'op-orbit-slot-desc', text: slotCopy.desc });

      const chipRow = card.createDiv({ cls: 'op-orbit-chips' });
      if (mapped.length === 0) {
        chipRow.createSpan({ cls: 'op-orbit-empty-chip', text: sc.noFoldersMapped });
      } else {
        for (const folder of mapped) {
          const chip = chipRow.createSpan({ cls: 'op-orbit-chip' });
          chip.createSpan({ cls: 'op-orbit-chip-text', text: folder });
          const rmBtn = chip.createEl('button', {
            cls: 'op-orbit-chip-remove',
            text: '×',
            attr: {
              type: 'button',
              'aria-label': `${sc.removeFolderLabel}: ${folder}`,
              title: sc.removeFolderLabel
            }
          });
          rmBtn.addEventListener('click', () => removeFolderFromSlot(slot, folder));
        }
      }

      if (suggestions.length > 0) {
        const sugRow = card.createDiv({ cls: 'op-orbit-suggestions' });
        sugRow.createSpan({ cls: 'op-orbit-suggest-label', text: sc.suggestedFoldersLabel });
        for (const folder of suggestions.slice(0, 4)) {
          const sugBtn = sugRow.createEl('button', {
            cls: 'op-orbit-suggest-chip',
            text: `+ ${folder}`,
            attr: { type: 'button' }
          });
          sugBtn.addEventListener('click', () => {
            addFolderToSlot(slot, folder);
          });
        }
      }

      const inputRow = card.createDiv({ cls: 'op-orbit-input-row' });
      const inputEl = inputRow.createEl('input', {
        cls: 'op-orbit-input',
        attr: {
          type: 'text',
          placeholder: slotCopy.placeholder,
          'aria-label': slotCopy.label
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

      const submitInput = (): void => {
        const val = inputEl.value;
        if (addFolderToSlot(slot, val)) {
          inputEl.value = '';
        }
      };

      inputEl.addEventListener('keydown', (evt: KeyboardEvent) => {
        if (evt.key === 'Enter' && inputEl.value.trim()) {
          evt.preventDefault();
          submitInput();
        }
      });

      const addBtn = inputRow.createEl('button', {
        cls: 'op-orbit-add-btn',
        text: sc.addFolderBtn,
        attr: { type: 'button' }
      });
      addBtn.addEventListener('click', submitInput);
    }

    const ringsSec = bodyEl.createDiv({ cls: 'op-orbit-section' });
    const ringsHead = ringsSec.createDiv({ cls: 'op-orbit-section-head' });
    ringsHead.createSpan({ cls: 'op-orbit-section-title', text: sc.ringsGroupTitle });
    ringsHead.createSpan({ cls: 'op-orbit-section-desc', text: sc.ringsGroupDesc });

    const ringsCard = ringsSec.createDiv({ cls: 'op-orbit-rings-card' });

    for (const ringId of COSMOS_RING_ORDER) {
      const ringCopy = sc.rings[ringId];
      const ringCfg = cosmos.rings[ringId];
      const row = ringsCard.createDiv({
        cls: `op-orbit-ring-row ${ringCfg.visible ? '' : 'is-hidden-ring'}`
      });

      const ringMeta = row.createDiv({ cls: 'op-orbit-ring-meta' });
      ringMeta.createSpan({
        cls: `op-orbit-dot is-slot-${ringId}`,
        attr: { 'aria-hidden': 'true' }
      });
      ringMeta.createSpan({ cls: 'op-orbit-ring-code', text: ringCopy.code });

      const nameInput = row.createEl('input', {
        cls: 'op-orbit-ring-input',
        attr: {
          type: 'text',
          maxlength: '24',
          placeholder: ringCopy.defaultLabel,
          'aria-label': ringCopy.defaultLabel
        }
      });
      nameInput.value = ringCfg.label;
      let lastSavedLabel = ringCfg.label;
      const commitRingLabel = (): void => {
        const next = nameInput.value.trim().slice(0, 24);
        nameInput.value = next;
        if (next === lastSavedLabel) return;
        lastSavedLabel = next;
        plugin.pluginSettings.cosmos.rings[ringId].label = next;
        commitSettings(false);
      };
      nameInput.addEventListener('change', commitRingLabel);
      nameInput.addEventListener('blur', commitRingLabel);

      const toggleLabel = row.createEl('label', {
        cls: 'op-orbit-ring-toggle',
        attr: { title: sc.ringVisibleLabel }
      });
      const checkbox = toggleLabel.createEl('input', {
        cls: 'op-orbit-ring-checkbox',
        attr: {
          type: 'checkbox',
          'aria-label': `${sc.ringVisibleLabel}: ${ringCopy.defaultLabel}`
        }
      });
      checkbox.checked = ringCfg.visible;
      toggleLabel.createSpan({ cls: 'op-orbit-ring-track', attr: { 'aria-hidden': 'true' } });

      checkbox.addEventListener('change', () => {
        const nextVisible = checkbox.checked;
        if (!nextVisible) {
          const visibleCount = COSMOS_RING_ORDER.filter(
            (id) => plugin.pluginSettings.cosmos.rings[id].visible
          ).length;
          if (visibleCount <= 1) {
            checkbox.checked = true;
            new Notice(sc.ringLastVisibleGuard);
            return;
          }
        }
        plugin.pluginSettings.cosmos.rings[ringId].visible = nextVisible;
        row.toggleClass('is-hidden-ring', !nextVisible);
        commitSettings(false);
      });
    }

    const optsEl = bodyEl.createDiv({ cls: 'op-orbit-options' });

    new Setting(optsEl)
      .setName(sc.autoDetectFallbackName)
      .setDesc(sc.autoDetectFallbackDesc)
      .addToggle((toggle) =>
        toggle.setValue(cosmos.autoDetectFallback).onChange((value) => {
          plugin.pluginSettings.cosmos.autoDetectFallback = value;
          commitSettings(false);
        })
      );

    new Setting(optsEl)
      .setName(sc.defaultSourceName)
      .setDesc(sc.defaultSourceDesc)
      .addDropdown((dd) =>
        dd
          .addOption('vault', sc.defaultSourceVault)
          .addOption('showcase', sc.defaultSourceShowcase)
          .setValue(cosmos.defaultSource)
          .onChange((value) => {
            const mode: CosmosSourceMode = value === 'showcase' ? 'showcase' : 'vault';
            plugin.pluginSettings.cosmos.defaultSource = mode;
            commitSettings(false);
          })
      );

    if (!Platform.isMobile) {
      new Setting(optsEl)
        .setName(sc.showRibbonName)
        .setDesc(sc.showRibbonDesc)
        .addToggle((toggle) =>
          toggle.setValue(cosmos.showCosmosRibbon).onChange((value) => {
            plugin.pluginSettings.cosmos.showCosmosRibbon = value;
            commitSettings(false);
          })
        );
    }
  };

  updateMeta();
  renderBody();

  if (shouldHighlightScroll) {
    fold.addClass('is-highlighted');
    window.setTimeout(() => {
      if (fold.isConnected) {
        fold.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
    window.setTimeout(() => {
      if (fold.isConnected) {
        fold.removeClass('is-highlighted');
      }
    }, 1800);
  }

  return fold;
}
