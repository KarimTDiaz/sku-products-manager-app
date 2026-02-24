import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  envDir: "env",
  define: {
    "process.env": process.env,
  },
  resolve: {
    alias: {
      "react-admin-firebase": path.resolve(
        __dirname,
        "node_modules/react-admin-firebase/dist/index.esm.mjs"
      ),
    },
  },
  server: {
    host: true,
    port: 5080,
  },
  base: "./",
});
