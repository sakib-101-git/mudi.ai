import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Dialect, LedgerEntry } from '../types'
import { recentEntries } from '../data/transactions'
import { shop } from '../data/shop'

/**
 * In-memory prototype state so simulated actions are visible across screens
 * (a voice entry appears on Home, a payment lowers a balance, a scanned memo fills stock).
 * Nothing is persisted or sent anywhere.
 */
interface Toast {
  id: number
  text: string
}

interface AppState {
  entries: LedgerEntry[]
  /** Change to each customer's balance made during this session. */
  balanceDelta: Record<string, number>
  todayExtra: { sale: number; baki: number; joma: number }
  stockAdded: boolean
  dialect: Dialect
  lastAddedId: string | null
  toast: Toast | null
}

interface AppActions {
  addEntry: (e: Omit<LedgerEntry, 'id' | 'time'>) => void
  recordPayment: (customerId: string, name: LedgerEntry['party'], amount: number) => void
  addStock: () => void
  setDialect: (d: Dialect) => void
  showToast: (text: string) => void
}

const Ctx = createContext<(AppState & AppActions) | null>(null)

const DEMO_NOW = '2026-12-05T18:40:00+06:00'
let seq = 100

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    entries: recentEntries,
    balanceDelta: {},
    todayExtra: { sale: 0, baki: 0, joma: 0 },
    stockAdded: false,
    dialect: shop.dialect,
    lastAddedId: null,
    toast: null,
  })

  const showToast = useCallback((text: string) => {
    setState((s) => ({ ...s, toast: { id: ++seq, text } }))
  }, [])

  const addEntry = useCallback((e: Omit<LedgerEntry, 'id' | 'time'>) => {
    const id = `n${++seq}`
    setState((s) => {
      const delta = e.customerId
        ? { ...s.balanceDelta, [e.customerId]: (s.balanceDelta[e.customerId] ?? 0) + (e.type === 'baki' ? e.amount : e.type === 'joma' ? -e.amount : 0) }
        : s.balanceDelta
      const extra = { ...s.todayExtra }
      if (e.type === 'sale' || e.type === 'baki' || e.type === 'joma') extra[e.type] += e.amount
      return { ...s, entries: [{ ...e, id, time: DEMO_NOW }, ...s.entries], balanceDelta: delta, todayExtra: extra, lastAddedId: id }
    })
  }, [])

  const recordPayment = useCallback(
    (customerId: string, name: LedgerEntry['party'], amount: number) =>
      addEntry({ type: 'joma', amount, party: name, customerId, source: 'manual' }),
    [addEntry],
  )

  const addStock = useCallback(() => setState((s) => ({ ...s, stockAdded: true })), [])
  const setDialect = useCallback((d: Dialect) => setState((s) => ({ ...s, dialect: d })), [])

  const value = useMemo(
    () => ({ ...state, addEntry, recordPayment, addStock, setDialect, showToast }),
    [state, addEntry, recordPayment, addStock, setDialect, showToast],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useApp outside AppStateProvider')
  return v
}
