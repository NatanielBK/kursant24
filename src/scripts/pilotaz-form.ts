// Formularz „zostaw numer”: bez serwera. Sprawdza pola, składa treść i otwiera pocztę (mailto:).
// Bez JS formularz i tak działa: przeglądarka otwiera pocztę z polami w treści.
import { site } from '../data/content';

const form = document.querySelector<HTMLFormElement>('[data-pilotaz]');
const done = document.querySelector<HTMLElement>('[data-gotowe]');

if (form && done) {
  form.noValidate = true; // z JS własne komunikaty, bez JS walidacja przeglądarki
  const err = form.querySelector<HTMLElement>('[data-blad]')!;
  const fields = [...form.querySelectorAll<HTMLInputElement>('input[required]')];
  const mark = (f: HTMLInputElement) => f.toggleAttribute('aria-invalid', !f.checkValidity());
  fields.forEach((f) => f.addEventListener('blur', () => f.hasAttribute('aria-invalid') && mark(f)));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    fields.forEach(mark);
    const bad = fields.find((f) => !f.checkValidity());
    if (bad) { err.hidden = false; bad.focus(); return; }
    err.hidden = true;

    const data = new FormData(form);
    const rows: [string, string][] = [
      ['Szkoła', `${data.get('szkola')}, ${data.get('miasto')}`],
      ['Osoba', String(data.get('osoba'))],
      ['Telefon', String(data.get('telefon'))],
      ['Kursantów w roku', String(data.get('kursanci') ?? 'nie podano')],
    ];
    const body = ['Dzień dobry, proszę o telefon w sprawie prezentacji kursant24.', '', ...rows.map(([k, v]) => `${k}: ${v}`)].join('\n');
    const subject = `Prezentacja kursant24: ${data.get('szkola')}`;

    const dl = done.querySelector('[data-podsumowanie]')!;
    dl.replaceChildren(...rows.flatMap(([k, v]) => {
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      return [dt, dd];
    }));
    form.hidden = true;
    done.hidden = false;
    done.focus();
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
