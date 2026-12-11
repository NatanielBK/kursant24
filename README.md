# kursant24: strona v8

Statyczna strona programu kursant24 dla właścicieli szkół jazdy. Wersja 8 ma wyglądać jak strona dwóch konkretnych ludzi, a nie szablon: pokazuje prawdziwe rzeczy z aplikacji (odwołaną jazdę, pulpit, ekran instruktora, wydruki A4), telefon z imieniem jest zawsze na widoku, a na końcu strony głównej jest list od twórców. Koncepcja i decyzje: `DESIGN.md`.

Strony: `/` (główna), `/dla-szkol/`, `/pilotaz/` (formularz mailto), `/dla-kursantow/`, `/cennik/` (bez cen, formularz o wycenę) i 404.

Podgląd: https://natanielbk.github.io/kursant24/v8/ (noindex). Wersja v7 zostaje pod https://natanielbk.github.io/kursant24/.

## Stack

Astro 7 (statyczny build), `astro:assets` (WebP z `srcset`), `@astrojs/sitemap`. Bez GSAP, bez animacji przy przewijaniu, bez ClientRouter. Lekki vanilla JS w `src/scripts/` (menu, demo „Odwołana jazda”, formularze); każda z tych rzeczy działa też bez JS. Fonty lokalne w `public/fonts/`: Atkinson Hyperlegible Next (tekst), Brygada 1918 (tylko list), `olowek` (dopiski). Zrzuty aplikacji: `src/assets/zrzuty/` (dane przykładowe z konta demo).

## Uruchomienie

Wymagany Node 22+.

```sh
npm install
npm run build                       # wynik w dist/
npx astro preview --port 4481       # http://localhost:4481
```

## Testy i kontrola jakości

Wszystko na buildzie produkcyjnym serwowanym na `:4481` (inny adres: zmienna `BASE`). Na laptopie na baterii: `nice -n 10` i jedna przeglądarka naraz.

```sh
node scripts/test-demo-v8.mjs                      # demo „Odwołana jazda” z JS (oba warianty, fokus) i bez JS, menu, formularz /pilotaz/
node scripts/qa-v8.mjs <katalog> 360,390,768,1440 /,/dla-szkol/,/pilotaz/,/dla-kursantow/,/cennik/,/404/
                                                   # pełne zrzuty, poziomy scroll, błędy konsoli, wysokość w ekranach
node scripts/lh-axe-v8.mjs <katalog>               # Lighthouse mobile (npx lighthouse@12.8.2) i axe przy 390 i 1440 px
```

Przebieg 11.12.2026 (wieczór): Lighthouse mobile 97 do 100 / 100 / 100 / 100 na wszystkich 6 stronach, axe 0 naruszeń przy 390 i 1440 px, zero poziomego scrolla przy 360, 390, 768 i 1440 px, zero błędów konsoli, test demo, menu i formularza 41/41.

## Podgląd v8 na GitHub Pages

```sh
npm run build                          # dist/ pod domenę kursant24.pl (bez zmian dla produkcji)
node scripts/deploy-gh-pages-v8.mjs    # dist-v8/ z przepisanymi ścieżkami na /kursant24/v8/ i noindex
```

Zawartość `dist-v8/` kopiujesz do katalogu `v8/` w worktree gałęzi `gh-pages` (`../kursant24-gh-pages`), commit, `git push origin gh-pages`. Korzeń gałęzi (v7) zostaje nietknięty. `.nojekyll` w korzeniu gh-pages musi zostać, bo inaczej GitHub Pages pominie `_astro/`. Nieistniejący adres pod `/v8/` pokazuje stronę 404 z korzenia (v7), bo GitHub Pages ma jedną stronę 404 na repo.

Stary skrypt `scripts/deploy-gh-pages.mjs` (podgląd w korzeniu `/kursant24/`) zostaje bez zmian.

## Wdrożenie na domenę kursant24.pl

Bez zmian względem v7: DNS (A/AAAA GitHub Pages, CNAME `www`), plik `CNAME`, Settings → Pages z buildem produkcyjnym (`npm run build`, bez przepisywania ścieżek), Enforce HTTPS. `public/robots.txt` jest produkcyjny. Tego nie robi się bez wyraźnej decyzji Nataniela.

## Do sprawdzenia przed publikacją

- Formularze `/pilotaz/` i `/cennik/` wysyłają przez `mailto:` na `kontakt@kursant24.pl` (bez backendu). Skrzynka musi istnieć. Z JS formularz składa treść maila i otwiera program pocztowy.
- List od twórców na stronie głównej: Nataniel i Bartłomiej mają go przeczytać i poprawić własnymi słowami.
- Lista „Czego kursant24 jeszcze nie robi” ma datę (`stan` w `content.ts`). Zmieniać razem z aplikacją.
