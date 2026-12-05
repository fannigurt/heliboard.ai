# Heliboard AI landing page

Nuxt 4 + Nuxt UI 4 landing page for Heliboard AI. Fonts (Inter Tight, Inter) are self-hosted by Nuxt Fonts, icons come from Iconify Lucide through Nuxt UI.

## Run locally

```bash
npm install
npm run dev        # http://localhost:7003
```

## Build

```bash
npm run build      # prerenders / into .output/public
npm run typecheck
```

## Deploying to Cloudflare (later)

The page is prerendered, so it runs on Cloudflare Workers static assets or Cloudflare Pages.

- Workers: `NITRO_PRESET=cloudflare_module npm run build`, then `npx wrangler deploy .output/server/index.mjs --assets .output/public`
- Pages: build command `npm run build`, output directory `.output/public` (Nitro picks the Pages preset automatically on Cloudflare CI)

## Where things are

- `app/pages/index.vue`: all sections, built from Nuxt UI page components (UPageHero, UPageSection, UPageCard, UPageGrid, UTimeline, UForm…)
- `app/components/HelicopterBoard.vue`: the interactive Helicopter View board. The week grid is the only custom piece (Nuxt UI has no heatmap); the panel, tabs, badges, alert and buttons are Nuxt UI.
- `app/data/board.ts`: sample board, project and integration data
- `app/assets/css/main.css`: brand palettes (RAG green, amber, red, AI yellow, night neutrals) and fonts
- `app/app.config.ts`: maps the palettes to Nuxt UI colors (primary, secondary = AI yellow, warning, error, neutral)
- `public/logos/`: integration logos supplied by the team

The request-access form validates input and shows a toast; it does not send anything yet.
