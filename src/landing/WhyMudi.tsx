import { motion } from 'motion/react'
import { CalendarCheck, Check, Gauge, Microphone, type Icon } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'
import { rise } from '../lib/motion'
import { LandingSection } from './Section'

const OURS: Icon[] = [Microphone, Gauge, CalendarCheck]

/**
 * Honest comparison. The left column repeats only what each app says about itself on its public pages:
 * - TallyKhata: tallykhata.com, The Daily Star coverage of the 3.0 release (tagada SMS), TallyPay QR.
 * - Hishabee: hishabee.io (POS, stock, Bangla, offline, reminders, in-app financing via a partner bank).
 * TODO(research): re-check both lists against the live Play Store listings before submission.
 */
export function WhyMudi() {
  const { t } = useT()
  const w = t.landing.why
  return (
    <LandingSection id="why" kicker={w.kicker} title={w.title} className="bg-paper-2/50">
      <motion.p variants={rise} className="mt-4 max-w-2xl text-lg text-ink-soft">{w.body}</motion.p>

      <motion.div variants={rise} className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h3 className="font-body text-base font-semibold text-ink-soft">{w.theirsTitle}</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {w.apps.map((app) => (
              <div key={app.name} className="rounded-card bg-paper/70 p-5 shadow-[inset_0_0_0_1px_var(--paper-line)]">
                <p lang="en" className="font-ui text-lg font-semibold text-ink">{app.name}</p>
                <ul className="mt-3 space-y-2">
                  {app.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-sm text-ink">
                      <Check size={16} weight="bold" className="mt-1 shrink-0 text-ink-soft" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-body text-base font-semibold text-lal">{w.oursTitle}</h3>
          <ol className="slip mt-3 divide-y divide-paper-line">
            {w.ours.map((o, i) => {
              const OIcon = OURS[i]
              return (
                <li key={o.title} className="flex gap-4 p-5">
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-lal/10 text-lal">
                    <OIcon size={22} weight="duotone" />
                  </span>
                  <span>
                    <span className="block font-head text-xl text-ink">{o.title}</span>
                    <span className="mt-1 block text-ink-soft">{o.body}</span>
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </motion.div>

      <motion.p variants={rise} className="mt-6 max-w-3xl text-sm text-ink-soft">{w.note}</motion.p>
    </LandingSection>
  )
}
