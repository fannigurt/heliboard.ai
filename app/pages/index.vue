<script setup lang="ts">
import type { PageFeatureProps, TimelineItem } from '@nuxt/ui'
import { integrationGroups } from '~/data/board'
import { departments, quarterLoad } from '~/data/teams'

const missed: TimelineItem[] = [
  { value: 1, icon: 'i-lucide-pencil-ruler', date: 'January · Design', title: 'The architect should review the data model', description: 'Nobody books the review. The build is a quarter away, so it can wait.' },
  { value: 2, icon: 'i-lucide-code', date: 'April · Build', title: 'The architect is free in June', description: 'Development waits two months, or goes ahead without a review and pays for it later.' },
  { value: 3, icon: 'i-lucide-shield-alert', date: 'August · Security review', title: 'Security hears about it two weeks before release', description: 'Three other projects are already in the queue. The release date moves.' },
  { value: 4, icon: 'i-lucide-rocket', date: 'October · Launch', title: 'Support has never seen the feature', description: 'Legal is still reading the terms. The first month goes to catching up instead of selling.' }
]

const forecast: PageFeatureProps[] = [
  { icon: 'i-lucide-list-checks', title: 'Stage playbooks', description: 'Each project stage lists the teams it needs. Design calls architecture, build calls security and platform, pre-launch calls legal, support and sales. Start from templates and adjust them to how your company works.' },
  { icon: 'i-lucide-calendar-range', title: 'Team forecast', description: 'Heliboard places every project\'s stages on the calendar and adds up what each department will be asked for, week by week. Over-booked weeks turn amber and red a quarter before they arrive.' },
  { icon: 'i-lucide-badge-check', title: 'Readiness checks', description: 'Before a project reaches a stage, each team it needs confirms it is ready: support trained, terms reviewed, security signed off. A missing check shows on the project\'s future weeks.' }
]

const sizes = [
  { icon: 'i-lucide-store', title: 'Small companies', badge: '10 to 50 people', pain: 'Legal and security are often outside firms, and one person covers several roles. Launches slip because nobody booked the lawyer or the support handover in time.', gain: 'Stage playbooks with reminders, like "book the legal review four weeks before launch".' },
  { icon: 'i-lucide-building', title: 'Medium companies', badge: '50 to 500 people', pain: 'Departments are forming and planning lives in spreadsheets. Shared specialists such as architects and security engineers get double-booked.', gain: 'One team forecast across all your tools, with quarterly planning and requests to other teams.' },
  { icon: 'i-lucide-building-2', title: 'Large companies', badge: '500+ people', pain: 'Hundreds of projects across Jira, ServiceNow, Salesforce and Zendesk. Each department sees only its own tool, and dependencies surface late in steering meetings.', gain: 'A layer on top of the tools you already have, with readiness checks and an AI brief for every department lead.' }
]

const quarterColor = { g: 'success', a: 'warning', r: 'error', p: 'neutral', n: 'neutral', e: 'neutral' } as const
const departmentCards = departments.map(d => ({ ...d, quarters: quarterLoad(d) }))

const trust: PageFeatureProps[] = [
  { icon: 'i-lucide-eye', title: 'Clear visibility rules', description: 'Everyone can see who has access to which projects, teams and reports. Visibility is set per role and per team, never hidden.' },
  { icon: 'i-lucide-sparkles', title: 'Reports that write themselves', description: 'AI gathers the week\'s facts from connected systems and drafts every field. The manager reviews, edits and submits in minutes.' },
  { icon: 'i-lucide-history', title: 'A complete history', description: 'Every report, edit and action is kept. Progress is judged on the full record, so no one is judged on a single bad week.' }
]

const steps: TimelineItem[] = [
  { value: 1, avatar: { text: '1' }, date: 'Once', title: 'Connect your tools', description: 'Admins switch on ready integrations in a few clicks. Business users choose which projects to sync. Excel import works too.' },
  { value: 2, avatar: { text: '2' }, date: 'Every week, automatically', title: 'AI drafts the report', description: 'An agent collects tasks, issues, budget and email threads for each project and fills every reporting field with linked sources.' },
  { value: 3, avatar: { text: '3' }, date: 'Before the deadline', title: 'Manager reviews and submits', description: 'Edit, accept, or submit from Slack, Teams, email or a voice note. On leave? Reports can be generated on request.' },
  { value: 4, avatar: { text: '4' }, date: 'Always current', title: 'Leaders see it from above', description: 'Every week lands as a colored cell in the helicopter view, with AI warnings, predictions and recommended actions.' },
  { value: 5, avatar: { text: '5' }, date: 'A quarter ahead', title: 'Every team sees what is coming', description: 'What each report says a project will need next flows into the team forecast, so department leads see their requests before they arrive.' }
]

