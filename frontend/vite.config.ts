import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In development the Vite server proxies /api to the FastAPI backend, so the browser
// talks to a single origin (no CORS friction, and camera works on http://localhost).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { "/api": { target: process.env.VITE_BACKEND_URL ?? "http://127.0.0.1:8000", changeOrigin: true } },
  },
});
