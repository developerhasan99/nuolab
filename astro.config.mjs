import { defineConfig } from 'astro/config';

// Served from GitHub Pages at https://developerhasan99.github.io/nuolab/.
// When a custom domain is connected, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://developerhasan99.github.io',
  base: '/nuolab',
  trailingSlash: 'ignore',
});
