// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/ui'],

  devtools: { enabled: true },

  devServer: {
    port: 7003
  },

  css: ['~/assets/css/main.css'],

  // Server-only settings for the request form. Set them as NUXT_RESEND_API_KEY, NUXT_ADMIN_EMAIL, NUXT_RESEND_FROM.
  runtimeConfig: {
    resendApiKey: '',
    adminEmail: '',
    resendFrom: '',
    public: {
      // Media CDN. Dev uses the public R2 bucket URL, production builds use cdn.heliboard.ai.
      // Override with NUXT_PUBLIC_CDN_URL.
      cdnUrl: process.env.NODE_ENV === 'production'
        ? 'https://cdn.heliboard.ai'
        : 'https://pub-86188fd5085f4195beae89ee249128e5.r2.dev'
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
      ]
    }
  },

  // Follows the visitor's system setting; the header toggle switches between light and dark.
  colorMode: {
    preference: 'system',
    fallback: 'light'
  },

  // Nuxt Fonts (installed by Nuxt UI) downloads and self-hosts these at build time.
  fonts: {
    families: [
      { name: 'Geist', weights: [400, 500, 600, 700], global: true },
      { name: 'Bricolage Grotesque', weights: [700], global: true }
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
        'lucide:circle-dashed', 'lucide:mic', 'lucide:arrow-right', 'lucide:sun', 'lucide:moon'
      ],
      sizeLimitKb: 256
    }
  },

  // The landing page is prerendered; only /api/access runs on the server (a Pages Function on Cloudflare).
  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2026-12-01'
})
