# nuolab.com

Marketing site for Nuolab. Built with [Astro](https://astro.build), static output, no client framework.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

- Page content lives in `src/pages/index.astro` (data arrays at the top of the file).
- Contact email and site description: `src/site.ts`.
- Colours, type scale and buttons: `src/styles/global.css`.
- Case-study images: `public/work/`.

Deploys anywhere that serves static files (Cloudflare Pages, Netlify, Vercel): build command `npm run build`, output directory `dist`.
