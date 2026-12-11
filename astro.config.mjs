// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// v10 stoi jako podgląd pod natanielbk.github.io/kursant24/v10/, więc domyślny base to /kursant24/v10/.
// Build pod domenę kursant24.pl: BASE_PATH=/ npm run build. Linki w kodzie idą przez u() z content.ts.
const base = process.env.BASE_PATH ?? '/kursant24/v10/';

// https://astro.build/config
export default defineConfig({
  site: 'https://kursant24.pl',
  base,
  trailingSlash: 'ignore',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })]
});
