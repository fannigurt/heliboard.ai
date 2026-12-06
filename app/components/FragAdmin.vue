<script setup lang="ts">
// Admin security settings, the way a company admin sees them
const sso = ref('Okta')
const twofa = ref(true)
const audit = [
  { who: 'Dana W.', what: 'Required 2FA for Leadership', when: '2 min ago' },
  { who: 'System', what: 'Okta sync: 3 new employees', when: '1 h ago' },
  { who: 'Alex S.', what: 'Edited report, week 49', when: 'Fri 10:15' }
]
</script>

<template>
  <FragFrame label="Admin / Security" zoom="Company admin">
    <div class="grid gap-4">
      <div class="grid gap-3 sm:grid-cols-2">
        <div>
          <div class="mb-1 text-[12.5px] font-medium text-muted">
            Single sign-on
          </div>
          <USelect v-model="sso" :items="['Okta', 'Microsoft Entra ID', 'Google Workspace', 'Keycloak']" class="w-full" aria-label="Identity provider" />
        </div>
        <div>
          <div class="mb-1 text-[12.5px] font-medium text-muted">
            Your domain
          </div>
          <UInput model-value="reporting.hexlab.com" icon="i-lucide-globe" class="w-full" aria-label="Custom domain" readonly />
        </div>
      </div>
      <div class="flex items-center justify-between gap-3 rounded-lg border border-default px-3 py-2.5">
        <div>
          <div class="text-[13.5px] font-medium">
            Require two-factor sign-in
          </div>
          <div class="text-[12px] text-muted">
            For everyone, or for chosen groups
          </div>
        </div>
        <USwitch v-model="twofa" aria-label="Require two-factor sign-in" />
      </div>
      <div>
        <div class="mb-1.5 flex items-center justify-between text-[12.5px] font-medium text-muted">
          Audit trail <UIcon name="i-lucide-scroll-text" class="size-4" />
        </div>
        <ul class="grid gap-1.5">
          <li v-for="a in audit" :key="a.what" class="flex gap-2 text-[13px]">
            <b class="font-medium">{{ a.who }}</b><span class="min-w-0 flex-1 truncate text-muted">{{ a.what }}</span><span class="shrink-0 text-[11.5px] text-dimmed">{{ a.when }}</span>
          </li>
        </ul>
      </div>
    </div>
  </FragFrame>
</template>
