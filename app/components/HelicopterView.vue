<script setup lang="ts">
import type { StepperItem, TabsItem } from '@nuxt/ui'
import {
  boardNotes, boardProjects, MONTHS, NOW_WEEK, portfolioRows, stateActions, stateLabel, stateSuggestion,
  weekDates, weekState, WEEKS
} from '~/data/board'
import type { BoardRow, CellState } from '~/data/board'

type Altitude = 'portfolio' | 'projects' | 'days'

interface Cell {
  key: string
  state: CellState
  label: string
  now: boolean
}

interface Row {
  name: string
  color?: string
  cells: Cell[]
}

interface Group {
  head?: (typeof boardProjects)[number]
  rows: Row[]
}

const altitudes = [
  { value: 'portfolio', title: 'Portfolio', description: '1,500 ft' },
  { value: 'projects', title: 'Projects', description: '500 ft' },
  { value: 'days', title: 'Days', description: '100 ft' }
] satisfies StepperItem[]

const altitudeTabs: TabsItem[] = altitudes.map(a => ({ label: a.title, value: a.value }))

const titles: Record<Altitude, [string, string]> = {
  portfolio: ['All projects', '6 projects, 2026, by week'],
  projects: ['Projects by stage', '2 projects, 8 stages, 2026, by week'],
  days: ['Working days', '2 projects, last 6 weeks, by day']
}

// Each altitude opens on the cell with the most telling AI note
const defaults: Record<Altitude, { key: string, state: CellState }> = {
  portfolio: { key: 'Buldozer CRM|49', state: 'r' },
  projects: { key: 'Requirements spec #23|39', state: 'a' },
  days: { key: 'Mobile design prototype|49', state: 'r' }
}

const altitude = ref<Altitude>('projects')
const selected = ref(defaults.projects)

watch(altitude, (a) => {
  selected.value = defaults[a]
  nextTick(scrollToNow)
})

const columns = computed(() => (altitude.value === 'days' ? 30 : WEEKS))
const headLabels = computed(() =>
  altitude.value === 'days' ? ['Nov 9', 'Nov 16', 'Nov 23', 'Nov 30', 'Dec 7', 'Dec 14'] : MONTHS
)

