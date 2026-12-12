// Zrzuty dowolnych adresów na telefonie (390 px): pierwszy ekran i cała strona (do 12 ekranów).
// Użycie: node scripts/zrzuty-url.mjs <katalog> nazwa=https://adres [nazwa=https://adres ...]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const [out, ...pary] = process.argv.slice(2);
if (!out || !pary.length) {
  console.error('Użycie: node scripts/zrzuty-url.mjs <katalog> nazwa=adres ...');
  process.exit(2);
}
mkdirSync(out, { recursive: true });
const W = Number(process.env.W ?? 390);
const H = 844;

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: W, height: H },
  deviceScaleFactor: 1,
  isMobile: true,
  hasTouch: true,
  locale: 'pl-PL',
  userAgent:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
});
for (const para of pary) {
  const i = para.indexOf('=');
  const name = para.slice(0, i);
  const url = para.slice(i + 1);
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 30_000 });
    await page.waitForTimeout(2500);
    await page.evaluate(async () => {
      document.querySelectorAll('img[loading="lazy"]').forEach((im) => (im.loading = 'eager'));
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise((r) => setTimeout(r, 800));
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 500));
    });
    await page.screenshot({ path: `${out}/${name}-ekran1.png` });
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.screenshot({ path: `${out}/${name}-cala.png`, fullPage: h <= H * 12, clip: h > H * 12 ? { x: 0, y: 0, width: W, height: H * 12 } : undefined });
    console.log(`${name}: ${url} h=${h} (${(h / H).toFixed(1)} ekranu)`);
  } catch (e) {
    console.log(`${name}: BŁĄD ${String(e).slice(0, 160)}`);
  }
  await page.close();
}
await browser.close();
