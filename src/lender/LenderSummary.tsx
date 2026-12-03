import { motion } from 'motion/react'
import { SCORE_BANDS } from '../data/score'
import { useT } from '../i18n/useT'
import { rise } from '../lib/motion'
import { useCountUp } from '../lib/useCountUp'
import type { Applicant, ScoreBand } from '../types'
import { BAND_BG, BAND_TEXT } from './bits'

interface Props {
  applicants: Applicant[]
  band: ScoreBand | null
  onBand: (b: ScoreBand | null) => void
}

/** One hero number, three supporting figures, and the band strip (which doubles as a filter). */
export function LenderSummary({ applicants, band, onBand }: Props) {
  const { t, num, f, moneyCompact } = useT()
  const [ref, shown] = useCountUp<HTMLSpanElement>(applicants.length, 0.9)
  const avg = Math.round(applicants.reduce((s, a) => s + a.score, 0) / applicants.length)
  const requested = applicants.reduce((s, a) => s + a.requested, 0)
  const fresh = applicants.filter((a) => a.status === 'new').length
  const counts = SCORE_BANDS.map((b) => ({ ...b, n: applicants.filter((a) => a.band === b.band).length }))

  return (
    <motion.section variants={rise} aria-label={t.lender.summaryLabel} className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
      <div>
        <p className="flex items-baseline gap-3">
          <span ref={ref} className="font-head text-7xl leading-none text-night-text md:text-8xl">
            {num(Math.round(shown))}
          </span>
          <span className="text-lg text-night-text">{t.lender.summary.shared}</span>
        </p>
        <p className="mt-1 text-sm text-night-soft">{t.lender.summary.sharedSub}</p>
        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-night-line pt-4">
          {[
            [t.lender.summary.avg, num(avg)],
            [t.lender.summary.requested, moneyCompact(requested)],
            [t.lender.summary.fresh, num(fresh)],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs text-night-soft">{k}</dt>
              <dd className="figures text-2xl text-night-text">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <h2 className="mb-2 font-body text-sm font-semibold text-night-soft">{t.lender.bands}</h2>
        <div className="flex h-3 overflow-hidden rounded-full bg-night-line" aria-hidden="true">
          {counts.map((c) => (
            <span key={c.band} className={`${BAND_BG[c.band]} ${band && band !== c.band ? 'opacity-25' : ''} transition-opacity`} style={{ width: `${(c.n / applicants.length) * 100}%` }} />
          ))}
        </div>
        <div role="group" aria-label={t.lender.bands} className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {counts.map((c) => {
            const on = band === c.band
            return (
              <button
                key={c.band}
                type="button"
                aria-pressed={on}
                onClick={() => onBand(on ? null : c.band)}
                className={`min-h-12 rounded-slip px-3 py-2 text-left transition-colors ${on ? 'bg-night-2 shadow-[inset_0_0_0_1.5px_var(--night-text)]' : 'bg-night-2/60 shadow-[inset_0_0_0_1px_var(--night-line)] hover:bg-night-2'}`}
              >
                <span className={`flex items-center gap-1.5 text-sm font-semibold ${BAND_TEXT[c.band]}`}>
                  <span aria-hidden="true" className={`size-2.5 rounded-full ${BAND_BG[c.band]}`} />
                  {t.band[c.band]}
                </span>
                <span className="figures flex items-baseline justify-between text-xs text-night-soft">
                  {f(t.lender.bandRange, { min: c.min, max: c.max })}
                  <span className="text-base text-night-text">{f(t.lender.bandCount, { n: c.n })}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}
