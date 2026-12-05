import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves project sites from /<repo>/, so the production build needs
// that prefix. Dev and preview stay at the root for convenience.
const REPO = 'Om-bharadwa-Business-analyst-resume-'

export default defineConfig(({ command }) => ({
  base: process.env.VITE_BASE ?? (command === 'build' ? `/${REPO}/` : '/'),
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    cssMinify: 'lightningcss',
  },
}))
