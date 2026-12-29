import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 6106 },
  build: {
    rolldownOptions: {
      input: {
        catalogue: fileURLToPath(new URL('./index.html', import.meta.url)),
        preview: fileURLToPath(new URL('./preview.html', import.meta.url)),
        wide: fileURLToPath(new URL('./wide.html', import.meta.url)),
        site: fileURLToPath(new URL('./site.html', import.meta.url)),
        auth: fileURLToPath(new URL('./auth.html', import.meta.url)),
        bloom: fileURLToPath(new URL('./v2.html', import.meta.url)),
        bloomSite: fileURLToPath(new URL('./v2-site.html', import.meta.url)),
        liquidSite: fileURLToPath(new URL('./liquid-site.html', import.meta.url)),
        liquidAuth: fileURLToPath(new URL('./liquid-auth.html', import.meta.url)),
        liquidApp: fileURLToPath(new URL('./liquid-app.html', import.meta.url)),
        press: fileURLToPath(new URL('./press.html', import.meta.url)),
        line: fileURLToPath(new URL('./line.html', import.meta.url)),
        almanac: fileURLToPath(new URL('./almanac.html', import.meta.url)),
      },
    },
  },
})
