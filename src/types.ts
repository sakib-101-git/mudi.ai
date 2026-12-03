/** Shared types for Mudi.ai mock data. All data is fictional and static (Phase 1 rules). */

export type Lang = 'bn' | 'en'

/** A string available in both UI languages. */
export interface L10n {
  bn: string
  en: string
}

export type Dialect = 'standard' | 'dhakaiya' | 'chatgaiya'

/** ISO date `YYYY-MM-DD` (treated as a calendar date, no timezone). */
export type ISODate = string
/** ISO date-time with offset, e.g. `2026-12-05T18:10:00+06:00`. */
export type ISODateTime = string

export interface Shop {
  name: L10n
  owner: L10n
  area: L10n
  city: L10n
  /** Clearly fake demo number. */
  bkash: string
  since: number
  dialect: Dialect
}

/* ---------- Ledger ---------- */

export type EntryType = 'sale' | 'baki' | 'joma' | 'purchase'
export type EntrySource = 'voice' | 'scan' | 'manual'

export interface LedgerEntry {
  id: string
  time: ISODateTime
  type: EntryType
  amount: number
  party?: L10n
  item?: L10n
  source: EntrySource
  customerId?: string
}

export interface DailySummary {
  date: ISODate
  cashSales: number
  bakiGiven: number
  jomaReceived: number
  grossProfit: number
  /** false when the shopkeeper did not record cash sales that day */
  cashRecorded: boolean
}

/* ---------- Customers (baki) ---------- */

export type AgeingBucket = '0-30' | '31-60' | '60+'
export type RiskLevel = 'low' | 'medium' | 'high'

export interface CustomerEntry {
  date: ISODate
  type: 'baki' | 'joma'
  amount: number
  note: L10n
}

export interface Customer {
  id: string
  name: L10n
  phone: string
  area: L10n
  balance: number
  lastPayment: ISODate
  oldestDueDays: number
  ageing: AgeingBucket
  risk: RiskLevel
  riskReason: L10n
  history: CustomerEntry[]
}

/* ---------- Stock ---------- */

export type ProductCategory = 'grain' | 'oil' | 'grocery' | 'dairy' | 'bakery' | 'snack' | 'spice' | 'household' | 'produce'

export interface Product {
  id: string
  name: L10n
  category: ProductCategory
  unit: L10n
  stock: number
  reorderLevel: number
  buyPrice: number
  sellPrice: number
  expiry?: ISODate
  soldLast30: number
  supplier: L10n
}

export type StockAction = 'reorder' | 'discount' | 'return' | 'bundle'

/* ---------- Forecast ---------- */

export interface ForecastItem {
  productId: string
  suggestedQty: number
  upliftPct: number
  reason: L10n
}

export interface ForecastEvent {
  id: string
  kind: 'festival' | 'salary' | 'season'
  festivalId?: string
  title: L10n
  note: L10n
  items: ForecastItem[]
  /** Relative daily sales index for the spike sparkline (1 = normal). */
  curve: number[]
  helperHint?: L10n
}

export interface Festival {
  id: string
  name: L10n
  date: ISODate
  /** Moon-sighting dependent; shown with "approx." */
  approximate: boolean
}

/* ---------- Bhorsha Score ---------- */

export type ScoreBand = 'building' | 'fair' | 'good' | 'strong'

export interface ScoreFactor {
  id: string
  label: L10n
  detail: L10n
  points: number
}

export interface ScoreTip {
  id: string
  text: L10n
  gain: L10n
}

export interface BhorshaScore {
  value: number
  max: number
  band: ScoreBand
  updated: ISODate
  dataDays: number
  factors: ScoreFactor[]
  tips: ScoreTip[]
  /** Monthly history, oldest first. */
  history: { month: L10n; value: number }[]
}

/* ---------- Lender ---------- */

export type ConsentField = 'sales' | 'baki' | 'stock' | 'score' | 'identity'
export type ApplicantStatus = 'new' | 'reviewing' | 'approved' | 'more-info'

export interface Applicant {
  id: string
  shop: L10n
  owner: L10n
  area: L10n
  score: number
  band: ScoreBand
  sharedOn: ISODate
  validUntil: ISODate
  status: ApplicantStatus
  requested: number
  consented: ConsentField[]
  monthlySales: number
  bakiRecoveryPct: number
  dataMonths: number
  factors: ScoreFactor[]
}

/* ---------- Scripted simulations ---------- */

export interface VoiceScript {
  id: string
  dialect: Dialect
  /** What the shopkeeper said, in dialect (Bangla script). */
  heard: string
  /** Normalised Standard Bangla. */
  normalised: string
  /** English gloss for judges. */
  gloss: string
  parsed: {
    customer: L10n
    customerId?: string
    amount: number
    type: 'baki' | 'joma' | 'sale'
    item?: L10n
  }
}

export type MemoField = 'item' | 'qty' | 'price' | 'expiry'

export interface MemoRow {
  id: string
  productId: string
  item: L10n
  qty: number
  unit: L10n
  buyPrice: number
  expiry?: ISODate
  lowConfidence: MemoField[]
}
