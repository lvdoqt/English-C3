import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

import react from '@astrojs/react';

export default defineConfig({
  // Static build -> deploy tĩnh lên Cloudflare Pages (không cần Worker/adapter).
  // Toàn bộ trang dùng getStaticPaths + fs lúc build time nên chạy an toàn trên Pages.
  output: 'static',
  site: 'https://lop12.com',
  base: '/anh/',
  devToolbar: {
    enabled: false,
  },
  integrations: [sitemap({
    changefreq: 'weekly',
    priority: 0.7,
    lastmod: new Date(),
    filter: (page) => !page.includes('/quiz/'),
  }), react()],
  vite: {
    plugins: [tailwindcss()],
    server: {
      proxy: {

      },
    },
    ssr: {
      noExternal: ['uuid'],
    },
  },
});