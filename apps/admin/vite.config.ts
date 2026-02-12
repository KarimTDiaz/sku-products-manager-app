import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  envDir: "env",
  define: {
    "process.env": process.env,
  },
  server: {
    host: true,
    port: 5080,
  },
  base: "./",
});
