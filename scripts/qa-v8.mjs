// QA v8: pełne zrzuty stron w kilku szerokościach + sprawdzenie poziomego scrolla i błędów konsoli.
// Użycie: node scripts/qa-v8.mjs <katalog-wyjścia> [szerokości, np. 390,1440] [ścieżki, np. /,/pilotaz/]
// Serwer: npx astro preview --port 4481 (zmienna BASE nadpisuje adres).
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE ?? 'http://localhost:4481';
const OUT = process.argv[2];
const widths = (process.argv[3] ?? '390,1440').split(',').map(Number);
const pages = (process.argv[4] ?? '/,/dla-szkol/,/pilotaz/,/dla-kursantow/,/cennik/,/404.html').split(',');
if (!OUT) {
  console.error('Podaj katalog wyjścia.');
  process.exit(2);
}
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
let bad = false;
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 800 ? 844 : 900 }, deviceScaleFactor: 1 });
  for (const path of pages) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(BASE + path, { waitUntil: 'networkidle' });
    // Wymuś załadowanie leniwych obrazów przed zrzutem całej strony.
    await page.evaluate(async () => {
      document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = 'eager'));
      await new Promise((r) => setTimeout(r, 300));
    });
    await page.waitForLoadState('networkidle');
    // Poczekaj, aż każdy obraz się zdekoduje (inaczej na zrzucie bywają puste kartki).
    await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => null))));
    const m = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      sw: document.documentElement.scrollWidth,
      h: document.documentElement.scrollHeight,
    }));
    const slug = path === '/' ? 'index' : path.replace(/\//g, '').replace('.html', '');
    await page.screenshot({ path: `${OUT}/${w}-${slug}.png`, fullPage: true });
    console.log(`${w} ${path}: h=${m.h} (${(m.h / (w < 800 ? 844 : 900)).toFixed(1)} ekranu) overflow=${m.overflow}${m.overflow ? ` sw=${m.sw}` : ''} errors=${errors.length}`);
    if (m.overflow || errors.length) bad = true;
    errors.forEach((e) => console.log('  ERR', e));
    await page.close();
  }
  await ctx.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
