import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild
    ? { copyPublicDir: false }
    : { rollupOptions: { input: ["index.html", "socialsell-ai/index.html", "privacy/index.html", "404.html"] } },
}));
