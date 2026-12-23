import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH is set by the GitHub Pages workflow so assets resolve under
// https://<user>.github.io/<repo>/ ; local dev and preview use '/'.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  build: { outDir: 'dist', assetsDir: 'assets' },
})
