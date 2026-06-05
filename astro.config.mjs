import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? "https://saulmoreyra.github.io",
  base: process.env.PUBLIC_BASE_PATH ?? "/panykanela-landing",
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
