# kursant24 v9: DESIGN

Kierunek „Rozkład jazdy linii L”. Zastępuje opis v8 (strona dwóch ludzi z papierami i listem od twórców), który został na gałęzi `v8` (`git show v8:DESIGN.md`). Research, trzy kierunki, wybór i samokrytyka leżą poza repo: `agent-dashboard/agent-workspace/otton/kursant-v9/` (`KONCEPCJA.md`, `RESEARCH-v9-web.md`, `KRYTYKA-v9.md`).

## Kierunek

„Rozkład jazd” to po polsku jednocześnie grafik szkoły i tablica na przystanku. Strona wygląda jak rozkład jazdy: kolumna godzin z wielką cyfrą, minuty obok, przypisy literami, żółty pas przystanku, kwadrat z numerem linii. Znak L z dachu auta szkoły jest numerem linii. Główną rzeczą programu jest grafik jazd, więc strona pokazuje grafik, a nie opowiada o nim.

Granica: metafora jest w formie (układ, krój, przypisy), a etykiety i zdania mówią wprost („Cennik”, „Kontakt”, „Biuro klika jeden przycisk”). Żart tylko na 404 („Tego przystanku nie ma na trasie”). Konsekwentna gra słów w każdej etykiecie wyglądała na AI i myliła (KRYTYKA-v9.md, pkt 9).

## Elementy

1. **Przystanek** (`Przystanek.astro`, a na głównej wpisany w hero): żółty pas z kwadratem L, mała linia „Linia L, …” i nazwa strony. Jedna linia nazwy na telefonie.
2. **Tablica** (`figure.tablica`): nagłówek z kwadratem L, tabela godzina i minuty, stopka z przypisem i „Dane przykładowe”. W hero jazdy instruktora Tomasza Nowaka we wtorek, z odwołaną jazdą i przyjęciem z listy oczekujących. Godziny i statusy Barlow Condensed.
3. **Komunikat** (`Komunikat.astro`, `src/scripts/odwolana.ts`): odwołana jazda jako „komunikat o zmianie” w żółtej kartce z płaskim cieniem. Z JS cztery kroki po kolei (w kroku 3 dwa warianty: kursant przyjmuje albo odrzuca), bez JS cztery kroki pod sobą. Krok 1 bez tablicy, żeby nie powtarzać hero.
4. **Trasa** (`ol.trasa` na głównej): sześć przystanków od zapisu do egzaminu, kwadraty na linii, kto robi dany krok w jednej linii z nazwą.
5. **Rozkład dnia** (`ol.dzien` na /dla-szkol/): dzień szkoły od 7:30 do 21:40 w kolumnie godzin. Godzina zawsze w jednej linii (`white-space: nowrap`).
6. **Kartki** (`Kartki.astro`): tytuł, opis, wycinek kartki A4, link „Zobacz całą kartkę”. Na telefonie wycinek 16:9 liczony w `cqw` (`container-type: inline-size`), więc `x` i `y` w tablicy `kartki` (`src/pages/index.astro`) to prawdziwe procenty kartki 910×1287, a wycinek ma 47,6% jej szerokości. Od 600 px dwie kolumny z subgridem, od 960 px cztery całe kartki.
7. **Taryfa** (`/cennik/`): tabela „od czego zależy cena” bez cen. Do 479 px wiersze jako bloki na całą szerokość.
8. **Stopka**: „Kontakt” i „Strony”. Na /, /pilotaz/ i /cennik/ bez powtórki telefonów (`stopkaKontakty={false}`).

## Typografia, kolor, kształt

- **Barlow Condensed** (600 i 700) na nagłówki, godziny, numery linii, etykiety i statusy w tablicach. **Atkinson Hyperlegible Next** na tekst, 18 px na telefonie. W zwykłym tekście zostaje jego przekreślone zero, w tablicach są zwykłe zera Barlow.
- **Kolor** (`tokens.css`): biały papier, czarny druk (`#121417`). Żółty sygnałowy `#ffd21f` tylko na pasie przystanku, nagłówku tablicy i komunikacie. Niebieski znaku L `#0b4fd8` dla kwadratu linii, przycisków i linków. Czerwony `#b3261e` tylko „odwołane”, zielony `#13703b` tylko „przyjęte”.
- **Kształt:** rogi 2 px, linie 1 px i 3 px jak na wydruku rozkładu, jeden płaski cień (`--shadow-pin`) na kartce komunikatu i potwierdzeniu formularza. Bez gradientów, poświat i szkła.

## Zasady, których pilnujemy

- Zero ruchu: w CSS nie ma `transition` ani `animation`.
- Każda funkcja JS ma wersję bez JS: komunikat jako lista kroków, „Menu” jako link do nawigacji w stopce, formularze przez `mailto:`, druk tylko z JS.
- Bez wymyślonych liczb, opinii, logotypów i cen. Fakty tylko z v8 (`content.ts`). Przykłady mają podpis „Dane przykładowe”.
- Teksty krótkimi zdaniami, bez myślników „—” i „–”.

## Co zniknęło z v8

List od twórców i krój Brygada 1918, ołówek `olowek`, hero z pytaniem „Kto ją weźmie?”, akapit przed demo bez nagłówka, siódmy przystanek trasy (odwołana jazda, bo jest w komunikacie).
