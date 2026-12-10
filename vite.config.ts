import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Caminhos relativos: o site funciona em qualquer subpasta,
  // como https://gnpsantos.github.io/meurepo/ no GitHub Pages.
  base: './',
})
