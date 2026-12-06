<script setup lang="ts">
useSeoMeta({
  title: 'heliboard.ai: every project, every team, seen from above',
  description: 'Heliboard AI reads your project tools, lays every project on one map, and forecasts when architecture, security, legal and support will be needed, so every team is ready on time.',
  ogTitle: 'Heliboard AI: every project, every team, seen from above',
  ogDescription: 'A helicopter view of every project and a forecast of which teams each one will need next.',
  themeColor: [{ content: '#ffffff', media: '(prefers-color-scheme: light)' }, { content: '#0a0c0b', media: '(prefers-color-scheme: dark)' }]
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
