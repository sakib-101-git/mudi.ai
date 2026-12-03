import type { DailySummary, LedgerEntry } from '../types'
import { DEMO_DATE, addDays, dayOfMonth, weekday } from '../lib/dates'

/** Deterministic PRNG so the "random" ledger is identical on every load. */
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const DAYS = 60
/** Days (offset from the first day) where the shopkeeper forgot to record cash sales. */
const MISSING_CASH = new Set([5, 12, 20, 33, 41, 47])

function buildDaily(): DailySummary[] {
  const rand = mulberry32(2026_12_05)
  const start = addDays(DEMO_DATE, -(DAYS - 1))
  const out: DailySummary[] = []
  for (let i = 0; i < DAYS; i++) {
    const date = addDays(start, i)
    const dom = dayOfMonth(date)
    const salary = dom <= 7
    const peak = dom >= 2 && dom <= 4
    const monthEnd = dom >= 25
    const friday = weekday(date) === 5
    let mult = 1
    if (salary) mult *= peak ? 1.48 : 1.32
    if (monthEnd) mult *= 0.88
    if (friday) mult *= 0.86
    const cash = Math.round(((9400 + (rand() - 0.5) * 2400) * mult) / 10) * 10
    const baki = Math.round(((1750 + (rand() - 0.5) * 1100) * (salary ? 0.65 : monthEnd ? 1.3 : 1)) / 10) * 10
    const joma = Math.round(((1350 + (rand() - 0.5) * 900) * (salary ? 2.3 : 0.8)) / 10) * 10
    const recorded = !MISSING_CASH.has(i)
    out.push({
      date,
      cashSales: recorded ? cash : 0,
      bakiGiven: baki,
      jomaReceived: joma,
      grossProfit: Math.round(((recorded ? cash : 0) * 0.104 + baki * 0.098) / 10) * 10,
      cashRecorded: recorded,
    })
  }
  // Today (demo evening) is fixed so the hero numbers are stable and readable.
  out[DAYS - 1] = { date: DEMO_DATE, cashSales: 8460, bakiGiven: 1850, jomaReceived: 2300, grossProfit: 1060, cashRecorded: true }
  return out
}

export const daily: DailySummary[] = buildDaily()
export const today: DailySummary = daily[daily.length - 1]
export const yesterday: DailySummary = daily[daily.length - 2]
export const sameDayLastWeek: DailySummary = daily[daily.length - 8]

/** Today's sales by hour, 7am → 9pm (index 0 = 7am). Sums to today's cash + baki. */
export const todayHourly: number[] = [180, 420, 760, 950, 640, 520, 480, 610, 890, 1340, 1620, 1180, 720, 0, 0]

/** Most recent detailed ledger lines (newest first). */
export const recentEntries: LedgerEntry[] = [
  { id: 'e12', time: '2026-12-05T18:32:00+06:00', type: 'sale', amount: 385, item: { bn: 'চাল ৩ কেজি, ডিম ১ হালি', en: 'Rice 3 kg, 1 hali eggs' }, source: 'voice' },
  { id: 'e11', time: '2026-12-05T18:05:00+06:00', type: 'joma', amount: 1500, party: { bn: 'রহিম উদ্দিন', en: 'Rahim Uddin' }, customerId: 'rahim', source: 'voice' },
  { id: 'e10', time: '2026-12-05T17:48:00+06:00', type: 'baki', amount: 540, party: { bn: 'ফাতেমা বেগম', en: 'Fatema Begum' }, item: { bn: 'দুধ, ডিম', en: 'Milk, eggs' }, customerId: 'fatema', source: 'voice' },
  { id: 'e9', time: '2026-12-05T16:20:00+06:00', type: 'sale', amount: 1240, item: { bn: 'তেল ৫ লি., চিনি ২ কেজি', en: 'Oil 5 L, sugar 2 kg' }, source: 'manual' },
  { id: 'e8', time: '2026-12-05T13:10:00+06:00', type: 'purchase', amount: 6420, party: { bn: 'খাতুনগঞ্জ পাইকারি', en: 'Khatunganj wholesale' }, item: { bn: 'মেমো স্ক্যান: ৬ আইটেম', en: 'Memo scan: 6 items' }, source: 'scan' },
  { id: 'e7', time: '2026-12-05T11:45:00+06:00', type: 'joma', amount: 800, party: { bn: 'আবুল কাশেম', en: 'Abul Kashem' }, customerId: 'abul', source: 'voice' },
  { id: 'e6', time: '2026-12-05T10:02:00+06:00', type: 'baki', amount: 1310, party: { bn: 'জসিম মিয়া', en: 'Jasim Mia' }, item: { bn: 'চাল ১০ কেজি, ডাল', en: 'Rice 10 kg, lentils' }, customerId: 'jasim', source: 'voice' },
  { id: 'e5', time: '2026-12-05T08:30:00+06:00', type: 'sale', amount: 260, item: { bn: 'পাউরুটি, চা পাতা', en: 'Bread, tea' }, source: 'voice' },
]

/** Sum helpers used by Home and Hisab. */
export function sumRange(days: DailySummary[]) {
  return days.reduce(
    (acc, d) => ({
      cash: acc.cash + d.cashSales,
      baki: acc.baki + d.bakiGiven,
      joma: acc.joma + d.jomaReceived,
      profit: acc.profit + d.grossProfit,
      missing: acc.missing + (d.cashRecorded ? 0 : 1),
    }),
    { cash: 0, baki: 0, joma: 0, profit: 0, missing: 0 },
  )
}

export const last7 = daily.slice(-7)
export const last30 = daily.slice(-30)

/**
 * Data completeness used by Hisab and the score: cash sales recorded on 54 of 60 days, 7 of 10
 * supplier memos scanned → 0.9 × 0.5 + 0.7 × 0.5 ≈ 0.8 (shown as 82% with stock counts).
 */
export const completeness = { value: 0.82, missingCashDays: MISSING_CASH.size, unscannedMemos: 3 }
