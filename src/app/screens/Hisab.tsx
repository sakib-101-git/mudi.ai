import { useState } from 'react'
import { motion } from 'motion/react'
import { Microphone } from '@phosphor-icons/react'
import { ButtonLink } from '../../components/Button'
import { Card } from '../../components/Card'
import { BarChart } from '../../components/charts/BarChart'
import { ComparisonBars } from '../../components/charts/ComparisonBars'
import { ProgressMeter } from '../../components/ProgressMeter'
import { completeness } from '../../data/transactions'
import { useT } from '../../i18n/useT'
import { rise, stagger } from '../../lib/motion'
import { useApp } from '../state'
import { useFirstVisit } from '../useFirstVisit'
import { Segmented } from '../components/Field'
import { ScreenHeader } from '../components/ScreenHeader'
import { ScreenSkeleton } from '../components/ScreenSkeleton'
import { Section } from '../components/Section'
import { bottomProducts, periodData, revenue, topProducts, type Period } from './hisab/hisabData'

export default function Hisab() {
  const { t, l, f, lang, money, moneyCompact, pct } = useT()
  const { todayExtra } = useApp()
  const loading = useFirstVisit('hisab')
  const [period, setPeriod] = useState<Period>('week')
  const d = periodData(period, lang, todayExtra)
  const sales = d.cash + d.baki
  const cashShare = d.cash / Math.max(1, sales)

  if (loading) return <ScreenSkeleton />

  return (
    <div className="pb-8">
      <ScreenHeader title={t.hisab.title} back backTo="/app/home" />
      <motion.div variants={stagger(0.06)} initial="hidden" animate="show" className="space-y-6 px-4 pt-4">
        <motion.div variants={rise}>
          <Segmented
            label={t.hisab.period}
            value={period}
            onChange={setPeriod}
            options={(['today', 'week', 'month'] as const).map((p) => ({ value: p, label: t.hisab.periods[p] }))}
          />
        </motion.div>

        <motion.section variants={rise} className="grid grid-cols-[1fr_auto] items-end gap-3">
          <div>
            <h2 className="font-body text-base font-semibold text-ink-soft">{t.hisab.sales}</h2>
            <p className="font-head text-5xl leading-none text-ink-blue">{money(sales)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-ink-soft">{t.hisab.grossProfit}</p>
            <p className="font-head text-2xl text-kochu">{money(d.profit)}</p>
            <p className="text-xs text-ink-soft">{f(t.hisab.margin, { pct: pct(d.profit / Math.max(1, sales)) })}</p>
          </div>
        </motion.section>

        <Section title={t.hisab.chart[period]} id="hisab-chart">
          <Card>
            <BarChart
              key={period}
              data={d.bars}
              ariaLabel={f(t.chart.summary, { n: d.bars.length, max: money(Math.max(...d.bars.map((b) => b.value))) })}
              bandLabel={period === 'today' ? undefined : t.chart.salaryWeek}
              formatValue={moneyCompact}
              height={period === 'month' ? 180 : 170}
            />
            {period === 'month' && (
              <p className="mt-2 flex items-center gap-2 text-xs text-ink-soft">
                <span aria-hidden="true" className="inline-block h-3 w-2.5 rounded-[2px] border border-dashed border-ink-soft" />
                {t.chart.missing}
              </p>
            )}
          </Card>
        </Section>

        <Section title={t.hisab.cashVsBaki} id="split">
          <div className="flex h-4 overflow-hidden rounded-full" aria-hidden="true">
            <motion.span className="bg-teal" initial={{ width: 0 }} animate={{ width: `${cashShare * 100}%` }} transition={{ duration: 0.7 }} />
            <span className="flex-1 bg-lal" />
          </div>
          <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
            <div>
              <dt className="flex items-center gap-1.5 text-ink-soft"><span className="size-2.5 rounded-full bg-teal" aria-hidden="true" />{t.hisab.cash}</dt>
              <dd className="figures text-ink-blue">{money(d.cash)} <span className="text-ink-soft">· {pct(cashShare)}</span></dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-ink-soft"><span className="size-2.5 rounded-full bg-lal" aria-hidden="true" />{t.hisab.baki}</dt>
              <dd className="figures text-lal">{money(d.baki)}</dd>
            </div>
            <div>
              <dt className="text-ink-soft">{t.hisab.joma}</dt>
              <dd className="figures text-kochu">{money(d.joma)}</dd>
            </div>
          </dl>
        </Section>

        <motion.div variants={rise} className="grid gap-4">
          <Card>
            <h2 className="font-body text-base font-semibold text-ink">{t.hisab.top}</h2>
            <p className="mb-3 text-xs text-ink-soft">{t.hisab.last30}</p>
            <ComparisonBars label={t.hisab.top} tone="kochu" items={topProducts.map((p) => ({ id: p.id, label: l(p.name), value: revenue(p), display: moneyCompact(revenue(p)) }))} />
          </Card>
          <Card>
            <h2 className="font-body text-base font-semibold text-ink">{t.hisab.bottom}</h2>
            <p className="mb-3 text-xs text-ink-soft">{t.hisab.last30}</p>
            <ComparisonBars label={t.hisab.bottom} tone="haldi" items={bottomProducts.map((p) => ({ id: p.id, label: l(p.name), value: revenue(p), display: money(revenue(p)) }))} />
          </Card>
        </motion.div>

        <motion.section variants={rise} className="slip space-y-3 p-4">
          <ProgressMeter value={completeness.value} hint={f(t.hisab.completenessHint, { days: completeness.missingCashDays, memos: completeness.unscannedMemos })} />
          <p className="text-sm text-ink">{t.hisab.whyComplete}</p>
          <ButtonLink to="/app/voice" variant="secondary" block icon={<Microphone size={20} weight="fill" aria-hidden="true" />}>
            {t.hisab.nudge}
          </ButtonLink>
        </motion.section>
      </motion.div>
    </div>
  )
}
