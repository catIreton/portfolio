// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://catIreton.github.io",
  base: "/portfolio",

  vite: {
    plugins: [tailwindcss()],
  },

  server: {
    open: true,
  },

  devToolbar: {
    enabled: !process.env.PLAYWRIGHT_TEST,
  },

  integrations: [sitemap()],
});
