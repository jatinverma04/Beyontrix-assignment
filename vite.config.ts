import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths so the build works on any host, including a sub-path like GitHub Pages.
  base: './',
  plugins: [react(), tailwindcss()],
})
