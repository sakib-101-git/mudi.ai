import { useState } from 'react'
import { motion } from 'motion/react'
import { Warning } from '@phosphor-icons/react'
import { memo } from '../../../data/memoScan'
import { useT } from '../../../i18n/useT'
import { fromBnDigits } from '../../../lib/format'
import { rise, stagger } from '../../../lib/motion'
import type { MemoField, MemoRow } from '../../../types'

/** Extracted rows: item, qty, buy price, expiry. Low-confidence cells are haldi and editable. */
export function ExtractedTable() {
  const { t, l, money, date, digits } = useT()
  const [rows, setRows] = useState<MemoRow[]>(memo.rows)
  const low = (r: MemoRow, f: MemoField) => r.lowConfidence.includes(f)
  const cell = (r: MemoRow, f: MemoField) => (low(r, f) ? 'bg-haldi/30' : '')

  const edit = (id: string, key: 'qty' | 'buyPrice', v: string) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [key]: Number(fromBnDigits(v)) || 0 } : r)))

  const total = rows.reduce((s, r) => s + r.qty * r.buyPrice, 0)

  const numInput = (r: MemoRow, key: 'qty' | 'buyPrice', label: string) => (
    <input
      aria-label={`${l(r.item)} · ${label} · ${t.scan.lowConfidence}`}
      inputMode="numeric"
      value={digits(String(r[key]))}
      onChange={(e) => edit(r.id, key, e.target.value)}
      className="figures w-full min-w-0 rounded-[6px] bg-paper/80 px-1.5 py-1 text-right text-ink-blue shadow-[inset_0_0_0_1.5px_var(--haldi)] focus:outline-none"
    />
  )

  return (
    <div className="overflow-hidden rounded-card bg-paper-2/80 shadow-[inset_0_0_0_1px_var(--paper-line)]">
      <table className="w-full table-fixed text-sm">
        <thead className="bg-lal-deep text-paper">
          <tr>
            <th scope="col" className="w-[40%] px-3 py-2 text-left font-semibold">{t.scan.item}</th>
            <th scope="col" className="w-[18%] px-1 py-2 text-right font-semibold">{t.scan.qty}</th>
            <th scope="col" className="w-[22%] px-1 py-2 text-right font-semibold">{t.scan.price}</th>
            <th scope="col" className="w-[20%] px-2 py-2 text-right font-semibold">{t.scan.expiry}</th>
          </tr>
        </thead>
        <motion.tbody variants={stagger(0.07, 0.1)} initial="hidden" animate="show">
          {rows.map((r) => (
            <motion.tr key={r.id} variants={rise} className="border-b border-paper-line align-middle last:border-b-0">
              <td className="px-3 py-2.5 font-semibold text-ink">
                <span className="line-clamp-2">{l(r.item)}</span>
              </td>
              <td className={`px-1 py-1.5 text-right ${cell(r, 'qty')}`}>
                {low(r, 'qty') ? numInput(r, 'qty', t.scan.qty) : <span className="figures text-ink-blue">{digits(String(r.qty))}</span>}
                <span className="block text-[11px] text-ink-soft">{l(r.unit)}</span>
              </td>
              <td className={`px-1 py-1.5 text-right ${cell(r, 'price')}`}>
                {low(r, 'price') ? numInput(r, 'buyPrice', t.scan.price) : <span className="figures text-ink-blue">{money(r.buyPrice)}</span>}
              </td>
              <td className={`px-2 py-1.5 text-right text-xs ${cell(r, 'expiry')}`}>
                {r.expiry ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-ink">
                    {low(r, 'expiry') && <Warning size={13} weight="fill" className="text-haldi-ink" aria-label={t.scan.lowConfidence} />}
                    {date(r.expiry)}
                  </span>
                ) : (
                  <span className="text-ink-soft">—</span>
                )}
              </td>
            </motion.tr>
          ))}
        </motion.tbody>
        <tfoot>
          <tr className="bg-paper/70">
            <th scope="row" colSpan={2} className="px-3 py-2.5 text-left font-semibold text-ink-soft">{t.scan.total}</th>
            <td colSpan={2} className="figures px-2 py-2.5 text-right text-lg text-ink-blue">{money(total)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
