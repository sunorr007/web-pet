import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  // 自定义域名 fenghongtech.cn 的站点根路径
  base: "/",
  plugins: [react()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        home: path.resolve(__dirname, "index.html"),
        about: path.resolve(__dirname, "about/index.html"),
        petBoarding: path.resolve(__dirname, "pet-boarding/index.html"),
        catFeeding: path.resolve(__dirname, "cat-feeding/index.html"),
        dogWalking: path.resolve(__dirname, "dog-walking/index.html"),
        petSitterPlatform: path.resolve(__dirname, "pet-sitter-platform/index.html"),
        petServicePartner: path.resolve(__dirname, "pet-service-partner/index.html"),
      },
    },
  },
});
