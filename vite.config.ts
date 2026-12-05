import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves project sites from /<repo>/, so that build needs the prefix.
// Vercel serves from the domain root, so it must not have one. Vercel sets VERCEL=1
// during its build, which lets both hosts share one config.
const REPO = 'Om-bharadwa-Business-analyst-resume-'
const isVercel = Boolean(process.env.VERCEL)

export default defineConfig(({ command }) => ({
  base:
    process.env.VITE_BASE ??
    (command === 'build' && !isVercel ? `/${REPO}/` : '/'),
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    cssMinify: 'lightningcss',
  },
}))
