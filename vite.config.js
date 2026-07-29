import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On GitHub Pages the app is served from a repo sub-path
// (https://<user>.github.io/tekrevol-health-landing/). The deploy workflow sets
// GITHUB_PAGES=true so the build uses that base; local dev and other hosts
// (Vercel/Netlify) keep base '/'. React Router reads this via import.meta.env.BASE_URL.
const base = process.env.GITHUB_PAGES ? '/tekrevol-health-landing/' : '/'

// https://vitejs.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
  server: { port: 5173, open: true },
})
