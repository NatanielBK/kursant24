// Podgląd v8 na GitHub Pages: natanielbk.github.io/kursant24/v8/
// Lustro scripts/deploy-gh-pages.mjs, ale z prefiksem /kursant24/v8 i osobnym katalogiem dist-v8/.
// Build zostaje pod domenę (site: kursant24.pl, ścieżki "/..."), więc wersja na kursant24.pl się nie zmienia.
// Tu tylko w kopii przepisujemy ścieżki wewnętrzne (linki, skrypty, obrazy, fonty w CSS, ikony w manifeście)
// na "/kursant24/v8/...". canonical i og:url zostają na kursant24.pl. Każda strona dostaje noindex.
//
// Użycie:
//   npm run build
//   node scripts/deploy-gh-pages-v8.mjs   (tworzy dist-v8/; zawartość idzie do katalogu v8/ na gh-pages)

import { cp, readdir, readFile, writeFile, rm } from 'node:fs/promises';
import { join, extname } from 'node:path';

const SRC = new URL('../dist/', import.meta.url);
const OUT = new URL('../dist-v8/', import.meta.url);
const PREFIX = '/kursant24/v8';
const SKIP = 'kursant24\\/'; // już przepisane ścieżki zostawiamy

function rewriteAttrs(text) {
  return text.replace(new RegExp(`(href|src|data-preview)="\\/(?!${SKIP})([^"]*)"`, 'g'), (_m, attr, rest) => `${attr}="${PREFIX}/${rest}"`);
}

function rewriteSrcset(text) {
  return text.replace(/srcset="([^"]*)"/g, (_m, list) => {
    const rewritten = list
      .split(',')
      .map((part) => part.replace(new RegExp(`^\\s*\\/(?!${SKIP})(\\S*)(\\s+\\S+)?$`), (_p, rest, size) => ` ${PREFIX}/${rest}${size ?? ''}`.trim()))
      .join(', ');
    return `srcset="${rewritten}"`;
  });
}

function rewriteCssUrl(text) {
  return text.replace(new RegExp(`url\\(\\/(?!${SKIP})([^)"']*)\\)`, 'g'), (_m, rest) => `url(${PREFIX}/${rest})`);
}

// Podgląd nie może trafić do wyszukiwarki obok kursant24.pl.
function addNoindex(text) {
  return text.includes('name="robots"') ? text : text.replace('<head>', '<head><meta name="robots" content="noindex">');
}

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

const files = await walk(new URL(OUT).pathname);
for (const file of files) {
  const ext = extname(file);
  if (ext === '.html') {
    let text = await readFile(file, 'utf8');
    text = addNoindex(rewriteAttrs(rewriteSrcset(rewriteCssUrl(text))));
    await writeFile(file, text);
  } else if (ext === '.css') {
    await writeFile(file, rewriteCssUrl(await readFile(file, 'utf8')));
  } else if (file.endsWith('.webmanifest')) {
    await writeFile(file, (await readFile(file, 'utf8')).replace(/"\/(?!kursant24\/)([^"]*)"/g, `"${PREFIX}/$1"`));
  }
}

// robots.txt działa tylko w katalogu głównym domeny, w podkatalogu jest zbędny. Mapy strony zostają,
// bo <head> do nich linkuje (wskazują adresy kursant24.pl, a strony podglądu mają noindex).
await rm(join(new URL(OUT).pathname, 'robots.txt'), { force: true });

console.log(`Gotowe: ${new URL(OUT).pathname}`);
console.log('Dalej: skopiuj zawartość do katalogu v8/ w worktree gałęzi gh-pages i wypchnij (README, „Podgląd v8”).');
