import { memo } from '../../../data/memoScan'
import { formatDate, formatNumber, toBnDigits } from '../../../lib/format'

/**
 * A hand-written supplier memo built from HTML (no image). Low-confidence values are drawn
 * slightly smudged so the extracted table's haldi highlights make sense.
 */
export function MemoPaper({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`ledger-ruled rounded-[6px] bg-paper px-4 pt-3 pb-4 text-ink-blue shadow-[0_20px_40px_-20px_rgba(0,0,0,.7)] [--rule:1.7rem] ${className}`}
      lang="bn"
    >
      <div className="border-b-2 border-lal-deep pb-1 text-center">
        <p className="font-bn-display text-xl text-lal-deep">{memo.supplier.bn}</p>
        <p className="text-[11px] text-ink-soft">
          {memo.paperHeader} {toBnDigits(memo.memoNo)} · {formatDate(memo.date, 'bn')}
        </p>
      </div>
      <table className="mt-1 w-full font-bn-display text-[15px] leading-[1.7rem]">
        <tbody>
          {memo.rows.map((r, i) => {
            const smudge = (f: string) => (r.lowConfidence.includes(f as never) ? 'blur-[0.7px] opacity-80' : '')
            return (
              <tr key={r.id} style={{ transform: `rotate(${((i % 3) - 1) * 0.4}deg)` }}>
                <td className="w-5 text-ink-soft">{formatNumber(i + 1, 'bn')}.</td>
                <td>{r.item.bn}</td>
                <td className={`text-right ${smudge('qty')}`}>{toBnDigits(String(r.qty))}</td>
                <td className={`pl-2 text-right ${smudge('price')}`}>{toBnDigits(String(r.buyPrice))}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p className="mt-1 text-right font-bn-display text-[15px] text-lal-deep">
        {memo.paperTotal}: ৳{formatNumber(memo.rows.reduce((s, r) => s + r.qty * r.buyPrice, 0), 'bn')}
      </p>
    </div>
  )
}
