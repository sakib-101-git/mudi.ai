import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, QrCode } from '@phosphor-icons/react'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { FloralCorner } from '../../components/FloralCorner'
import { ScoreGauge } from '../../components/ScoreGauge'
import { Sparkline } from '../../components/charts/Sparkline'
import { score } from '../../data/score'
import { useT } from '../../i18n/useT'
import { rise, stagger } from '../../lib/motion'
import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { ShareSheet } from './score/ShareSheet'
import { WhatIf } from './score/WhatIf'

export default function Score() {
  const { t, l, f, date, num } = useT()
  const [sharing, setSharing] = useState(false)
  const gain = score.history[score.history.length - 1].value - score.history[0].value

  return (
    <div className="pb-8">
      <ScreenHeader title={t.score.title} />
      <motion.div variants={stagger(0.07)} initial="hidden" animate="show" className="space-y-6 px-4 pt-4">
        <motion.div variants={rise}>
          <Card className="relative overflow-hidden pt-10 pb-5">
            <FloralCorner className="absolute -top-3 -right-3 w-32" />
            <FloralCorner corner="tl" className="absolute -top-3 -left-3 w-20 opacity-90" />
            <ScoreGauge value={score.value} max={score.max} />
            <p className="mt-3 text-center text-sm text-ink-soft">{t.score.subtitle}</p>
            <p className="text-center text-xs text-ink-soft">{f(t.score.updated, { date: date(score.updated), n: score.dataDays })}</p>
          </Card>
        </motion.div>

        <motion.div variants={rise} className="flex items-center gap-3 rounded-card bg-kochu/10 px-4 py-3">
          <Sparkline values={score.history.map((h) => h.value)} tone="kochu" className="h-10 w-28 shrink-0" ariaLabel={f(t.score.trend, { n: gain })} />
          <p className="font-semibold text-kochu">{f(t.score.trend, { n: gain })}</p>
        </motion.div>

        <motion.div variants={rise}>
          <Button block size="lg" icon={<QrCode size={22} weight="duotone" aria-hidden="true" />} onClick={() => setSharing(true)}>
            {t.score.share}
          </Button>
        </motion.div>

        <Section title={t.score.why} id="why">
          <ul className="divide-y divide-paper-line overflow-hidden rounded-card bg-paper-2/70 shadow-[inset_0_0_0_1px_var(--paper-line)]">
            {score.factors.map((fa) => {
              const up = fa.points > 0
              const Icon = up ? ArrowUpRight : ArrowDownRight
              return (
                <li key={fa.id} className="flex items-start gap-3 px-4 py-3">
                  <span className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full ${up ? 'bg-kochu/12 text-kochu' : 'bg-lal/10 text-lal'}`}>
                    <Icon size={16} weight="bold" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink">{l(fa.label)}</span>
                    <span className="block text-sm text-ink-soft">{l(fa.detail)}</span>
                  </span>
                  <span className={`figures shrink-0 text-lg ${up ? 'text-kochu' : 'text-lal'}`}>
                    {f(t.score.points, { n: `${up ? '+' : '−'}${num(Math.abs(fa.points))}` })}
                  </span>
                </li>
              )
            })}
          </ul>
        </Section>

        <Section title={t.score.tips} id="tips">
          <ol className="space-y-2.5">
            {score.tips.map((tip, i) => (
              <li key={tip.id} className="slip flex items-center gap-3 p-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lal-deep font-head text-lg text-paper">{num(i + 1)}</span>
                <span className="min-w-0 flex-1 text-ink">{l(tip.text)}</span>
                <span className="shrink-0 rounded-full bg-haldi/30 px-2 py-0.5 text-xs font-semibold text-haldi-ink">{l(tip.gain)}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section title={t.score.whatIf.title} id="what-if">
          <WhatIf />
        </Section>
      </motion.div>
      <ShareSheet open={sharing} onClose={() => setSharing(false)} />
    </div>
  )
}
