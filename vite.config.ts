import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
// vite.config.ts
import tailwindcss from '@tailwindcss/vite';


// https://vite.dev/config/
export default defineConfig({
  base:'/dieroller/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
})
