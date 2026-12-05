<script setup lang="ts">
import type { PageFeatureProps, TimelineItem } from '@nuxt/ui'
import { integrations, projectCards } from '~/data/board'

const trust: PageFeatureProps[] = [
  { icon: 'i-lucide-eye', title: 'Clear visibility rules', description: 'Everyone can see who has access to which projects, teams and reports. Visibility is set per role and per team, never hidden.' },
  { icon: 'i-lucide-sparkles', title: 'Reports that write themselves', description: 'AI gathers the week\'s facts from connected systems and drafts every field. The manager reviews, edits and submits in minutes.' },
  { icon: 'i-lucide-history', title: 'A complete history', description: 'Every report, edit and action is kept. Progress is judged on the full record, so no one is judged on a single bad week.' }
]

const steps: TimelineItem[] = [
  { value: 1, avatar: { text: '1' }, date: 'Once', title: 'Connect your tools', description: 'Admins switch on ready integrations in a few clicks. Business users choose which projects to sync. Excel import works too.' },
  { value: 2, avatar: { text: '2' }, date: 'Every week, automatically', title: 'AI drafts the report', description: 'An agent collects tasks, issues, budget and email threads for each project and fills every reporting field with linked sources.' },
  { value: 3, avatar: { text: '3' }, date: 'Before the deadline', title: 'Manager reviews and submits', description: 'Edit, accept, or submit from Slack, Teams, email or a voice note. On leave? Reports can be generated on request.' },
  { value: 4, avatar: { text: '4' }, date: 'Always current', title: 'Leaders see it from above', description: 'Every week lands as a colored cell in the helicopter view, with AI warnings, predictions and recommended actions.' }
]

const timelineUi = {
  indicator: 'bg-default ring-4 ring-heli-500 text-heli-700 font-bold',
  separator: 'bg-heli-500',
  date: 'text-heli-700 font-semibold order-last mt-2.5',
  title: 'font-display text-xl font-semibold text-highlighted',
  description: 'text-[15px] text-muted mt-2'
}

const reportTicks: PageFeatureProps[] = [
  { icon: 'i-lucide-circle-check', description: 'RAG status, summary, key updates, achievements, risks and next week\'s plan, each drafted by AI with links to the tasks, issues and emails behind it.' },
  { icon: 'i-lucide-circle-check', description: 'Last week\'s plan sits next to this week\'s results, so progress is checked against what was promised.' },
  { icon: 'i-lucide-circle-check', description: 'One click turns the report into a board-ready slide, or adds it to the all-projects report.' }
]

const channels = ['Submit in Heliboard', 'Slack', 'Microsoft Teams', 'Email', 'Voice message']

const integrationTicks: PageFeatureProps[] = [
  { icon: 'i-lucide-circle-check', description: 'Project and issue tracking, finance, CRM, HR, support desk and email' },
  { icon: 'i-lucide-circle-check', description: 'A custom REST API, or no-code flows through n8n, Make or Zapier' },
  { icon: 'i-lucide-circle-check', description: 'Excel import for anything not connected yet' }
]

const security = [
  { icon: 'i-lucide-lock', title: 'Single sign-on', description: 'Okta, Microsoft, Google, or open-source Keycloak. Employees sign in with the corporate account they already have.' },
  { icon: 'i-lucide-smartphone', title: 'Two-factor policies', description: 'Admins can require 2FA for everyone or for chosen groups. Email verification by code or link stops unauthorized sign-ups.' },
  { icon: 'i-lucide-users', title: 'Teams and roles', description: 'Company, team and personal profiles. Clear rules on who sees which projects, reports and history.' },
  { icon: 'i-lucide-globe', title: 'Your own domain', slot: 'domain' },
  { icon: 'i-lucide-shield-check', title: 'Your brand', description: 'Logo, colors, fonts and design rules, so Heliboard feels like a native part of the company\'s daily work.' },
  { icon: 'i-lucide-scroll-text', title: 'Full audit trail', description: 'Every report, edit and setting change is recorded with who and when, for complete traceability.' }
]

const mvp = [
  ['Sign-up with corporate email, SSO and 2FA', 'with email verification'],
  ['Company and personal profiles', 'with branding and security settings'],
  ['Team management', 'members, roles, project links'],
  ['Data sources', 'ready integrations and Excel import'],
  ['Projects dashboard', 'RAG status, KPIs, AI warnings'],
  ['AI weekly reports', 'drafting, review, slides, report history'],
  ['Helicopter view', 'all projects by week, AI suggestions and actions']
]

