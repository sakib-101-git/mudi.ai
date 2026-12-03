import { motion } from 'motion/react'
import { CheckCircle, Hourglass } from '@phosphor-icons/react'
import type { SdgTarget } from '../app/stage/screens'
import { useT } from '../i18n/useT'
import { rise } from '../lib/motion'
import { LandingSection } from './Section'

const TARGETS: SdgTarget[] = ['8.10', '1.4', '8.3', '12.3']

/** SDG targets as a ledger (target number in the margin), then an honest real-vs-sample list. */
export function Impact() {
  const { t } = useT()
  const s = t.landing.impact
  const h = t.landing.honest
  return (
    <LandingSection id="impact" kicker={s.kicker} title={s.title} className="bg-paper-2/50">
      <motion.p variants={rise} className="mt-3 font-semibold text-lal-deep">{s.track}</motion.p>
      <motion.ul variants={rise} className="mt-8 divide-y divide-paper-line border-y border-paper-line">
        {TARGETS.map((k) => (
          <li key={k} className="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 py-5 md:grid-cols-[7rem_16rem_1fr] md:gap-8">
            <span className="figures text-3xl text-lal md:text-4xl">{k}</span>
            <span className="font-semibold text-ink">{t.stage.sdgNames[k]}</span>
            <span className="col-start-2 text-ink-soft md:col-start-3">{s.how[k]}</span>
          </li>
        ))}
      </motion.ul>

      <motion.div variants={rise} className="mt-14">
        <h3 className="font-head text-3xl text-ink">{h.title}</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="slip p-5">
            <h4 className="font-body font-semibold text-kochu">{h.realTitle}</h4>
            <ul className="mt-3 space-y-2.5">
              {h.real.map((r) => (
                <li key={r} className="flex gap-2.5 text-ink">
                  <CheckCircle size={22} weight="duotone" className="shrink-0 text-kochu" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="slip p-5">
            <h4 className="font-body font-semibold text-haldi-ink">{h.simTitle}</h4>
            <ul className="mt-3 space-y-2.5">
              {h.sim.map((r) => (
                <li key={r} className="flex gap-2.5 text-ink">
                  <Hourglass size={22} weight="duotone" className="shrink-0 text-haldi-ink" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </LandingSection>
  )
}
