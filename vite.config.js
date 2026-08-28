import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import Sitemap from 'vite-plugin-sitemap'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    Sitemap({
      hostname: 'https://diamondpestcontrolpvt.com',
      dynamicRoutes: [
        '/about', '/services', '/all-services', '/clients',
        '/service/cockroaches', '/service/termites', '/service/bed-bugs',
        '/service/rodents', '/service/mosquitoes', '/service/ants',
        '/service/wood-borer', '/service/bird-control', '/service/fly-control',
        '/service/commercial', '/service/general', '/service/home-service',
        '/service/lizard-control', '/service/herbal-pest-control',
        '/book', '/pricing', '/guide', '/blog', '/faq', '/contact', '/reviews'
      ]
    })
  ],
})
