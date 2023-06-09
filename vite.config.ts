import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    svelte(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["./public/vite.svg"],
      workbox: { globPatterns: ["**/*.{js,css,html}"] },
      manifest: {
        name: "Random Music",
        short_name: "random-music",
        description: "Random music notes",
        theme_color: "#ffffff",
        icons: [
          {
            src: "https://placekitten.com/192/192",
            sizes: "192x192",
            type: "image/jpeg",
          },
          {
            src: "https://placekitten.com/512/512",
            sizes: "512x512",
            type: "image/jpeg",
          },
        ]
      }
    }),
  ],
});
