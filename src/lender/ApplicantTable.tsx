import { CaretDown, CaretUp } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'
import type { Applicant } from '../types'
import { BAND_TEXT, NotShared, ScoreRule, StatusPill, has } from './bits'

export type SortKey = 'score' | 'requested' | 'sales' | 'recovery' | 'shared'
export interface Sort {
  key: SortKey
  dir: 'asc' | 'desc'
}

interface Props {
  rows: Applicant[]
  selected: string | null
  onSelect: (id: string) => void
  sort: Sort
  onSort: (s: Sort) => void
}

/** lg+: a sortable ledger table. Below lg: a card per applicant. */
export function ApplicantTable({ rows, selected, onSelect, sort, onSort }: Props) {
  const { t, l, num, moneyCompact, date } = useT()
  const c = t.lender.cols

  const Th = ({ k, label, end = true }: { k: SortKey; label: string; end?: boolean }) => {
    const active = sort.key === k
    return (
      <th scope="col" aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'} className={`px-3 py-2 font-semibold whitespace-nowrap ${end ? 'text-right' : 'text-left'}`}>
        <button
          type="button"
          onClick={() => onSort({ key: k, dir: active && sort.dir === 'desc' ? 'asc' : 'desc' })}
          className={`inline-flex min-h-9 items-center gap-1 rounded-slip ${active ? 'text-night-text' : 'hover:text-night-text'}`}
        >
          {label}
          {active && (sort.dir === 'desc' ? <CaretDown size={12} weight="bold" aria-hidden="true" /> : <CaretUp size={12} weight="bold" aria-hidden="true" />)}
        </button>
      </th>
    )
  }

  const who = (a: Applicant) => (has(a, 'identity') ? `${l(a.owner)} · ${l(a.area)}` : l(a.area))

  return (
    <>
      <table className="hidden w-full border-separate border-spacing-0 text-sm lg:table">
        <caption className="sr-only">{t.lender.pageTitle}</caption>
        <thead className="text-xs text-night-soft">
          <tr className="[&>th]:border-b [&>th]:border-night-line">
            <th scope="col" className="min-w-44 px-3 py-2 text-left font-semibold">{c.applicant}</th>
            <Th k="score" label={c.score} end={false} />
            <Th k="requested" label={c.requested} />
            <Th k="sales" label={c.sales} />
            <Th k="recovery" label={c.recovery} />
            <Th k="shared" label={c.shared} />
            <th scope="col" className="px-3 py-2 text-left font-semibold">{c.status}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((a) => {
            const on = a.id === selected
            return (
              <tr
                key={a.id}
                onClick={() => onSelect(a.id)}
                className={`cursor-pointer transition-colors [&>td]:border-b [&>td]:border-night-line/70 [&>td]:px-3 [&>td]:py-2.5 ${on ? 'bg-night-2' : 'hover:bg-night-2/60'}`}
              >
                <td className={`border-l-2 ${on ? 'border-l-lal-night' : 'border-l-transparent'}`}>
                  <button type="button" aria-current={on ? 'true' : undefined} onClick={() => onSelect(a.id)} className="block min-h-10 rounded-slip text-left">
                    <span className="block font-semibold text-night-text">{l(a.shop)}</span>
                    <span className="block text-xs text-night-soft">{who(a)}</span>
                  </button>
                </td>
                <td>
                  <span className="flex items-center gap-2.5">
                    <span className="figures w-9 text-base text-night-text">{num(a.score)}</span>
                    <span className="hidden 2xl:block"><ScoreRule score={a.score} band={a.band} /></span>
                    <span className={`text-xs font-semibold whitespace-nowrap ${BAND_TEXT[a.band]}`}>{t.band[a.band]}</span>
                  </span>
                </td>
                <td className="figures text-right whitespace-nowrap text-night-text">{moneyCompact(a.requested)}</td>
                <td className="text-right whitespace-nowrap">{has(a, 'sales') ? <span className="figures text-night-text">{moneyCompact(a.monthlySales)}</span> : <NotShared />}</td>
                <td className="text-right whitespace-nowrap">{has(a, 'baki') ? <span className="figures text-night-text">{num(a.bakiRecoveryPct)}%</span> : <NotShared />}</td>
                <td className="figures text-right whitespace-nowrap text-night-soft">{date(a.sharedOn)}</td>
                <td><StatusPill status={a.status} /></td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <ul className="grid gap-2 md:grid-cols-2 lg:hidden">
        {rows.map((a) => (
          <li key={a.id}>
            <button
              type="button"
              onClick={() => onSelect(a.id)}
              className="flex w-full items-center gap-3 rounded-card bg-night-2 p-3.5 text-left shadow-[inset_0_0_0_1px_var(--night-line)]"
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-night-text">{l(a.shop)}</span>
                <span className="block truncate text-xs text-night-soft">{who(a)}</span>
                <span className="mt-1.5 block"><StatusPill status={a.status} /></span>
              </span>
              <span className="text-right">
                <span className="figures block text-2xl text-night-text">{num(a.score)}</span>
                <span className={`block text-xs font-semibold ${BAND_TEXT[a.band]}`}>{t.band[a.band]}</span>
                <span className="figures block text-xs text-night-soft">{moneyCompact(a.requested)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
