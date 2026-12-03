import type { BarDatum } from '../../../components/charts/BarChart'
import { products } from '../../../data/products'
import { last30, last7, sumRange, today, todayHourly } from '../../../data/transactions'
import { dayOfMonth } from '../../../lib/dates'
import type { Lang } from '../../../types'
import { formatNumber, formatWeekdayShort } from '../../../lib/format'

export type Period = 'today' | 'week' | 'month'

export interface PeriodData {
  cash: number
  baki: number
  joma: number
  profit: number
  bars: BarDatum[]
}

/** Shapes the mock ledger into what Hisab shows for each period. */
export function periodData(period: Period, lang: Lang, extra: { sale: number; baki: number; joma: number }): PeriodData {
  if (period === 'today') {
    const cash = today.cashSales + extra.sale
    const baki = today.bakiGiven + extra.baki
    return {
      cash,
      baki,
      joma: today.jomaReceived + extra.joma,
      profit: today.grossProfit,
      bars: todayHourly.slice(0, 14).map((v, i) => {
        const h = 7 + i
        return {
          key: `h${h}`,
          value: v,
          tone: i === 11 ? 'highlight' : 'normal',
          label: i % 2 === 0 ? formatNumber(h > 12 ? h - 12 : h, lang) : undefined,
        }
      }),
    }
  }
  const days = period === 'week' ? last7 : last30
  const s = sumRange(days)
  return {
    cash: s.cash + extra.sale,
    baki: s.baki + extra.baki,
    joma: s.joma + extra.joma,
    profit: s.profit,
    bars: days.map((d, i) => ({
      key: d.date,
      value: d.cashSales + d.bakiGiven,
      tone: !d.cashRecorded ? 'missing' : i === days.length - 1 ? 'highlight' : 'normal',
      band: dayOfMonth(d.date) <= 7,
      label:
        period === 'week'
          ? formatWeekdayShort(d.date, lang)
          : i % 5 === 4 || i === days.length - 1
            ? formatNumber(dayOfMonth(d.date), lang)
            : undefined,
    })),
  }
}

const revenue = (p: (typeof products)[number]) => p.soldLast30 * p.sellPrice
const ranked = [...products].sort((a, b) => revenue(b) - revenue(a))

export const topProducts = ranked.slice(0, 5)
export const bottomProducts = ranked.slice(-5).reverse()
export { revenue }
