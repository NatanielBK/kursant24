// Wspólne dane demonstracyjne (OSK Elka Gliwice) i stałe strony.
// Używaj ich na wszystkich podstronach, żeby makiety były spójne.

export const DEMO = 'https://demo.kursant24.pl';
export const MAIL = 'kontakt@kursant24.pl';

export const SZKOLA = {
  nazwa: 'OSK Elka Gliwice',
  podpis: 'SZKOŁA JAZDY · GLIWICE',
  adres: 'szkola-elka.kursant24.pl',
  subdomena: 'szkola-elka',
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
