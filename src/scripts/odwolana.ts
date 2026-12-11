// Demo odwołanej jazdy: pokazuje jeden krok naraz. Bez animacji, bez przewijania strony.
// Fokus idzie na nagłówek nowego kroku, więc czytnik ekranu od razu go czyta.
const demo = document.querySelector<HTMLElement>('[data-demo]');

if (demo) {
  const steps = [...demo.querySelectorAll<HTMLElement>('[data-step]')];
  demo.classList.add('demo--js');
  demo.querySelectorAll<HTMLElement>('[data-js]').forEach((el) => { el.hidden = false; });
  demo.querySelectorAll<HTMLElement>('[data-nojs]').forEach((el) => { el.hidden = true; });

  const wariant = (w: string) => {
    demo.querySelectorAll<HTMLElement>('[data-w]').forEach((el) => { el.hidden = el.dataset.w !== w; });
  };

  const pokaz = (n: number) => {
    steps.forEach((s, i) => s.classList.toggle('is-on', i === n));
    steps[n]?.querySelector<HTMLElement>('h3')?.focus();
  };

  demo.addEventListener('click', (e) => {
    const btn = (e.target as Element).closest<HTMLButtonElement>('[data-go]');
    if (!btn) return;
    if (btn.dataset.wariant) wariant(btn.dataset.wariant);
    pokaz(Number(btn.dataset.go));
  });
}
