// Podgląd v9 na GitHub Pages: natanielbk.github.io/kursant24/v9/
// v9 ma base '/kursant24/v9/' już w astro.config, więc ścieżek nie przepisujemy (inaczej niż v8).
// Kopia dist/ do dist-v9/, każda strona dostaje noindex, robots.txt znika (w podkatalogu i tak nie działa).
// canonical i og:url zostają na kursant24.pl.
//
// Użycie:
//   nice -n 10 npx astro build
//   node scripts/deploy-gh-pages-v9.mjs   (tworzy dist-v9/; zawartość idzie do katalogu v9/ na gh-pages)

import { cp, readdir, readFile, writeFile, rm } from 'node:fs/promises';
import { join, extname } from 'node:path';

const SRC = new URL('../dist/', import.meta.url);
const OUT = new URL('../dist-v9/', import.meta.url);
const PREFIX = '/kursant24/v9/';

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(p)));
    else files.push(p);
  }
  return files;
}

await rm(OUT, { recursive: true, force: true });
await cp(SRC, OUT, { recursive: true });

const bledy = [];
const files = await walk(new URL(OUT).pathname);
for (const file of files) {
  if (extname(file) !== '.html') continue;
  let text = await readFile(file, 'utf8');
  if (!text.includes('name="robots"')) text = text.replace('<head>', '<head><meta name="robots" content="noindex">');
  await writeFile(file, text);
  // Kontrola: żadna ścieżka wewnętrzna nie może iść do korzenia domeny (tam jest v7).
  for (const m of text.matchAll(/(?:href|src|srcset|action)="(\/[^"]*)"/g)) {
    if (!m[1].startsWith(PREFIX)) bledy.push(`${file}: ${m[1]}`);
  }
}

await rm(join(new URL(OUT).pathname, 'robots.txt'), { force: true });

if (bledy.length) {
  console.error('Ścieżki poza /kursant24/v9/:');
  for (const b of bledy) console.error('  ' + b);
  process.exit(1);
}
console.log(`Gotowe: ${new URL(OUT).pathname} (${files.length} plików)`);
console.log('Dalej: skopiuj zawartość do katalogu v9/ w worktree gałęzi gh-pages i wypchnij (README, „Podgląd v9”).');
