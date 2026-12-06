<script setup lang="ts">
useSeoMeta({
  title: 'heliboard.ai: every project, every team, seen from above',
  description: 'Heliboard AI reads your project tools, lays every project on one map, and forecasts when architecture, security, legal and support will be needed, so every team is ready on time.',
  ogTitle: 'Heliboard AI: every project, every team, seen from above',
  ogDescription: 'A helicopter view of every project and a forecast of which teams each one will need next.'
})

useHead({
  meta: [
    { name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)' },
    { name: 'theme-color', content: '#0c0d0d', media: '(prefers-color-scheme: dark)' }
  ]
})
</script>

<template>
  <UApp>
    <AppHeader />
    <UMain>
      <NuxtPage />
    </UMain>
    <AppFooter />
  </UApp>
</template>
