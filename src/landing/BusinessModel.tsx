import { motion } from 'motion/react'
import { Bank, Buildings, Storefront, type Icon } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'
import { rise, stagger } from '../lib/motion'
import { LandingSection } from './Section'

const ICONS: Icon[] = [Storefront, Bank, Buildings]

/** Who pays: three ledger columns. The free column is kochu (paid/joma colour), the paying ones lal. */
export function BusinessModel() {
  const { t } = useT()
  const m = t.landing.model
  return (
    <LandingSection id="model" kicker={m.kicker} title={m.title}>
      <motion.p variants={rise} className="mt-4 max-w-2xl text-lg text-ink-soft">{m.body}</motion.p>
      <motion.ul variants={stagger(0.08)} className="mt-10 grid gap-5 md:grid-cols-3">
        {m.payers.map((p, i) => {
          const PIcon = ICONS[i]
          const free = i === 0
          return (
            <motion.li key={p.who} variants={rise} className="slip relative flex flex-col p-5">
              <div className="flex items-center justify-between gap-3">
                <span aria-hidden="true" className={`grid size-12 place-items-center rounded-full ${free ? 'bg-kochu/12 text-kochu' : 'bg-lal/10 text-lal'}`}>
                  <PIcon size={26} weight="duotone" />
                </span>
                <span className={`rounded-full px-3 py-1 text-sm font-semibold ${free ? 'bg-kochu/12 text-kochu' : 'bg-lal/10 text-lal-deep'}`}>{p.tag}</span>
              </div>
              <h3 className="mt-4 font-body text-sm font-semibold text-ink-soft">{p.who}</h3>
              <p className="font-head text-2xl leading-snug text-ink">{p.what}</p>
              <p className="mt-2 text-ink-soft">{p.body}</p>
            </motion.li>
          )
        })}
      </motion.ul>
    </LandingSection>
  )
}
