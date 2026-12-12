// Zrzuty v9 na komputerze (1440 x 900): strona pocięta na ekrany, najwyżej 8 na stronę.
// Użycie: node scripts/zrzuty-desktop-v9.mjs <katalog> [ścieżki po przecinku]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = 'http://localhost:4491/kursant24/v9';
const OUT = process.argv[2];
const pages = (process.argv[3] ?? '/,/dla-szkol/,/dla-kursantow/,/cennik/,/pilotaz/,/nie-ma/').split(',');
if (!OUT) {
  console.error('Użycie: node scripts/zrzuty-desktop-v9.mjs <katalog> [ścieżki]');
  process.exit(2);
}
mkdirSync(OUT, { recursive: true });
const W = 1440;
const H = 900;
const slug = (p) => (p === '/' ? 'glowna' : p.replace(/\//g, '')) || 'glowna';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, locale: 'pl-PL' });
for (const p of pages) {
  const page = await ctx.newPage();
  await page.goto(BASE + p, { waitUntil: 'load', timeout: 30_000 });
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    document.querySelectorAll('img[loading="lazy"]').forEach((im) => (im.loading = 'eager'));
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 600));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 300));
  });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  const n = Math.min(8, Math.ceil(h / H));
  for (let i = 0; i < n; i++) {
    const y = i * H;
    await page.screenshot({
      path: `${OUT}/d-${slug(p)}-${String(i + 1).padStart(2, '0')}.png`,
      fullPage: true,
      clip: { x: 0, y, width: W, height: Math.min(H, h - y) },
    });
  }
  console.log(`${p} h=${h} (${(h / H).toFixed(1)} ekr.) zrzutów=${n}`);
  await page.close();
}
await browser.close();
