# Nuolab

Website for Nuolab, a software studio. Production domain: https://nuolab.dev (currently also served at https://developerhasan99.github.io/nuolab/)

## Stack

- [Astro](https://astro.build) — static output, zero framework JS; components in `src/components/`
- Self-hosted Inter via Fontsource
- No client framework: layout, sticky panels and motion are plain CSS, and respect `prefers-reduced-motion`

## Develop

```sh
npm install
npm run dev      # http://localhost:4321/
npm run build    # outputs to dist/
```

- Contact email and site description: `src/site.ts`
- Colours, type scale, buttons: `src/styles/global.css`
- Products: `src/products.ts`, artwork in `src/components/Products.astro`
- Team photos: `src/assets/team/<name>.jpg`
- Testimonials: `src/components/Testimonials.astro` (only `verified: true` is published)

## Deploy

Every push to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`.
In the repository's **Settings → Pages**, the source must be set to **GitHub Actions**.

### Connecting nuolab.dev

The workflow reads the site URL and base path from GitHub Pages, so no code change is needed:

1. Settings → Pages → Custom domain: `nuolab.dev`, then tick **Enforce HTTPS** once the certificate is issued.
2. At the DNS provider, add `A` records for `nuolab.dev` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   (and optionally `AAAA` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`),
   plus a `CNAME` for `www` → `developerhasan99.github.io`.
3. Re-run the deploy workflow so the build picks up the new domain.
