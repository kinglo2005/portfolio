import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // './' makes the built site work on GitHub Pages, Netlify or any sub-folder.
  base: './',
  plugins: [react(), tailwindcss()],
})
