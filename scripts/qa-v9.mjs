// QA v9 na telefonie: poziome przewijanie (z winowajcami), tekst < 16 px, cele dotyku < 44 px,
// błędy konsoli. Każda strona z JS i bez JS. Plus pocięte zrzuty całej strony (po jednym ekranie).
// Użycie: node scripts/qa-v9.mjs <katalog-wyjścia> [szerokości, np. 360,390] [ścieżki]
// Serwer: npx astro preview --port 4491 (BASE nadpisuje adres, bez końcowego ukośnika).
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

// Piąty argument (albo zmienna BASE) podmienia adres, np. https://natanielbk.github.io/kursant24/v9
const BASE = process.argv[5] ?? process.env.BASE ?? 'http://localhost:4491/kursant24/v9';
const OUT = process.argv[2];
const widths = (process.argv[3] ?? '360,390').split(',').map(Number);
const pages = (process.argv[4] ?? '/,/dla-szkol/,/dla-kursantow/,/cennik/,/pilotaz/,/nie-ma/').split(',');
const CIECIE = process.env.CIECIE !== '0';
if (!OUT) { console.error('Podaj katalog wyjścia.'); process.exit(2); }
mkdirSync(OUT, { recursive: true });
const slug = (p) => (p === '/' ? 'glowna' : p.replace(/\//g, ''));
const H = 844;

const browser = await chromium.launch();
let bad = false;
for (const js of [true, false]) {
  for (const w of widths) {
    const ctx = await browser.newContext({ viewport: { width: w, height: H }, deviceScaleFactor: 1, javaScriptEnabled: js, locale: 'pl-PL' });
    for (const p of pages) {
      const page = await ctx.newPage();
      const errors = [];
      page.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(String(e)));
      await page.goto(BASE + p, { waitUntil: 'networkidle' });
      if (js) {
        await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = 'eager')));
        await page.waitForLoadState('networkidle');
        await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => null))));
      }
      const m = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const widenie = (el) => {
          const s = getComputedStyle(el);
          return s.display !== 'none' && s.visibility !== 'hidden' && el.getClientRects().length > 0;
        };
        const opis = (el) => `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''}`;
        const szerokie = [];
        const male = [];
        const dotyk = [];
        for (const el of document.body.querySelectorAll('*')) {
          if (!widenie(el) || el.closest('.sr-only, [hidden], .mobile-menu')) continue;
          const r = el.getBoundingClientRect();
          const przyciete = () => {
            for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
              const ox = getComputedStyle(a).overflowX;
              if (ox !== 'visible') { const ar = a.getBoundingClientRect(); if (ar.right <= vw + 0.5 && ar.left >= -0.5) return true; }
            }
            return false;
          };
          if ((r.right > vw + 0.5 || r.left < -0.5) && !przyciete()) szerokie.push(`${opis(el)} [${Math.round(r.left)}..${Math.round(r.right)}]`);
          const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          if (hasText) {
            const fs = parseFloat(getComputedStyle(el).fontSize);
            if (fs < 16) male.push(`${opis(el)} ${fs}px „${el.textContent.trim().slice(0, 30)}”`);
          }
          if (el.matches('a, button, input, select, textarea, label:has(input)')) {
            if (el.matches('p a, li a:not(.btn), dd a, td a, .lines a, .people a') && !el.matches('.btn')) continue; // linki w tekście
            if (el.matches('input[type=checkbox], input[type=radio]') && el.closest('label')) continue;
            if (r.height < 44 || r.width < 44) dotyk.push(`${opis(el)} ${Math.round(r.width)}x${Math.round(r.height)} „${el.textContent.trim().slice(0, 24)}”`);
          }
        }
        return { vw, sw: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight, szerokie, male, dotyk };
      });
      const over = m.sw > m.vw;
      const tag = `${js ? 'js' : 'nojs'} ${w} ${p}`;
      console.log(`${tag.padEnd(26)} h=${m.h} (${(m.h / H).toFixed(1)} ekr.) przewijanie_w_poziomie=${over ? 'TAK sw=' + m.sw : 'nie'} błędy=${errors.length} mały_tekst=${m.male.length} małe_cele=${m.dotyk.length}`);
      if (over) m.szerokie.slice(0, 20).forEach((s) => console.log('   szerokie:', s));
      m.male.slice(0, 8).forEach((s) => console.log('   tekst:', s));
      m.dotyk.slice(0, 8).forEach((s) => console.log('   dotyk:', s));
      errors.forEach((e) => console.log('   BŁĄD', e));
      if (over || errors.length || m.male.length) bad = true;
      if (CIECIE && js && w === 390) {
        const n = Math.min(Math.ceil(m.h / H), 14);
        for (let i = 0; i < n; i++) {
          const y = i * H;
          await page.screenshot({ path: `${OUT}/${slug(p)}-${String(i + 1).padStart(2, '0')}.png`, fullPage: true, clip: { x: 0, y, width: w, height: Math.min(H, m.h - y) } });
        }
      }
      if (!js && w === 390 && CIECIE) {
        await page.screenshot({ path: `${OUT}/nojs-${slug(p)}-01.png` });
      }
      await page.close();
    }
    await ctx.close();
  }
}
await browser.close();
process.exit(bad ? 1 : 0);
