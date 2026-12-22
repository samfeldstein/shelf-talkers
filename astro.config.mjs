// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

import vue from "@astrojs/vue";

// https://astro.build/config
export default defineConfig({
  site: "https://shelftalkers.samfeldstein.xyz",
  integrations: [vue()],
  // Keep the space between inline elements that are on separate lines, as before Astro 7.
  compressHTML: true,
  vite: {
    resolve: {
      // Since Astro 7, the "@/*" path in tsconfig.json no longer covers Sass's @use, so it's set here too.
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
  },
});