const timelineUi = {
  indicator: 'bg-default ring-4 ring-heli-500 text-gdeep font-bold',
  separator: 'bg-heli-500',
  date: 'text-gdeep font-semibold order-last mt-2.5',
  title: 'text-xl font-semibold text-highlighted',
  description: 'text-[15px] text-muted mt-2'
}

const missedUi = {
  ...timelineUi,
  indicator: 'bg-default ring-4 ring-rag-red-500 text-rag-red-600',
  separator: 'bg-rag-red-200',
  date: 'text-rag-red-600 font-semibold order-last mt-2.5'
}

const reportTicks: PageFeatureProps[] = [
  { icon: 'i-lucide-circle-check', description: 'RAG status, summary, key updates, achievements, risks and next week\'s plan, each drafted by AI with links to the tasks, issues and emails behind it.' },
  { icon: 'i-lucide-circle-check', description: 'Last week\'s plan sits next to this week\'s results, so progress is checked against what was promised.' },
  { icon: 'i-lucide-circle-check', description: 'Every report ends with what the project needs from other teams next, for example a security review in April and support training in June. Heliboard adds it to the team forecast.' },
  { icon: 'i-lucide-circle-check', description: 'One click turns the report into a board-ready slide, or adds it to the all-projects report.' }
]

const channels = ['Submit in Heliboard', 'Slack', 'Microsoft Teams', 'Email', 'Voice message']

const integrationTicks: PageFeatureProps[] = [
  { icon: 'i-lucide-circle-check', description: 'Delivery, sales, support, finance and collaboration tools, so the forecast sees every department, not only engineering' },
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
  ['Helicopter view', 'all projects by week, AI suggestions and actions'],
  ['Stage playbooks', 'which teams each project stage needs'],
  ['Team forecast', 'department demand against capacity, by week']
]

const later = [
  ['Reports from Slack, Teams, email and voice', 'speech-to-text drafting'],
  ['Readiness checks', 'signed off by each department before a stage starts'],
  ['AI requests to other teams', 'drafted from what the weekly reports say is needed next'],
  ['Team leaderboards', 'to motivate and recognize progress'],
  ['Custom report templates per project', 'and company'],
  ['More connectors', 'based on customer demand']
]

const sectionTitle = 'text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.05] tracking-[-0.025em]'
</script>

