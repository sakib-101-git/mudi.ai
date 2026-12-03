import { motion } from 'motion/react'
import { Plus } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'
import { rise } from '../lib/motion'
import { LandingSection } from './Section'

/** Native <details> accordion: keyboard and screen-reader friendly with no script. */
export function Faq() {
  const { t } = useT()
  const q = t.landing.faq
  return (
    <LandingSection id="faq" kicker={q.kicker} title={q.title} className="bg-paper-2/50">
      <motion.div variants={rise} className="slip mt-10 max-w-3xl divide-y divide-paper-line">
        {q.items.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-slip px-5 py-3 font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus size={20} weight="bold" className="shrink-0 text-lal transition-transform group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="px-5 pb-5 text-ink-soft">{item.a}</p>
          </details>
        ))}
      </motion.div>
    </LandingSection>
  )
}
