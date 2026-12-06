<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'

// One project, one year: when each team was needed, and when it was asked
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const stages = [
  { name: 'Design', from: 0, to: 3 },
  { name: 'Build', from: 3, to: 8 },
  { name: 'Pre-launch', from: 8, to: 10 },
  { name: 'Launch', from: 10, to: 12 }
]
const lanes = [
  { team: 'Architecture', need: 'Data model review', needed: 2, asked: 5, ahead: 1 },
  { team: 'Security', need: 'Release review', needed: 6.5, asked: 7.5, ahead: 5.5 },
  { team: 'Legal', need: 'Customer terms', needed: 8, asked: 9.5, ahead: 7 },
  { team: 'Customer support', need: 'Feature training', needed: 9, asked: 10.3, ahead: 8 }
]

const modes: TabsItem[] = [
  { label: 'Without Heliboard', value: 'without' },
  { label: 'With Heliboard', value: 'with' }
]
const mode = ref<'without' | 'with'>('without')

const pct = (m: number) => `${(m / 12) * 100}%`
const weeksLate = (l: typeof lanes[number]) => Math.round((l.asked - l.needed) * 4.3)
const totalLate = computed(() => lanes.reduce((s, l) => s + weeksLate(l), 0))
</script>

<template>
  <FragFrame label="Hexlab / Payment System Implementation / Team timeline" zoom="One project, 2026">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <UTabs v-model="mode" :items="modes" :content="false" size="sm" variant="pill" color="neutral" aria-label="Compare" />
      <UBadge
        v-if="mode === 'without'"
        color="error"
        variant="subtle"
        size="lg"
        icon="i-lucide-clock-alert"
        class="rounded-full"
        :label="`${totalLate} weeks of waiting across 4 teams`"
      />
      <UBadge v-else color="success" variant="subtle" size="lg" icon="i-lucide-circle-check" class="rounded-full" label="Every team booked before it is needed" />
    </div>

    <div class="mt-5 overflow-x-auto">
      <div class="min-w-[620px]">
        <!-- Months and stages -->
        <div class="grid grid-cols-[130px_1fr] gap-x-3">
          <div />
          <div class="relative">
            <div class="grid grid-cols-12 text-[11.5px] text-muted">
              <span v-for="m in months" :key="m">{{ m }}</span>
            </div>
            <div class="relative mt-1.5 h-7">
              <div
                v-for="(s, i) in stages"
                :key="s.name"
                class="absolute inset-y-0 flex items-center rounded-md px-2 text-[12px] font-medium"
                :class="i % 2 ? 'bg-heli-100 dark:bg-heli-900/50 text-heli-800 dark:text-heli-200' : 'bg-heli-50 dark:bg-heli-950/40 text-heli-800 dark:text-heli-200 ring ring-inset ring-heli-200 dark:ring-heli-800'"
                :style="{ left: pct(s.from), width: `calc(${pct(s.to - s.from)} - 3px)` }"
              >
                {{ s.name }}
              </div>
            </div>
          </div>
        </div>

        <!-- One lane per team -->
        <div class="mt-3 grid gap-y-2.5">
          <div v-for="l in lanes" :key="l.team" class="grid grid-cols-[130px_1fr] items-center gap-x-3">
            <div class="min-w-0">
              <div class="truncate text-[13.5px] font-medium">
                {{ l.team }}
              </div>
              <div class="truncate text-[11.5px] text-muted">
                {{ l.need }}
              </div>
            </div>
            <div class="relative h-9 rounded-md bg-elevated/60">
              <div class="absolute inset-0 grid grid-cols-12" aria-hidden="true">
                <i v-for="m in 12" :key="m" class="border-s border-default/70 first:border-s-0" />
              </div>
              <template v-if="mode === 'without'">
                <div
                  class="absolute top-1/2 h-2 -translate-y-1/2 rounded-full bg-rag-red-200 dark:bg-rag-red-900/60"
                  :style="{ left: pct(l.needed), width: pct(l.asked - l.needed) }"
                />
                <span class="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-strong bg-default" :style="{ left: pct(l.needed) }" :title="`Needed: ${l.need}`" />
                <span class="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rag-red-500" :style="{ left: pct(l.asked) }" title="First asked" />
                <span class="absolute -top-0.5 -translate-x-1/2 text-[11px] font-semibold whitespace-nowrap text-rag-red-600 dark:text-rag-red-400" :style="{ left: pct((l.needed + l.asked) / 2) }">
                  {{ weeksLate(l) }} wk late
                </span>
              </template>
              <template v-else>
                <div
                  class="absolute top-1/2 h-2 -translate-y-1/2 rounded-full bg-heli-200 dark:bg-heli-800/70"
                  :style="{ left: pct(l.ahead), width: pct(l.needed - l.ahead) }"
                />
                <span class="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-heli-500" :style="{ left: pct(l.ahead) }" title="Booked by Heliboard" />
                <span class="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-strong bg-default" :style="{ left: pct(l.needed) }" :title="`Needed: ${l.need}`" />
                <span class="absolute -top-0.5 -translate-x-1/2 text-[11px] font-semibold whitespace-nowrap text-heli-700 dark:text-heli-300" :style="{ left: pct((l.ahead + l.needed) / 2) }">
                  booked {{ Math.round((l.needed - l.ahead) * 4.3) }} wk ahead
                </span>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-4 flex flex-wrap gap-4 text-[12.5px] text-muted">
      <span class="inline-flex items-center gap-1.5"><i class="size-3 rounded-full border-2 border-strong" />When the team is needed</span>
      <span v-if="mode === 'without'" class="inline-flex items-center gap-1.5"><i class="size-3 rounded-full bg-rag-red-500" />When someone first asked</span>
      <span v-else class="inline-flex items-center gap-1.5"><i class="size-3 rounded-full bg-heli-500" />Request sent by Heliboard</span>
    </div>
  </FragFrame>
</template>