<template>
  <div>
    <!-- Hero: headline, one line, then the live Helicopter View app window -->
    <UPageHero
      id="top"
      description="Heliboard AI reads your project tools, lays every project on one map, and forecasts when architecture, security, legal and support will be needed, so every team is ready before the work reaches it."
      :links="[
        { label: 'Request early access', to: '#access', size: 'xl' },
        { label: 'See how the forecast works', to: '#forecast', size: 'xl', variant: 'outline' }
      ]"
      :ui="{
        container: 'py-10 sm:py-16 lg:py-22 gap-8 sm:gap-y-12',
        wrapper: 'flex flex-wrap items-end justify-between gap-x-10 gap-y-5 text-left',
        header: 'contents',
        title: 'basis-full text-left text-[40px] sm:text-6xl lg:text-[84px] font-semibold leading-none tracking-[-0.035em] max-w-[13ch]',
        description: 'mt-0 max-w-[54ch] text-left text-[17px] text-muted',
        footer: 'mt-0',
        links: 'justify-start gap-3'
      }"
    >
      <template #title>
        <span aria-hidden="true">🚁</span> Every project, every team, seen from above.
      </template>

      <div id="view">
        <HelicopterView />
        <p class="mt-3 text-[12.5px] text-muted">
          Sample data for a fictional company. Switch between Projects and Teams, change altitude to zoom in or out, and click any cell to see what the AI found.
        </p>
      </div>
    </UPageHero>

    <!-- Problem: the teams a project needs hear about it too late -->
    <UPageSection
      id="problem"
      title="The architect was needed in March. Nobody asked until June."
      description="Every project leans on teams outside it: architecture, security, legal, integration, support. Those teams hear about the work when it lands on them, not when it was first planned. Here is one project, one year."
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle} max-w-[22ch]`, description: 'text-left text-[17px] max-w-[62ch]' }"
    >
      <UTimeline :items="missed" :default-value="4" orientation="horizontal" size="lg" color="error" class="hidden w-full md:flex" :ui="missedUi" />
      <UTimeline :items="missed" :default-value="4" orientation="vertical" size="lg" color="error" class="md:hidden" :ui="missedUi" />
    </UPageSection>

    <!-- How the forecast works -->
    <UPageSection
      id="forecast"
      title="Know which teams you'll need next quarter"
      description="Heliboard already knows every project's stages from your tools and weekly reports. Add what each stage needs, and it forecasts the load on every department."
      class="bg-muted"
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]', features: 'lg:grid-cols-3' }"
    >
      <template #features>
        <UPageFeature
          v-for="f in forecast"
          :key="f.title"
          v-bind="f"
          orientation="vertical"
          class="rounded-none border-t-2 border-highlighted pt-4"
          :ui="{ leadingIcon: 'size-7 text-gdeep', title: 'text-xl', description: 'text-base mt-2' }"
        />
      </template>
    </UPageSection>

    <!-- Trust -->
    <UPageSection
      title="Reporting people trust, not fear"
      description="The forecast is only as good as the reports behind it, and nobody reports honestly to a dashboard that exposes them unfairly. Heliboard is built around three rules so that managers and teams both win."
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]', features: 'lg:grid-cols-3' }"
    >
      <template #features>
        <UPageFeature
          v-for="f in trust"
          :key="f.title"
          v-bind="f"
          orientation="vertical"
          class="rounded-none border-t-2 border-highlighted pt-4"
          :ui="{ leadingIcon: 'size-7 text-gdeep', title: 'text-xl', description: 'text-base mt-2' }"
        />
      </template>
    </UPageSection>

    <!-- Weekly rhythm -->
    <UPageSection
      title="One weekly rhythm, every department in the loop"
      description="Management picks the reporting deadline, for example Friday at 4 PM. Heliboard runs the rest of the loop."
      class="bg-muted"
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]' }"
    >
      <UTimeline :items="steps" :default-value="5" orientation="horizontal" size="lg" class="hidden w-full md:flex" :ui="timelineUi" />
      <UTimeline :items="steps" :default-value="5" orientation="vertical" size="lg" class="md:hidden" :ui="timelineUi" />
    </UPageSection>

    <!-- AI reports -->
    <UPageSection
      id="reports"
      title="A weekly report that looks ahead"
      description="AI drafts the report before you open it. The default form follows how project offices already report, plus one new field: what the project needs from other teams next."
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

    <!-- Teams: department load by quarter -->
    <UPageSection
      id="teams"
      title="Every team's workload, a quarter before it arrives"
      description="Each department sees the requests coming its way from every project, measured against the people it has. Red quarters are where launches slip unless someone acts now."
      class="bg-muted"
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]' }"
    >
      <UPageGrid>
        <UPageCard
          v-for="d in departmentCards"
          :key="d.name"
          variant="outline"
          :ui="{ root: 'rounded-2xl bg-default', container: 'p-5 sm:p-6 gap-y-3', title: 'text-xl flex items-center gap-2.5', description: 'text-[14px]' }"
          :description="`${d.capacity} ${d.capacity === 1 ? 'person' : 'people'} for project work`"
        >
          <template #title>
            <UAvatar :text="d.name[0]" size="xs" :style="{ background: d.color }" :ui="{ root: 'rounded-md', fallback: 'text-heli-950 font-semibold' }" />
            {{ d.name }}
          </template>
          <div class="grid gap-2.5">
            <div v-for="q in d.quarters" :key="q.quarter" class="grid grid-cols-[2.5rem_1fr_3.25rem] items-center gap-2.5 text-[13px]">
              <span class="font-medium text-muted">{{ q.quarter }}</span>
              <UProgress :model-value="Math.min(q.percent, 100)" :color="quarterColor[q.state]" size="md" :aria-label="`${d.name}, ${q.quarter} 2027, peak demand ${q.percent}% of capacity`" />
              <span class="text-right tabular-nums" :class="q.state === 'r' ? 'font-semibold text-error' : 'text-muted'">{{ q.percent }}%</span>
            </div>
          </div>
        </UPageCard>
      </UPageGrid>
      <p class="text-[12.5px] text-muted">
        Peak weekly demand against capacity in each quarter of 2027. Sample data.
      </p>
    </UPageSection>

    <!-- Integrations -->
    <UPageSection
      id="integrations"
      title="Reads every department's tools, not just engineering's"
      description="Legal, support, sales and finance rarely work in Jira, so a forecast built on Jira alone misses them. Heliboard ships ready connectors for each department: an admin turns one on in a few clicks, and business users pick what to sync."
      orientation="horizontal"
      :features="integrationTicks"
      :ui="{ container: 'lg:py-24', title: sectionTitle, description: 'text-[17px]', features: 'gap-3' }"
    >
      <div class="grid gap-4">
        <div v-for="g in integrationGroups" :key="g.label">
          <div class="mb-2 text-[13px] font-medium text-muted">
            {{ g.label }}
          </div>
          <div class="grid grid-cols-2 gap-3 sm:grid-cols-3" role="list" :aria-label="`${g.label} integrations`">
            <UCard
              v-for="logo in g.logos"
              :key="logo.alt"
              role="listitem"
              :ui="{ root: 'bg-white rounded-xl', body: 'flex h-16 items-center justify-center p-3 sm:p-3' }"
            >
              <img :src="logo.src" :alt="logo.alt" :title="logo.alt" class="object-contain" :class="logo.class ?? 'max-h-8 max-w-[78%]'" loading="lazy">
            </UCard>
          </div>
        </div>
        <UCard :ui="{ root: 'bg-muted rounded-xl', body: 'flex h-14 items-center justify-center gap-2 p-3 sm:p-3 text-center text-[13px] font-medium text-muted' }">
          <UIcon name="i-lucide-plug" class="size-4 shrink-0 text-gdeep" />
          Anything else: REST API, n8n, Make, Zapier or Excel import
        </UCard>
      </div>
    </UPageSection>

    <!-- Company sizes -->
    <UPageSection
      id="sizes"
      title="From 10 people to 10,000"
      description="The coordination problem is the same at every size. What changes is how many teams and tools are involved."
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]' }"
    >
      <UPageGrid class="lg:grid-cols-3">
        <UPageCard
          v-for="c in sizes"
          :key="c.title"
          :icon="c.icon"
          variant="outline"
          :ui="{ root: 'rounded-2xl', container: 'p-5 sm:p-6', leadingIcon: 'size-7 text-gdeep', title: 'text-xl flex flex-wrap items-center gap-2.5' }"
        >
          <template #title>
            {{ c.title }}<UBadge :label="c.badge" color="neutral" variant="subtle" class="rounded-full" />
          </template>
          <template #description>
            <p class="text-[15px] text-muted">
              {{ c.pain }}
            </p>
            <p class="mt-3 flex gap-2 text-[15px] text-default">
              <UIcon name="i-lucide-circle-check" class="mt-0.5 size-5 shrink-0 text-gdeep" />
              <span>{{ c.gain }}</span>
            </p>
          </template>
        </UPageCard>
      </UPageGrid>
    </UPageSection>

    <!-- Security -->
    <UPageSection
      id="security"
      title="Enterprise security from the first sign-up"
      description="Companies can bring Heliboard under their own security umbrella: their identity provider, their policies, their domain."
      class="bg-muted"
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]' }"
    >
      <UPageGrid>
        <UPageCard
          v-for="s in security"
          :key="s.title"
          :icon="s.icon"
          :title="s.title"
          :description="s.description"
          variant="outline"
          :ui="{ root: 'rounded-2xl bg-default', leadingIcon: 'size-7 text-gdeep', title: 'text-xl', description: 'text-[15px]' }"
        >
          <template v-if="s.slot === 'domain'" #description>
            Move from <code class="rounded border border-default bg-muted px-1.5 py-0.5 text-[13px]">heliboard.ai/hexlab</code>
            to <code class="rounded border border-default bg-muted px-1.5 py-0.5 text-[13px] break-all">reporting.hexlab.com</code>,
            so corporate network policies cover it.
          </template>
        </UPageCard>
      </UPageGrid>
    </UPageSection>

    <!-- MVP -->
    <UPageSection
      id="mvp"
      title="What ships in the MVP"
      description="The first release covers the full weekly loop, from sign-up to the helicopter view and the first team forecast. Everything after it will be shaped by customer feedback and the market."
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]' }"
    >
      <div class="grid gap-4 md:grid-cols-2">
        <UPageCard title="Core product" :ui="{ root: 'rounded-2xl', container: 'p-5 sm:p-6', title: 'text-xl flex items-center gap-2.5' }">
          <template #title>
            <UBadge color="success" variant="subtle" label="MVP" />Core product
          </template>
          <ol class="mt-1 grid list-decimal gap-2 ps-5">
            <li v-for="[t, s] in mvp" :key="t" class="ps-1">
              {{ t }} <span class="text-muted">{{ s }}</span>
            </li>
          </ol>
        </UPageCard>
        <UPageCard variant="soft" title="After MVP" :ui="{ root: 'rounded-2xl ring ring-default', container: 'p-5 sm:p-6', title: 'text-xl flex items-center gap-2.5' }">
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
      title="Get Heliboard AI for your whole company"
      description="We are onboarding a small group of pilot companies for the MVP: small, medium and large. Tell us about your teams and we will be in touch."
      orientation="horizontal"
      class="border-t border-default bg-muted"
      :ui="{ container: 'lg:py-24 lg:items-center', title: sectionTitle, description: 'text-[17px]' }"
    >
      <UCard :ui="{ root: 'rounded-2xl', body: 'p-5 sm:p-[22px]' }">
        <AccessForm />
      </UCard>
    </UPageSection>
  </div>
</template>
