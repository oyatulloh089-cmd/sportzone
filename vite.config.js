import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  // GitHub Pages'da /sportzone/ yo'lida joylashadi; lokal dev esa ildizda ishlaydi.
  base: command === "build" ? "/sportzone/" : "/",
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
}));
