import { BarChart } from '../components/charts/BarChart'
import { ComparisonBars } from '../components/charts/ComparisonBars'
import { Sparkline } from '../components/charts/Sparkline'
import { Card } from '../components/Card'
import { FloralCorner } from '../components/FloralCorner'
import { ProgressMeter } from '../components/ProgressMeter'
import { ScoreGauge } from '../components/ScoreGauge'
import { Skeleton } from '../components/Skeleton'
import { products } from '../data/products'
import { score } from '../data/score'
import { daily } from '../data/transactions'
import { dayOfMonth } from '../lib/dates'
import { useT } from '../i18n/useT'
import { KitBlock } from './KitBlock'

/** ScoreGauge, FloralCorner, charts, ProgressMeter, Skeleton. */
export function KitData() {
  const { t, l, num, money, moneyCompact, f } = useT()
  const last14 = daily.slice(-14)
  const top = [...products]
    .sort((a, b) => b.soldLast30 * b.sellPrice - a.soldLast30 * a.sellPrice)
    .slice(0, 5)
    .map((p) => ({ id: p.id, label: l(p.name), value: p.soldLast30 * p.sellPrice, display: moneyCompact(p.soldLast30 * p.sellPrice) }))

  return (
    <>
      <KitBlock title="ScoreGauge · FloralCorner">
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="relative overflow-hidden pt-8">
            <FloralCorner className="absolute -top-2 -right-2 w-32" />
            <ScoreGauge value={score.value} />
          </Card>
          <Card className="grid grid-cols-2 place-items-center gap-2">
            <FloralCorner corner="tl" className="w-28" />
            <FloralCorner corner="tr" className="w-28" />
            <FloralCorner corner="bl" className="w-28" />
            <FloralCorner corner="br" className="w-28" />
          </Card>
        </div>
      </KitBlock>

      <KitBlock title="BarChart · Sparkline · ComparisonBars">
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <BarChart
              ariaLabel={f(t.chart.summary, { n: 14, max: money(Math.max(...last14.map((d) => d.cashSales))) })}
              bandLabel={t.chart.salaryWeek}
              formatValue={moneyCompact}
              data={last14.map((d, i) => ({
                key: d.date,
                value: d.cashSales + d.bakiGiven,
                tone: !d.cashRecorded ? 'missing' : i === last14.length - 1 ? 'highlight' : 'normal',
                band: dayOfMonth(d.date) <= 7,
                label: i % 2 === 1 ? num(dayOfMonth(d.date)) : undefined,
              }))}
            />
          </Card>
          <Card className="flex flex-col justify-center gap-4">
            <Sparkline values={score.history.map((h) => h.value)} tone="kochu" className="h-12 w-full" />
            <Sparkline values={[1, 1.1, 1.05, 1.6, 2.4, 2.8, 2.5, 3.1]} tone="haldi" className="h-12 w-full" />
          </Card>
          <Card>
            <ComparisonBars items={top} label="top" />
          </Card>
        </div>
      </KitBlock>

      <KitBlock title="ProgressMeter · Skeleton">
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <ProgressMeter value={0.82} hint="—" />
          </Card>
          <Card className="space-y-3">
            <Skeleton className="h-10 w-2/3" />
            <Skeleton lines={3} />
          </Card>
        </div>
      </KitBlock>
    </>
  )
}
