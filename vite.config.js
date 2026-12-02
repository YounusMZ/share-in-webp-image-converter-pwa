import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [VitePWA({
    registerType: 'autoUpdate',
    injectRegister: false,

    pwaAssets: {
      disabled: false,
      config: true,
    },

    manifest: {
      id: "/",
      start_url: "/",
      scope: "/",
      name: 'share-webp',
      short_name: 'ShareWebP',
      display: "standalone",
      orientation: "portrait",
      description: 'Quickly share pictures in WebP',
      theme_color: '#ffffff',
      background_color: "#ffffff",
      icons: [
          {
            src: "/icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any"
          }
        ],
      share_target: {
        action: "/",
        method: "POST",
        enctype: "multipart/form-data",
        params: {
          files: [
            {
              "name": "images",
              "accept": [
                "image/*"
              ]
            }
          ]
        }
      }
    },

    workbox: {
      globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
      cleanupOutdatedCaches: true,
      clientsClaim: true,
    },

    devOptions: {
      enabled: false,
      navigateFallback: 'index.html',
      suppressWarnings: true,
      type: 'module',
    },
  })],
})
