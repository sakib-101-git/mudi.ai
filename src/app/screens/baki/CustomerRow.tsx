import { Link } from 'react-router'
import { CaretRight } from '@phosphor-icons/react'
import { Figure } from '../../../components/Figure'
import { RiskBadge } from '../../../components/RiskBadge'
import type { Customer } from '../../../types'
import { useT } from '../../../i18n/useT'

const AVATAR = { low: 'bg-kochu/15 text-kochu', medium: 'bg-haldi/30 text-haldi-ink', high: 'bg-lal/15 text-lal' }

/** One customer as a ledger line: initial, name, area/last paid, balance (lal) and risk. */
export function CustomerRow({ c, balance }: { c: Customer; balance: number }) {
  const { t, l, f, money, date, num } = useT()
  const name = l(c.name)
  return (
    <Link to={`/app/baki/${c.id}`} className="flex items-center gap-3 px-3 py-3 transition-colors hover:bg-paper/60">
      <span aria-hidden="true" className={`grid size-11 shrink-0 place-items-center rounded-full font-head text-xl ${AVATAR[c.risk]}`}>
        {Array.from(name)[0]}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold text-ink">{name}</span>
        <span className="block truncate text-sm text-ink-soft">
          {f(t.baki.lastPaid, { date: date(c.lastPayment) })}
        </span>
        {c.ageing !== '0-30' && (
          <span className="mt-1 inline-block rounded-full bg-ink/6 px-2 text-xs font-semibold text-ink-soft">
            {f(t.baki.oldest, { n: num(c.oldestDueDays) })}
          </span>
        )}
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">
        <Figure tabular className="text-lg text-lal">
          {money(balance)}
        </Figure>
        <RiskBadge level={c.risk} />
      </span>
      <CaretRight size={16} className="shrink-0 text-ink-soft" aria-hidden="true" />
    </Link>
  )
}
