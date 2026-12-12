// Jedna przeglądarka Playwright naraz na całym Macu (zasada nocy 11/12.12): blokada katalogiem.
// mkdir co 30 s; blokada starsza niż 30 min jest martwa i zostaje usunięta. Zwolnienie zaraz po użyciu.
import { mkdirSync, rmSync, statSync } from 'node:fs';

const LOCK = process.env.PW_LOCK ?? '/tmp/playwright-1112.lock';
const MARTWA_MS = 30 * 60 * 1000;

export async function zajmij() {
  for (;;) {
    try {
      mkdirSync(LOCK);
      const zwolnij = () => { try { rmSync(LOCK, { recursive: true, force: true }); } catch {} };
      process.on('exit', zwolnij);
      for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { zwolnij(); process.exit(130); });
      return zwolnij;
    } catch (e) {
      if (e.code !== 'EEXIST') throw e;
      try {
        if (Date.now() - statSync(LOCK).mtimeMs > MARTWA_MS) {
          console.log(`Blokada ${LOCK} starsza niż 30 min, usuwam.`);
          rmSync(LOCK, { recursive: true, force: true });
          continue;
        }
      } catch {}
      console.log(`Przeglądarka zajęta (${LOCK}), czekam 30 s.`);
      await new Promise((r) => setTimeout(r, 30_000));
    }
  }
}
