<script setup lang="ts">
useSeoMeta({
  title: 'Heliboard AI: every project, seen from above',
  description: 'Heliboard AI reads your project tools, drafts each manager\'s weekly report, and lays every project on one screen, week by week, colored by how each week really went.',
  ogTitle: 'Heliboard AI: every project, seen from above',
  ogDescription: 'AI weekly project reports and a helicopter view of every project, week by week.',
  themeColor: '#0b1a14'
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
