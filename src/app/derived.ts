import type { Customer, Product } from '../types'
import { products } from '../data/products'
import { memo } from '../data/memoScan'
import { daysFromDemo } from '../lib/dates'

/** Stock after the simulated memo scan has (or hasn't) been confirmed. */
export function stockOf(p: Product, stockAdded: boolean): number {
  if (!stockAdded) return p.stock
  return p.stock + memo.rows.filter((r) => r.productId === p.id).reduce((s, r) => s + r.qty, 0)
}

export function lowStockProducts(stockAdded: boolean): Product[] {
  return products
    .filter((p) => stockOf(p, stockAdded) <= p.reorderLevel)
    .sort((a, b) => stockOf(a, stockAdded) / a.reorderLevel - stockOf(b, stockAdded) / b.reorderLevel)
}

/** Products expiring within `days` of the demo date, soonest first. */
export function expiringProducts(days = 7): (Product & { daysLeft: number })[] {
  return products
    .filter((p): p is Product & { expiry: string } => !!p.expiry)
    .map((p) => ({ ...p, daysLeft: daysFromDemo(p.expiry) }))
    .filter((p) => p.daysLeft >= 0 && p.daysLeft <= days)
    .sort((a, b) => a.daysLeft - b.daysLeft)
}

export function balanceOf(c: Customer, delta: Record<string, number>): number {
  return Math.max(0, c.balance + (delta[c.id] ?? 0))
}
