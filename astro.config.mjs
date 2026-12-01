// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: process.env.PORTFOLIO_SITE ?? "https://chengfu-zou-portfolio.chengfuzou486.chatgpt.site",
  base: process.env.PORTFOLIO_BASE || "/",
  vite: {
    plugins: [tailwindcss()],
  },
});
