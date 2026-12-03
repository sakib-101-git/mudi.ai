import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowDownLeft, ArrowUpRight, Basket, Truck, type Icon } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'
import { rise, stagger } from '../lib/motion'
import { Figure } from './Figure'

export type LedgerKind = 'sale' | 'baki' | 'joma' | 'purchase'

export interface LedgerRow {
  id: string
  /** Left-margin note: time or date, already formatted (\n allowed). */
  margin?: string
  title: string
  subtitle?: string
  amount: number
  kind: LedgerKind
  href?: string
  extra?: ReactNode
  highlight?: boolean
}

/** Due = lal, paid = kochu, sales in fountain-pen ink blue, purchases soft ink. */
const KIND: Record<LedgerKind, { amount: string; Icon: Icon; sign: string }> = {
  baki: { amount: 'text-lal', Icon: ArrowUpRight, sign: '' },
  joma: { amount: 'text-kochu', Icon: ArrowDownLeft, sign: '+' },
  sale: { amount: 'text-ink-blue', Icon: Basket, sign: '' },
  purchase: { amount: 'text-ink-soft', Icon: Truck, sign: '−' },
}

interface LedgerListProps {
  rows: LedgerRow[]
  /** Accessible name for the list. */
  label: string
  className?: string
  animate?: boolean
}

/** Khata page: ruled rows, double red margin with times, ink amounts on the right. */
export function LedgerList({ rows, label, className = '', animate = true }: LedgerListProps) {
  const { t, money } = useT()
  return (
    <motion.ul
      aria-label={label}
      variants={stagger(0.045)}
      initial={animate ? 'hidden' : false}
      animate="show"
      className={`ledger-margin overflow-hidden rounded-card bg-paper-2/70 shadow-[inset_0_0_0_1px_var(--paper-line)] [--margin:4rem] ${className}`}
    >
      {rows.map((r) => {
        const k = KIND[r.kind]
        const inner = (
          <>
            <span className="figures w-[3.5rem] shrink-0 pt-0.5 pr-1 text-right text-xs leading-tight whitespace-pre-line text-ink-soft">
              {r.margin}
            </span>
            <span className="flex min-w-0 flex-1 items-start gap-2.5 pl-3">
              <span
                className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-paper ${k.amount} shadow-[inset_0_0_0_1px_var(--paper-line)]`}
              >
                <k.Icon size={15} weight="bold" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-ink">{r.title}</span>
                <span className="block truncate text-sm text-ink-soft">
                  {t.entryType[r.kind]}
                  {r.subtitle ? ` · ${r.subtitle}` : ''}
                </span>
              </span>
            </span>
            <span className="flex shrink-0 flex-col items-end gap-1 pl-2">
              <Figure tabular className={`text-lg ${k.amount}`}>
                {`${k.sign}${money(r.amount)}`}
              </Figure>
              {r.extra}
            </span>
          </>
        )
        const rowCls = `flex items-start gap-1 py-3 pr-4 pl-1 ${r.highlight ? 'bg-haldi/15' : ''}`
        return (
          <motion.li key={r.id} variants={rise} className="border-b border-paper-line last:border-b-0">
            {r.href ? (
              <Link to={r.href} className={`${rowCls} transition-colors hover:bg-paper/60`}>
                {inner}
              </Link>
            ) : (
              <div className={rowCls}>{inner}</div>
            )}
          </motion.li>
        )
      })}
    </motion.ul>
  )
}
