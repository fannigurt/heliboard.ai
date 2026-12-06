# Heliboard AI landing page

Nuxt 4 + Nuxt UI 4 landing page for Heliboard AI. The Geist font is self-hosted by Nuxt Fonts, icons come from Iconify Lucide through Nuxt UI.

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

## Deploying to Cloudflare

The page is prerendered. The request form posts to `/api/access`, which runs as a server function, so deploy with a server preset (not as static files only).

- Workers: `NITRO_PRESET=cloudflare_module npm run build`, then `npx wrangler deploy .output/server/index.mjs --assets .output/public`
- Pages: build command `npm run build`, output directory `dist` (Nitro picks the `cloudflare_pages` preset automatically on Cloudflare CI and puts the function in `dist/_worker.js`)

## Request form (Resend)

Set these variables (Cloudflare: Pages project > Settings > Variables and secrets; locally: `.env`, see `.env.example`):

- `NUXT_RESEND_API_KEY`: Resend API key, as a secret
- `NUXT_ADMIN_EMAIL`: where requests are sent
- `NUXT_RESEND_FROM`: sender on a domain verified in Resend, for example `Heliboard <hello@heliboard.ai>`. Without it, Resend's test sender only delivers to your own Resend account email.

## Where things are

- `app/pages/index.vue`: all sections, built from Nuxt UI page components (UPageHero, UPageSection, UPageCard, UPageGrid, UTimeline, UForm…)
- `app/components/HelicopterView.vue`: the hero app window. The altitude control is a Nuxt UI Stepper (Tabs on phones); the week grid is the only custom piece (Nuxt UI has no heatmap).
- `app/data/board.ts`: sample board, project and integration data
- `app/assets/css/main.css`: brand palettes (RAG green, amber, red, AI yellow, ink neutrals) and fonts
- `app/app.config.ts`: maps the palettes to Nuxt UI colors (primary, secondary = AI yellow, warning, error, neutral)
- `public/logos/`: integration logos supplied by the team

The request-access form validates input, posts to `server/api/access.post.ts`, and that route emails the request to `NUXT_ADMIN_EMAIL` through the Resend API. A hidden honeypot field drops simple bots.
