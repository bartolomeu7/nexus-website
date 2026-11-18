import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    // Desenvolvimento local: o navegador nao confia no certificado interno do Caddy, entao o Vite repassa /nexus ao backend
    // (so em `npm run dev`; veja .env.development, que aponta VITE_STATUS_URL para /nexus/...). Producao usa a URL absoluta.
    proxy: {
      "/nexus": { target: process.env.NEXUS_DEV_TARGET || "https://localhost", changeOrigin: true, secure: false },
    },
  },
});
