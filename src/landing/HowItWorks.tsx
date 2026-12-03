import { motion } from 'motion/react'
import { Gauge, ListChecks, Microphone, type Icon } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'
import { rise, stagger } from '../lib/motion'
import { LandingSection } from './Section'

const ICONS: Icon[] = [Microphone, ListChecks, Gauge]

/** Three steps joined by a dashed "thread", like stitches on a khata binding. */
export function HowItWorks() {
  const { t, num } = useT()
  const h = t.landing.how
  return (
    <LandingSection id="how" kicker={h.kicker} title={h.title} className="bg-paper-2/50">
      <motion.ol variants={stagger(0.09)} className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        <span aria-hidden="true" className="absolute top-10 right-[16%] left-[16%] hidden border-t-2 border-dashed border-lal/35 md:block" />
        {h.steps.map((s, i) => {
          const Icon = ICONS[i]
          const key = i === 0
          return (
            <motion.li key={s.title} variants={rise} className="relative text-center">
              <span
                aria-hidden="true"
                className={`relative mx-auto grid size-20 place-items-center rounded-full shadow-slip ${key ? 'bg-sindoor text-white' : 'bg-paper text-lal-deep shadow-[inset_0_0_0_2px_var(--lal)]'}`}
              >
                <Icon size={34} weight={key ? 'fill' : 'duotone'} />
                <span className="absolute -top-1 -right-1 grid size-8 place-items-center rounded-full bg-lal-deep font-head text-base text-paper">{num(i + 1)}</span>
              </span>
              <h3 className="mt-5 font-head text-2xl text-ink">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-ink-soft">{s.body}</p>
            </motion.li>
          )
        })}
      </motion.ol>
    </LandingSection>
  )
}
