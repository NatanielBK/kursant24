// Wspólne dane demonstracyjne (Szkoła ABC, szkoła wymyślona) i stałe strony.
// Używaj ich na wszystkich podstronach, żeby makiety były spójne.

export const MAIL = 'kontakt@kursant24.pl';
/** Formularz kontaktowy: Web3Forms (od 15.12.2026; FormSubmit odpowiadał 40–60 s i gubił zgłoszenia).
 *  Klucz jest publiczny z założenia (Web3Forms przyjmuje go tylko z przeglądarki).
 *  Adres odbiorcy ustawia się w panelu app.web3forms.com (konto Google Nataniela). */
export const FORM_URL = 'https://api.web3forms.com/submit';
export const FORM_KEY = '46429c0e-8a8e-4cf9-a641-db06c4689bf0';

/** Twórcy kursant24 (dane jak na v7/v9). */
export const TWORCY = [
  { imie: 'Nataniel Bujak', tel: '695 472 572', mail: 'nataniel@kursant24.pl' },
  { imie: 'Bartłomiej Ganszczyk', tel: '519 301 939', mail: 'bartlomiej@kursant24.pl' },
];

/** Adnotacja przy makietach: szkoła i dane są wymyślone. */
export const FIKCJA = 'Szkoła ABC oraz wszystkie osoby i dane widoczne na makietach są przykładowe i wymyślone.';

export const SZKOLA = {
  nazwa: 'Szkoła ABC',
  podpis: 'SZKOŁA JAZDY · PRZYKŁAD',
  adres: 'szkola-abc.kursant24.pl',
  subdomena: 'szkola-abc',
};

/** Nawigacja. Header pokazuje tylko te podstrony, których plik istnieje w src/pages. */
export const NAWIGACJA: { tytul: string; sciezka: string }[] = [
  { tytul: 'Funkcje', sciezka: 'funkcje' },
  { tytul: 'Jak to działa', sciezka: 'jak-to-dziala' },
  { tytul: 'Bezpieczeństwo', sciezka: 'bezpieczenstwo' },
  { tytul: 'Wdrożenie', sciezka: 'wdrozenie' },
  { tytul: 'FAQ', sciezka: 'faq' },
];
// Przycisk „Umów prezentację” prowadzi do kontakt/ (gdy plik src/pages/kontakt.astro istnieje), inaczej do #kontakt na głównej.

/** Statusy zajęć w grafiku, dokładnie jak w aplikacji. */
export const STATUSY: Record<string, { nazwa: string; kolor: string }> = {
  wait: { nazwa: 'Czeka na kursanta', kolor: 'var(--st-wait)' },
  ok: { nazwa: 'Potwierdzone', kolor: 'var(--st-ok)' },
  mark: { nazwa: 'Do oznaczenia', kolor: 'var(--st-mark)' },
  done: { nazwa: 'Obecność potwierdzona', kolor: 'var(--st-done)' },
  abs: { nazwa: 'Nieobecność', kolor: 'var(--st-abs)' },
  stu: { nazwa: 'Kursant odwołał', kolor: 'var(--st-stu)' },
  off: { nazwa: 'Odwołane', kolor: 'var(--st-off)' },
};

export const TYPY_ZAJEC = ['Jazda', 'Wykład', 'Egzamin wewnętrzny', 'Egzamin państwowy'];

export const INSTRUKTORZY: Record<string, { imie: string; skrot: string; kat: string; kolor: string }> = {
  tn: { imie: 'Tomasz Nowak', skrot: 'TN', kat: 'B', kolor: 'var(--i-tn)' },
  kw: { imie: 'Katarzyna Wójcik', skrot: 'KW', kat: 'B', kolor: 'var(--i-kw)' },
  rk: { imie: 'Robert Kaczmarek', skrot: 'RK', kat: 'A, C', kolor: 'var(--i-rk)' },
};

export const WLASCICIEL = { imie: 'Marek Lewandowski', skrot: 'ML' };

// Kursanci wg zespol/PLAN.md
export const KURSANCI = [
  { imie: 'Anna Kowalska', kat: 'B', godz: 18, z: 30, instr: 'tn' },
  { imie: 'Kacper Wiśniewski', kat: 'B', godz: 22, z: 30, instr: 'kw' },
  { imie: 'Julia Mazur', kat: 'B', godz: 9, z: 30, instr: 'tn' },
  { imie: 'Natalia Dąbrowska', kat: 'B', godz: 26, z: 30, instr: 'kw' },
  { imie: 'Michał Zieliński', kat: 'A', godz: 12, z: 20, instr: 'rk' },
  { imie: 'Oliwia Pawlak', kat: 'C', godz: 6, z: 20, instr: 'rk' },
];

export const POJAZDY = [
  { nazwa: 'Toyota Yaris', rej: 'SG 4821K', kat: 'B' },
  { nazwa: 'Skoda Fabia', rej: 'SG 7305M', kat: 'B' },
  { nazwa: 'Honda CB500F', rej: 'SG 1192A', kat: 'A' },
  { nazwa: 'MAN TGL', rej: 'SG 6610C', kat: 'C' },
];

/** Inicjały do awatarów. */
export const inicjaly = (s: string) => s.split(' ').map((x) => x[0]).join('').slice(0, 2).toUpperCase();
