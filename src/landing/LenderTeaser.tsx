import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import { applicants, lender } from '../data/lender'
import { useT } from '../i18n/useT'
import { rise } from '../lib/motion'
import { BAND_TEXT, StatusPill } from '../lender/bits'
import { LandingSection } from './Section'

/** A slice of the night ledger: the lender's view, previewed with three real rows from the mock data. */
export function LenderTeaser() {
  const { t, l, num, moneyCompact } = useT()
  const s = t.landing.lender
  const rows = applicants.slice(0, 3)
  return (
    <div className="night night-grain">
      <LandingSection id="lender" kicker={s.kicker} title={s.title} tone="night">
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <motion.div variants={rise}>
            <p className="max-w-lg text-lg text-night-soft">{s.body}</p>
            <Link
              to="/lender"
              className="mt-8 inline-flex min-h-14 items-center gap-2.5 rounded-full bg-night-text px-6 text-lg font-semibold text-night hover:bg-paper"
            >
              {s.cta}
              <ArrowRight size={20} weight="bold" aria-hidden="true" />
            </Link>
          </motion.div>
          <motion.div variants={rise} aria-hidden="true" className="rounded-sheet bg-night-2/70 p-4 shadow-[inset_0_0_0_1px_var(--night-line)] md:p-6">
            <p className="mb-3 text-sm font-semibold text-night-soft">{l(lender.name)}</p>
            <ul className="divide-y divide-night-line">
              {rows.map((a) => (
                <li key={a.id} className="flex items-center gap-4 py-3">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-night-text">{l(a.shop)}</span>
                    <span className="block truncate text-xs text-night-soft">{l(a.area)}</span>
                  </span>
                  <span className="hidden sm:block"><StatusPill status={a.status} /></span>
                  <span className="figures hidden w-20 text-right text-night-soft sm:block">{moneyCompact(a.requested)}</span>
                  <span className="w-16 text-right">
                    <span className="figures block text-2xl text-night-text">{num(a.score)}</span>
                    <span className={`block text-xs font-semibold ${BAND_TEXT[a.band]}`}>{t.band[a.band]}</span>
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </LandingSection>
    </div>
  )
}
