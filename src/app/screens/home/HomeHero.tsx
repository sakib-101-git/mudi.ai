import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowUpRight, TrendDown, TrendUp } from '@phosphor-icons/react'
import { Sparkline } from '../../../components/charts/Sparkline'
import { sameDayLastWeek, today, todayHourly } from '../../../data/transactions'
import { totalOutstanding } from '../../../data/customers'
import { useT } from '../../../i18n/useT'
import { rise } from '../../../lib/motion'
import { useCountUp } from '../../../lib/useCountUp'
import { useApp } from '../../state'

/** One hero number (today's sales); baki-due and joma as a smaller ledger strip beneath. */
export function HomeHero() {
  const { t, money, f, pct } = useT()
  const { todayExtra, balanceDelta } = useApp()
  const cash = today.cashSales + todayExtra.sale
  const baki = today.bakiGiven + todayExtra.baki
  const sales = cash + baki
  const change = sales / (sameDayLastWeek.cashSales + sameDayLastWeek.bakiGiven) - 1
  const up = change >= 0
  const Trend = up ? TrendUp : TrendDown
  const due = totalOutstanding + Object.values(balanceDelta).reduce((s, v) => s + v, 0)
  const joma = today.jomaReceived + todayExtra.joma
  const [ref, shown] = useCountUp<HTMLParagraphElement>(sales)

  return (
    <motion.section variants={rise} aria-labelledby="hero-sales">
      <div className="flex items-end justify-between gap-3 px-1">
        <div className="min-w-0">
          <h2 id="hero-sales" className="font-body text-base font-semibold text-ink-soft">
            {t.home.todaySales}
          </h2>
          <p ref={ref} className="font-head text-6xl leading-none text-ink-blue">
            {money(shown)}
          </p>
        </div>
        <Sparkline values={todayHourly.slice(0, 13)} tone="teal" className="mb-1 h-10 w-24 shrink-0" ariaLabel={t.home.hourly} />
      </div>
      <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 px-1 text-sm text-ink-soft">
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold ${up ? 'bg-kochu/12 text-kochu' : 'bg-ink/6 text-ink-soft'}`}>
          <Trend size={14} weight="bold" aria-hidden="true" />
          {f(t.home.vsLastWeek, { pct: `${up ? '+' : '−'}${pct(Math.abs(change))}` })}
        </span>
        <span>{f(t.home.salesBreakdown, { cash: money(cash), baki: money(baki) })}</span>
      </p>

      <div className="mt-4 grid grid-cols-[1.3fr_1fr] divide-x divide-paper-line rounded-card bg-paper-2/70 shadow-[inset_0_0_0_1px_var(--paper-line)]">
        <Link to="/app/baki" className="group flex flex-col gap-0.5 rounded-l-card px-4 py-3 hover:bg-paper/60">
          <span className="flex items-center gap-1 text-sm text-ink-soft">
            {t.home.bakiDue}
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" className="text-lal" />
          </span>
          <span className="font-head text-3xl text-lal">{money(due)}</span>
        </Link>
        <div className="flex flex-col gap-0.5 px-4 py-3">
          <span className="text-sm text-ink-soft">{t.home.jomaToday}</span>
          <span className="font-head text-3xl text-kochu">{money(joma)}</span>
        </div>
      </div>
    </motion.section>
  )
}
