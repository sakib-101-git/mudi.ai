import { getProduct } from '../../../data/products'
import type { ForecastItem } from '../../../types'
import { useT } from '../../../i18n/useT'

/** Suggested quantities, one line each, with uplift and a one-line reason. */
export function ForecastItems({ items, label }: { items: ForecastItem[]; label: string }) {
  const { t, l, f, num } = useT()
  return (
    <ul aria-label={label} className="divide-y divide-paper-line">
      {items.map((it) => {
        const p = getProduct(it.productId)
        return (
          <li key={it.productId} className="grid grid-cols-[1fr_auto] gap-x-3 py-2.5">
            <span className="min-w-0 font-semibold text-ink">{l(p.name)}</span>
            <span className="figures text-right text-ink-blue">
              {num(it.suggestedQty)} {l(p.unit)}
            </span>
            <span className="min-w-0 text-sm text-ink-soft">{l(it.reason)}</span>
            <span className="text-right text-xs font-semibold text-haldi-ink">{f(t.forecast.uplift, { n: it.upliftPct })}</span>
          </li>
        )
      })}
    </ul>
  )
}
