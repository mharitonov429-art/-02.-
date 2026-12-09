import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://xn--02-glchq4agm.xn--p1ai',
  output: 'static',
  integrations: [
    sitemap({ filter: (page) => !page.includes('/strahovanie') })
  ]
});
