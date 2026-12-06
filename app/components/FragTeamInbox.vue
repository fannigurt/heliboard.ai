<script setup lang="ts">
import { demands, departments, departmentLoad, forecastWeekDates, loadState, quarterLoad } from '~/data/teams'

// A department lead's view: every request coming to the team, against the people it has
const names = departments.map(d => d.name)
const active = ref('Security')
const dept = computed(() => departments.find(d => d.name === active.value)!)
const quarters = computed(() => quarterLoad(dept.value))
const requests = computed(() => demands
  .filter(d => d.department === active.value)
  .sort((a, b) => a.start - b.start)
  .map((d) => {
    const peak = Math.max(...Array.from({ length: d.end - d.start + 1 }, (_, i) => departmentLoad(d.department, d.start + i)))
    return { ...d, state: loadState(peak, dept.value.capacity), dates: `${forecastWeekDates(d.start).split(' to ')[0]} to ${forecastWeekDates(d.end).split(' to ')[1]}` }
  }))
const bar: Record<string, string> = { g: 'bg-heli-500', a: 'bg-rag-amber-500', r: 'bg-rag-red-500', p: 'bg-accented' }
const badge = { g: 'success', a: 'warning', r: 'error', p: 'neutral', n: 'neutral', e: 'neutral' } as const
const word: Record<string, string> = { g: 'Fits', a: 'Tight', r: 'Clash', p: 'Free' }
</script>

<template>
  <FragFrame :label="`Teams / ${active} / Coming to my team`" zoom="Department lead view">
    <div class="flex flex-wrap items-center gap-3">
      <USelect v-model="active" :items="names" size="sm" class="w-48" aria-label="Department" />
      <span class="text-[12.5px] text-muted">{{ dept.capacity }} {{ dept.capacity === 1 ? 'person' : 'people' }} for project work · 2027</span>
    </div>

    <div class="mt-4 grid grid-cols-4 items-end gap-3" aria-label="Peak demand by quarter">
      <div v-for="q in quarters" :key="q.quarter" class="text-center">
        <div class="relative mx-auto flex h-24 w-full max-w-16 items-end rounded-md bg-elevated/70">
          <div class="absolute inset-x-0 border-t border-dashed border-ink-950/50" style="bottom: 66%" />
          <div class="w-full rounded-md transition-all" :class="bar[q.state]" :style="{ height: `${Math.min(q.percent, 150) / 1.5}%` }" />
        </div>
        <div class="mt-1.5 text-[12px] font-medium">
          {{ q.quarter }}
        </div>
        <div class="text-[11.5px] tabular-nums" :class="q.state === 'r' ? 'font-semibold text-error' : 'text-muted'">
          {{ q.percent }}%
        </div>
      </div>
    </div>
    <div class="mt-1 text-[11.5px] text-muted">
      Dashed line: 100% of the team
    </div>

    <ul class="mt-4 grid gap-2 border-t border-default pt-3">
      <li v-for="r in requests" :key="r.project + r.start" class="flex items-center gap-3 text-[13px]">
        <UBadge :label="word[r.state]" :color="badge[r.state]" variant="subtle" class="w-14 shrink-0 justify-center rounded-full" />
        <div class="min-w-0 flex-1">
          <div class="truncate font-medium">
            {{ r.need }}
          </div>
          <div class="truncate text-[12px] text-muted">
            {{ r.project }} · {{ r.dates }} · {{ r.load }} people
          </div>
        </div>
      </li>
    </ul>
  </FragFrame>
</template>
