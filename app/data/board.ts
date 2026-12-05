// Sample data for the Helicopter View board. Not real customers.

export type CellState = 'g' | 'a' | 'r' | 'n' | 'p' | 'e'

export interface BoardRow {
  name: string
  start: number
  end: number
  /** Week number to state, for weeks that were not simply "good" */
  marks: Record<number, CellState>
}

export interface BoardProject {
  name: string
  tech: string
  color: string
  initial: string
  team: string[]
  more: number
  rows: BoardRow[]
}

export const WEEKS = 52
export const NOW_WEEK = 49
export const YEAR = 2026

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const boardProjects: BoardProject[] = [
  {
    name: 'Payment System Implementation',
    tech: 'Python, Vue.js, Golang, n8n',
    color: '#ff8a3d',
    initial: 'P',
    team: ['#f5a524', '#7fb3ff', '#ff9a9d'],
    more: 10,
    rows: [
      { name: 'Back-end programming, core', start: 9, end: 51, marks: { 20: 'a', 21: 'n', 33: 'n', 44: 'a', 45: 'g' } },
      { name: 'Requirements spec #23', start: 1, end: 46, marks: { 17: 'r', 18: 'r', 36: 'a', 37: 'a', 38: 'a', 39: 'a', 40: 'g' } },
      { name: 'External audit by CONM LLC', start: 1, end: 47, marks: { 12: 'a', 30: 'n' } },
      { name: 'Mobile design prototype', start: 22, end: 52, marks: { 28: 'n', 29: 'n', 47: 'a', 48: 'a', 49: 'r' } }
    ]
  },
  {
    name: 'Atica Banking App',
    tech: 'Kotlin, Swift, Node.js',
    color: '#4fd38b',
    initial: 'A',
    team: ['#c9a7ff', '#ffc533'],
    more: 6,
    rows: [
      { name: 'Discovery and UX research', start: 1, end: 14, marks: { 6: 'a' } },
      { name: 'Core banking API', start: 10, end: 40, marks: { 24: 'a', 25: 'r', 26: 'a' } },
      { name: 'Mobile apps, iOS and Android', start: 18, end: 52, marks: { 31: 'a', 42: 'n' } },
      { name: 'Security review and launch', start: 38, end: 52, marks: { 43: 'a', 44: 'a' } }
    ]
  }
]

export const boardNotes: Record<string, { text: string, actions: string[] }> = {
  'Requirements spec #23|17': {
    text: 'Stage paused due to unpaid invoices.',
    actions: ['AI notify customer', 'Open reports for week 17']
  },
  'Requirements spec #23|39': {
    text: 'Four weeks in a row this stage has had blockers. Check the report history and ask the owner for an update.',
    actions: ['Create meeting with Alex Wood', 'AI: possible ways to repair', 'AI: predict negative impact', 'AI: create preventive policy']
  },
  'Mobile design prototype|49': {
    text: 'Design reviews were cancelled twice this week and the prototype milestone is now at risk for week 51.',
    actions: ['Notify the design lead', 'AI: suggest a new milestone date', 'Open reports history']
  },
  'Core banking API|25': {
    text: 'Vendor sandbox was unavailable for 6 days. Two integration tasks are blocked.',
    actions: ['Escalate to vendor manager', 'AI: estimate schedule impact']
  },
  'Buldozer CRM|49': {
    text: 'Red for 3 weeks running. At the current pace the December 18 go-live slips by about 5 weeks.',
    actions: ['AI: draft recovery plan', 'Create meeting with the project owner', 'AI: predict negative impact']
  },
  'Finance Dispatch|49': {
    text: 'Five of the last six weeks reported blockers, all tied to one integration partner.',
    actions: ['AI: possible ways to repair', 'Open reports history']
  }
}

/** Portfolio altitude: one row per project */
export const portfolioRows: (BoardRow & { color: string })[] = [
  { name: 'Payment System Implementation', color: '#ff8a3d', start: 1, end: 52, marks: { 17: 'r', 18: 'r', 20: 'a', 36: 'a', 37: 'a', 38: 'a', 39: 'a', 47: 'a', 48: 'a', 49: 'r' } },
  { name: 'Atica Banking App', color: '#4fd38b', start: 1, end: 52, marks: { 6: 'a', 24: 'a', 25: 'r', 26: 'a', 31: 'a', 43: 'a', 44: 'a' } },
  { name: 'Leaf CRM', color: '#7fb3ff', start: 3, end: 41, marks: { 15: 'a', 29: 'n' } },
  { name: 'Finance Dispatch', color: '#c9a7ff', start: 8, end: 52, marks: { 22: 'a', 30: 'a', 31: 'a', 40: 'a', 41: 'n', 44: 'a', 45: 'a', 46: 'a', 48: 'a', 49: 'a' } },
  { name: 'Buldozer CRM', color: '#ff9a9d', start: 1, end: 51, marks: { 14: 'a', 26: 'a', 27: 'a', 35: 'n', 38: 'a', 39: 'a', 42: 'r', 43: 'a', 44: 'r', 45: 'r', 46: 'a', 47: 'r', 48: 'r', 49: 'r' } },
  { name: 'Aviasales App', color: '#ffc533', start: 12, end: 52, marks: { 19: 'a', 27: 'a', 28: 'a', 33: 'a', 38: 'a', 39: 'r', 43: 'a', 46: 'r', 47: 'a', 48: 'a', 49: 'r' } }
]

