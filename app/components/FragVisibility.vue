<script setup lang="ts">
// Visibility rules: who can see which reports, shown to everyone
const roles = [
  { role: 'Project manager', who: 'Own projects', reports: true, drafts: true, history: true },
  { role: 'Team member', who: 'Own team', reports: true, drafts: false, history: true },
  { role: 'Department lead', who: 'Requests to the team', reports: true, drafts: false, history: false },
  { role: 'Leadership', who: 'All projects', reports: true, drafts: false, history: true }
]
const cols = [['reports', 'Reports'], ['drafts', 'AI drafts'], ['history', 'History']] as const
</script>

<template>
  <FragFrame label="Settings / Visibility rules" zoom="Visible to everyone">
    <div class="overflow-x-auto">
      <table class="w-full min-w-[440px] text-left text-[13px]">
        <thead class="text-[11.5px] text-muted">
          <tr>
            <th class="pb-2 font-medium">
              Role
            </th>
            <th class="pb-2 font-medium">
              Sees
            </th>
            <th v-for="[k, l] in cols" :key="k" class="pb-2 text-center font-medium">
              {{ l }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in roles" :key="r.role" class="border-t border-default">
            <td class="py-2.5 font-medium">
              {{ r.role }}
            </td>
            <td class="py-2.5 text-muted">
              {{ r.who }}
            </td>
            <td v-for="[k] in cols" :key="k" class="py-2.5 text-center">
              <USwitch :model-value="r[k]" size="sm" :aria-label="`${r.role} can see ${k}`" disabled class="justify-center" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="mt-3 flex items-center gap-2 text-[12.5px] text-muted">
      <UIcon name="i-lucide-eye" class="size-4 text-gdeep" />
      Every employee can open this page. No hidden dashboards.
    </div>
  </FragFrame>
</template>
