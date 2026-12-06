<script setup lang="ts">
// Stage playbook: which teams each stage of a project calls in
const stages = [
  { name: 'Discovery', weeks: '4 wk', teams: [['Product', '#7fb3ff'], ['UX research', '#c9a7ff']] },
  { name: 'Design', weeks: '6 wk', teams: [['Architecture', '#7fb3ff'], ['UX', '#c9a7ff'], ['Data', '#4fd38b']] },
  { name: 'Build', weeks: '16 wk', teams: [['Security', '#ff9a9d'], ['Platform', '#4fd38b'], ['QA', '#ffc533']] },
  { name: 'Pre-launch', weeks: '4 wk', teams: [['Legal', '#c9a7ff'], ['Support', '#ffc533'], ['Sales', '#ff8a3d']] },
  { name: 'Launch', weeks: '2 wk', teams: [['Marketing', '#ff8a3d'], ['Support', '#ffc533']] }
]
const current = 2
</script>

<template>
  <FragFrame label="Settings / Stage playbooks / Software product" zoom="Playbook">
    <div class="flex flex-wrap items-center gap-2">
      <b class="text-[15px] font-semibold">Software product launch</b>
      <UBadge label="Template" color="neutral" variant="subtle" class="rounded-full" />
      <span class="text-[12.5px] text-muted sm:ms-auto">Used by 5 projects</span>
    </div>
    <ol class="mt-4 grid gap-2 sm:grid-cols-5">
      <li
        v-for="(s, i) in stages"
        :key="s.name"
        class="rounded-xl border p-3"
        :class="i === current ? 'border-ink-950 bg-default shadow-sm' : 'border-default bg-elevated/40'"
      >
        <div class="flex items-baseline justify-between gap-2">
          <b class="text-[13.5px] font-semibold">{{ s.name }}</b>
          <span class="text-[11.5px] text-muted tabular-nums">{{ s.weeks }}</span>
        </div>
        <div class="mt-2.5 flex flex-wrap gap-1.5">
          <span
            v-for="[t, c] in s.teams"
            :key="t"
            class="inline-flex items-center gap-1.5 rounded-full border border-default bg-default px-2 py-0.5 text-[11.5px]"
          >
            <i class="size-2 rounded-full" :style="{ background: c }" />{{ t }}
          </span>
        </div>
        <div v-if="i === current" class="mt-2.5 text-[11px] font-medium text-gdeep">
          Calls 3 teams, 4 weeks ahead
        </div>
      </li>
    </ol>
  </FragFrame>
</template>
