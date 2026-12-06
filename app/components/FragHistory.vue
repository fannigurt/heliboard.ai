<script setup lang="ts">
// Report history: one bad week sits in the context of the whole record
const weeks = 'ggggaggggggaggggggggarrgggggaaaaggggggggaggggar'.split('')
const cls: Record<string, string> = { g: 'bg-heli-500', a: 'bg-rag-amber-500', r: 'bg-rag-red-500' }
const edits = [
  { who: 'AI', what: 'Drafted all 6 fields from Jira, GitLab and Gmail', when: 'Thu 16:02' },
  { who: 'Alex S.', what: 'Changed RAG from Stopped to Blockers, added a note', when: 'Fri 10:15' },
  { who: 'Alex S.', what: 'Submitted the report for week 47', when: 'Fri 10:21' }
]
</script>

<template>
  <FragFrame label="Payment System / Report history" zoom="Full record">
    <div class="flex items-baseline justify-between gap-2">
      <b class="text-[15px] font-semibold">47 weeks reported</b>
      <span class="text-[12.5px] text-muted">41 good · 5 blockers · 1 stopped</span>
    </div>
    <div class="mt-3 grid grid-cols-[repeat(47,minmax(0,1fr))] gap-0.5" aria-label="Weekly report colors for 47 weeks">
      <i v-for="(w, i) in weeks" :key="i" class="aspect-square rounded-[2px]" :class="[cls[w], i === 46 ? 'ring-2 ring-strong ring-offset-1 ring-offset-(color:--ui-bg)' : '']" />
    </div>
    <ul class="mt-4 grid gap-2.5 border-t border-default pt-3">
      <li v-for="e in edits" :key="e.when" class="flex items-start gap-2.5 text-[13px]">
        <UAvatar
          :text="e.who === 'AI' ? undefined : e.who[0]"
          :icon="e.who === 'AI' ? 'i-lucide-sparkles' : undefined"
          size="2xs"
          :class="e.who === 'AI' ? 'bg-ai-400' : 'bg-heli-200'"
          :ui="{ fallback: 'text-heli-950 text-[10px] font-semibold', icon: 'text-ai-950' }"
        />
        <span class="min-w-0 flex-1"><b class="font-medium">{{ e.who }}</b> <span class="text-muted">{{ e.what }}</span></span>
        <span class="shrink-0 text-[11.5px] text-dimmed tabular-nums">{{ e.when }}</span>
      </li>
    </ul>
  </FragFrame>
</template>
