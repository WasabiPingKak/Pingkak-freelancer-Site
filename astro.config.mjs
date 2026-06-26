import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://wasabipingkak.github.io",
  base: "/Pingkak-freelancer-Site",
  integrations: [sitemap()],
  output: "static",
});
