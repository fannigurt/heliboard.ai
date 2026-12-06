<script setup lang="ts">
// An AI-drafted request from a project to another team, sent ahead of time
const sent = ref(false)
</script>

<template>
  <FragFrame label="New request / Security" zoom="AI draft">
    <div class="flex items-center gap-2 text-[12.5px] text-ai-700 dark:text-ai-300">
      <UIcon name="i-lucide-sparkles" class="size-4" />
      Drafted from week 49 report: "build starts Jan 4"
    </div>
    <dl class="mt-3 grid grid-cols-[88px_1fr] gap-x-3 gap-y-2 text-[13.5px]">
      <dt class="text-muted">
        To
      </dt>
      <dd class="flex items-center gap-2">
        <UAvatar text="S" size="2xs" style="background:#ff9a9d" :ui="{ fallback: 'text-heli-950 font-semibold text-[10px]' }" />Security team
      </dd>
      <dt class="text-muted">
        Need
      </dt>
      <dd>PCI-DSS review of the payment flow</dd>
      <dt class="text-muted">
        When
      </dt>
      <dd>Jan 4 to Feb 14, 2027 · 1.5 people</dd>
      <dt class="text-muted">
        Team load
      </dt>
      <dd class="flex items-center gap-2">
        <span class="flex gap-0.5" aria-hidden="true">
          <i v-for="n in 6" :key="n" class="size-2.5 rounded-[3px]" :class="n === 6 ? 'bg-rag-red-500' : n > 3 ? 'bg-rag-amber-500' : 'bg-heli-500'" />
        </span>
        <span class="text-[12.5px] text-muted">Week 6 overlaps the Atica pen test</span>
      </dd>
    </dl>
    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        :label="sent ? 'Sent to Security' : 'Send request'"
        :icon="sent ? 'i-lucide-check' : undefined"
        size="sm"
        @click="sent = true"
      />
      <UButton label="AI: find a lighter week" color="secondary" icon="i-lucide-sparkles" size="sm" />
    </div>
  </FragFrame>
</template>
