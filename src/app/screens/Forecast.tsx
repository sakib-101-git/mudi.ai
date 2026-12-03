import { motion } from 'motion/react'
import { CalendarCheck, ListPlus, Snowflake, UsersThree } from '@phosphor-icons/react'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { FloralCorner } from '../../components/FloralCorner'
import { Sparkline } from '../../components/charts/Sparkline'
import { forecastEvents } from '../../data/forecast'
import { useT } from '../../i18n/useT'
import { daysUntil, getFestival, salaryWeek } from '../../lib/festivals'
import { rise, stagger } from '../../lib/motion'
import { useCountUp } from '../../lib/useCountUp'
import { useApp } from '../state'
import { ScreenHeader } from '../components/ScreenHeader'
import { ForecastItems } from './forecast/ForecastItems'

const [ramadan, salary, winter] = forecastEvents

export default function Forecast() {
  const { t, l, f, date } = useT()
  const { showToast } = useApp()
  const fest = getFestival('ramadan')
  const sw = salaryWeek()

  return (
    <div className="pb-8">
      <ScreenHeader title={t.forecast.title} back backTo="/app/home" />
      <motion.div variants={stagger(0.07)} initial="hidden" animate="show" className="space-y-5 px-4 pt-4">
        {/* Festival card: the one place in the app (with the score card) that gets the floral motif */}
        <motion.div variants={rise}>
          <Card className="relative overflow-hidden pt-5">
            <FloralCorner className="absolute -top-3 -right-3 w-36" />
            <p className="max-w-[70%] text-xs font-semibold text-haldi-ink">{f(t.forecast.approxDate, { date: date(fest.date, 'long') })}</p>
            <h2 className="mt-1 max-w-[65%] text-3xl text-lal-deep">{l(ramadan.title)}</h2>
            <Countdown days={daysUntil('ramadan')} />
            <p className="mt-3 text-sm text-ink">{l(ramadan.note)}</p>
            <h3 className="mt-4 font-body text-sm font-semibold text-ink-soft">{t.forecast.suggested}</h3>
            <ForecastItems items={ramadan.items} label={t.forecast.suggested} />
            <Button variant="secondary" block className="mt-3" icon={<ListPlus size={20} weight="bold" aria-hidden="true" />} onClick={() => showToast(t.forecast.added)}>
              {t.forecast.addToList}
            </Button>
          </Card>
        </motion.div>

        {ramadan.helperHint && (
          <motion.div variants={rise} className="flex gap-3 rounded-card bg-teal/10 p-4">
            <UsersThree size={28} weight="duotone" className="shrink-0 text-teal-ink" aria-hidden="true" />
            <div>
              <h2 className="font-body text-sm font-semibold text-teal-ink">{t.forecast.helper}</h2>
              <p className="mt-0.5 text-sm text-ink">{l(ramadan.helperHint)}</p>
            </div>
          </motion.div>
        )}

        <motion.div variants={rise}>
          <Card>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-teal-ink">
                  <CalendarCheck size={16} weight="duotone" aria-hidden="true" />
                  {sw.ongoing ? f(t.forecast.salaryNow, { n: sw.daysLeft }) : f(t.forecast.salaryNext, { n: sw.daysUntilNext })}
                </p>
                <h2 className="mt-1 text-2xl text-ink">{l(salary.title)}</h2>
              </div>
              <Sparkline values={salary.curve} tone="teal" className="h-12 w-28 shrink-0" ariaLabel={t.forecast.demand} />
            </div>
            <p className="mt-2 text-sm text-ink">{l(salary.note)}</p>
            <ForecastItems items={salary.items} label={l(salary.title)} />
          </Card>
        </motion.div>

        <motion.div variants={rise}>
          <Card>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-teal-ink">
                  <Snowflake size={16} weight="duotone" aria-hidden="true" />
                  {t.forecast.seasonNow}
                </p>
                <h2 className="mt-1 text-2xl text-ink">{l(winter.title)}</h2>
              </div>
              <Sparkline values={winter.curve} tone="haldi" className="h-12 w-28 shrink-0" ariaLabel={t.forecast.demand} />
            </div>
            <p className="mt-2 text-sm text-ink">{l(winter.note)}</p>
            <ForecastItems items={winter.items} label={l(winter.title)} />
          </Card>
        </motion.div>

        <motion.p variants={rise} className="px-1 text-xs text-ink-soft">
          {t.forecast.basedOn}
        </motion.p>
      </motion.div>
    </div>
  )
}

function Countdown({ days }: { days: number }) {
  const { t, num } = useT()
  const [ref, v] = useCountUp<HTMLParagraphElement>(days, 0.9)
  return (
    <p ref={ref} className="mt-2 flex items-baseline gap-2">
      <span className="font-head text-7xl leading-none text-ink-blue">{num(Math.round(v))}</span>
      <span className="font-head text-2xl text-ink-soft">{t.forecast.days}</span>
    </p>
  )
}
