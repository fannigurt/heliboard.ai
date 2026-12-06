<script setup lang="ts">
// What the weekly loop looks like from the outside: a nudge to the manager, a heads-up to a department lead
const submitted = ref(false)
</script>

<template>
  <div class="grid gap-4">
    <FragFrame label="Slack / #payments-team" zoom="Friday, 9:00">
      <div class="flex gap-3">
        <BrandMark class="size-9 shrink-0" />
        <div class="min-w-0 flex-1 text-[13.5px]">
          <div><b class="font-semibold">Heliboard</b> <UBadge label="APP" color="neutral" variant="subtle" size="sm" /> <span class="text-[11.5px] text-muted">9:00</span></div>
          <p class="mt-1">
            @Alex, your week 49 report for <b>Payment System</b> is drafted. Deadline is today at 4 PM.
          </p>
          <div class="mt-2 rounded-lg border-s-4 border-heli-500 bg-elevated/60 px-3 py-2 text-[12.5px]">
            <b>On track.</b> Staging QA started, 2 pilot customers in UAT. <span class="text-muted">Needs next: Security review from Jan 4.</span>
          </div>
          <div class="mt-2.5 flex flex-wrap gap-2">
            <UButton :label="submitted ? 'Submitted' : 'Submit as is'" :icon="submitted ? 'i-lucide-check' : undefined" size="xs" @click="submitted = true" />
            <UButton label="Review and edit" color="neutral" variant="outline" size="xs" />
            <UButton label="Record a voice note" color="neutral" variant="ghost" size="xs" icon="i-lucide-mic" />
          </div>
        </div>
      </div>
    </FragFrame>
    <FragFrame label="Email / to Maya R., Security lead" zoom="Monday, 8:00">
      <div class="text-[13.5px]">
        <b class="font-semibold">3 requests are coming to Security next quarter</b>
        <ul class="mt-2 grid gap-1.5 text-[13px]">
          <li class="flex items-center gap-2">
            <i class="size-2.5 rounded-[3px] bg-rag-red-500" />Payment System · PCI-DSS review · <span class="text-muted">Jan 4 to Feb 14</span>
          </li>
          <li class="flex items-center gap-2">
            <i class="size-2.5 rounded-[3px] bg-rag-red-500" />Atica Banking App · Pen test · <span class="text-muted">Feb 8 to Mar 21</span>
          </li>
          <li class="flex items-center gap-2">
            <i class="size-2.5 rounded-[3px] bg-heli-500" />Aviasales App · Payment flow review · <span class="text-muted">Mar 22 to Apr 25</span>
          </li>
        </ul>
        <p class="mt-2 text-[12.5px] text-muted">
          Week 6 needs 3 people and you have 2. Open the forecast to move or split a request.
        </p>
      </div>
    </FragFrame>
  </div>
</template>
