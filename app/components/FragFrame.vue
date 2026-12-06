<script setup lang="ts">
// A zoomed-in piece of the Heliboard interface, used to back a claim on the page
defineProps<{ label: string, zoom?: string }>()
</script>

<template>
  <UCard
    :ui="{
      root: 'min-w-0 rounded-2xl shadow-[0_30px_60px_-40px_rgba(0,0,0,.35)] overflow-hidden',
      header: 'flex items-center gap-2 px-4 py-2.5 sm:px-4 bg-muted/60',
      body: 'p-4 sm:p-5'
    }"
  >
    <template #header>
      <span class="flex gap-1" aria-hidden="true">
        <i class="size-2.5 rounded-full bg-accented" /><i class="size-2.5 rounded-full bg-accented" /><i class="size-2.5 rounded-full bg-accented" />
      </span>
      <span class="ms-1 min-w-0 truncate text-[12.5px] text-muted">{{ label }}</span>
      <UBadge v-if="zoom" :label="zoom" icon="i-lucide-zoom-in" color="neutral" variant="outline" size="sm" class="ms-auto hidden shrink-0 rounded-full font-normal text-muted sm:inline-flex" />
    </template>
    <slot />
  </UCard>
</template>
