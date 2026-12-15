import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const pagesBase = '/tesla-parameters-frontend/';

export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? pagesBase : '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        id: mode === 'pages' ? pagesBase : '/',
        name: 'Параметры Tesla',
        short_name: 'Tesla',
        lang: 'ru',
        description: 'Параметры потребления энергии Tesla Model S',
        start_url: './',
        scope: './',
        display: 'standalone',
        theme_color: '#171a20',
        background_color: '#ffffff',
        icons: [
          { src: 'icons/pwa-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{html,js,css,jpg,png,svg,mp4}'],
        navigateFallbackDenylist: [/^\/(?:api|s3)(?:\/|$)/],
      },
    }),
  ],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    proxy: {
      '^/api(?:/|$)': {
        target: process.env.TESLA_API_URL || 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '^/s3(?:/|$)': {
        target: process.env.TESLA_MINIO_URL || 'http://127.0.0.1:9000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/s3/, '/tesla-parameters'),
      },
    },
  },
}));
