import type { Festival, ISODate } from '../types'
import { DEMO_DATE, addDays, dayOfMonth, daysFromDemo } from './dates'

/**
 * Festival dates used by forecasts and countdowns.
 *
 * APPROXIMATE: Ramadan and both Eids depend on moon sighting in Bangladesh and can move by ±1 day.
 * Fixed-date national days are marked approximate: false. Countdowns are relative to DEMO_DATE (2026-12-05).
 */
export const FESTIVALS: Festival[] = [
  { id: 'victory-day', name: { bn: 'বিজয় দিবস', en: 'Victory Day' }, date: '2026-12-16', approximate: false },
  { id: 'ramadan', name: { bn: 'রমজান', en: 'Ramadan' }, date: '2027-02-08', approximate: true },
  { id: 'eid-ul-fitr', name: { bn: 'ঈদুল ফিতর', en: 'Eid-ul-Fitr' }, date: '2027-03-10', approximate: true },
  { id: 'pohela-boishakh', name: { bn: 'পহেলা বৈশাখ', en: 'Pohela Boishakh' }, date: '2027-04-14', approximate: false },
  { id: 'eid-ul-adha', name: { bn: 'ঈদুল আজহা', en: 'Eid-ul-Adha' }, date: '2027-05-17', approximate: true },
]

export function getFestival(id: string): Festival {
  const f = FESTIVALS.find((x) => x.id === id)
  if (!f) throw new Error(`Unknown festival: ${id}`)
  return f
}

export function daysUntil(id: string): number {
  return daysFromDemo(getFestival(id).date)
}

/** Salary week = days 1–7 of a month (garment and office salaries land then). */
export function salaryWeek(): { ongoing: boolean; daysLeft: number; nextStart: ISODate; daysUntilNext: number } {
  const dom = dayOfMonth(DEMO_DATE)
  const [y, m] = DEMO_DATE.split('-').map(Number)
  const nextMonth = m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, '0')}-01`
  return {
    ongoing: dom <= 7,
    daysLeft: dom <= 7 ? 7 - dom : 0,
    nextStart: nextMonth,
    daysUntilNext: daysFromDemo(nextMonth),
  }
}

export function demoDayPlus(n: number): ISODate {
  return addDays(DEMO_DATE, n)
}
