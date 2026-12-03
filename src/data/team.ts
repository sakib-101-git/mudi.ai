import type { L10n } from '../types'

export interface TeamMember {
  /** Names stay in Latin script in both languages, as the members write them. */
  name: string
  role: L10n
}

/** Only names, roles, university and department are published. No contact details or student IDs. */
export const teamInfo = {
  name: 'INNOVxSaaS',
  university: { bn: 'ইস্ট ডেল্টা ইউনিভার্সিটি', en: 'East Delta University' } satisfies L10n,
  department: { bn: 'সিএসই বিভাগ', en: 'Department of CSE' } satisfies L10n,
}

export const team: TeamMember[] = [
  { name: 'Masnoon Mohammad Tahseen Islam', role: { bn: 'দলনেতা · প্রোডাক্ট ও পিচ', en: 'Team Lead · Product & Pitch' } },
  { name: 'Syed Nazmus Sakib', role: { bn: 'ফ্রন্টএন্ড ও ইউএক্স', en: 'Frontend & UX' } },
  { name: 'Muhammad Asir Hossain Chowdhury', role: { bn: 'এমএল · বাংলা স্পিচ ও এনএলপি', en: 'ML · Bangla Speech & NLP' } },
  { name: 'S.M Gazi Salauddin Chowdhury', role: { bn: 'এমএল · ক্রেডিট স্কোরিং ও পূর্বাভাস', en: 'ML · Credit Scoring & Forecasting' } },
]

/** Two-letter monogram from the first two words of a name ("S.M Gazi …" → "SG"). */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.replace(/[^A-Za-z]/g, '').charAt(0))
    .join('')
    .toUpperCase()
}
