// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Isi SITE_URL saat domain sudah siap, misalnya:
// SITE_URL=https://atomicstudio.id npm run build
// Sitemap, canonical, dan hreflang absolut hanya diaktifkan jika SITE_URL tersedia.
const site = process.env.SITE_URL;

export default defineConfig({
  site: site || undefined,
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  i18n: {
    defaultLocale: 'id',
    locales: ['id', 'en'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
  integrations: site ? [sitemap()] : [],
  vite: {
    plugins: [tailwindcss()],
  },
});
