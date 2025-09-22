// import { defineConfig } from 'vite'

// // https://vite.dev/config/
// export default defineConfig({
//   base: '/crm/',
//   plugins: [react()],
// })

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import path from "path"

// https://vitejs.dev/config/
export default defineConfig({
  base: '/crm/',
  server: process.env.NODE_ENV === 'development' ? {
    port:5173,
    allowedHosts: ['demo.investwellfront.com', 'demo.investwellonline.com'],
    hmr: true
  } : {},

  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./crmApp"),
    },
  },
})

