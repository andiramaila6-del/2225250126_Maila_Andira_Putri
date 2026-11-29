// vite.config.js
// Pengaturan Vite (alat untuk menjalankan & membangun aplikasi).
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import lumiDevApi from './scripts/vite-plugin-lumi.mjs';

export default defineConfig({
  // './' agar aplikasi tetap jalan walau diunggah ke sub-folder (mis. GitHub Pages)
  base: './',
  plugins: [
    react(),
    // Server /api/lumi untuk localhost (hanya saat npm run dev; di Vercel memakai api/lumi.js)
    lumiDevApi(),
    // Plugin PWA: membuat manifest + service worker otomatis saat "npm run build"
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'PythaPals — Petualangan Seru Mengenal Tripel Pythagoras',
        short_name: 'PythaPals',
        description: 'Belajar Tripel Pythagoras dengan seru bersama Lumi.',
        lang: 'id',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#FBFAFF',
        theme_color: '#B9A7F5',
        icons: [
          { src: 'icons/ikon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/ikon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/ikon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Semua file hasil build disimpan agar bisa dibuka offline
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        // Alamat server Lumi tidak boleh dijawab dari cache offline
        navigateFallbackDenylist: [/^\/api\//],
      },
    }),
  ],
  test: {
    include: ['tests/**/*.test.js'],
  },
});