// Small deterministic random so server and client render the same "days" view
function seeded(n: number) {
  let s = n * 9301 + 49297
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

const TODAY = new Date(2026, 11, 4)

function weekCells(row: BoardRow): Cell[] {
  return Array.from({ length: WEEKS }, (_, i) => {
    const w = i + 1
    const state = weekState(row, w)
    return { key: `${row.name}|${w}`, state, now: w === NOW_WEEK && state !== 'e', label: `${row.name}, week ${w}, ${stateLabel[state]}` }
  })
}

function dayCells(row: BoardRow): Cell[] {
  const rnd = seeded(row.start * 31 + row.end)
  return Array.from({ length: 30 }, (_, i) => {
    const week = 46 + Math.floor(i / 5)
    const day = new Date(2026, 10, 9 + Math.floor(i / 5) * 7 + (i % 5))
    let state = weekState(row, week)
    if (state === 'g' && rnd() < 0.12) state = 'a'
    if (day > TODAY && state !== 'e') state = 'p'
    return { key: `${row.name}|${week}`, state, now: false, label: `${row.name}, ${MONTHS[day.getMonth()]} ${day.getDate()}, ${stateLabel[state]}` }
  })
}

const groups = computed<Group[]>(() => {
  if (altitude.value === 'portfolio') {
    return [{ rows: portfolioRows.map(r => ({ name: r.name, color: r.color, cells: weekCells(r) })) }]
  }
  const cellsFor = altitude.value === 'days' ? dayCells : weekCells
  return boardProjects.map(p => ({ head: p, rows: p.rows.map(r => ({ name: r.name, cells: cellsFor(r) })) }))
})

const detail = computed(() => {
  const { key, state } = selected.value
  const [task, week] = key.split('|') as [string, string]
  const note = boardNotes[key]
  const project = altitude.value === 'portfolio'
    ? 'Portfolio'
    : boardProjects.find(p => p.rows.some(r => r.name === task))?.name ?? ''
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
  n: 'bg-noreport',
  p: 'shadow-[inset_0_0_0_1px_var(--color-noreport)]',
  e: 'bg-transparent pointer-events-none'
}

const legend = [
  { label: 'Good week', class: 'bg-heli-500' },
  { label: 'Blockers', class: 'bg-rag-amber-500' },
  { label: 'Stopped', class: 'bg-rag-red-500' },
  { label: 'No report', class: 'bg-noreport' },
  { label: 'Planned', class: 'shadow-[inset_0_0_0_1px_var(--color-noreport)]' },
  { label: 'This week', class: 'shadow-[0_0_0_1.5px_var(--color-ink-950)]' }
]

function select(cell: Cell) {
  if (cell.state === 'e') return
  selected.value = { key: cell.key, state: cell.state }
}

// Keep the current weeks in view when the board is narrower than the year
const scroller = ref<HTMLElement | null>(null)
function scrollToNow() {
  if (scroller.value) scroller.value.scrollLeft = scroller.value.scrollWidth
}
onMounted(scrollToNow)
</script>

<template>
  <UCard
    :ui="{
      root: 'rounded-2xl shadow-[0_40px_80px_-48px_rgba(0,0,0,.35)]',
      header: 'px-4 py-3 sm:px-4',
      body: 'p-0 sm:p-0 grid grid-cols-1 md:grid-cols-[150px_minmax(0,1fr)] xl:grid-cols-[150px_minmax(0,1fr)_290px]'
    }"
  >
    <template #header>
      <div class="flex flex-wrap items-center gap-3">
        <b class="text-[15px] font-semibold">Hexlab</b>
        <span class="text-sm text-muted">/ Helicopter view</span>
        <UBadge label="All projects · 2026" color="neutral" variant="outline" size="lg" class="font-normal text-muted" />
        <UButton label="AI helicopter view report" color="secondary" icon="i-lucide-sparkles" class="md:ms-auto" />
      </div>
    </template>

    <!-- Altitude: zoom between portfolio, projects and days -->
    <div class="border-b border-default p-3 md:border-e md:border-b-0 md:px-4 md:py-[18px]">
      <div class="hidden md:block">
        <small class="text-[12.5px] text-muted">Altitude</small>
        <UStepper
          v-model="altitude"
          :items="altitudes"
          orientation="vertical"
          size="xs"
          class="mt-4"
          aria-label="Zoom level"
          :ui="{
            header: 'gap-7',
            container: 'static',
            trigger: 'bg-transparent group-data-[state=completed]:bg-transparent group-data-[state=active]:bg-transparent size-6 after:absolute after:-inset-1 after:rounded-md',
            separator: 'bg-accented group-data-[state=completed]:bg-accented start-[11px] top-[30px] -bottom-[22px]',
            title: 'text-[14.5px] font-semibold text-muted group-data-[state=active]:text-highlighted',
            description: 'text-[12.5px] tabular-nums',
            wrapper: 'mt-0 ms-2.5'
          }"
        >
          <template #indicator="{ item }">
            <span v-if="item.value === altitude" class="text-[20px] leading-none" aria-hidden="true">🚁</span>
            <span v-else class="size-2.5 rounded-full border-2 border-noreport bg-default" />
          </template>
        </UStepper>
      </div>
      <UTabs
        v-model="altitude"
        :items="altitudeTabs"
        :content="false"
        size="sm"
        variant="pill"
        color="neutral"
        class="md:hidden"
        aria-label="Zoom level"
      />
    </div>

    <!-- Board -->
    <div class="min-w-0 px-4 pt-4 pb-3.5 sm:px-[18px]">
      <div class="mb-2.5 flex flex-wrap items-baseline gap-3">
        <h3 class="text-[17px] font-semibold">
          {{ titles[altitude][0] }}
        </h3>
        <span class="text-[13.5px] text-muted">{{ titles[altitude][1] }}</span>
      </div>

      <div ref="scroller" class="overflow-x-auto pb-1.5">
        <div class="grid min-w-[600px] grid-cols-[124px_minmax(460px,1fr)] gap-x-3 gap-y-1.5 sm:min-w-[662px] sm:grid-cols-[180px_minmax(470px,1fr)]">
          <div class="sticky left-0 z-10 bg-default" />
          <div
            class="grid border-b border-default pb-1 text-xs text-muted"
            :style="{ gridTemplateColumns: `repeat(${headLabels.length}, minmax(0, 1fr))` }"
          >
            <span v-for="m in headLabels" :key="m">{{ m }}</span>
          </div>

          <template v-for="(group, gi) in groups" :key="gi">
            <div v-if="group.head" class="sticky left-0 z-10 col-span-full mt-2.5 flex w-max max-w-[calc(100vw-4.5rem)] items-center gap-2.5 bg-default pe-3">
              <UAvatar
                :text="group.head.initial"
                size="sm"
                :style="{ background: group.head.color }"
                :ui="{ root: 'rounded-md', fallback: 'text-heli-950 font-semibold' }"
              />
              <div class="min-w-0">
                <b class="block truncate text-[15px] font-semibold">{{ group.head.name }}</b>
                <div class="truncate text-[12.5px] text-muted">
                  {{ group.head.tech }}
                </div>
              </div>
              <UAvatarGroup size="2xs" class="ms-1.5 shrink-0">
                <UAvatar v-for="c in group.head.team" :key="c" :style="{ background: c }" alt="Team member" text=" " />
                <UAvatar :text="`+${group.head.more}`" class="bg-heli-500" :ui="{ fallback: 'text-heli-950 text-[9px] font-semibold' }" />
              </UAvatarGroup>
            </div>

            <template v-for="row in group.rows" :key="row.name">
              <div class="sticky left-0 z-10 flex items-center gap-2 self-stretch truncate bg-default text-[13.5px]" :title="row.name">
                <UAvatar
                  v-if="row.color"
                  :text="row.name[0]"
                  size="3xs"
                  :style="{ background: row.color }"
                  :ui="{ root: 'rounded-[5px] shrink-0', fallback: 'text-heli-950 font-semibold text-[10px]' }"
                />
                <span class="truncate">{{ row.name }}</span>
              </div>
              <div class="grid items-center gap-0.5" :style="{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }">
                <button
                  v-for="(cell, i) in row.cells"
                  :key="i"
                  type="button"
                  class="aspect-square min-h-[9px] cursor-pointer rounded-[3px] outline-offset-1 hover:outline-2 hover:outline-ink-950 focus-visible:outline-3 focus-visible:outline-selected"
                  :class="[
                    cellClass[cell.state],
                    { 'cell-now shadow-[0_0_0_1.5px_var(--color-ink-950)]': cell.now },
                    { 'outline-2 outline-selected': cell.key === selected.key && cell.state !== 'e' }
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
    </div>

    <!-- What the AI found for the selected cell -->
    <aside
      aria-live="polite"
      class="grid min-w-0 items-start gap-3.5 border-t border-default p-[18px] md:col-span-2 md:grid-cols-2 xl:col-span-1 xl:grid-cols-1 xl:content-start xl:border-s xl:border-t-0"
    >
      <div>
        <div class="text-[12.5px] text-muted">
          Week {{ detail.week }} · {{ detail.dates }}
        </div>
        <h4 class="mt-0.5 text-[17px] leading-tight font-semibold">
          {{ detail.task }}
        </h4>
        <div class="mt-0.5 text-[12.5px] text-muted">
          {{ detail.project }}
        </div>
        <UBadge
          :color="ragColor[detail.state]"
          variant="subtle"
          size="lg"
          class="mt-2.5 rounded-full"
          :label="stateLabel[detail.state]"
        />
      </div>

      <div class="grid min-w-0 gap-3">
        <UAlert
          color="secondary"
          variant="subtle"
          icon="i-lucide-sparkles"
          title="AI suggestion"
          :description="detail.text"
          :ui="{ root: 'bg-ai-50 ring-[#f3dc8a] items-start', title: 'text-ai-700 text-[12.5px] font-semibold', icon: 'text-ai-700 size-4', description: 'text-default text-sm' }"
        />
        <div class="flex flex-col gap-2">
          <UButton
            v-for="action in detail.actions"
            :key="action"
            :label="action"
            :color="action.startsWith('AI') ? 'secondary' : 'neutral'"
            :variant="action.startsWith('AI') ? 'solid' : 'outline'"
            :icon="action.startsWith('AI') ? 'i-lucide-sparkles' : undefined"
            block
            class="min-w-0 justify-start whitespace-normal text-left"
          />
        </div>
      </div>
    </aside>
  </UCard>
</template>
