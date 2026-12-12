# Wskazówki dla agentów (v9)

- Przed zmianami przeczytaj `DESIGN.md` (koncepcja v9 „rozkład jazdy linii L”, decyzje) i `README.md` (uruchomienie, testy, podgląd).
- Treść wspólna jest w `src/data/content.ts`, teksty stron w plikach `src/pages/*.astro` (żeby dało się je czytać jak list). Po polsku, z polskimi znakami, krótkie zdania. Bez myślników („—”, „–”) w widocznym tekście, bez wymyślonych opinii, logotypów, liczb klientów i cen.
- Fakty o aplikacji sprawdzaj w kodzie osk-app. Jeśli funkcji nie ma, dopisz ją do listy „Czego kursant24 jeszcze nie robi” (`nieRobi` w `content.ts`) i zmień datę `stan`.
- Zero ruchu przy przewijaniu: bez GSAP, bez ScrollTrigger, bez przypinania sekcji, bez Lenisa. JS tylko lekki (vanilla, `src/scripts/`), a każda funkcja musi działać bez JS w prostszej formie (`[data-js]` ukryte bez JS, `[data-nojs]` widoczne).
- Hover tylko w `@media (hover: hover)`, z lustrzanym `:focus-visible`. Przyciski co najmniej 44 px, tekst co najmniej 16 px.
- Nie wracaj do: eyebrow nad nagłówkiem, bento, gradientów i poświat, szkła, trzech równych kart z ikonami, ramek laptopa, karuzel, ciemnych pasów CTA, sloganów typu „Koniec z zeszytem.”.
- QA zawsze na buildzie produkcyjnym (`npx astro build`, `npx astro preview --port 4491`), potem `scripts/test-demo-v9.mjs`, `scripts/qa-v9.mjs` i `scripts/lh-axe-v9.mjs` (README). Na Macu Nataniela: `nice -n 10`, jedna przeglądarka naraz, nic nie otwierać na ekranie.
- Podgląd v9 idzie tylko do katalogu `v9/` gałęzi `gh-pages` (`scripts/deploy-gh-pages-v9.mjs`, potem `scripts/sprawdz-zywo-v9.mjs`). Nie ruszaj korzenia gh-pages (tam jest v7), katalogów `v8/` i `v10/`, domeny kursant24.pl, DNS ani Cloudflare bez wyraźnego polecenia.
- Metafora rozkładu jest w formie (tablica, przystanek, trasa), nie w etykietach: „Cennik”, „Kontakt”, a nie „Taryfa”, „Przewoźnik”. Godziny w tablicach krojem Barlow Condensed, zawsze w jednej linii.
- Nie modyfikuj `../strona` ani innych worktree.
