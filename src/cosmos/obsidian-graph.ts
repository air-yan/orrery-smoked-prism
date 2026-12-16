import { TFolder, type App } from 'obsidian';
import { normalizeVaultFolderPath } from './orbit-config';
import type { CosmosGraphInput, CosmosGraphLinkInput, CosmosGraphNodeInput } from './types';

function extractNoteTags(app: App, filePath: string): string[] {
  const file = app.vault.getAbstractFileByPath(filePath);
  if (!file || file instanceof TFolder) return [];
  const cache = app.metadataCache.getCache(filePath);
  if (!cache) return [];
  const tagSet = new Set<string>();
  if (Array.isArray(cache.tags)) {
    for (const item of cache.tags) {
      if (item && typeof item.tag === 'string' && item.tag.trim()) {
        tagSet.add(item.tag.replace(/^#/, '').trim());
      }
    }
  }
  const fmTags: unknown = cache.frontmatter?.tags ?? cache.frontmatter?.tag;
  if (typeof fmTags === 'string') {
    for (const part of fmTags.split(/[,\s]+/)) {
      const clean = part.replace(/^#/, '').trim();
      if (clean) tagSet.add(clean);
    }
  } else if (Array.isArray(fmTags)) {
    for (const entry of fmTags) {
      if (typeof entry !== 'string') continue;
      const clean = entry.replace(/^#/, '').trim();
      if (clean) tagSet.add(clean);
    }
  }
  return Array.from(tagSet);
}

export function listObsidianVaultFolders(app: App): string[] {
  const loaded = app.vault.getAllLoadedFiles();
  const seen = new Set<string>();
  const folders: string[] = [];
  for (const item of loaded) {
    if (!(item instanceof TFolder)) continue;
    const norm = normalizeVaultFolderPath(item.path);
    if (!norm || norm.startsWith('.')) continue;
    const key = norm.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    folders.push(norm);
  }
  folders.sort((a, b) => a.localeCompare(b));
  return folders;
}

export function readObsidianVaultGraph(app: App): CosmosGraphInput {
  const files = app.vault.getMarkdownFiles();
  const resolved = app.metadataCache.resolvedLinks ?? {};
  const unresolved = app.metadataCache.unresolvedLinks ?? {};

  const degreeByPath = new Map<string, number>();
  const directedLinks: CosmosGraphLinkInput[] = [];
  const unresolvedLinks: CosmosGraphLinkInput[] = [];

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

  const nodes: CosmosGraphNodeInput[] = files.map((file) => ({
    name: file.basename,
    path: file.path,
    degree: degreeByPath.get(file.path) ?? 0,
    kind: 'note',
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
