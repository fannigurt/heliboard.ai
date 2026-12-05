<script setup lang="ts">
import type { ProjectCardData } from '~/data/board'

const props = defineProps<{ project: ProjectCardData }>()

const statusColor = { g: 'success', a: 'warning', r: 'error', c: 'info' } as const
const stripColor: Record<string, string> = { g: 'bg-heli-500', a: 'bg-rag-amber-500', r: 'bg-rag-red-500', n: 'bg-[#9aa9a1]' }
const strip = computed(() => [...props.project.strip])
</script>

<template>
  <UPageCard
    :title="project.name"
    :description="project.description"
    :ui="{ root: 'rounded-2xl', container: 'p-4.5 sm:p-5 gap-y-3', title: 'text-lg font-display', description: 'text-sm' }"
  >
    <template #leading>
      <div class="flex w-full items-center justify-between">
        <UAvatar
          :text="project.name[0]"
          size="sm"
          :style="{ background: project.color }"
          :ui="{ root: 'rounded-md', fallback: 'text-heli-950 font-bold' }"
        />
        <UBadge :color="statusColor[project.status]" variant="subtle" :label="project.statusLabel" />
      </div>
    </template>

    <div class="grid grid-cols-2 gap-2">
      <div class="rounded-lg border border-dashed border-default px-2.5 py-2 text-xs text-muted">
        <b class="block text-[15px] font-semibold whitespace-nowrap" :class="project.dueBad ? 'text-error' : 'text-highlighted'">{{ project.due }}</b>
        Predicted due date
      </div>
      <div class="rounded-lg border border-dashed border-default px-2.5 py-2 text-xs text-muted">
        <b class="block text-[15px] font-semibold whitespace-nowrap" :class="project.budgetBad ? 'text-error' : 'text-highlighted'">{{ project.budget }}</b>
        Budget
      </div>
    </div>

    <div>
      <div class="mb-1.5 text-xs text-muted">
        Last 16 weeks
      </div>
      <div class="grid grid-cols-16 gap-0.5">
        <i v-for="(c, i) in strip" :key="i" class="aspect-square rounded-[2px]" :class="stripColor[c]" />
      </div>
    </div>

    <UAlert
      v-if="project.warning"
      color="warning"
      variant="subtle"
      icon="i-lucide-triangle-alert"
      :title="project.warning[0]"
      :description="project.warning[1]"
    />
  </UPageCard>
</template>
