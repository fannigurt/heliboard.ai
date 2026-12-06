<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const items: NavigationMenuItem[] = [
  { label: 'Helicopter view', to: '#view' },
  { label: 'AI reports', to: '#reports' },
  { label: 'Team forecast', to: '#forecast' },
  { label: 'Integrations', to: '#integrations' },
  { label: 'Security', to: '#security' },
  { label: 'MVP', to: '#mvp' }
]
</script>

<template>
  <UHeader to="#top" :ui="{ root: 'bg-default/90 backdrop-blur-md', container: 'max-w-none' }">
    <template #title>
      <BrandLogo aria-label="heliboard.ai home" />
    </template>

    <UNavigationMenu :items="items" variant="link" color="neutral" :highlight="false" />

    <template #right>
      <UColorModeButton color="neutral" variant="ghost" />
      <UButton label="Request early access" to="#access" class="hidden sm:inline-flex" />
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
      <UButton label="Request early access" to="#access" block class="mt-4" />
    </template>
  </UHeader>
</template>
