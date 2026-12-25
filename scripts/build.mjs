import fs from 'node:fs';
import path from 'node:path';
import esbuild from 'esbuild';

const ROOT = process.cwd();
const OUTFILE = path.join(ROOT, 'main.js');

const BANNER = `/*
 * Orrery Smoked Prism — Smoked Obsidian Optical UI, Cosmic Horizon, Vault Dashboard & Knowledge Astrolabe
 * Copyright (C) 2026 air-yan — https://github.com/air-yan/orrery-smoked-prism
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3 of the License.
 */`;

await esbuild.build({
  entryPoints: [path.join(ROOT, 'src', 'main.ts')],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: 'es2020',
  outfile: OUTFILE,
  external: ['obsidian', 'electron', '@codemirror/*'],
  banner: { js: BANNER },
  logLevel: 'info',
  charset: 'utf8',
  legalComments: 'none'
});

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
const versions = JSON.parse(fs.readFileSync(path.join(ROOT, 'versions.json'), 'utf8'));
if (!manifest.id || !manifest.version || !versions[manifest.version]) {
  throw new Error('Invalid manifest.json or versions.json metadata');
}
for (const file of ['main.js', 'manifest.json', 'styles.css']) {
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    throw new Error(`Missing or empty release asset: ${file}`);
  }
}
