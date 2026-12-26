import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // O mesmo atalho do vercel.json, para o computador.
  server: { proxy: { "/api/app": { target: "https://api.nexusqg.tech", changeOrigin: true } } },
  preview: { proxy: { "/api/app": { target: "https://api.nexusqg.tech", changeOrigin: true } } },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
