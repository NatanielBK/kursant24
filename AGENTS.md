# Wskazówki dla agentów (v8)

- Przed zmianami przeczytaj `DESIGN.md` (koncepcja v8, decyzje) i `README.md` (uruchomienie, testy, podgląd).
- Treść wspólna jest w `src/data/content.ts`, teksty stron w plikach `src/pages/*.astro` (żeby dało się je czytać jak list). Po polsku, z polskimi znakami, krótkie zdania. Bez myślników („—”, „–”) w widocznym tekście, bez wymyślonych opinii, logotypów, liczb klientów i cen.
- Fakty o aplikacji sprawdzaj w kodzie osk-app. Jeśli funkcji nie ma, dopisz ją do listy „Czego kursant24 jeszcze nie robi” (`nieRobi` w `content.ts`) i zmień datę `stan`.
- Zero ruchu przy przewijaniu: bez GSAP, bez ScrollTrigger, bez przypinania sekcji, bez Lenisa. JS tylko lekki (vanilla, `src/scripts/`), a każda funkcja musi działać bez JS w prostszej formie (`[data-js]` ukryte bez JS, `[data-nojs]` widoczne).
- Hover tylko w `@media (hover: hover)`, z lustrzanym `:focus-visible`. Przyciski co najmniej 44 px, tekst co najmniej 16 px.
- Nie wracaj do: eyebrow nad nagłówkiem, bento, gradientów i poświat, szkła, trzech równych kart z ikonami, ramek laptopa, karuzel, ciemnych pasów CTA, sloganów typu „Koniec z zeszytem.”.
- QA zawsze na buildzie produkcyjnym (`npm run build`, `npx astro preview --port 4481`), potem `scripts/test-demo-v8.mjs`, `scripts/qa-v8.mjs` i `scripts/lh-axe-v8.mjs` (README). Na Macu Nataniela: `nice -n 10`, jedna przeglądarka naraz, nic nie otwierać na ekranie.
- Podgląd v8 idzie tylko do katalogu `v8/` gałęzi `gh-pages` (`scripts/deploy-gh-pages-v8.mjs`). Nie ruszaj korzenia gh-pages (tam jest v7), domeny kursant24.pl, DNS ani Cloudflare bez wyraźnego polecenia.
- Nie modyfikuj `../strona` ani innych worktree.
