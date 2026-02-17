import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { TanStackRouterVite } from '@tanstack/router-plugin/vite';
import svgr from 'vite-plugin-svgr';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    TanStackRouterVite(), // ✅ File-based routing
    react(),
    svgr(), // ✅ SVG as React components
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  envDir: './env', // Look for .env files in the env/ folder
  build: {
    outDir: 'dist', // Output to apps/admin/dist
    emptyOutDir: true,
  },
  server: {
    port: 5081,
  },
});
