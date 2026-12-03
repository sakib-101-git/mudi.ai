import { motion } from 'motion/react'
import { Bank, Hourglass, Notebook, type Icon } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'
import { rise } from '../lib/motion'
import { LandingSection } from './Section'

const ICONS: Icon[] = [Notebook, Hourglass, Bank]

/** The problem, written as three lines on a ruled ledger page with a red margin. */
export function Story() {
  const { t, num } = useT()
  const s = t.landing.story
  return (
    <LandingSection id="story" kicker={s.kicker} title={s.title}>
      <motion.ol variants={rise} className="slip ledger-ruled ledger-margin mt-10 divide-y divide-paper-line [--margin:3.5rem] md:[--margin:5rem]">
        {s.points.map((p, i) => {
          const Icon = ICONS[i]
          return (
            <li key={p.title} className="grid grid-cols-[3.5rem_1fr] items-start gap-4 py-6 pr-5 md:grid-cols-[5rem_1fr] md:pr-8">
              <span aria-hidden="true" className="text-center font-head text-4xl text-lal md:text-5xl">{num(i + 1)}</span>
              <div className="flex items-start gap-4">
                <Icon size={32} weight="duotone" className="mt-1 hidden shrink-0 text-lal-deep sm:block" aria-hidden="true" />
                <div>
                  <h3 className="font-body text-xl font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1 max-w-2xl text-ink-soft">{p.body}</p>
                </div>
              </div>
            </li>
          )
        })}
      </motion.ol>
    </LandingSection>
  )
}
