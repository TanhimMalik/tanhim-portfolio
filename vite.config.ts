import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Logos stay separate lazy files. Inlined, they would be in both the HTML and the script.
    assetsInlineLimit: 0,
    rollupOptions: {
      input: ['index.html', 'work/callback/index.html', 'work/shipyard/index.html', 'work/soldra/index.html'],
    },
  },
  server: {
    port: 5190,
    strictPort: true,
  },
})
