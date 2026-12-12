// Test demo „Odwołana jazda” na stronie głównej: z JS (klikanie krok po kroku, oba warianty)
// i bez JS (wszystkie kroki widoczne jako lista). Plus formularz /pilotaz/ bez JS.
// Użycie: node scripts/test-demo-v9.mjs   (serwer: npx astro preview --port 4491, BASE nadpisuje adres)
import { chromium } from 'playwright';

const BASE = process.env.BASE ?? 'http://localhost:4491/kursant24/v9';
const fails = [];
const ok = (cond, msg) => { console.log(`${cond ? 'OK  ' : 'FAIL'} ${msg}`); if (!cond) fails.push(msg); };

const browser = await chromium.launch();

// 1. Z JS
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });

  const demo = page.locator('[data-demo]');
  const steps = demo.locator('[data-step]');
  const stan = () => steps.evaluateAll((els) => els.map((e) => ({ on: e.classList.contains('is-on'), vis: e.offsetParent !== null })));
  const fokus = () => page.evaluate(() => {
    const a = document.activeElement;
    const s = a?.closest('[data-step]');
    return a?.tagName === 'H3' && s ? [...document.querySelectorAll('[data-demo] [data-step]')].indexOf(s) : -1;
  });
  const wariant = (w) => demo.locator(`[data-w="${w}"]`).first().isVisible();

  ok(await demo.evaluate((d) => d.classList.contains('demo--js')), 'JS: demo ma klasę demo--js');
  ok(await demo.locator('[data-nojs]').first().isHidden(), 'JS: elementy [data-nojs] ukryte');
  let s = await stan();
  ok(s.length === 4, `JS: 4 kroki (jest ${s.length})`);
  ok(s[0].on && s.filter((x) => x.vis).length === 1, 'JS: na starcie widać tylko krok 1');

  for (const w of ['a', 'b']) {
    await demo.locator('[data-go="1"]').click();
    s = await stan();
    ok(s[1].on && s[1].vis && !s[0].vis, `JS/${w}: po „Odwołaj” widać krok 2`);
    ok((await fokus()) === 1, `JS/${w}: fokus na nagłówku kroku 2`);
    await demo.locator('[data-go="2"]').click();
    s = await stan();
    ok(s[2].on && s[2].vis, `JS/${w}: widać krok 3 (propozycja dla Kacpra)`);
    ok((await fokus()) === 2, `JS/${w}: fokus na nagłówku kroku 3`);
    await demo.locator(`[data-go="3"][data-wariant="${w}"]`).click();
    s = await stan();
    ok(s[3].on && s[3].vis, `JS/${w}: widać krok 4 (grafik pełny)`);
    ok((await fokus()) === 3, `JS/${w}: fokus na nagłówku kroku 4`);
    const other = w === 'a' ? 'b' : 'a';
    ok((await wariant(w)) && !(await wariant(other)), `JS/${w}: widać wariant ${w}, ukryty ${other}`);
    await demo.locator('[data-go="0"]').click();
    s = await stan();
    ok(s[0].on && s.filter((x) => x.vis).length === 1, `JS/${w}: „Od początku” wraca do kroku 1`);
    ok((await fokus()) === 0, `JS/${w}: fokus na nagłówku kroku 1`);
  }
  // Menu na telefonie z JS: przycisk otwiera panel, Escape zamyka i oddaje fokus.
  const burger = page.locator('button[data-menu-open]');
  ok(await burger.isVisible(), 'JS: przycisk „Menu” widoczny');
  ok((await page.locator('[data-menu-nojs]').count()) === 0, 'JS: link „Menu” bez JS usunięty');
  await burger.click();
  ok(await page.locator('#menu').isVisible(), 'JS: „Menu” otwiera panel');
  ok((await burger.getAttribute('aria-expanded')) === 'true', 'JS: aria-expanded=true po otwarciu');
  await page.keyboard.press('Escape');
  ok(await page.locator('#menu').isHidden(), 'JS: Escape zamyka panel');
  ok(await burger.evaluate((b) => b === document.activeElement), 'JS: fokus wraca na „Menu”');

  ok(errors.length === 0, `JS: brak błędów w konsoli (${errors.length})`);
  errors.forEach((e) => console.log('  ERR', e));
  await ctx.close();
}

// 2. Bez JS
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const demo = page.locator('[data-demo]');
  const vis = await demo.locator('[data-step]').evaluateAll((els) => els.map((e) => e.offsetParent !== null && e.getBoundingClientRect().height > 0));
  ok(vis.length === 4 && vis.every(Boolean), 'Bez JS: wszystkie 4 kroki widoczne jako lista');
  ok(await demo.locator('[data-nojs]').first().isVisible(), 'Bez JS: widać opis przycisków ([data-nojs])');
  ok((await demo.locator('[data-js]').evaluateAll((els) => els.every((e) => e.hidden))), 'Bez JS: przyciski [data-js] ukryte');
  ok(await demo.locator('[data-w="a"]').first().isVisible(), 'Bez JS: widać wariant „Przyjmij”');

  // Menu bez JS: linki nawigacji muszą być osiągalne (stopka albo nagłówek).
  const navLinks = await page.locator('a[href="/kursant24/v9/dla-szkol/"]').evaluateAll((els) => els.filter((e) => e.offsetParent !== null).length);
  ok(navLinks > 0, `Bez JS: widoczny link do /dla-szkol/ (${navLinks})`);
  ok(await page.locator('button[data-menu-open]').isHidden(), 'Bez JS: martwy przycisk „Menu” ukryty');
  const menuLink = page.locator('a[data-menu-nojs]');
  ok((await menuLink.isVisible()) && (await menuLink.getAttribute('href')) === '#nawigacja', 'Bez JS: „Menu” to link do nawigacji w stopce');
  ok((await page.locator('#nawigacja').count()) === 1, 'Bez JS: cel #nawigacja istnieje');

  // Formularz pilotażu bez JS: mailto i wymagane pola.
  await page.goto(BASE + '/pilotaz/', { waitUntil: 'networkidle' });
  const form = page.locator('form[data-pilotaz]');
  ok((await form.getAttribute('action'))?.startsWith('mailto:'), 'Bez JS: formularz /pilotaz/ ma action mailto:');
  const req = await form.locator('[required]').count();
  ok(req >= 5, `Bez JS: formularz ma wymagane pola (${req})`);
  ok(await form.locator('button[type="submit"], input[type="submit"]').first().isVisible(), 'Bez JS: przycisk wysyłki widoczny');
  // Druk na /dla-szkol/ ma być ukryty bez JS (window.print nie zadziała).
  await page.goto(BASE + '/dla-szkol/', { waitUntil: 'networkidle' });
  ok(await page.locator('[data-druk]').isHidden(), 'Bez JS: przycisk „Wydrukuj” ukryty');
  await ctx.close();
}

await browser.close();
console.log(fails.length ? `\n${fails.length} błędów` : '\nWszystko OK');
process.exit(fails.length ? 1 : 0);
