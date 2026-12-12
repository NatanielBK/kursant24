// Lighthouse (telefon) + axe dla stron v9. Strony po kolei, jedna przeglądarka naraz.
// Użycie: node scripts/lh-axe-v9.mjs <katalog-wyjścia> [ścieżki]
// Serwer: npx astro preview --port 4491 (BASE nadpisuje adres). Lighthouse z npx (wersja przypięta).
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const BASE = process.env.BASE ?? 'http://localhost:4491/kursant24/v9';
const OUT = process.argv[2];
const pages = (process.argv[3] ?? '/,/dla-szkol/,/pilotaz/,/dla-kursantow/,/cennik/,/404/').split(',');
if (!OUT) { console.error('Podaj katalog wyjścia.'); process.exit(2); }
mkdirSync(OUT, { recursive: true });
const slug = (p) => (p === '/' ? 'index' : p.replace(/\//g, ''));
let bad = false;

// 1. Lighthouse, ustawienia domyślne (telefon, dławienie sieci i CPU).
const chromePath = chromium.executablePath();
console.log('Lighthouse (mobile): wyd. / dost. / praktyki / SEO');
for (const p of pages) {
  const out = `${OUT}/lh-${slug(p)}.json`;
  try {
    execFileSync('npx', ['--yes', 'lighthouse@12.8.2', BASE + p, '--quiet', '--output=json', `--output-path=${out}`,
      '--only-categories=performance,accessibility,best-practices,seo', '--chrome-flags=--headless=new'],
      { env: { ...process.env, CHROME_PATH: chromePath }, stdio: 'ignore' });
  } catch { /* Lighthouse bywa niezerowy przy ostrzeżeniach; liczy się plik JSON */ }
  try {
    const r = JSON.parse(readFileSync(out, 'utf8'));
    const s = ['performance', 'accessibility', 'best-practices', 'seo'].map((k) => Math.round(r.categories[k].score * 100));
    const a = r.audits;
    const extra = `LCP ${a['largest-contentful-paint'].displayValue}, CLS ${a['cumulative-layout-shift'].displayValue}, TBT ${a['total-blocking-time'].displayValue}`;
    console.log(`${p.padEnd(16)} ${s.join(' / ')}   ${extra}`);
    if (s.some((x) => x < 95)) {
      bad = true;
      // Pokaż, co obniża wynik (audyty z wagą i wynikiem < 0,9).
      for (const k of ['performance', 'accessibility', 'best-practices', 'seo']) {
        for (const ref of r.categories[k].auditRefs) {
          const au = a[ref.id];
          if (ref.weight > 0 && au.score !== null && au.score < 0.9) console.log(`    ${k}: ${ref.id} (${au.score}) ${au.displayValue ?? ''}`);
        }
      }
    }
  } catch (e) {
    bad = true;
    console.log(`${p}: brak wyniku Lighthouse (${e.message})`);
  }
}

// 2. axe przy 390 i 1440 px.
const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const browser = await chromium.launch();
console.log('\naxe (WCAG 2.2 AA): naruszenia wg wagi');
for (const w of [390, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 800 ? 844 : 900 } });
  for (const p of pages) {
    const page = await ctx.newPage();
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.addScriptTag({ content: axeSource });
    const res = await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }));
    const by = { critical: 0, serious: 0, moderate: 0, minor: 0 };
    res.violations.forEach((v) => { by[v.impact] = (by[v.impact] ?? 0) + v.nodes.length; });
    console.log(`${w} ${p.padEnd(16)} krytyczne ${by.critical}, poważne ${by.serious}, umiarkowane ${by.moderate}, drobne ${by.minor}`);
    res.violations.forEach((v) => console.log(`    ${v.impact}: ${v.id} (${v.nodes.length}) ${v.nodes[0]?.target?.join(' ')}`));
    if (by.critical || by.serious) bad = true;
    await page.close();
  }
  await ctx.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
