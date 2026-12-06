<script setup lang="ts">
// Readiness checks a project needs before it can enter pre-launch
const checks = [
  { team: 'Security', what: 'Release review signed off', who: 'Maya R.', color: '#ff9a9d', state: 'done', when: 'Signed Feb 12' },
  { team: 'Customer support', what: 'First-line team trained', who: 'Leo K.', color: '#ffc533', state: 'done', when: '18 of 18 agents' },
  { team: 'Legal', what: 'Merchant terms approved', who: 'Iris P.', color: '#c9a7ff', state: 'late', when: 'Due Feb 20, 4 days late' },
  { team: 'Sales', what: 'Pricing and demo kit ready', who: 'Tom B.', color: '#ff8a3d', state: 'open', when: 'Due Feb 26' }
]
const done = checks.filter(c => c.state === 'done').length
</script>

<template>
  <FragFrame label="Payment System / Gate: pre-launch" zoom="Readiness">
    <div class="flex items-center justify-between gap-3">
      <div>
        <b class="text-[15px] font-semibold">Ready for pre-launch?</b>
        <div class="text-[12.5px] text-muted">
          {{ done }} of {{ checks.length }} teams confirmed
        </div>
      </div>
      <UBadge label="Blocked by Legal" color="warning" variant="subtle" size="lg" class="rounded-full" />
    </div>
    <UProgress :model-value="(done / checks.length) * 100" color="warning" size="sm" class="mt-3" aria-label="Readiness" />
    <ul class="mt-4 grid gap-2">
      <li v-for="c in checks" :key="c.team" class="flex items-center gap-3 rounded-lg border border-default px-3 py-2">
        <UIcon
          :name="c.state === 'done' ? 'i-lucide-circle-check' : c.state === 'late' ? 'i-lucide-circle-alert' : 'i-lucide-circle-dashed'"
          class="size-5 shrink-0"
          :class="c.state === 'done' ? 'text-heli-600 dark:text-heli-400' : c.state === 'late' ? 'text-rag-amber-600 dark:text-rag-amber-400' : 'text-dimmed'"
        />
        <div class="min-w-0 flex-1">
          <div class="truncate text-[13.5px] font-medium">
            {{ c.what }}
          </div>
          <div class="truncate text-[12px] text-muted">
            {{ c.team }} · {{ c.when }}
          </div>
        </div>
        <UAvatar :text="c.who[0]" :alt="c.who" size="xs" :style="{ background: c.color }" :ui="{ fallback: 'text-heli-950 font-semibold' }" />
      </li>
    </ul>
  </FragFrame>
</template>
