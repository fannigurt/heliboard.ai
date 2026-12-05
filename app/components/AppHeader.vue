<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const items: NavigationMenuItem[] = [
  { label: 'Helicopter view', to: '#view' },
  { label: 'AI reports', to: '#reports' },
  { label: 'Projects', to: '#projects' },
  { label: 'Integrations', to: '#integrations' },
  { label: 'Security', to: '#security' },
  { label: 'MVP', to: '#mvp' }
]
</script>

<template>
  <UHeader class="dark" to="#top" :ui="{ root: 'bg-night-950/95 border-night-800', container: 'max-w-none' }">
    <template #title>
      <span class="flex items-center gap-2.5 font-display text-[19px] font-bold tracking-tight text-highlighted" aria-label="Heliboard AI home">
        <img src="/logo-mark.svg" alt="" width="30" height="30">
        <span>Heliboard<span class="text-heli-500">AI</span></span>
      </span>
    </template>

    <UNavigationMenu :items="items" variant="link" color="neutral" :highlight="false" />

    <template #right>
      <UButton label="Request early access" to="#access" class="hidden sm:inline-flex" />
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
      <UButton label="Request early access" to="#access" block class="mt-4" />
    </template>
  </UHeader>
</template>
