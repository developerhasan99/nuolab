import { defineConfig } from 'astro/config';

// Production domain is nuolab.dev. The deploy workflow passes SITE_URL / BASE_PATH
// from GitHub Pages, so the same build also works at developerhasan99.github.io/nuolab
// until the custom domain is connected (base path is then empty automatically).
export default defineConfig({
  site: process.env.SITE_URL || 'https://nuolab.dev',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});
