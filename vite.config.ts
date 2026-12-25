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
        // Precache the app shell, hashed assets, self-hosted fonts, and PWA icons.
        globPatterns: [
          '**/*.{js,css,html,svg,woff,woff2}',
          'assets/**/*.{png,jpg,jpeg,webp}',
          'icon-*.png',
          'favicon*.png',
          'apple-touch-icon.png',
          'manifest.webmanifest',
        ],
        // index.html / manifest link icons with a cache-busting `v` parameter.
        ignoreURLParametersMatching: [/^utm_/, /^fbclid$/, /^v$/],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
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
    sourcemap: 'hidden',
  },
});
