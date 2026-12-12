# kursant24: strona v9

Statyczna strona programu kursant24 dla właścicieli szkół jazdy. Wersja 9 wygląda jak rozkład jazdy linii L: tablica z godzinami jazd instruktora w hero, komunikat o odwołanej jeździe krok po kroku, trasa kursanta od zapisu do egzaminu, wydruki A4. Koncepcja i decyzje: `DESIGN.md`.

Strony: `/` (główna), `/dla-szkol/`, `/pilotaz/` (formularz mailto), `/dla-kursantow/`, `/cennik/` (bez cen, formularz o wycenę) i 404.

Podgląd: https://natanielbk.github.io/kursant24/v9/ (noindex). v8 jest pod `/kursant24/v8/`, v7 w korzeniu `/kursant24/`.

## Stack

Astro 7 (statyczny build), `astro:assets` (WebP z `srcset`), `@astrojs/sitemap`. `base: '/kursant24/v9/'` jest w `astro.config.mjs`, linki wewnętrzne idą przez `u()` z `src/data/content.ts`. Bez GSAP, bez animacji, bez ClientRouter. Lekki vanilla JS w `src/scripts/` (menu, komunikat „Odwołana jazda”, formularze), każda z tych rzeczy działa też bez JS. Fonty lokalne w `src/fonts/` (licencje OFL w `public/fonts/`): Atkinson Hyperlegible Next (tekst) i Barlow Condensed (nagłówki, godziny, etykiety). Zrzuty aplikacji: `src/assets/zrzuty/` (dane przykładowe z konta demo).

## Uruchomienie

Wymagany Node 22+.

```sh
npm install
nice -n 10 npx astro build             # wynik w dist/
npx astro preview --port 4491          # http://localhost:4491/kursant24/v9/
```

## Testy i kontrola jakości

Wszystko na buildzie produkcyjnym serwowanym na `:4491`. Na laptopie: `nice -n 10` i jedna przeglądarka naraz (`node scripts/blokada.mjs <polecenie>`).

```sh
node scripts/test-demo-v9.mjs                       # komunikat z JS (oba warianty, fokus) i bez JS, menu, formularz /pilotaz/
node scripts/qa-v9.mjs <katalog> 360,390 [ścieżki] [adres]
                                                    # zrzuty 390 px, przewijanie w poziomie, tekst < 16 px, cele < 44 px, z JS i bez JS
node scripts/zrzuty-desktop-v9.mjs <katalog>        # zrzuty 1440 x 900
node scripts/lh-axe-v9.mjs <katalog>                # Lighthouse mobile i axe przy 390 i 1440 px
node scripts/sprawdz-zywo-v9.mjs [--czekaj]         # na żywo: strony i wszystkie zasoby 200, ścieżki pod /kursant24/v9/, noindex
```

Przebieg 12.12.2026 (noc): Lighthouse mobile 99 / 100 / 100 / 100 na 6 stronach, axe 0 naruszeń przy 390 i 1440 px, zero przewijania w poziomie przy 360 i 390 px z JS i bez JS, zero błędów konsoli, test komunikatu, menu i formularza OK. Na żywo 47 zasobów i linków, wszystkie 200.

## Podgląd v9 na GitHub Pages

```sh
nice -n 10 npx astro build
node scripts/deploy-gh-pages-v9.mjs    # dist-v9/: noindex na każdej stronie, bez robots.txt, kontrola ścieżek
```

Ścieżek nie trzeba przepisywać, bo `base` jest już w buildzie. Zawartość `dist-v9/` idzie do katalogu `v9/` gałęzi `gh-pages` przez tymczasowy worktree (`git worktree add --detach <tmp> origin/gh-pages`), commit, `git push origin HEAD:refs/heads/gh-pages`, potem `git worktree remove <tmp>`. Korzeń (v7), `v8/` i `v10/` zostają nietknięte. `.nojekyll` w korzeniu gh-pages musi zostać. Nieistniejący adres pod `/v9/` pokazuje 404 z korzenia (v7), bo GitHub Pages ma jedną stronę 404 na repo.

## Wdrożenie na domenę kursant24.pl

Ta gałąź jest zbudowana pod podkatalog. Przed wdrożeniem na domenę trzeba zmienić `base` na `'/'` w `astro.config.mjs`, zbudować od nowa i powtórzyć testy. DNS, `CNAME` i Settings → Pages tylko po decyzji Nataniela.

## Do sprawdzenia przed publikacją

- Formularze `/pilotaz/` i `/cennik/` wysyłają przez `mailto:` na `kontakt@kursant24.pl` (bez backendu). Skrzynka musi istnieć.
- Tablica w hero i komunikat to przykład (Tomasz Nowak, Natalia Baran, Kacper Malinowski i inni), podpisany „Dane przykładowe”. Natalia i Kacper są z demo v8, reszta imion jest nowa.
- Lista „Czego kursant24 jeszcze nie robi” ma datę (`stan` w `content.ts`). Zmieniać razem z aplikacją.
