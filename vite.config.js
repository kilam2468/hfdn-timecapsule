import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true
  },
  preview: {
    port: 4174,
    host: true,
    allowedHosts: ['hfdn.dev', 'www.hfdn.dev', 'localhost']
  }
})
