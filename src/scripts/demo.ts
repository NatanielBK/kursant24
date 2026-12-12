// Demo grafiku: jedno zadanie i jedna klatka naraz. Bez animacji i bez bibliotek.
// Stuknięcie w miejsce z obrysem ([data-go]) pokazuje następną klatkę i przenosi fokus na jej polecenie,
// więc czytnik ekranu od razu je czyta. Komunikat z aplikacji (toast) idzie do regionu aria-live.
const demo = document.querySelector<HTMLElement>('[data-demo]');

if (demo) {
  const tabs = [...demo.querySelectorAll<HTMLButtonElement>('[data-tab]')];
  const zadania = [...demo.querySelectorAll<HTMLElement>('[data-zad]')];
  const live = demo.querySelector<HTMLElement>('[data-live]');

  demo.classList.add('dm--js');
  demo.querySelectorAll<HTMLElement>('[data-js]').forEach((el) => { el.hidden = false; });
  demo.querySelectorAll<HTMLElement>('[data-nojs]').forEach((el) => { el.hidden = true; });
  const lista = tabs[0]?.parentElement;
  lista?.setAttribute('role', 'tablist');
  lista?.setAttribute('aria-label', 'Zadania w demo');
  zadania.forEach((z, i) => {
    z.setAttribute('role', 'tabpanel');
    z.setAttribute('aria-labelledby', tabs[i].id);
    z.hidden = i !== 0;
    z.querySelector('[data-kl]')?.classList.add('is-on');
  });

  const ogloś = (tekst: string) => {
    if (!live) return;
    live.textContent = '';
    if (tekst) window.setTimeout(() => { live.textContent = tekst; }, 60);
  };

  const doPolecenia = (klatka: Element | null) => {
    const cmd = klatka?.querySelector<HTMLElement>('.kl__cmd');
    if (!cmd) return;
    cmd.focus({ preventScroll: true });
    const top = cmd.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.5) cmd.scrollIntoView({ block: 'start' });
  };

  const pokazKlatke = (id: string) => {
    const klatka = document.getElementById(id);
    const zad = klatka?.closest<HTMLElement>('[data-zad]');
    if (!klatka || !zad) return;
    zad.querySelectorAll('[data-kl]').forEach((k) => k.classList.toggle('is-on', k === klatka));
    if (klatka.classList.contains('kl--koniec')) {
      const tab = tabs[zadania.indexOf(zad)];
      tab?.querySelector<HTMLElement>('.dm__done')?.removeAttribute('hidden');
    }
    ogloś(klatka.dataset.toast ?? '');
    doPolecenia(klatka);
  };

  const pokazZadanie = (i: number, fokus: 'tab' | 'polecenie' | 'brak') => {
    tabs.forEach((t, j) => {
      t.setAttribute('aria-selected', String(i === j));
      t.tabIndex = i === j ? 0 : -1;
    });
    zadania.forEach((z, j) => { z.hidden = i !== j; });
    if (fokus === 'tab') tabs[i]?.focus();
    if (fokus === 'polecenie') doPolecenia(zadania[i]?.querySelector('[data-kl].is-on') ?? null);
  };

  demo.addEventListener('click', (e) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-go], [data-tab], [data-task]');
    if (!el) return;
    if (el.dataset.go) pokazKlatke(el.dataset.go);
    else if (el.dataset.tab) pokazZadanie(Number(el.dataset.tab) - 1, 'brak');
    else if (el.dataset.task) {
      const i = Number(el.dataset.task) - 1;
      const pierwsza = zadania[i]?.querySelector('[data-kl]');
      if (pierwsza) pokazKlatke(pierwsza.id);
      pokazZadanie(i, 'polecenie');
    }
  });

  // Strzałki, Home i End między zadaniami (wzorzec zakładek WAI-ARIA).
  lista?.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const n = tabs.length;
    const cel = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (cel === undefined) return;
    e.preventDefault();
    pokazZadanie(cel, 'tab');
  });
}