export const stateLabel: Record<CellState, string> = {
  g: 'Good week',
  a: 'Blockers reported',
  r: 'Stopped',
  n: 'No report submitted',
  p: 'Planned',
  e: ''
}

export const stateSuggestion: Record<CellState, string> = {
  g: 'Work matched the plan. 9 of 11 tasks closed, no new risks found in issues or email.',
  a: 'Some tasks slipped. The AI found 2 blocked issues and a delayed reply from a supplier.',
  r: 'Work stopped this week. No commits or closed tasks, and the budget owner flagged a hold.',
  n: 'No report was submitted. The AI can draft one from connected data for the manager to review.',
  p: 'Planned week. The AI will watch the connected tools and draft the report before the deadline.',
  e: ''
}

export const stateActions: Record<CellState, string[]> = {
  g: ['Open reports', 'AI suggestions'],
  a: ['Open reports', 'AI suggestions'],
  r: ['Open reports', 'AI suggestions'],
  n: ['AI: draft missing report', 'Remind the manager'],
  p: ['Add a planned task', 'Submit report early'],
  e: []
}

export function weekState(row: BoardRow, week: number): CellState {
  if (week < row.start || week > row.end) return 'e'
  return row.marks[week] ?? (week > NOW_WEEK ? 'p' : 'g')
}

/** Monday to Sunday of ISO-like week `w` of 2026 (week 1 starts Dec 29, 2025) */
export function weekDates(w: number) {
  const start = new Date(2025, 11, 29 + (w - 1) * 7)
  const end = new Date(start)
  end.setDate(start.getDate() + 6)
  const f = (d: Date) => `${MONTHS[d.getMonth()]} ${d.getDate()}`
  return `${f(start)} to ${f(end)}`
}

export interface ProjectCardData {
  name: string
  description: string
  status: 'g' | 'a' | 'r' | 'c'
  statusLabel: string
  due: string
  budget: string
  color: string
  strip: string
  dueBad?: boolean
  budgetBad?: boolean
  warning?: [string, string]
}

export const projectCards: ProjectCardData[] = [
  { name: 'Payment System Implementation', description: 'Payments platform for merchant onboarding', status: 'g', statusLabel: 'On track', due: 'Feb 27, 2027', budget: '$400,000', color: '#ff8a3d', strip: 'ggggaggggggggggg' },
  { name: 'Atica Banking App', description: 'Retail banking app for iOS and Android', status: 'g', statusLabel: 'On track', due: 'Mar 31, 2027', budget: '$605,100', color: '#4fd38b', strip: 'gggggaggggaggggg' },
  { name: 'Leaf CRM', description: 'CRM rollout for the sales team', status: 'c', statusLabel: 'Completed', due: 'Oct 10, 2026', budget: '$36,400', color: '#7fb3ff', strip: 'gggggggggggggggg' },
  { name: 'Finance Dispatch', description: 'Automated invoice routing', status: 'a', statusLabel: 'At risk', due: 'Jan 25, 2027', budget: '$284,900', color: '#c9a7ff', strip: 'gggggagggaagaaag' },
  { name: 'Buldozer CRM', description: 'Field service CRM migration', status: 'r', statusLabel: 'Off track', due: 'Dec 18, 2026', budget: '$284,900', color: '#ff9a9d', strip: 'ggggaagaanaarrar', dueBad: true, warning: ['Behind schedule', 'Likely to miss the December milestone.'] },
  { name: 'Aviasales App', description: 'Booking app redesign', status: 'r', statusLabel: 'Off track', due: 'Apr 22, 2027', budget: '$284,900', color: '#ffc533', strip: 'gggaggaagaagaara', budgetBad: true, warning: ['Over budget', 'Spending is above plan and will not recover without changes.'] }
]

export const integrations = [
  { src: '/logos/jira-software.svg', alt: 'Jira Software', class: 'max-h-16 max-w-full scale-[1.3]' },
  { src: '/logos/gitlab-wordmark-1.svg', alt: 'GitLab' },
  { src: '/logos/slack-2.svg', alt: 'Slack' },
  { src: '/logos/gmail.svg', alt: 'Gmail' },
  { src: '/logos/quickbooks-1.svg', alt: 'QuickBooks' },
  { src: '/logos/monday-1.svg', alt: 'monday.com' },
  { src: '/logos/salesforce-2.svg', alt: 'Salesforce' },
  { src: '/logos/pipedrive.svg', alt: 'Pipedrive' },
  { src: '/logos/netsuite.svg', alt: 'NetSuite' },
  { src: '/logos/odoo.svg', alt: 'Odoo' },
  { src: '/logos/hubspot.svg', alt: 'HubSpot' },
  { src: '/logos/google-analytics-3.svg', alt: 'Google Analytics' },
  { src: '/logos/zendesk-1.svg', alt: 'Zendesk' },
  { src: '/logos/airtable-1.svg', alt: 'Airtable' }
]
