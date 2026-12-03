import { motion } from 'motion/react'
import { Quotes, Question } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'
import { rise } from '../lib/motion'
import { LandingSection } from './Section'

/**
 * Field validation. Deliberately empty until we have real interviews.
 * TODO(research): replace each slot with a real, consented quote (first name or role, area, date).
 * Never fill these with invented quotes or numbers.
 */
export function Validation() {
  const { t } = useT()
  const v = t.landing.validation
  return (
    <LandingSection id="validation" kicker={v.kicker} title={v.title}>
      <motion.p variants={rise} className="mt-4 max-w-2xl text-lg text-ink-soft">{v.body}</motion.p>
      <motion.ul variants={rise} className="mt-10 grid gap-4 md:grid-cols-3">
        {v.slots.map((role, i) => (
          <li key={i} className="flex min-h-40 flex-col justify-between rounded-card border-2 border-dashed border-paper-line p-5">
            <Quotes size={28} weight="duotone" className="text-paper-line" aria-hidden="true" />
            <p className="mt-3 text-ink-soft italic">{v.pending}</p>
            <p className="mt-4 text-sm font-semibold text-ink-soft">— {role}</p>
          </li>
        ))}
      </motion.ul>
      <motion.div variants={rise} className="mt-10">
        <h3 className="font-body text-base font-semibold text-ink-soft">{v.askTitle}</h3>
        <ul className="mt-3 grid gap-x-8 gap-y-2 md:grid-cols-2">
          {v.asks.map((q) => (
            <li key={q} className="flex gap-2.5 text-ink">
              <Question size={20} weight="duotone" className="mt-0.5 shrink-0 text-teal-ink" aria-hidden="true" />
              {q}
            </li>
          ))}
        </ul>
      </motion.div>
    </LandingSection>
  )
}
