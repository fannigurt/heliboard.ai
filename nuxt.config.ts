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

  // Nuxt UI uses the light theme by default for this page; night bands opt in with the `dark` class.
  colorMode: {
    preference: 'light',
    fallback: 'light'
  },

  // Nuxt Fonts (installed by Nuxt UI) downloads and self-hosts these at build time.
  fonts: {
    families: [
      { name: 'Inter', weights: [400, 500, 600], global: true },
      { name: 'Inter Tight', weights: [500, 600, 700], global: true }
    ]
  },

  // The landing page is fully static, so it is prerendered.
  // That keeps it deployable to Cloudflare Workers static assets or Cloudflare Pages.
  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2026-12-01'
})
