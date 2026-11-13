import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // Dev: brauzer faqat Vite bilan gaplashadi, Vite esa backend'ga uzatadi (CORS yo'q)
  const target = env.VITE_PROXY_TARGET || "http://localhost:3007";

  return {
    plugins: [react()],
    server: {
      port: 5000,
      proxy: {
        "/api": {
          target,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ""),
        },
        "/socket.io": { target, ws: true, changeOrigin: true },
      },
    },
  };
});
