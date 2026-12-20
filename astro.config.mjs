import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  output: 'static',
  site: 'https://lop12.com',
  base: '/anh/',
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      filter: (page) => !page.includes('/quiz/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
