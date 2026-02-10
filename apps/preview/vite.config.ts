import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { TanStackRouterVite } from '@tanstack/router-plugin/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    TanStackRouterVite(), // ✅ File-based routing
    react(),
  ],
  build: {
    outDir: 'dist', // Output to apps/admin/dist
    emptyOutDir: true,
  },
  server: {
    port: 3000,
  },
})
