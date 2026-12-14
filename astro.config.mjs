import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domyślnie build pod domenę kursant24.pl (Cloudflare Pages, repo kursant24/main-website).
// Podgląd na GitHub Pages: K24_PODGLAD=1 npm run build  →  natanielbk.github.io/kursant24/v11/
const podglad = !!process.env.K24_PODGLAD;

export default defineConfig({
  site: podglad ? 'https://natanielbk.github.io' : 'https://kursant24.pl',
  base: podglad ? '/kursant24/v11/' : '/',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  integrations: podglad ? [] : [sitemap({ filter: (page) => !page.includes('/404') })],
});
