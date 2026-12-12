// Wspólna blokada przeglądarki na całego Maca (zasady nocy 11/12.12): mkdir /tmp/playwright-1112.lock,
// ponawianie co 30 s, blokada starsza niż 30 min jest martwa. Uruchamia podane polecenie i zwalnia blokadę.
// Użycie: node scripts/blokada.mjs node scripts/zrzuty-v9.mjs ...
import { mkdirSync, rmSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const LOCK = process.env.LOCK ?? '/tmp/playwright-1112.lock';
const [cmd, ...args] = process.argv.slice(2);
if (!cmd) {
  console.error('Podaj polecenie.');
  process.exit(2);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (;;) {
  try {
    mkdirSync(LOCK);
    break;
  } catch {
    try {
      const age = Date.now() - statSync(LOCK).mtimeMs;
      if (age > 30 * 60 * 1000) {
        console.log('Blokada starsza niż 30 min, usuwam.');
        rmSync(LOCK, { recursive: true, force: true });
        continue;
      }
    } catch {}
    console.log('Przeglądarka zajęta, czekam 30 s.');
    await sleep(30_000);
  }
}
let code = 1;
try {
  code = spawnSync(cmd, args, { stdio: 'inherit' }).status ?? 1;
} finally {
  rmSync(LOCK, { recursive: true, force: true });
}
process.exit(code);
