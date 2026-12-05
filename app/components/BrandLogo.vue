<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 18 })
</script>

<template>
  <span class="inline-flex items-center gap-2 text-xl font-semibold tracking-[-0.035em] text-highlighted">
    <svg :width="size" :height="size" viewBox="0 0 26 26" aria-hidden="true">
      <rect x="0" y="0" width="12" height="12" rx="3" fill="#2fbf71" />
      <rect x="14" y="0" width="12" height="12" rx="3" fill="#2fbf71" />
      <rect x="0" y="14" width="12" height="12" rx="3" fill="#f5a524" />
      <rect x="14" y="14" width="12" height="12" rx="3" fill="#e5484d" />
    </svg>
    <span>heliboard<span class="text-gdeep">.ai</span></span>
  </span>
</template>
