<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'
import {
  boardNotes, boardProjects, MONTHS, NOW_WEEK, stateActions, stateLabel, stateSuggestion,
  weekDates, weekState, WEEKS
} from '~/data/board'
import type { BoardRow, CellState } from '~/data/board'

type Mode = 'weeks' | 'days'

interface Cell {
  key: string
  week: number
  state: CellState
  label: string
  now: boolean
}

const modes: TabsItem[] = [
  { label: 'Weeks', value: 'weeks' },
  { label: 'Days', value: 'days' }
]
const mode = ref<Mode>('weeks')
const selected = ref({ key: 'Requirements spec #23|39', state: 'a' as CellState })

const columns = computed(() => (mode.value === 'weeks' ? WEEKS : 30))
const headLabels = computed(() =>
  mode.value === 'weeks' ? MONTHS : ['Nov 9', 'Nov 16', 'Nov 23', 'Nov 30', 'Dec 7', 'Dec 14']
)
const subtitle = computed(() =>
  mode.value === 'weeks' ? 'All projects, 2026, by week' : 'All projects, last 6 weeks, working days'
)

// Small deterministic random so server and client render the same "days" view
function seeded(n: number) {
  let s = n * 9301 + 49297
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

const TODAY = new Date(2026, 11, 5)

function rowCells(row: BoardRow): Cell[] {
  const cells: Cell[] = []
  if (mode.value === 'weeks') {
    for (let w = 1; w <= WEEKS; w++) {
      const state = weekState(row, w)
      cells.push({ key: `${row.name}|${w}`, week: w, state, now: w === NOW_WEEK && state !== 'e', label: `${row.name}, week ${w}, ${stateLabel[state]}` })
    }
    return cells
  }
  const rnd = seeded(row.start * 31 + row.end)
  for (let i = 0; i < 30; i++) {
    const week = 46 + Math.floor(i / 5)
    const day = new Date(2026, 10, 9 + Math.floor(i / 5) * 7 + (i % 5))
    let state = weekState(row, week)
    if (state === 'g' && rnd() < 0.12) state = 'a'
    if (day > TODAY && state !== 'e') state = 'p'
    cells.push({ key: `${row.name}|${week}`, week, state, now: false, label: `${row.name}, ${MONTHS[day.getMonth()]} ${day.getDate()}, ${stateLabel[state]}` })
  }
  return cells
}

const projects = computed(() =>
  boardProjects.map(p => ({ ...p, rows: p.rows.map(r => ({ name: r.name, cells: rowCells(r) })) }))
)

const detail = computed(() => {
  const { key, state } = selected.value
  const [task, week] = key.split('|') as [string, string]
  const note = boardNotes[key]
  const project = boardProjects.find(p => p.rows.some(r => r.name === task))?.name ?? ''
  return {
    task,
    week: Number(week),
    dates: weekDates(Number(week)),
    project,
    state,
    text: note?.text ?? stateSuggestion[state],
    actions: note?.actions ?? stateActions[state]
  }
})

const ragColor: Record<CellState, 'success' | 'warning' | 'error' | 'neutral'> = {
  g: 'success', a: 'warning', r: 'error', n: 'neutral', p: 'neutral', e: 'neutral'
}

const cellClass: Record<CellState, string> = {
  g: 'bg-heli-500',
  a: 'bg-rag-amber-500',
  r: 'bg-rag-red-500',
  n: 'bg-[#3a4d44]',
  p: 'shadow-[inset_0_0_0_1px_#35503f]',
  e: 'bg-transparent pointer-events-none'
}

const legend = [
  { label: 'Good week', class: 'bg-heli-500' },
  { label: 'Blockers', class: 'bg-rag-amber-500' },
  { label: 'Stopped', class: 'bg-rag-red-500' },
  { label: 'No report', class: 'bg-[#3a4d44]' },
  { label: 'Planned', class: 'shadow-[inset_0_0_0_1px_#5b7a69]' },
  { label: 'This week', class: 'shadow-[0_0_0_2px_#e9f3ee]' }
]

function select(cell: Cell) {
  if (cell.state === 'e') return
  selected.value = { key: cell.key, state: cell.state }
}

// Start scrolled to the current weeks on narrow screens
const scroller = ref<HTMLElement | null>(null)
onMounted(() => {
  if (scroller.value) scroller.value.scrollLeft = scroller.value.scrollWidth
})
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
    <UCard :ui="{ root: 'bg-night-900 ring-night-800 rounded-2xl', body: 'p-4 sm:p-5' }">
      <div class="mb-3 flex flex-wrap items-center gap-3">
        <h3 class="text-[17px] font-semibold text-highlighted">
          Helicopter view
        </h3>
        <span class="text-[13px] text-muted">{{ subtitle }}</span>
        <UTabs
          v-model="mode"
          :items="modes"
          :content="false"
          size="xs"
          color="neutral"
          class="ms-auto w-auto"
          :ui="{ list: 'bg-night-950 ring ring-night-800', indicator: '!bg-night-800', trigger: 'data-[state=active]:!text-highlighted px-3' }"
          aria-label="Time scale"
        />
      </div>

      <div ref="scroller" class="overflow-x-auto pb-1.5">
        <div class="grid min-w-[700px] grid-cols-[132px_minmax(560px,1fr)] sm:min-w-[780px] sm:grid-cols-[200px_minmax(560px,1fr)] gap-x-3.5 gap-y-1.5">
          <div class="sticky left-0 z-10 bg-night-900" />
          <div
            class="grid border-b border-night-800 pb-1 text-xs text-muted"
            :style="{ gridTemplateColumns: `repeat(${headLabels.length}, minmax(0, 1fr))` }"
          >
            <span v-for="m in headLabels" :key="m">{{ m }}</span>
          </div>

          <template v-for="project in projects" :key="project.name">
            <div class="sticky left-0 z-10 col-span-full mt-2.5 flex w-max max-w-[calc(100vw-4.5rem)] items-center gap-2.5 bg-night-900 pe-3">
              <UAvatar
                :text="project.initial"
                size="sm"
                :style="{ background: project.color }"
                :ui="{ root: 'rounded-md', fallback: 'text-heli-950 font-bold' }"
              />
              <div class="min-w-0">
                <b class="block truncate font-display text-[15px] font-semibold text-highlighted">{{ project.name }}</b>
                <div class="truncate text-xs text-muted">
                  {{ project.tech }}
                </div>
              </div>
              <UAvatarGroup size="2xs" class="ms-1.5 shrink-0" :ui="{ base: 'ring-night-900' }">
                <UAvatar v-for="c in project.team" :key="c" :style="{ background: c }" alt="Team member" text=" " />
                <UAvatar :text="`+${project.more}`" class="bg-heli-500" :ui="{ fallback: 'text-heli-950 text-[9px] font-semibold' }" />
              </UAvatarGroup>
            </div>

            <template v-for="row in project.rows" :key="row.name">
              <div class="sticky left-0 z-10 self-stretch content-center truncate bg-night-900 text-[13.5px] text-default" :title="row.name">
                {{ row.name }}
              </div>
              <div class="grid items-center gap-[3px]" :style="{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }">
                <button
                  v-for="(cell, i) in row.cells"
                  :key="i"
                  type="button"
                  class="aspect-square min-h-[9px] cursor-pointer rounded-[3px] outline-offset-1 hover:outline-2 hover:outline-white focus-visible:outline-3 focus-visible:outline-ai-400"
                  :class="[
                    cellClass[cell.state],
                    { 'cell-now shadow-[0_0_0_2px_#e9f3ee]': cell.now },
                    { 'outline-2 outline-ai-400': cell.key === selected.key && cell.state !== 'e' }
                  ]"
                  :tabindex="cell.state === 'e' ? -1 : undefined"
                  :aria-hidden="cell.state === 'e' ? 'true' : undefined"
                  :aria-label="cell.state === 'e' ? undefined : cell.label"
                  :title="cell.state === 'e' ? undefined : cell.label"
                  @click="select(cell)"
                />
              </div>
            </template>
          </template>
        </div>
      </div>

      <div class="mt-3 flex flex-wrap gap-4 text-[12.5px] text-muted">
        <span v-for="l in legend" :key="l.label" class="inline-flex items-center gap-1.5">
          <i class="inline-block size-[11px] rounded-[3px]" :class="l.class" />{{ l.label }}
        </span>
      </div>
    </UCard>

    <UCard
      as="aside"
      aria-live="polite"
      :ui="{ root: 'bg-night-900 ring-night-800 rounded-2xl', body: 'p-4 sm:p-5 flex flex-col gap-3.5' }"
    >
      <div>
        <div class="text-[12.5px] text-muted">
          Week {{ detail.week }} · {{ detail.dates }}
        </div>
        <h4 class="mt-0.5 text-[17px] font-semibold leading-tight text-highlighted">
          {{ detail.task }}
        </h4>
        <div class="mt-0.5 text-[12.5px] text-muted">
          {{ detail.project }}
        </div>
      </div>

      <UBadge
        :color="ragColor[detail.state]"
        variant="subtle"
        size="lg"
        class="w-max rounded-full"
        :label="stateLabel[detail.state]"
      />

      <UAlert
        color="secondary"
        variant="subtle"
        icon="i-lucide-sparkles"
        title="AI suggestion"
        :description="detail.text"
        :ui="{ root: 'bg-[#1a2a1c] ring-[#3d4a1f] items-start', title: 'text-ai-400 text-[12.5px]', icon: 'text-ai-400 size-4', description: 'text-[#dfe9e3] text-sm' }"
      />

      <div class="flex flex-col gap-2">
        <UButton
          v-for="action in detail.actions"
          :key="action"
          :label="action"
          :color="action.startsWith('AI') ? 'secondary' : 'neutral'"
          :variant="action.startsWith('AI') ? 'solid' : 'soft'"
          :icon="action.startsWith('AI') ? 'i-lucide-sparkles' : undefined"
          block
          class="justify-start"
        />
      </div>
    </UCard>
  </div>
</template>
