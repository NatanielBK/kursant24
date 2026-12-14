import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://natanielbk.github.io',
  base: '/kursant24/v11/',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
});
