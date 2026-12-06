// Sample forecast for the Teams layer: which departments the projects will need in 2027.
// Not real customers. Load and capacity are in people working full time on the request.

import type { CellState } from './board'
import { MONTHS } from './board'

export interface Department {
  name: string
  color: string
  /** People available for project requests each week */
  capacity: number
}

export interface Demand {
  project: string
  department: string
  /** What the project needs from the department */
  need: string
  start: number
  end: number
  load: number
}

export const FORECAST_YEAR = 2027
export const FORECAST_WEEKS = 52

export const departments: Department[] = [
  { name: 'Architecture', color: '#7fb3ff', capacity: 3 },
  { name: 'Security', color: '#ff9a9d', capacity: 2 },
  { name: 'Legal', color: '#c9a7ff', capacity: 1 },
  { name: 'Integration', color: '#4fd38b', capacity: 3 },
  { name: 'Customer support', color: '#ffc533', capacity: 4 },
  { name: 'Sales enablement', color: '#ff8a3d', capacity: 2 }
]

export const demands: Demand[] = [
  // Payment System Implementation, launch end of February
  { project: 'Payment System Implementation', department: 'Security', need: 'PCI-DSS review', start: 1, end: 6, load: 1.5 },
  { project: 'Payment System Implementation', department: 'Legal', need: 'Merchant terms', start: 3, end: 8, load: 0.6 },
  { project: 'Payment System Implementation', department: 'Integration', need: 'Payment provider onboarding', start: 1, end: 8, load: 1.5 },
  { project: 'Payment System Implementation', department: 'Customer support', need: 'Training on refunds and disputes', start: 5, end: 10, load: 2 },
  { project: 'Payment System Implementation', department: 'Sales enablement', need: 'Pricing and demo kit', start: 7, end: 10, load: 1 },
  // Atica Banking App, launch end of March
  { project: 'Atica Banking App', department: 'Security', need: 'Penetration test', start: 6, end: 12, load: 1.5 },
  { project: 'Atica Banking App', department: 'Legal', need: 'Privacy policy and app store terms', start: 8, end: 13, load: 0.6 },
  { project: 'Atica Banking App', department: 'Customer support', need: 'Help center and first-line training', start: 10, end: 15, load: 2 },
  // Finance Dispatch, go-live in January
  { project: 'Finance Dispatch', department: 'Integration', need: 'ERP connector', start: 1, end: 4, load: 1.5 },
  { project: 'Finance Dispatch', department: 'Customer support', need: 'Invoice routing playbook', start: 2, end: 5, load: 1 },
  // Aviasales App, launch in April
  { project: 'Aviasales App', department: 'Architecture', need: 'Booking engine design review', start: 1, end: 6, load: 1 },
  { project: 'Aviasales App', department: 'Security', need: 'Payment flow review', start: 12, end: 16, load: 1 },
  { project: 'Aviasales App', department: 'Customer support', need: 'New booking flow training', start: 14, end: 18, load: 2 },
  { project: 'Aviasales App', department: 'Sales enablement', need: 'Partner launch kit', start: 14, end: 17, load: 1 },
  // Partner API platform, design starts in Q2
  { project: 'Partner API platform', department: 'Architecture', need: 'API and data model design', start: 14, end: 26, load: 2.5 },
  { project: 'Partner API platform', department: 'Security', need: 'Threat model', start: 22, end: 26, load: 1 },
  { project: 'Partner API platform', department: 'Integration', need: 'First partner connections', start: 30, end: 44, load: 2 },
  { project: 'Partner API platform', department: 'Legal', need: 'Partner data agreements', start: 34, end: 38, load: 0.8 },
  { project: 'Partner API platform', department: 'Customer support', need: 'Developer support desk', start: 42, end: 48, load: 2 },
  // Data warehouse migration, Q2 to Q3
  { project: 'Data warehouse migration', department: 'Architecture', need: 'Target architecture', start: 20, end: 30, load: 1.5 },
  { project: 'Data warehouse migration', department: 'Integration', need: 'Pipeline rebuild', start: 32, end: 42, load: 1.2 },
  { project: 'Data warehouse migration', department: 'Security', need: 'Access model review', start: 36, end: 42, load: 1 },
  // AI assistant pilot, Q3 to Q4
  { project: 'AI assistant pilot', department: 'Architecture', need: 'Model hosting design', start: 24, end: 30, load: 1 },
  { project: 'AI assistant pilot', department: 'Legal', need: 'AI regulation and data use review', start: 26, end: 32, load: 0.8 },
  { project: 'AI assistant pilot', department: 'Security', need: 'Prompt and data leak testing', start: 28, end: 34, load: 1.2 },
  { project: 'AI assistant pilot', department: 'Customer support', need: 'Escalation rules for AI answers', start: 44, end: 50, load: 1.5 },
  { project: 'AI assistant pilot', department: 'Sales enablement', need: 'Pilot customer briefing', start: 40, end: 44, load: 1 }
]

