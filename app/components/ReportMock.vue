<script setup lang="ts">
const drafting = ref(false)
const submitted = ref(false)

const fields = [
  { title: 'Achievements', items: ['End-to-end payment flow works in staging', 'API response time down 28% after middleware tuning', 'Two pilot customers started UAT'] },
  { title: 'Risks and issues', items: ['PCI audit confirmation pushed by 4 business days', 'KYC provider delay cost 2 days of onboarding tests', 'Peak-hour load testing still in progress'] },
  { title: 'Needs from other teams', items: ['Security: PCI-DSS review, Jan 4 to Feb 14', 'Customer support: refunds training from Feb 1', 'Legal: merchant terms signed by Feb 26'] },
  { title: 'Plans for next week', items: ['Finish the UAT cycle with pilot customers', 'Deploy to the limited-access environment', 'Complete PCI-DSS documentation'] }
]

const kpis = [
  { value: '$400,000', label: 'Budget' },
  { value: '14', label: 'Active tasks' },
  { value: '86%', label: 'Closed on time' }
]

function redraft() {
  drafting.value = true
  setTimeout(() => (drafting.value = false), 1100)
}
</script>

<template>
  <UCard
    aria-label="Report editor mock-up"
    :ui="{ root: 'rounded-2xl shadow-[0_18px_40px_-24px_rgba(10,30,20,.35)] overflow-hidden', header: 'p-4 sm:px-5', body: 'p-0 sm:p-0', footer: 'p-4 sm:px-5 bg-muted' }"
  >
    <template #header>
      <div class="flex flex-wrap items-center gap-3.5">
        <UUser
          name="Payment System Implementation"
          description="Alex Smith · Hexlab"
          :avatar="{ text: 'P', style: { background: '#ff8a3d' }, ui: { root: 'rounded-md', fallback: 'text-heli-950 font-bold' } }"
          :ui="{ name: 'text-[17px] font-semibold text-highlighted' }"
        />
        <div class="flex flex-wrap gap-2 sm:ms-auto">
          <div v-for="k in kpis" :key="k.label" class="rounded-lg border border-dashed border-default px-2.5 py-1.5 text-xs text-muted">
            <b class="block text-[15px] font-semibold text-highlighted">{{ k.value }}</b>{{ k.label }}
          </div>
        </div>
      </div>
    </template>

    <div class="flex flex-wrap items-center gap-2.5 p-4 sm:px-5">
      <div class="rounded-lg border border-default px-3 py-2 text-sm">
        <small class="block text-[11.5px] text-muted">RAG status</small>
        <span class="font-semibold text-gdeep">On track</span>
      </div>
      <div class="rounded-lg border border-default px-3 py-2 text-sm">
        <small class="block text-[11.5px] text-muted">Reporting week</small>
        Week 49 · Nov 30 to Dec 6, 2026
      </div>
      <UButton
        color="secondary"
        size="lg"
        icon="i-lucide-sparkles"
        class="ms-auto"
        :loading="drafting"
        :label="drafting ? 'Drafting from Jira, GitLab, Gmail…' : 'Draft all fields with AI'"
        @click="redraft"
      />
    </div>

    <div class="grid gap-3 px-4 pb-4 sm:grid-cols-2 sm:px-5 sm:pb-5">
      <div class="rounded-xl border border-default p-3.5 sm:col-span-2">
        <div class="flex items-center justify-between gap-2 text-[13px] font-medium text-muted">
          Summary
          <UBadge color="secondary" variant="soft" :label="drafting ? 'Updating' : 'AI drafted'" />
        </div>
        <p class="mt-2 text-sm">
          Core transaction processing is complete and QA has started in staging. Integrations are on schedule; frontend, backend and compliance teams are coordinating well.
        </p>
      </div>
      <div v-for="f in fields" :key="f.title" class="rounded-xl border border-default p-3.5">
        <div class="flex items-center justify-between gap-2 text-[13px] font-medium text-muted">
          {{ f.title }}
          <UBadge color="secondary" variant="soft" :label="drafting ? 'Updating' : 'AI drafted'" />
        </div>
        <ul class="mt-2 list-disc ps-4.5 text-sm">
          <li v-for="item in f.items" :key="item">
            {{ item }}
          </li>
        </ul>
      </div>
    </div>

    <template #footer>
      <div class="flex flex-wrap justify-end gap-2.5">
        <UButton color="neutral" variant="outline" size="lg" icon="i-lucide-presentation" label="Create board slide" />
        <UButton
          size="lg"
          :icon="submitted ? 'i-lucide-check' : undefined"
          :label="submitted ? 'Submitted for week 49' : 'Submit report'"
          @click="submitted = true"
        />
      </div>
    </template>
  </UCard>
</template>
