<script setup lang="ts">
import type { PageFeatureProps, TimelineItem } from '@nuxt/ui'
import { integrationGroups } from '~/data/board'
import { departments, quarterLoad } from '~/data/teams'

const miniCell: Record<string, string> = { g: 'bg-heli-500', a: 'bg-rag-amber-500', r: 'bg-rag-red-500', p: 'shadow-[inset_0_0_0_1px_var(--color-noreport)]' }
const strip = (x: string) => x.split('')

const sizeTabs = [
  {
    label: 'Small companies', badge: '10 to 50 people', icon: 'i-lucide-store',
    pain: 'Legal and security are often outside firms, and one person covers several roles. Launches slip because nobody booked the lawyer or the support handover in time.',
    gain: 'Stage playbooks with reminders, like "book the legal review four weeks before launch".',
    stats: [['8', 'projects'], ['4', 'teams'], ['3', 'tools']],
    rows: [
      { name: 'Outside legal', cells: strip('ppppggaaapppp'.slice(0, 12)) },
      { name: 'Support', cells: strip('pppppppgggaa') },
      { name: 'Security firm', cells: strip('ggggpppppppp') }
    ]
  },
  {
    label: 'Medium companies', badge: '50 to 500 people', icon: 'i-lucide-building',
    pain: 'Departments are forming and planning lives in spreadsheets. Shared specialists such as architects and security engineers get double-booked.',
    gain: 'One team forecast across all your tools, with quarterly planning and requests to other teams.',
    stats: [['45', 'projects'], ['9', 'departments'], ['7', 'tools']],
    rows: [
      { name: 'Architecture', cells: strip('ggaaarrrgggp') },
      { name: 'Security', cells: strip('gggggaaagggg') },
      { name: 'Integration', cells: strip('aaaggggppggg') },
      { name: 'Support', cells: strip('ppggggaaaagg') }
    ]
  },
  {
    label: 'Large companies', badge: '500+ people', icon: 'i-lucide-building-2',
    pain: 'Hundreds of projects across Jira, ServiceNow, Salesforce and Zendesk. Each department sees only its own tool, and dependencies surface late in steering meetings.',
    gain: 'A layer on top of the tools you already have, with readiness checks and an AI brief for every department lead.',
    stats: [['320', 'projects'], ['28', 'departments'], ['14', 'tools']],
    rows: [
      { name: 'Enterprise arch.', cells: strip('aaarrrraaagg') },
      { name: 'Security', cells: strip('ggaaaaarrraa') },
      { name: 'Legal', cells: strip('gggggaaagggg') },
      { name: 'Integration', cells: strip('rrraaaggggaa') },
      { name: 'Support L2', cells: strip('ggggggaaarrr') }
    ]
  }
]

const heatClass: Record<string, string> = {
  g: 'bg-heli-100 text-heli-800 dark:bg-heli-900 dark:text-heli-100', a: 'bg-rag-amber-100 text-rag-amber-700 dark:bg-rag-amber-900 dark:text-rag-amber-200', r: 'bg-rag-red-500 text-white', p: 'bg-elevated text-dimmed', n: '', e: ''
}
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

const rhythmUi = {
  indicator: 'bg-default ring-2 ring-heli-500 text-gdeep font-bold',
  separator: 'bg-heli-300',
  date: 'text-gdeep text-[12.5px] font-semibold',
  title: 'text-[16px] font-semibold text-highlighted',
  description: 'text-[14.5px] text-muted mt-1'
}

