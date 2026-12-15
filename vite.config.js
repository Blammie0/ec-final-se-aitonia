import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// На GitHub Pages сайт лежит в подпапке /ec-final-se-aitonia/, на Vercel и локально в корне.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/ec-final-se-aitonia/' : '/',
  plugins: [react()],
})
