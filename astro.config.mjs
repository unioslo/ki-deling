import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://unioslo.github.io',
  base: '/ki-deling',
  output: 'static',
  integrations: [mdx()],
  i18n: {
    defaultLocale: 'nb',
    locales: ['nb', 'en'],
    routing: { prefixDefaultLocale: false }, // / = norsk, /en/ = engelsk
  },
});