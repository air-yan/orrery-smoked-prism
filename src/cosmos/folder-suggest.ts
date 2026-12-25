import { AbstractInputSuggest, type App } from 'obsidian';
import { listObsidianVaultFolders } from './obsidian-graph';

export class VaultFolderSuggest extends AbstractInputSuggest<string> {
  private readonly onPick: (folder: string) => void;
  private readonly excludeSet: () => ReadonlySet<string>;

  constructor(
    app: App,
    inputEl: HTMLInputElement,
    onPick: (folder: string) => void,
    excludeSet: () => ReadonlySet<string>
  ) {
    super(app, inputEl);
    this.onPick = onPick;
    this.excludeSet = excludeSet;
    this.limit = 40;
  }

  getSuggestions(query: string): string[] {
    const q = query.trim().toLowerCase();
    const excluded = this.excludeSet();
    const allFolders = listObsidianVaultFolders(this.app);
    return allFolders.filter((folder) => {
      const lower = folder.toLowerCase();
      if (excluded.has(lower)) return false;
      return !q || lower.includes(q);
    });
  }

  renderSuggestion(folder: string, el: HTMLElement): void {
    el.setText(folder);
  }

  selectSuggestion(folder: string): void {
    this.setValue('');
    this.close();
    this.onPick(folder);
  }
}
