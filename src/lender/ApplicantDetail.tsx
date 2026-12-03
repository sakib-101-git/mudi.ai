import type { ReactNode } from 'react'
import { ArrowDownRight, ArrowUpRight, CalendarCheck, LockOpen, Scales, X } from '@phosphor-icons/react'
import { ScoreGauge } from '../components/ScoreGauge'
import { useT } from '../i18n/useT'
import type { Applicant, ApplicantStatus, ConsentField } from '../types'
import { NotShared, StatusPill, has } from './bits'

const FIELDS: ConsentField[] = ['score', 'sales', 'baki', 'stock', 'identity']

interface Props {
  a: Applicant
  onClose?: () => void
  onStatus: (s: ApplicantStatus) => void
}

/** The applicant's score, its reasons, what the shopkeeper consented to show, and the officer's actions. */
export function ApplicantDetail({ a, onClose, onStatus }: Props) {
  const { t, l, num, money, date, f } = useT()
  const d = t.lender.detail
  const facts: [string, ReactNode][] = [
    [d.requested, <span className="figures">{money(a.requested)}</span>],
    [d.sales, has(a, 'sales') ? <span className="figures">{money(a.monthlySales)}</span> : <NotShared />],
    [d.recovery, has(a, 'baki') ? <span className="figures">{num(a.bakiRecoveryPct)}%</span> : <NotShared />],
    [d.data, f(d.months, { n: a.dataMonths })],
  ]

  return (
    <article aria-labelledby="applicant-title" className="space-y-6">
      <header className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="figures text-xs text-night-soft">{a.id}</p>
          <h2 id="applicant-title" className="font-head text-3xl leading-tight text-night-text">{l(a.shop)}</h2>
          <p className="text-sm text-night-soft">{has(a, 'identity') ? `${l(a.owner)} · ${l(a.area)}` : l(a.area)}</p>
          <p className="mt-2"><StatusPill status={a.status} /></p>
        </div>
        {onClose && (
          <button type="button" onClick={onClose} aria-label={d.close} className="grid size-11 shrink-0 place-items-center rounded-full bg-night-2 text-night-text">
            <X size={20} weight="bold" aria-hidden="true" />
          </button>
        )}
      </header>

      <ScoreGauge key={a.id} value={a.score} tone="night" className="max-w-[300px]" />

      <dl className="divide-y divide-night-line rounded-card bg-night-2/70 px-4 shadow-[inset_0_0_0_1px_var(--night-line)]">
        {facts.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-3 py-2.5">
            <dt className="text-sm text-night-soft">{k}</dt>
            <dd className="text-right text-night-text">{v}</dd>
          </div>
        ))}
      </dl>

      <section>
        <h3 className="mb-2 font-body text-sm font-semibold text-night-soft">{d.why}</h3>
        <ul className="space-y-2">
          {a.factors.map((fa) => {
            const up = fa.points > 0
            const Icon = up ? ArrowUpRight : ArrowDownRight
            return (
              <li key={fa.id} className="flex items-start gap-3">
                <Icon size={18} weight="bold" className={`mt-0.5 shrink-0 ${up ? 'text-kochu-night' : 'text-lal-night'}`} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-night-text">{l(fa.label)}</span>
                  <span className="block text-sm text-night-soft">{l(fa.detail)}</span>
                </span>
                <span className={`figures shrink-0 ${up ? 'text-kochu-night' : 'text-lal-night'}`}>
                  {f(d.points, { n: `${up ? '+' : '−'}${num(Math.abs(fa.points))}` })}
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      <section>
        <h3 className="mb-2 font-body text-sm font-semibold text-night-soft">{d.consent}</h3>
        <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {FIELDS.map((k) => (
            <li key={k} className="flex items-center gap-2 text-sm">
              {has(a, k) ? (
                <>
                  <LockOpen size={16} weight="bold" className="shrink-0 text-kochu-night" aria-hidden="true" />
                  <span className="text-night-text">{t.score.fields[k]}</span>
                </>
              ) : (
                <span className="flex items-center gap-2 text-night-soft line-through decoration-night-line">
                  <span className="sr-only">{d.notShared}: </span>
                  {t.score.fields[k]}
                </span>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-night-soft">
          <CalendarCheck size={14} weight="bold" aria-hidden="true" />
          {f(d.validUntil, { date: date(a.validUntil) })}
        </p>
      </section>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onStatus('approved')}
          className="min-h-12 flex-1 rounded-full bg-sindoor px-5 font-semibold whitespace-nowrap text-white hover:bg-[color-mix(in_srgb,var(--sindoor)_88%,var(--lal-deep))]"
        >
          {d.approve}
        </button>
        <button
          type="button"
          onClick={() => onStatus('more-info')}
          className="min-h-12 flex-1 rounded-full px-5 font-semibold whitespace-nowrap text-night-text shadow-[inset_0_0_0_1.5px_var(--night-line)] hover:bg-night-2"
        >
          {d.moreInfo}
        </button>
      </div>

      <p className="flex items-start gap-2 text-xs text-night-soft">
        <Scales size={16} className="shrink-0" aria-hidden="true" />
        {d.disclaimer}
      </p>
    </article>
  )
}