const reportTicks: PageFeatureProps[] = [
  { icon: 'i-lucide-circle-check', description: 'RAG status, summary, achievements, risks, needs from other teams and next week\'s plan, each drafted by AI with links to the tasks, issues and emails behind it.' },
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
  { icon: 'i-lucide-lock', title: 'Single sign-on', short: 'Okta, Microsoft, Google or Keycloak', description: 'Okta, Microsoft, Google, or open-source Keycloak. Employees sign in with the corporate account they already have.' },
  { icon: 'i-lucide-smartphone', title: 'Two-factor policies', short: 'For everyone or chosen groups', description: 'Admins can require 2FA for everyone or for chosen groups. Email verification by code or link stops unauthorized sign-ups.' },
  { icon: 'i-lucide-users', title: 'Teams and roles', short: 'Clear rules on who sees what', description: 'Company, team and personal profiles. Clear rules on who sees which projects, reports and history.' },
  { icon: 'i-lucide-globe', title: 'Your own domain', short: 'reporting.yourcompany.com' },
  { icon: 'i-lucide-shield-check', title: 'Your brand', short: 'Logo, colors and fonts', description: 'Logo, colors, fonts and design rules, so Heliboard feels like a native part of the company\'s daily work.' },
  { icon: 'i-lucide-scroll-text', title: 'Full audit trail', short: 'Every change, with who and when', description: 'Every report, edit and setting change is recorded with who and when, for complete traceability.' }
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

const { public: { cdnUrl } } = useRuntimeConfig()
const heroVideo = `${cdnUrl}/media/video/hf_20261206_205411_fc62c3ec-71f9-4b2f-87a0-b2c38a0ad20d.mp4`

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
        { label: 'See how the forecast works', to: '#forecast', size: 'xl', variant: 'outline', class: 'bg-default/70 backdrop-blur-sm' }
      ]"
      :ui="{
        container: 'pt-20 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-22 gap-14 sm:gap-y-20',
        wrapper: 'flex flex-col items-center text-center',
        title: 'text-[40px] sm:text-6xl lg:text-[84px] font-semibold leading-[0.98] tracking-[-0.035em] max-w-[14ch] sm:max-w-none mx-auto [text-shadow:0_0_40px_var(--ui-bg)]',
        description: 'mt-6 max-w-[58ch] mx-auto text-[17px] sm:text-lg font-medium text-highlighted [text-shadow:0_0_12px_var(--ui-bg),0_0_28px_var(--ui-bg)]',
        footer: 'mt-9',
        links: 'justify-center gap-3'
      }"
    >
      <template #top>
        <HeroVideo :src="heroVideo" poster="/media/hero-poster.webp" />
      </template>

      <template #title>
        <span aria-hidden="true">🚁</span> Every project, every team,<br class="max-sm:hidden"> seen from above.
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
      description="Every project leans on teams outside it. Those teams hear about the work when it lands on them, not when it was first planned. Here is one project's year, and the same year with Heliboard."
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle} max-w-[22ch]`, description: 'text-left text-[17px] max-w-[62ch]' }"
    >
      <FragAskedVsNeeded />
    </UPageSection>

    <!-- How the forecast works: three product pieces -->
    <UPageSection
      id="forecast"
      title="Know which teams you'll need next quarter"
      description="Heliboard already knows every project's stages from your tools and weekly reports. Add what each stage needs, and it books every team before the work reaches it."
      class="bg-muted"
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]' }"
    >
      <div class="grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <div class="lg:col-span-4 lg:pt-10">
          <div class="text-[13px] font-semibold text-gdeep">
            1 · Stage playbooks
          </div>
          <h3 class="mt-2 text-2xl font-semibold tracking-tight">
            Every stage knows which teams it calls
          </h3>
          <p class="mt-3 text-[15.5px] text-muted">
            Design calls architecture. Build calls security and platform. Pre-launch calls legal, support and sales. Start from a template and adjust it to how your company works.
          </p>
        </div>
        <div class="lg:col-span-8">
          <FragPlaybook />
        </div>

        <div class="lg:col-span-6">
          <div class="text-[13px] font-semibold text-gdeep">
            2 · Requests, drafted by AI
          </div>
          <h3 class="mt-2 text-2xl font-semibold tracking-tight">
            Teams hear about the work a quarter early
          </h3>
          <p class="mt-3 mb-5 max-w-[48ch] text-[15.5px] text-muted">
            When a report says build starts in January, Heliboard drafts the request to security, with dates, effort and the clash it already sees.
          </p>
          <FragAiRequest />
        </div>
        <div class="lg:col-span-6">
          <div class="text-[13px] font-semibold text-gdeep">
            3 · Readiness checks
          </div>
          <h3 class="mt-2 text-2xl font-semibold tracking-tight">
            No stage starts until its teams are ready
          </h3>
          <p class="mt-3 mb-5 max-w-[48ch] text-[15.5px] text-muted">
            Each team confirms it is ready: support trained, terms approved, security signed off. A missing check turns the project's future weeks amber.
          </p>
          <FragReadiness />
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-4 border-t border-default pt-8">
        <p class="text-[17px] font-medium">
          Want to see your own teams on this forecast?
        </p>
        <UButton label="Request early access" to="#access" size="lg" trailing-icon="i-lucide-arrow-right" />
      </div>
    </UPageSection>

    <!-- Trust: the rules, shown in the product -->
    <UPageSection
      title="Reporting people trust, not fear"
      description="The forecast is only as good as the reports behind it, and nobody reports honestly to a dashboard that exposes them unfairly."
      orientation="horizontal"
      :ui="{ container: 'lg:py-24 lg:grid-cols-[.8fr_1.2fr] lg:items-start', title: sectionTitle, description: 'text-[17px]' }"
    >
      <template #features>
        <ul class="grid gap-5">
          <li v-for="f in trust" :key="f.title" class="flex gap-3">
            <UIcon :name="f.icon!" class="mt-0.5 size-6 shrink-0 text-gdeep" />
            <div>
              <b class="text-[16px] font-semibold">{{ f.title }}</b>
              <p class="mt-1 text-[15px] text-muted">
                {{ f.description }}
              </p>
            </div>
          </li>
        </ul>
      </template>
      <div class="grid gap-4">
        <FragVisibility />
        <FragHistory />
      </div>
    </UPageSection>

    <!-- Weekly rhythm: steps next to what people actually receive -->
    <UPageSection
      title="One weekly rhythm, every department in the loop"
      description="Management picks the reporting deadline, for example Friday at 4 PM. Heliboard runs the rest of the loop, in the tools people already use."
      orientation="horizontal"
      class="bg-muted"
      :ui="{ container: 'lg:py-24 lg:grid-cols-[.9fr_1.1fr] lg:items-start', title: sectionTitle, description: 'text-[17px]' }"
    >
      <template #features>
        <UTimeline :items="steps" :default-value="5" orientation="vertical" size="sm" :ui="rhythmUi" />
      </template>
      <FragNotifications />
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

    <!-- Teams: a department lead's view plus the whole company at a glance -->
    <UPageSection
      id="teams"
      title="Every team's workload, a quarter before it arrives"
      description="Each department lead sees the requests coming from every project, measured against the people they have. Red quarters are where launches slip unless someone acts now."
      class="bg-muted"
      :ui="{ container: 'lg:py-24', header: 'text-left max-w-none', title: `text-left ${sectionTitle}`, description: 'text-left text-[17px] max-w-[62ch]' }"
    >
      <div class="grid items-start gap-6 lg:grid-cols-12">
        <div class="min-w-0 lg:col-span-7">
          <FragTeamInbox />
        </div>
        <div class="min-w-0 lg:col-span-5">
          <div class="rounded-2xl border border-default bg-default p-5">
            <div class="flex items-baseline justify-between">
              <b class="text-[15px] font-semibold">All departments, 2027</b>
              <span class="text-[12px] text-muted">Peak load by quarter</span>
            </div>
            <div class="mt-3 grid grid-cols-[1fr_repeat(4,2.75rem)] items-center gap-x-1.5 gap-y-2 text-[13px]">
              <span />
              <span v-for="q in ['Q1', 'Q2', 'Q3', 'Q4']" :key="q" class="text-center text-[11.5px] text-muted">{{ q }}</span>
              <template v-for="d in departmentCards" :key="d.name">
                <span class="flex min-w-0 items-center gap-2"><i class="size-2.5 shrink-0 rounded-full" :style="{ background: d.color }" /><span class="truncate">{{ d.name }}</span></span>
                <span
                  v-for="q in d.quarters"
                  :key="q.quarter"
                  class="rounded-md py-1 text-center text-[11.5px] font-semibold tabular-nums"
                  :class="heatClass[q.state]"
                  :title="`${d.name}, ${q.quarter}: ${q.percent}% of capacity`"
                >{{ q.percent }}%</span>
              </template>
            </div>
            <p class="mt-4 text-[12.5px] text-muted">
              Three clashes in 2027: architecture in Q2, security and legal in Q1, integration in Q3 and Q4. Sample data.
            </p>
          </div>
        </div>
      </div>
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
              :ui="{ root: 'bg-white dark:bg-ink-100 dark:ring-0 rounded-xl', body: 'flex h-16 items-center justify-center p-3 sm:p-3' }"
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
      <UTabs :items="sizeTabs" variant="link" color="neutral" size="lg" class="w-full" :ui="{ list: 'border-b border-default overflow-x-auto', trigger: 'text-[15px] shrink-0' }">
        <template #content="{ item }">
          <div class="grid items-center gap-8 pt-6 lg:grid-cols-2">
            <div>
              <p class="text-[17px] text-muted">
                {{ item.pain }}
              </p>
              <p class="mt-4 flex gap-2.5 text-[17px]">
                <UIcon name="i-lucide-circle-check" class="mt-1 size-5 shrink-0 text-gdeep" />
                <span>{{ item.gain }}</span>
              </p>
            </div>
            <FragFrame :label="`Typical setup / ${item.label}`" zoom="Sample company">
              <div class="grid grid-cols-3 gap-3">
                <div v-for="st in item.stats" :key="st[1]" class="rounded-xl border border-default p-3">
                  <b class="block text-2xl font-semibold tabular-nums">{{ st[0] }}</b>
                  <span class="text-[12px] text-muted">{{ st[1] }}</span>
                </div>
              </div>
              <div class="mt-4 text-[12.5px] font-medium text-muted">
                Team forecast, next 12 weeks
              </div>
              <div class="mt-2 grid max-w-md gap-1.5">
                <div v-for="row in item.rows" :key="row.name" class="grid grid-cols-[110px_1fr] items-center gap-2 text-[12.5px]">
                  <span class="truncate">{{ row.name }}</span>
                  <span class="grid grid-cols-12 gap-0.5">
                    <i v-for="(c, ci) in row.cells" :key="ci" class="aspect-square rounded-[3px]" :class="miniCell[c]" />
                  </span>
                </div>
              </div>
            </FragFrame>
          </div>
        </template>
      </UTabs>
    </UPageSection>

    <!-- Security -->
    <UPageSection
      id="security"
      title="Enterprise security from the first sign-up"
      description="Companies can bring Heliboard under their own security umbrella: their identity provider, their policies, their domain."
      orientation="horizontal"
      class="bg-muted"
      :ui="{ container: 'lg:py-24 lg:items-start', title: sectionTitle, description: 'text-[17px]' }"
    >
      <template #features>
        <ul class="grid gap-x-6 gap-y-4 sm:grid-cols-2">
          <li v-for="sec in security" :key="sec.title" class="flex gap-2.5">
            <UIcon :name="sec.icon" class="mt-0.5 size-5 shrink-0 text-gdeep" />
            <div>
              <b class="text-[15px] font-semibold">{{ sec.title }}</b>
              <p class="mt-0.5 text-[14px] text-muted">
                {{ sec.short }}
              </p>
            </div>
          </li>
        </ul>
      </template>
      <FragAdmin />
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