const later = [
  ['Reports from Slack, Teams, email and voice', 'speech-to-text drafting'],
  ['Workload view across team members', 'adjust plans before projects slip'],
  ['Team leaderboards', 'to motivate and recognize progress'],
  ['Custom report templates per project', 'and company'],
  ['More connectors', 'based on customer demand']
]

const sectionTitle = 'text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.05]'
</script>

<template>
  <div>
    <!-- Hero: night cockpit with the live Helicopter View board -->
    <UPageHero
      id="top"
      class="dark relative overflow-hidden bg-night-950 before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(60%_50%_at_70%_0%,#173a2b_0%,transparent_70%)]"
      description="Heliboard AI reads your project tools, drafts each manager's weekly report, and lays every project on one screen, week by week, colored by how each week really went."
      :links="[
        { label: 'Request early access', to: '#access', size: 'xl' },
        { label: 'See an AI report', to: '#reports', size: 'xl', color: 'neutral', variant: 'outline' }
      ]"
      :ui="{
        container: 'relative py-10 sm:py-14 lg:py-18 gap-10 sm:gap-y-12',
        wrapper: 'grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:gap-10 lg:items-end text-left',
        header: 'contents',
        title: 'text-left text-[38px] sm:text-5xl lg:text-[68px] font-bold leading-[1.05] max-w-[14ch] lg:row-span-2',
        description: 'text-left text-[17px] mt-0 text-muted lg:col-start-2 lg:self-end',
        footer: 'mt-0 lg:col-start-2',
        links: 'justify-start gap-3'
      }"
    >
      <template #title>
        <span aria-hidden="true">🚁</span> Every project, seen from above.
      </template>

      <div id="view">
        <HelicopterBoard />
        <p class="mt-3 text-[12.5px] text-muted">
          Sample data. Click any week to see what the AI found.
        </p>
      </div>
    </UPageHero>

    <!-- Trust -->
    <UPageSection
      title="Reporting people trust, not fear"
      description="New tools often meet quiet resistance: nobody wants a dashboard that exposes them unfairly. Heliboard is built around three rules so that managers and teams both win."
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]', features: 'lg:grid-cols-3' }"
    >
      <template #features>
        <UPageFeature
          v-for="f in trust"
          :key="f.title"
          v-bind="f"
          orientation="vertical"
          class="rounded-none border-t-2 border-highlighted pt-4"
          :ui="{ leadingIcon: 'size-7 text-heli-700', title: 'font-display text-xl', description: 'text-base mt-2' }"
        />
      </template>
    </UPageSection>

    <!-- Weekly rhythm -->
    <UPageSection
      title="One weekly rhythm for the whole company"
      description="Management picks the reporting deadline, for example Friday at 4 PM. Heliboard runs the rest of the loop."
      class="bg-muted"
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]' }"
    >
      <UTimeline :items="steps" :default-value="4" orientation="horizontal" size="lg" class="hidden w-full md:flex" :ui="timelineUi" />
      <UTimeline :items="steps" :default-value="4" orientation="vertical" size="lg" class="md:hidden" :ui="timelineUi" />
    </UPageSection>

    <!-- AI reports -->
    <UPageSection
      id="reports"
      title="A weekly report, drafted before you open it"
      description="The default form follows how project offices already report. Templates can be changed per project."
      orientation="horizontal"
      :features="reportTicks"
      :ui="{ container: 'lg:py-24 lg:grid-cols-[.8fr_1.2fr] lg:items-start', title: sectionTitle, description: 'text-[17px]', features: 'gap-3' }"
    >
      <template #links>
        <div class="flex flex-wrap gap-2">
          <UBadge v-for="c in channels" :key="c" :label="c" color="neutral" variant="subtle" size="lg" class="rounded-full" />
        </div>
      </template>
      <ReportMock />
    </UPageSection>

    <!-- Projects -->
    <UPageSection
      id="projects"
      title="Every project's health, before it becomes a problem"
      description="Teams link to one or several projects. Each card shows the team, predicted due date, budget and a RAG status calculated from live project data, with a plain-language warning when something drifts."
      class="bg-muted"
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]' }"
    >
      <UPageGrid>
        <ProjectHealthCard v-for="p in projectCards" :key="p.name" :project="p" />
      </UPageGrid>
      <p class="text-[12.5px] text-muted">
        Projects and figures are sample data.
      </p>
    </UPageSection>

    <!-- Integrations -->
    <UPageSection
      id="integrations"
      title="Plugs into the tools your teams already use"
      description="Integrations are usually the slowest, most expensive part of rolling out a tool. Heliboard ships ready connectors: an admin of both systems turns one on in a few clicks, and business users pick what to sync without technical help."
      orientation="horizontal"
      :features="integrationTicks"
      :ui="{ container: 'lg:py-24', title: sectionTitle, description: 'text-[17px]', features: 'gap-3' }"
    >
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3" role="list" aria-label="Integrations">
        <UCard
          v-for="logo in integrations"
          :key="logo.alt"
          role="listitem"
          :ui="{ root: 'bg-white rounded-xl', body: 'flex h-18 items-center justify-center p-3 sm:p-3' }"
        >
          <img :src="logo.src" :alt="logo.alt" :title="logo.alt" class="object-contain" :class="logo.class ?? 'max-h-9 max-w-[78%]'" loading="lazy">
        </UCard>
        <UCard role="listitem" :ui="{ root: 'bg-muted rounded-xl', body: 'flex h-18 items-center justify-center gap-2 p-3 sm:p-3 text-center text-[13px] font-medium text-muted' }">
          <UIcon name="i-lucide-plug" class="size-4 shrink-0 text-heli-700" />
          REST API, n8n, Make, Zapier
        </UCard>
      </div>
    </UPageSection>

    <!-- Security -->
    <UPageSection
      id="security"
      title="Enterprise security from the first sign-up"
      description="Companies can bring Heliboard under their own security umbrella: their identity provider, their policies, their domain."
      class="dark bg-night-950"
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]' }"
    >
      <UPageGrid>
        <UPageCard
          v-for="s in security"
          :key="s.title"
          :icon="s.icon"
          :title="s.title"
          :description="s.description"
          variant="subtle"
          :ui="{ root: 'rounded-2xl', leadingIcon: 'size-7 text-heli-500', title: 'font-display text-xl', description: 'text-[15px]' }"
        >
          <template v-if="s.slot === 'domain'" #description>
            Move from <code class="rounded border border-night-800 bg-night-950 px-1.5 py-0.5 text-[13px]">heliboard.ai/hexlab</code>
            to <code class="rounded border border-night-800 bg-night-950 px-1.5 py-0.5 text-[13px] break-all">reporting.hexlab.com</code>,
            so corporate network policies cover it.
          </template>
        </UPageCard>
      </UPageGrid>
    </UPageSection>

    <!-- MVP -->
    <UPageSection
      id="mvp"
      title="What ships in the MVP"
      description="The first release covers the full weekly loop, from sign-up to the helicopter view. Everything after it will be shaped by customer feedback and the market."
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]' }"
    >
      <div class="grid gap-4 md:grid-cols-2">
        <UPageCard title="Core product" :ui="{ root: 'rounded-2xl', container: 'p-5 sm:p-6', title: 'font-display text-xl flex items-center gap-2.5' }">
          <template #title>
            <UBadge color="success" variant="subtle" label="MVP" />Core product
          </template>
          <ol class="mt-1 grid list-decimal gap-2 ps-5">
            <li v-for="[t, s] in mvp" :key="t" class="ps-1">
              {{ t }} <span class="text-muted">{{ s }}</span>
            </li>
          </ol>
        </UPageCard>
        <UPageCard variant="soft" title="After MVP" :ui="{ root: 'rounded-2xl ring ring-default', container: 'p-5 sm:p-6', title: 'font-display text-xl flex items-center gap-2.5' }">
          <template #title>
            <UBadge color="info" variant="subtle" label="Next" />After MVP
          </template>
          <ol class="mt-1 grid list-decimal gap-2 ps-5">
            <li v-for="[t, s] in later" :key="t" class="ps-1">
              {{ t }} <span class="text-muted">{{ s }}</span>
            </li>
          </ol>
        </UPageCard>
      </div>
    </UPageSection>

    <!-- Request access -->
    <UPageSection
      id="access"
      title="Get Heliboard AI for your project office"
      description="We are onboarding a small group of pilot companies for the MVP. Tell us about your team and we will be in touch."
      orientation="horizontal"
      class="bg-heli-500"
      :ui="{ container: 'lg:py-24 lg:items-center', title: `${sectionTitle} text-heli-950`, description: 'text-[17px] text-[#0d3a22]' }"
    >
      <AccessForm />
    </UPageSection>
  </div>
</template>
