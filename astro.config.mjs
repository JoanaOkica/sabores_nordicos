import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import { SITE } from './src/lib/site.mjs';

export default defineConfig({
  site: SITE.origin,
  output: 'static',
  trailingSlash: 'never',

  // Security: no inline <style> / no inline <script> in the output, so the
  // Content-Security-Policy can stay strict (no 'unsafe-inline' anywhere).
  build: {
    inlineStylesheets: 'never',
    assets: 'assets',
  },

  // Performance: everything is pre-rendered HTML. No server runtime, no
  // database, no user input is ever evaluated at request time.
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },

  image: {
    // Only local images. Remote image domains are deliberately NOT allowed:
    // every photograph must be a file in this repository.
    domains: [],
    remotePatterns: [],
  },

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/lista') && !page.includes('/list') && !page.includes('/estudos/'),
      changefreq: 'weekly',
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
    build: {
      // Deterministic, content-hashed asset names -> safe long-term caching.
      assetsInlineLimit: 0,
    },
  },
});
