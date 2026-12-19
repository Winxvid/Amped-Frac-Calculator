import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { resolve } from 'path';

// React + Vite app. public/ assets stay at site root for logos/icons.
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // Reuse the hand-written manifest + icons in public/ (linked from index.html).
      manifest: false,
      injectRegister: 'auto',
      workbox: {
        // Precache the app shell and the assets it actually references; the
        // large unreferenced source PNGs in public/ are intentionally skipped.
        globPatterns: [
          '**/*.{js,css,html,svg,woff2}',
          'assets/**/*.{png,jpg,jpeg,webp}',
          'icon-*.png',
          'favicon*.png',
          'apple-touch-icon.png',
          'manifest.webmanifest',
        ],
        // index.html / manifest link icons as `/icon-192.png?v=2`.
        ignoreURLParametersMatching: [/^utm_/, /^fbclid$/, /^v$/],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'google-fonts-styles' },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-files',
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 3000,
    open: false,
  },
  preview: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: true,
  },
});
