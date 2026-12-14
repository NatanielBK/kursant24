// Treść FAQ (PLAN.md, sekcja 5). Odpowiedź = lista fragmentów: tekst albo link.
import { MAIL } from '../wspolne/dane';

export type Fragment = string | { t: string; href: string; zewn?: boolean };
export interface Pytanie { q: string; a: Fragment[] }
export interface Grupa { id: string; tytul: string; pytania: Pytanie[] }

export const faqGrupy = (base: string): Grupa[] => [
  {
    id: 'wspolpraca',
    tytul: 'Współpraca i cena',
    pytania: [
      { q: 'Ile kosztuje kursant24?', a: ['Cenę ustalamy indywidualnie, pod wielkość szkoły. ', { t: 'Umów prezentację', href: `${base}kontakt/` }, ' albo ', { t: 'napisz', href: `mailto:${MAIL}` }, ', a wycenę przygotujemy pod Twoją szkołę.'] },
      { q: 'Czy mogę najpierw zobaczyć aplikację?', a: ['Tak. Na prezentacji pokazujemy ją na żywo w każdej roli: właściciel, menedżer, instruktor i kursant. Na życzenie udostępniamy też wersję demonstracyjną. ', { t: 'Umów prezentację', href: `${base}kontakt/` }, '.'] },
      { q: 'Jak wygląda start współpracy?', a: ['Rozmowa, wycena, przygotowanie Twojej instancji i adresu, przeniesienie kursantów, start. Szczegóły są na stronie ', { t: 'Wdrożenie', href: `${base}wdrozenie/` }, '.'] },
      { q: 'Kto stoi za kursant24?', a: ['NBK Projects. Piszesz bezpośrednio do zespołu, który robi aplikację: ', { t: MAIL, href: `mailto:${MAIL}` }, '.'] },
    ],
  },
  {
    id: 'dane',
    tytul: 'Dane i bezpieczeństwo',
    pytania: [
      { q: 'Gdzie są dane mojej szkoły?', a: ['W osobnej instancji aplikacji, przygotowanej tylko dla Twojej szkoły. Nie leżą w jednej bazie z danymi innych szkół.'] },
      { q: 'Czy szkoła ma własny adres?', a: ['Tak, w rodzaju szkola-twojanazwa.kursant24.pl, z logo i nazwą szkoły na ekranie logowania.'] },
      { q: 'Jak to wygląda z RODO?', a: ['Szkoła jest administratorem danych, my przetwarzamy je na podstawie umowy powierzenia. Umowa jest dostępna w aplikacji.'] },
    ],
  },
  {
    id: 'aplikacja',
    tytul: 'Aplikacja',
    pytania: [
      { q: 'Czy aplikacja sama układa grafik?', a: ['Tak. „Ułóż automatycznie” proponuje jazdy według godzin zaznaczonych przez kursantów, czasu pracy instruktorów i zasad szkoły. Propozycje zatwierdzasz Ty.'] },
      { q: 'Czy obsługuje raty?', a: ['Tak. Należność dodajesz jednorazowo albo w ratach. Zaległe raty widać w zakładce „Po terminie” i na pulpicie.'] },
      { q: 'Jakie kategorie prawa jazdy obsługuje?', a: ['W aplikacji prowadzisz kursantów i pojazdy kategorii A, B i C, z liczbą godzin dla każdej kategorii.'] },
      { q: 'Co widzi instruktor?', a: ['Swoje jazdy, swoich kursantów, czat i oznaczanie obecności po każdej jeździe.'] },
    ],
  },
  {
    id: 'kursanci',
    tytul: 'Kursanci',
    pytania: [
      { q: 'Czy kursant musi coś instalować?', a: ['Aplikacja działa na telefonie i w przeglądarce. Kursant loguje się kodem, który dostaje od szkoły.'] },
      { q: 'Co kursant widzi w aplikacji?', a: ['Najbliższą jazdę, postęp godzin, płatności, czat ze szkołą i ogłoszenia. Sam zaznacza, kiedy może jeździć.'] },
    ],
  },
];

export const tekst = (a: Fragment[]) => a.map((f) => (typeof f === 'string' ? f : f.t)).join('');
