import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://d_otniukov.github.io",
  integrations: [sitemap()]
});
