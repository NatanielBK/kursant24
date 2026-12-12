// Treść wspólna strony v9 („rozkład jazdy linii L”): nawigacja, twórcy, stopka, pytania.
// Teksty stron leżą w plikach stron, żeby dało się je czytać jak list. Fakty wyłącznie z v8
// (sprawdzone tam w kodzie osk-app, stan na 11.12.2026). Bez wymyślonych liczb, opinii, cen i klientów.
// Bez myślników w widocznym tekście.

export const site = {
  name: 'kursant24',
  role: 'program dla szkół jazdy',
  url: 'https://kursant24.pl',
  email: 'kontakt@kursant24.pl',
  description:
    'kursant24 to program dla szkół jazdy: grafik jazd instruktorów, kursanci z kodem od szkoły, czat z propozycją terminu, wpłaty i karta zajęć w PDF. Robią go Nataniel Bujak i Bartłomiej Ganszczyk. Pilotaż: 30 dni za darmo.',
};

// Ścieżka wewnętrzna z base (podgląd stoi pod /kursant24/v9/). Zawsze podawać ścieżkę od „/”.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (p: string) => `${BASE}${p}`;
// Ścieżka strony bez base, do zaznaczania bieżącej pozycji w menu i do canonical.
export const bezBase = (pathname: string) => pathname.slice(BASE.length) || '/';

// Data, na którą opisujemy stan aplikacji („czego jeszcze nie ma”). Zmieniać razem z treścią.
export const stan = { iso: '2026-12-11', tekst: '11 grudnia 2026' };

export const nav = [
  { href: '/dla-szkol/', label: 'Dla szkół' },
  { href: '/dla-kursantow/', label: 'Dla kursantów' },
  { href: '/cennik/', label: 'Cennik' },
];
export const cta = { href: '/pilotaz/', label: 'Umów prezentację' };

// Link tel: z numeru zapisanego ze spacjami.
export const tel = (phone: string) => `tel:+48${phone.replace(/\s/g, '')}`;

export const credits = {
  label: 'Twórcy',
  org: 'NBK Projects',
  items: [
    { name: 'Nataniel Bujak', first: 'Nataniel', phone: '695 472 572', email: 'nataniel@kursant24.pl' },
    { name: 'Bartłomiej Ganszczyk', first: 'Bartłomiej', phone: '519 301 939', email: 'bartlomiej@kursant24.pl' },
  ],
};

export const footer = {
  line: 'Program dla szkół jazdy.',
  status: 'Projekt w fazie testów, przed uruchomieniem.',
  copy: '© 2026 kursant24',
};

// Czego aplikacja dziś nie robi. Sprawdzone w kodzie (v8): SMS i e-mail nie wychodzą, płatności online
// nie ma, trybu offline nie ma, powiadomienia są tylko w aplikacji (dzwonek).
export const nieRobi = [
  { t: 'Płatności online', d: 'Wpłaty w biurze zapisujesz ręcznie.' },
  { t: 'SMS-y i e-maile do kursantów', d: 'Przypomnienia są w aplikacji, pod dzwonkiem.' },
  { t: 'Praca bez internetu', d: 'Bez zasięgu obecność zaznacza się po powrocie.' },
  { t: 'Zapisy na egzamin w WORD', d: 'Kursant zapisuje się jak dotąd, przez Info-Car albo profil kandydata.' },
  { t: 'Urzędowy wzór karty zajęć', d: 'Karta w PDF to wydruk wpisów z aplikacji.' },
];

export const pytaniaSzkoly = [
  {
    q: 'Moi instruktorzy nie lubią telefonów.',
    a: 'Instruktor ma w telefonie trzy rzeczy: jazdy na dziś, obecność i czat. Na prezentacji pokażemy to na telefonie instruktora, nie na rzutniku.',
  },
  {
    q: 'Kto widzi dane kursantów?',
    a: 'Właściciel i biuro widzą całą szkołę. Instruktor widzi swoje zajęcia i swoich kursantów. Kursant widzi tylko siebie.',
  },
  {
    q: 'A cyfrowa karta kursanta?',
    a: 'Przepisy o niej są w przygotowaniu i nie znamy ich ostatecznej treści, więc nie obiecujemy, że kursant24 je spełni. Dziś instruktor zaznacza obecność, kursant potwierdza jazdę hasłem, a z tych wpisów powstaje karta zajęć w PDF.',
  },
  {
    q: 'Kursanci są w połowie kursu.',
    a: 'Dodajesz ich z godzinami, które już wyjeździli. Licznik liczy dalej od tego miejsca.',
  },
  {
    q: 'Czy biuro może mieć własne konto?',
    a: 'Tak. Jest osobna rola biura, obok właściciela, instruktora i kursanta.',
  },
  {
    q: 'Na jak długo jest umowa?',
    a: 'Na czas pilotażu to abonament miesięczny, który kończysz w każdej chwili. Pierwsze 30 dni nic nie płacisz.',
  },
];

export const pytaniaKursanci = [
  { q: 'Ile kosztuje aplikacja?', a: 'Dla Ciebie nic. Płaci szkoła jazdy.' },
  { q: 'Kod nie działa albo minęło 7 dni.', a: 'Poproś szkołę o nowy kod. Stary przestaje działać po 7 dniach.' },
  { q: 'Muszę coś pobierać ze sklepu?', a: 'Nie. kursant24 działa w przeglądarce na telefonie.' },
  { q: 'Kto widzi moje dane?', a: 'Twoja szkoła jazdy i Twój instruktor. Inni kursanci nie widzą Twoich danych.' },
];

export const pilotaz = {
  sizes: ['1 do 10', '11 do 30', '31 do 60', 'ponad 60'],
  consent: 'Zgadzam się na kontakt w sprawie prezentacji kursant24. Dane posłużą tylko do odpowiedzi na to zgłoszenie.',
};

export const cennik = {
  categories: ['AM', 'A1', 'A2', 'A', 'B', 'B+E', 'C', 'C+E', 'D', 'T'],
};
