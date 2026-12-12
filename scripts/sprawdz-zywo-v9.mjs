// Sprawdza podgląd v9 na żywo: każda strona i każdy zasób, do którego prowadzą (CSS, JS, fonty z CSS,
// obrazy, srcset, ikony z manifestu), musi zwracać 200 i leżeć pod /kursant24/v9/.
// Użycie: node scripts/sprawdz-zywo-v9.mjs [--czekaj] [https://natanielbk.github.io/kursant24/v9]
// --czekaj: najpierw czeka (do 15 min), aż GitHub Pages zacznie serwować stronę główną v9.
const args = process.argv.slice(2);
const czekaj = args.includes('--czekaj');
const BASE = (args.find((a) => !a.startsWith('--')) ?? 'https://natanielbk.github.io/kursant24/v9').replace(/\/$/, '');
const ORIGIN = new URL(BASE).origin;
const PREFIX = new URL(BASE).pathname + '/';
const strony = ['/', '/dla-szkol/', '/dla-kursantow/', '/cennik/', '/pilotaz/', '/404.html'];

const zasoby = new Set();
const bledy = [];
const pobierz = async (url) => {
  const r = await fetch(url, { redirect: 'follow' });
  return { status: r.status, text: await r.text() };
};
if (czekaj) {
  const start = Date.now();
  for (;;) {
    const r = await fetch(BASE + '/', { cache: 'no-store' }).catch(() => null);
    if (r?.status === 200) break;
    if (Date.now() - start > 15 * 60_000) {
      console.log('Po 15 minutach strona główna v9 nadal nie zwraca 200.');
      process.exit(1);
    }
    await new Promise((res) => setTimeout(res, 15_000));
  }
  console.log(`Strona główna v9 zwraca 200 po ${Math.round((Date.now() - start) / 1000)} s.`);
}

const dodaj = (raw, baza) => {
  if (!raw || /^(mailto:|tel:|#|%23|data:)/.test(raw)) return;
  const u = new URL(raw, baza);
  if (u.origin !== ORIGIN) return;
  u.hash = '';
  if (!u.pathname.startsWith(PREFIX)) bledy.push(`poza ${PREFIX}: ${u.pathname} (z ${baza})`);
  zasoby.add(u.href);
};

for (const s of strony) {
  const url = BASE + s;
  const { status, text } = await pobierz(url);
  if (status !== 200) {
    bledy.push(`${status} ${url}`);
    continue; // to cudza strona 404 (korzeń), jej zasobów nie liczymy
  }
  if (!text.includes('name="robots" content="noindex"')) bledy.push(`brak noindex: ${url}`);
  for (const m of text.matchAll(/(?:href|src)="([^"]+)"/g)) dodaj(m[1], url);
  for (const m of text.matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(',')) dodaj(part.trim().split(/\s+/)[0], url);
}

// Drugi krąg: url() w CSS i ikony w manifeście.
for (const z of [...zasoby]) {
  if (z.endsWith('.css')) {
    const { text } = await pobierz(z);
    for (const m of text.matchAll(/url\(([^)"']+)\)/g)) dodaj(m[1], z);
  } else if (z.endsWith('.webmanifest')) {
    const { text } = await pobierz(z);
    for (const ic of JSON.parse(text).icons ?? []) dodaj(ic.src, z);
  }
}

let ok = 0;
for (const z of zasoby) {
  const r = await fetch(z, { method: 'GET' });
  await r.arrayBuffer();
  if (r.status === 200) ok++;
  else bledy.push(`${r.status} ${z}`);
}

console.log(`Strony: ${strony.length}, zasoby i linki wewnętrzne: ${zasoby.size}, 200: ${ok}`);
if (bledy.length) {
  console.log('Problemy:');
  for (const b of bledy) console.log('  ' + b);
  process.exit(1);
}
console.log('Wszystko 200, wszystko pod ' + PREFIX + ', noindex na każdej stronie.');
