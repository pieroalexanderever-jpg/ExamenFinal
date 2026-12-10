import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// El proxy reenvía /api a la API externa y evita problemas de CORS en desarrollo
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://universities.hipolabs.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
