// Formularz wyceny: bez serwera. Buduje treść e-maila i otwiera pocztę (mailto:).
// Bez JS działa sam atrybut action="mailto:".
import { site } from '../data/content';

const form = document.querySelector<HTMLFormElement>('[data-cennik]');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const v = (k: string) => String(data.get(k) || 'nie podano');
    const lines = [
      'Dzień dobry, proszę o wycenę kursant24.',
      '',
      `Szkoła: ${v('szkola')}`,
      `Miasto: ${v('miasto')}`,
      `Instruktorów: ${v('instruktorzy')}`,
      `Kursantów w miesiącu: ${v('kursanci')}`,
      `Kategorie: ${data.getAll('kategorie').join(', ') || 'nie podano'}`,
      `E-mail: ${v('email')}`,
      `Telefon: ${v('telefon')}`,
    ];
    const subject = `Wycena kursant24: ${v('szkola')}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  });
}
