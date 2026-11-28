import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The oldest browsers the UI runs in: the ES2023 built-ins it uses (toSorted and the like) are there from
    // these on. Vite only rewrites syntax for older ones; it doesn't add missing built-ins.
    target: ['chrome110', 'edge110', 'firefox115', 'safari16'],
    outDir: '../cmd/healthmon/web/dist',
    emptyOutDir: true,
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        ws: true,
      },
    },
  },
})
