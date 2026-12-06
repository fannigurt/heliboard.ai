<script setup lang="ts">
import type { StepperItem, TabsItem } from '@nuxt/ui'
import {
  boardNotes, boardProjects, MONTHS, NOW_WEEK, portfolioRows, stateActions, stateLabel, stateSuggestion,
  weekDates, weekState, WEEKS
} from '~/data/board'
import type { BoardRow, CellState } from '~/data/board'
import {
  demands, departmentLoad, departments, FORECAST_WEEKS, forecastLabel, forecastWeekDates, loadState,
  teamActions, teamNotes, teamSuggestion
} from '~/data/teams'

type Lens = 'projects' | 'teams'
type Altitude = 'portfolio' | 'projects' | 'days'

interface Cell {
  key: string
  state: CellState
  label: string
  now: boolean
  title: string
  sub: string
  when: string
}

interface Row {
  name: string
  color?: string
  cells: Cell[]
}

interface GroupHead {
  name: string
  tech: string
  color: string
  initial: string
  team?: string[]
  more?: number
}

interface Group {
  head?: GroupHead
  rows: Row[]
}

const lensTabs: TabsItem[] = [
  { label: 'Projects', value: 'projects', icon: 'i-lucide-folder-kanban' },
  { label: 'Teams', value: 'teams', icon: 'i-lucide-users' }
]

const altitudeItems: Record<Lens, StepperItem[]> = {
  projects: [
    { value: 'portfolio', title: 'Portfolio', description: '1,500 ft' },
    { value: 'projects', title: 'Projects', description: '500 ft' },
    { value: 'days', title: 'Days', description: '100 ft' }
  ],
  teams: [
    { value: 'portfolio', title: 'Departments', description: '1,500 ft' },
    { value: 'projects', title: 'Requests', description: '500 ft' }
  ]
}

const titles: Record<Lens, Partial<Record<Altitude, [string, string]>>> = {
  projects: {
    portfolio: ['All projects', '6 projects, 2026, by week'],
    projects: ['Projects by stage', '2 projects, 8 stages, 2026, by week'],
    days: ['Working days', '2 projects, last 6 weeks, by day']
  },
  teams: {
    portfolio: ['Team forecast', '6 departments, demand from 7 projects, 2027, by week'],
    projects: ['Requests by department', 'Which projects need each team, 2027, by week']
  }
}

const lens = ref<Lens>('teams')
const altitude = ref<Altitude>('portfolio')

const altitudes = computed(() => altitudeItems[lens.value])
const altitudeTabs = computed<TabsItem[]>(() => altitudes.value.map(a => ({ label: a.title, value: a.value as string })))

