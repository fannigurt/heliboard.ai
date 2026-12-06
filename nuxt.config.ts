// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/ui'],

  devtools: { enabled: true },

  devServer: {
    port: 7003
  },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },

  // The page is designed light-first: white ground, near-black ink.
  colorMode: {
    preference: 'light',
    fallback: 'light'
  },

  // Nuxt Fonts (installed by Nuxt UI) downloads and self-hosts these at build time.
  fonts: {
    families: [
      { name: 'Geist', weights: [400, 500, 600, 700], global: true }
    ]
  },

  // Bundle every icon the page uses, so the static site never asks the Iconify API at runtime.
  icon: {
    clientBundle: {
      scan: true,
      icons: [
        'lucide:check', 'lucide:circle-check', 'lucide:eye', 'lucide:globe', 'lucide:history', 'lucide:lock',
        'lucide:plug', 'lucide:presentation', 'lucide:scroll-text', 'lucide:shield-check', 'lucide:smartphone',
        'lucide:sparkles', 'lucide:triangle-alert', 'lucide:users', 'lucide:menu', 'lucide:x', 'lucide:chevron-down',
        'lucide:pencil-ruler', 'lucide:code', 'lucide:shield-alert', 'lucide:rocket', 'lucide:list-checks', 'lucide:calendar-range',
        'lucide:badge-check', 'lucide:store', 'lucide:building', 'lucide:building-2', 'lucide:folder-kanban', 'lucide:zoom-in', 'lucide:clock-alert', 'lucide:circle-alert',
        'lucide:circle-dashed', 'lucide:mic', 'lucide:arrow-right'
      ],
      sizeLimitKb: 256
    }
  },

  // The landing page is fully static, so it is prerendered.
  // That keeps it deployable to Cloudflare Workers static assets or Cloudflare Pages.
  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2026-12-01'
})
