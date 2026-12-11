# kursant24 v8: DESIGN

Zastępuje opis v5 i v7 (premium SaaS, ciemny hero, szkło, bento, karuzele). Pełny research i audyt v7 leżą poza repo: `agent-dashboard/agent-workspace/otton/kursant-v8/` (`AUDYT-v7.md`, `RESEARCH.md`, `KONCEPCJA.md`).

## Kierunek

To strona dwóch konkretnych ludzi, którzy robią program dla szkół jazdy i sami odbierają telefon. Zamiast obietnic pokazujemy prawdziwe rzeczy z aplikacji: wtorek w szkole, odwołaną jazdę, kartę zajęć, potwierdzenie wpłaty. Każda ma podpis „dane przykładowe”. Wygląd bierze się z papierów i tablic szkoły jazdy (grafik w tabeli, kartka A4, znak L), a nie z katalogu SaaS.

## Co jest na stronie

1. **Telefon z imieniem zawsze na widoku.** Na telefonie w nagłówku jest „Zadzwoń” obok „Menu”. W hero numer Nataniela jako przycisk i numer Bartłomieja pod spodem. Na /pilotaz/ obie osoby stoją przed formularzem.
2. **Hero to pytanie z życia szkoły** („Kursant odwołał jazdę o 12:30. Kto ją weźmie?”) i obok demo, które na nie odpowiada.
3. **Demo „Odwołana jazda”** (`OdwolanaJazda.astro`, `src/scripts/odwolana.ts`). Cztery kroki: wiadomość w czacie, wybór trzech osób z listy oczekujących, propozycja u kursanta (Przyjmij albo Odrzuć), pełny grafik. Reguły z kodu osk-app. Bez JS to zwykła lista czterech kroków.
4. **Zrzut z numerkami** (`Shot.astro`) zamiast ramek urządzeń: pulpit właściciela i ekran instruktora z opisem punkt po punkcie obok.
5. **Prawdziwe papiery** (`Kartki.astro`): karta zajęć, harmonogram rat, potwierdzenie wpłaty, raport szkoły. Na telefonie i tablecie powiększony wycinek kartki (rubryki da się przeczytać) i link „Zobacz całą kartkę”, od 960 px cztery całe kartki A4. Opis zwykłym tekstem pod kartką. Wycinek ustawiają `x`, `y` (lewy górny róg w procentach kartki) w tablicy `kartki` w `src/pages/index.astro`. Okno ma 48% szerokości kartki, więc kolumny muszą się zmieścić w tym pasie bez ucinania.
6. **List od twórców** zamiast ciemnego pasa CTA. Szeryfowy krój tylko tutaj.
7. **„Czego kursant24 jeszcze nie robi”** z datą stanu, na /dla-szkol/.
8. **Dzień w szkole jako grafik godzin** na /dla-szkol/ (7:30 pulpit, 12:15 odwołana jazda, 21:40 pytanie w czacie) i **przycisk dla wspólnika**: na komputerze drukuje (`@media print`, odpowiedzi FAQ otwierają się do druku), na telefonie „Wyślij wspólnikowi” otwiera systemowe udostępnianie linku. Przycisk tylko z JS.
9. **Formularz pilotażu bez serwera.** Z JS składa gotową wiadomość i daje dwa przyciski: SMS do Nataniela albo e-mail. Nic nie otwiera się samo. Bez JS formularz otwiera pocztę (`mailto:`). Liczba kursantów nie jest zaznaczona z góry, „Co dalej” stoi przed formularzem.
10. **Stopka nie powtarza kontaktów na stronach, które je już pokazują.** Na /pilotaz/ i /cennik/ (wizytówki z telefonami są na stronie) stopka podaje tylko imiona twórców (`stopkaKontakty={false}` w `Base.astro`). Link do zdawalnosc.pl stoi poza listą stron serwisu i pokazuje adres, dokąd prowadzi. Wszystkie linki otwierają się w tej samej karcie.

## Typografia, kolor, kształt

- **Tekst i nagłówki:** Atkinson Hyperlegible Next. Wyraźne I, l, 1 i 0, cyfry tabelaryczne w godzinach. Tekst 18 px na telefonie.
- **List:** Brygada 1918 (polska antykwa, OFL), tylko w tej sekcji.
- **Ołówek:** krój `olowek` tylko w numerkach na zrzutach (i w „404”). Zdań nim nie piszemy: odręczne dopiski były trudne do przeczytania i wyglądały na ozdobnik.
- **Wielkość:** tekst co najmniej 16 px, także podpisy i znaczniki. Zrzut telefonu na telefonie w skali 1:1 (do 390 px), na komputerze 296 px.
- **Kolor:** biel, płaski niebieski znaku L (`#0b4fd8`), granatowy tekst. Czerwony znaczy „odwołane albo brakuje”, zielony „potwierdzone”, tak jak w aplikacji. Bez gradientów, poświat, kolorowych cieni i kremowego tła.
- **Kształt:** rogi 4 px, linie 1 px jak w tabeli, kartki A4 z twardym płaskim cieniem.
- **Układ:** do lewej, asymetrycznie (szeroka kolumna i wąski margines na komputerze). Na telefonie jedna kolumna, około 6 ekranów na stronę.

## Zasady, których pilnujemy

- Zero ruchu przy przewijaniu i zero przypinania. W CSS nie ma ani jednej animacji czy `transition`: hover i fokus zmieniają się od razu, więc `prefers-reduced-motion` nie ma czego wyłączać.
- Każda funkcja JS ma wersję bez JS: demo jako lista, „Menu” jako link do nawigacji w stopce, formularze przez `mailto:` z walidacją przeglądarki, druk i udostępnianie tylko z JS.
- Bez wymyślonych liczb, opinii, logotypów i cen. Zrzuty i kartki mają podpis „dane przykładowe”.
- Teksty krótkimi zdaniami, bez myślników „—” i „–”, bez form rodzajowych wobec czytelnika.

## Co zniknęło z v7

Eyebrow z czerwoną kropką, ciemny hero z poświatą i szumem, szklany header, laptop z telefonem i pływającymi chipami, bento, trzy równe karty ról, gradientowe pigułki, ciemne pasy CTA, karuzele, slogany z kropką („Koniec z zeszytem.”), składnia „X, zero Y”, liczby z pulpitu demo bez podpisu, Inter.
