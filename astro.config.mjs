// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// v9: podgląd na GitHub Pages pod /kursant24/v9/. Linki wewnętrzne idą przez u() z content.ts,
// fonty i obrazy przez Vite, więc base działa bez przepisywania ścieżek po buildzie.
// canonical i og:url wskazują kursant24.pl (Base.astro obcina base).
export default defineConfig({
  site: 'https://kursant24.pl',
  base: '/kursant24/v9/',
  trailingSlash: 'always',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })]
});
