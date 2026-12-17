import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Convierte Vida en una app instalable que funciona sin internet
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/favicon-48.png'],
      manifest: {
        name: 'Vida',
        short_name: 'Vida',
        description: 'Agenda, hábitos, meditación y diario estoico. Pensá en tu yo dentro de 10 años y actuá hoy.',
        lang: 'es-AR',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#212830',
        theme_color: '#4b79ab',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,woff2}'],
        // Solo la fuente para alfabeto latino (las demás no se usan)
        globIgnores: ['**/*cyrillic*', '**/*greek*', '**/*vietnamese*', '**/icon-source.png'],
        navigateFallback: '/index.html',
      },
    }),
  ],
})
