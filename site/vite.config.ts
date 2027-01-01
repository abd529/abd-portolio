import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Source lives in /site. The build is written to the repo root because
// GitHub Pages serves this repo from the root of the main branch.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: '..', emptyOutDir: false, assetsDir: 'assets' },
})