// Small deterministic random so server and client render the same "days" view
function seeded(n: number) {
  let s = n * 9301 + 49297
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

const TODAY = new Date(2026, 11, 4)

function weekCells(row: BoardRow, project: string): Cell[] {
  return Array.from({ length: WEEKS }, (_, i) => {
    const w = i + 1
    const state = weekState(row, w)
    return {
      key: `${row.name}|${w}`, state, now: w === NOW_WEEK && state !== 'e', label: `${row.name}, week ${w}, ${stateLabel[state]}`,
      title: row.name, sub: project, when: `Week ${w} · ${weekDates(w)}`
    }
  })
}

function dayCells(row: BoardRow, project: string): Cell[] {
  const rnd = seeded(row.start * 31 + row.end)
  return Array.from({ length: 30 }, (_, i) => {
    const week = 46 + Math.floor(i / 5)
    const day = new Date(2026, 10, 9 + Math.floor(i / 5) * 7 + (i % 5))
    let state = weekState(row, week)
    if (state === 'g' && rnd() < 0.12) state = 'a'
    if (day > TODAY && state !== 'e') state = 'p'
    const date = `${MONTHS[day.getMonth()]} ${day.getDate()}`
    return {
      key: `${row.name}|${week}`, state, now: false, label: `${row.name}, ${date}, ${stateLabel[state]}`,
      title: row.name, sub: project, when: `Week ${week} · ${date}`
    }
  })
}

function departmentCells(name: string, capacity: number): Cell[] {
  return Array.from({ length: FORECAST_WEEKS }, (_, i) => {
    const w = i + 1
    const load = departmentLoad(name, w)
    const state = loadState(load, capacity)
    return {
      key: `${name}|${w}`, state, now: false, label: `${name}, week ${w} of 2027, ${forecastLabel[state]}`,
      title: name, sub: `${load.toLocaleString('en-US')} of ${capacity} people needed`, when: `Week ${w} · ${forecastWeekDates(w)}, 2027`
    }
  })
}

function requestCells(department: string, capacity: number, project: string): Cell[] {
  const mine = demands.filter(d => d.department === department && d.project === project)
  return Array.from({ length: FORECAST_WEEKS }, (_, i) => {
    const w = i + 1
    const need = mine.find(d => w >= d.start && w <= d.end)
    const state: CellState = need ? loadState(departmentLoad(department, w), capacity) : 'e'
    return {
      key: `${department}/${project}|${w}`, state, now: false,
      label: need ? `${project} needs ${department} for ${need.need}, week ${w} of 2027, team ${forecastLabel[state].toLowerCase()}` : '',
      title: need?.need ?? project, sub: `${project} · ${department}`, when: `Week ${w} · ${forecastWeekDates(w)}, 2027`
    }
  })
}

const groups = computed<Group[]>(() => {
  if (lens.value === 'teams') {
    if (altitude.value === 'portfolio') {
      return [{ rows: departments.map(d => ({ name: d.name, color: d.color, cells: departmentCells(d.name, d.capacity) })) }]
    }
    return departments.map((d) => {
      const projects = [...new Set(demands.filter(x => x.department === d.name).map(x => x.project))]
      return {
        head: { name: d.name, tech: `${d.capacity} ${d.capacity === 1 ? 'person' : 'people'} for project work · ${projects.length} projects need this team`, color: d.color, initial: d.name[0]! },
        rows: projects.map(p => ({ name: p, cells: requestCells(d.name, d.capacity, p) }))
      }
    })
  }
  if (altitude.value === 'portfolio') {
    return [{ rows: portfolioRows.map(r => ({ name: r.name, color: r.color, cells: weekCells(r, 'Portfolio') })) }]
  }
  const days = altitude.value === 'days'
  return boardProjects.map(p => ({
    head: p,
    rows: p.rows.map(r => ({ name: r.name, cells: days ? dayCells(r, p.name) : weekCells(r, p.name) }))
  }))
})

// Each view opens on the cell with the most telling AI note
const defaults: Record<string, string> = {
  'projects:portfolio': 'Buldozer CRM|49',
  'projects:projects': 'Requirements spec #23|39',
  'projects:days': 'Mobile design prototype|49',
  'teams:portfolio': 'Architecture|24',
  'teams:projects': 'Security/Atica Banking App|6'
}

function findCell(key: string) {
  for (const g of groups.value) {
    for (const r of g.rows) {
      const c = r.cells.find(x => x.key === key && x.state !== 'e')
      if (c) return c
    }
  }
  return groups.value[0]!.rows[0]!.cells.find(x => x.state !== 'e')!
}

const selected = ref<Cell>(findCell(defaults['teams:portfolio']!))

function resetSelection() {
  selected.value = findCell(defaults[`${lens.value}:${altitude.value}`]!)
  nextTick(scrollToStart)
}

watch(lens, (l) => {
  if (!altitudeItems[l].some(a => a.value === altitude.value)) altitude.value = 'portfolio'
  resetSelection()
})
watch(altitude, resetSelection)

const columns = computed(() => (lens.value === 'projects' && altitude.value === 'days' ? 30 : WEEKS))
const headLabels = computed(() =>
  lens.value === 'projects' && altitude.value === 'days' ? ['Nov 9', 'Nov 16', 'Nov 23', 'Nov 30', 'Dec 7', 'Dec 14'] : MONTHS
)

const detail = computed(() => {
  const cell = selected.value
  const teams = lens.value === 'teams'
  const note = teams ? teamNotes[cell.key] : boardNotes[cell.key]
  return {
    ...cell,
    badge: teams ? forecastLabel[cell.state] : stateLabel[cell.state],
    text: note?.text ?? (teams ? teamSuggestion : stateSuggestion)[cell.state],
    actions: note?.actions ?? (teams ? teamActions : stateActions)[cell.state]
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

const legends: Record<Lens, { label: string, class: string }[]> = {
  projects: [
    { label: 'Good week', class: 'bg-heli-500' },
    { label: 'Blockers', class: 'bg-rag-amber-500' },
    { label: 'Stopped', class: 'bg-rag-red-500' },
    { label: 'No report', class: 'bg-noreport' },
    { label: 'Planned', class: 'shadow-[inset_0_0_0_1px_var(--color-noreport)]' },
    { label: 'This week', class: 'shadow-[0_0_0_1.5px_var(--color-strong)]' }
  ],
  teams: [
    { label: 'Fits capacity', class: 'bg-heli-500' },
    { label: 'Near capacity', class: 'bg-rag-amber-500' },
    { label: 'Over capacity', class: 'bg-rag-red-500' },
    { label: 'Free capacity', class: 'shadow-[inset_0_0_0_1px_var(--color-noreport)]' }
  ]
}

function select(cell: Cell) {
  if (cell.state === 'e') return
  selected.value = cell
}

// Projects lens keeps the current weeks in view; the Teams forecast starts at January
const scroller = ref<HTMLElement | null>(null)
function scrollToStart() {
  if (scroller.value) scroller.value.scrollLeft = lens.value === 'teams' ? 0 : scroller.value.scrollWidth
}
onMounted(scrollToStart)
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
        <UTabs
          v-model="lens"
          :items="lensTabs"
          :content="false"
          size="sm"
          variant="pill"
          color="neutral"
          aria-label="What to see from above"
          :ui="{ list: 'p-0.5', trigger: 'px-2.5' }"
        />
        <UButton :label="lens === 'teams' ? 'AI team forecast' : 'AI helicopter view report'" color="secondary" icon="i-lucide-sparkles" class="md:ms-auto" />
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
          {{ titles[lens][altitude]?.[0] }}
        </h3>
        <span class="text-[13.5px] text-muted">{{ titles[lens][altitude]?.[1] }}</span>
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
              <UAvatarGroup v-if="group.head.team" size="2xs" class="ms-1.5 shrink-0">
                <UAvatar v-for="c in group.head.team" :key="c" :style="{ background: c }" alt="Team member" text=" " />
                <UAvatar :text="`+${group.head.more}`" class="bg-heli-500" :ui="{ fallback: 'text-heli-950 text-[9px] font-semibold' }" />
              </UAvatarGroup>
            </div>

            <template v-for="row in group.rows" :key="`${gi}-${row.name}`">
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
                  class="aspect-square min-h-[9px] cursor-pointer rounded-[3px] outline-offset-1 hover:outline-2 hover:outline-strong focus-visible:outline-3 focus-visible:outline-selected"
                  :class="[
                    cellClass[cell.state],
                    { 'cell-now shadow-[0_0_0_1.5px_var(--color-strong)]': cell.now },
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
        <span v-for="l in legends[lens]" :key="l.label" class="inline-flex items-center gap-1.5">
          <i class="inline-block size-[11px] rounded-[3px]" :class="l.class" />{{ l.label }}
        </span>
      </div>
    </div>

    <!-- What the AI found for the selected cell -->
    <aside
      aria-live="polite"
      class="grid min-w-0 items-start gap-3.5 border-t border-default p-[18px] md:col-span-2 md:grid-cols-2 xl:col-span-1 xl:grid-cols-[minmax(0,1fr)] xl:content-start xl:border-s xl:border-t-0"
    >
      <div>
        <div class="text-[12.5px] text-muted">
          {{ detail.when }}
        </div>
        <h4 class="mt-0.5 text-[17px] leading-tight font-semibold">
          {{ detail.title }}
        </h4>
        <div class="mt-0.5 text-[12.5px] text-muted">
          {{ detail.sub }}
        </div>
        <UBadge
          :color="ragColor[detail.state]"
          variant="subtle"
          size="lg"
          class="mt-2.5 rounded-full"
          :label="detail.badge"
        />
      </div>

      <div class="grid min-w-0 gap-3">
        <UAlert
          color="secondary"
          variant="subtle"
          icon="i-lucide-sparkles"
          title="AI suggestion"
          :description="detail.text"
          :ui="{ root: 'bg-ai-50 dark:bg-ai-950/40 ring-[#f3dc8a] dark:ring-ai-800 items-start', title: 'text-ai-700 dark:text-ai-300 text-[12.5px] font-semibold', icon: 'text-ai-700 dark:text-ai-300 size-4', description: 'text-default text-sm' }"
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
            :ui="{ label: 'whitespace-normal overflow-visible' }"
          />
        </div>
      </div>
    </aside>
  </UCard>
</template>
