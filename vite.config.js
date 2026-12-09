import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this repo from /portfolio/; Vercel serves from root.
  // eslint-disable-next-line no-undef
  base: process.env.VERCEL ? '/' : '/portfolio/',
  plugins: [react()],
})
