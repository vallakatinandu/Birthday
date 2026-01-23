import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),

    // 📱 PWA Configuration
    VitePWA({
      registerType: "autoUpdate",
      devOptions: {
        enabled: false, // enable PWA in dev mode
      },
      includeAssets: [
        "favicon.svg",
        "icon-192.png",
        "icon-512.png",
      ],
      manifest: {
        name: "Birthday Celebration 🎂",
        short_name: "Birthday 🎉",
        description: "A special birthday surprise made with love ❤️",
        theme_color: "#ec4899",
        background_color: "#ffffff",
        display: "standalone",
        start_url: "/",
        scope: "/",
        icons: [
          {
            src: "/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icon-512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});