export const forecastLabel: Record<CellState, string> = {
  g: 'Fits capacity',
  a: 'Near capacity',
  r: 'Over capacity',
  n: 'No forecast',
  p: 'Free capacity',
  e: ''
}

export function departmentLoad(department: string, week: number) {
  return demands
    .filter(d => d.department === department && week >= d.start && week <= d.end)
    .reduce((sum, d) => sum + d.load, 0)
}

export function loadState(load: number, capacity: number): CellState {
  if (load === 0) return 'p'
  const ratio = load / capacity
  if (ratio <= 0.75) return 'g'
  if (ratio <= 1) return 'a'
  return 'r'
}

/** Monday to Sunday of week `w` of 2027 (week 1 starts Jan 4, 2027) */
export function forecastWeekDates(w: number) {
  const start = new Date(2027, 0, 4 + (w - 1) * 7)
  const end = new Date(start)
  end.setDate(start.getDate() + 6)
  const f = (d: Date) => `${MONTHS[d.getMonth()]} ${d.getDate()}`
  return `${f(start)} to ${f(end)}`
}

export const teamNotes: Record<string, { text: string, actions: string[] }> = {
  'Architecture|24': {
    text: 'Three projects need architects in the same weeks: Partner API platform, Data warehouse migration and the AI assistant pilot. Demand is 5 people against 3 available until week 26.',
    actions: ['AI: suggest a new start date for one project', 'Create meeting with the architecture lead', 'AI: predict the impact on Q3 launches']
  },
  'Security|6': {
    text: 'The PCI-DSS review for Payment System and the Atica penetration test overlap in week 6. Security has 2 people for 3 people of work.',
    actions: ['AI: propose a new review order', 'Request an external pen-test vendor', 'Notify both project managers']
  },
  'Legal|8': {
    text: 'Merchant terms and the Atica privacy policy land on one lawyer in the same week. The Atica launch on March 31 depends on it.',
    actions: ['AI: draft a request to outside counsel', 'Move merchant terms one week earlier']
  },
  'Customer support|14': {
    text: 'Support is fully booked: Atica help center training and the new Aviasales booking flow both need 2 people. Nothing is left for incoming tickets.',
    actions: ['AI: stagger the training plans', 'Ask Aviasales to record training videos']
  },
  'Integration|3': {
    text: 'Payment provider onboarding and the Finance Dispatch ERP connector fill the integration team. Any slip in one moves the other.',
    actions: ['AI: watch both projects daily', 'Create meeting with the integration lead']
  },
  'Architecture/Partner API platform|24': {
    text: 'Partner API platform needs 2.5 architects in weeks 14 to 26, the biggest single request in the plan. Starting design 3 weeks earlier removes the overlap with the AI pilot.',
    actions: ['AI: model a 3-week earlier start', 'Book the architecture review now']
  },
  'Security/Atica Banking App|6': {
    text: 'The penetration test starts while the PCI-DSS review is still running. Starting it in week 7 keeps the March 31 launch and frees the team.',
    actions: ['AI: move the test to week 7', 'Notify the Atica project manager']
  }
}

export const teamSuggestion: Record<CellState, string> = {
  g: 'Demand fits this team\'s capacity. Heliboard will remind each project to confirm the request four weeks ahead.',
  a: 'This team is nearly full. One more request in these weeks will push other work out.',
  r: 'More work is planned for this team than it can take. The AI can suggest which request to move or split.',
  n: '',
  p: 'No project needs this team this week. The capacity is free for new requests.',
  e: ''
}

export const teamActions: Record<CellState, string[]> = {
  g: ['Open requests', 'AI: check readiness'],
  a: ['Open requests', 'AI: find a lighter week'],
  r: ['AI: suggest which request to move', 'Create meeting with the team lead'],
  n: [],
  p: ['Offer capacity to waiting projects'],
  e: []
}

/** Department cards for the forecast section: load against capacity by quarter */
export function quarterLoad(department: Department) {
  return [0, 1, 2, 3].map((q) => {
    const weeks = Array.from({ length: 13 }, (_, i) => q * 13 + i + 1)
    const peak = Math.max(...weeks.map(w => departmentLoad(department.name, w)))
    return { quarter: `Q${q + 1}`, peak, state: loadState(peak, department.capacity), percent: Math.round((peak / department.capacity) * 100) }
  })
}
