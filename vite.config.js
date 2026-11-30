import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Set VITE_BASE for GitHub Pages project sites, e.g. VITE_BASE=/portfolio_mwa/
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss()],
})
