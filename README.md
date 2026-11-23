# Nuolab

Website for Nuolab, a software studio. Live at https://developerhasan99.github.io/nuolab/

## Stack

- [Astro](https://astro.build) — static output, zero framework JS; components in `src/components/`
- [GSAP](https://gsap.com) + ScrollTrigger + SplitText — scroll-driven animation (`src/scripts/motion.ts`)
- [Lenis](https://lenis.darkroom.engineering) — smooth scrolling, synced with ScrollTrigger
- Shiki (built into Astro) — syntax highlighting for the code window
- Canvas 2D — interactive dot field in the hero (`src/scripts/dots.ts`)
- Self-hosted Inter and JetBrains Mono via Fontsource

All animation respects `prefers-reduced-motion`, and content stays visible if JavaScript fails to load.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321/nuolab/
npm run build    # outputs to dist/
```

- Contact email and site description: `src/site.ts`
- Colours, type scale, buttons: `src/styles/global.css`
- Case-study images: `src/assets/work/` (optimised at build time)

## Deploy

Every push to `main` (or the current working branch) builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`.
In the repository's **Settings → Pages**, the source must be set to **GitHub Actions**.

For a custom domain: set `site` in `astro.config.mjs` to the domain, remove `base`, and add the domain under Settings → Pages.
