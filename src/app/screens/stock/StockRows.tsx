import { ArrowsClockwise, ArrowUUpLeft, Gift, Tag, type Icon } from '@phosphor-icons/react'
import { Chip } from '../../../components/Chip'
import { Stamp } from '../../../components/Stamp'
import type { Product, StockAction } from '../../../types'
import { useT } from '../../../i18n/useT'
import { useApp } from '../../state'
import { stockOf } from '../../derived'

const ACTION_ICON: Record<StockAction, Icon> = { reorder: ArrowsClockwise, discount: Tag, return: ArrowUUpLeft, bundle: Gift }

function Actions({ product, actions, discount = 10 }: { product: Product; actions: StockAction[]; discount?: number }) {
  const { t, l, f } = useT()
  const { showToast } = useApp()
  return (
    <div className="mt-2.5 flex flex-wrap gap-2">
      {actions.map((a, i) => {
        const I = ACTION_ICON[a]
        const label = a === 'discount' ? f(t.stock.actions.discount, { n: discount }) : t.stock.actions[a]
        return (
          <Chip key={a} toggle={false} selected={i === 0} icon={<I size={16} weight="bold" aria-hidden="true" />} onClick={() => showToast(f(t.stock.actionDone, { item: `${label} · ${l(product.name)}` }))}>
            {label}
          </Chip>
        )
      })}
    </div>
  )
}

/** Low-stock line: units left vs reorder level, with a reorder suggestion. */
export function LowStockRow({ p }: { p: Product }) {
  const { t, l, f } = useT()
  const { stockAdded } = useApp()
  const left = stockOf(p, stockAdded)
  const ratio = Math.min(1, left / p.reorderLevel)
  return (
    <li className="px-4 py-3.5">
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 truncate font-semibold text-ink">{l(p.name)}</p>
        <p className="figures shrink-0 text-lal">{f(t.stock.unitsLeft, { n: left, unit: l(p.unit) })}</p>
      </div>
      <div className="mt-2 flex items-center gap-3">
        <span className="h-2 flex-1 overflow-hidden rounded-full bg-paper-line" aria-hidden="true">
          <span className="block h-full rounded-full bg-lal" style={{ width: `${Math.max(6, ratio * 100)}%` }} />
        </span>
        <span className="shrink-0 text-xs text-ink-soft">{f(t.stock.reorderAt, { n: p.reorderLevel })}</span>
      </div>
      <Actions product={p} actions={['reorder', 'bundle']} />
    </li>
  )
}

/** Expiring line: days left (stamp when ≤3), stock at risk, discount / return / bundle. */
export function ExpiringRow({ p }: { p: Product & { daysLeft: number } }) {
  const { t, l, f, money } = useT()
  const urgent = p.daysLeft <= 3
  const perishable = p.category === 'dairy' || p.category === 'bakery'
  const actions: StockAction[] = p.daysLeft <= 2 && perishable ? ['discount', 'return'] : urgent ? ['discount', 'bundle'] : ['bundle', 'discount']
  return (
    <li className="px-4 py-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-semibold text-ink">{l(p.name)}</p>
          <p className="text-sm text-ink-soft">{f(t.stock.inStock, { n: p.stock, unit: l(p.unit) })}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <p className={`font-semibold ${urgent ? 'text-lal' : 'text-haldi-ink'}`}>
            {p.daysLeft <= 1 ? t.stock.tomorrow : f(t.stock.daysLeft, { n: p.daysLeft })}
          </p>
          {urgent && <Stamp variant="expiring" size="sm" />}
        </div>
      </div>
      <p className="mt-1 text-xs text-ink-soft">{f(t.stock.lostValue, { amount: money(p.stock * p.buyPrice) })}</p>
      <Actions product={p} actions={actions} discount={p.daysLeft <= 2 ? 20 : 10} />
    </li>
  )
}
