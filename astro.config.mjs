// @ts-check
import { defineConfig } from "astro/config";

import mdx from "@astrojs/mdx";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  output: "static",
  trailingSlash: "ignore",
  site: "https://wqon.art",
  prefetch: true,
  server: {
    port: 6363,
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => page !== "https://wqon.art/shop/checkout/",
    }),
  ],
});
