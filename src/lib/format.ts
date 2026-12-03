import type { ISODate, ISODateTime, Lang } from '../types'
import { DEMO_TIMEZONE, isoToDate } from './dates'

const locale = (lang: Lang) => (lang === 'bn' ? 'bn-BD' : 'en-IN')

const numberCache = new Map<string, Intl.NumberFormat>()
function nf(lang: Lang, opts: Intl.NumberFormatOptions = {}): Intl.NumberFormat {
  const key = lang + JSON.stringify(opts)
  let f = numberCache.get(key)
  if (!f) {
    f = new Intl.NumberFormat(locale(lang), opts)
    numberCache.set(key, f)
  }
  return f
}

/** Bangla digits + lakh grouping in bn (১২,৩৪,৫৬৭); en-IN grouping in en (12,34,567). */
export function formatNumber(n: number, lang: Lang, maxFractionDigits = 0): string {
  return nf(lang, { maximumFractionDigits: maxFractionDigits }).format(n)
}

/** ৳ always leads (Intl's bn currency style puts it after the number). */
export function formatMoney(n: number, lang: Lang, opts: { sign?: boolean } = {}): string {
  const abs = formatNumber(Math.abs(Math.round(n)), lang)
  const sign = n < 0 ? '−' : opts.sign && n > 0 ? '+' : ''
  return `${sign}৳${abs}`
}

/** Short money for chart labels: ৳১.২ লাখ / ৳1.2 lakh, ৳১২ হা. / ৳12k */
export function formatMoneyCompact(n: number, lang: Lang): string {
  const abs = Math.abs(n)
  if (abs >= 100_000) {
    return `৳${formatNumber(abs / 100_000, lang, 1)} ${lang === 'bn' ? 'লাখ' : 'lakh'}`
  }
  if (abs >= 1000) {
    return `৳${formatNumber(abs / 1000, lang, 1)}${lang === 'bn' ? ' হা.' : 'k'}`
  }
  return formatMoney(n, lang)
}

export function formatPercent(fraction: number, lang: Lang): string {
  return nf(lang, { style: 'percent', maximumFractionDigits: 0 }).format(fraction)
}

export function formatSigned(n: number, lang: Lang): string {
  const s = formatNumber(Math.abs(n), lang)
  return n > 0 ? `+${s}` : n < 0 ? `−${s}` : s
}

export function formatDate(iso: ISODate, lang: Lang, style: 'short' | 'long' | 'weekday' = 'short'): string {
  const opts: Intl.DateTimeFormatOptions =
    style === 'short'
      ? { day: 'numeric', month: 'short', timeZone: 'UTC' }
      : style === 'long'
        ? { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }
        : { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }
  return new Intl.DateTimeFormat(locale(lang), opts).format(isoToDate(iso))
}

/** Two-letter weekday initial for chart axes. */
export function formatWeekdayShort(iso: ISODate, lang: Lang): string {
  return new Intl.DateTimeFormat(locale(lang), { weekday: 'short', timeZone: 'UTC' }).format(isoToDate(iso))
}

/**
 * Time of day. Bangla uses the words shopkeepers actually say (সকাল, দুপুর, বিকাল, সন্ধ্যা, রাত)
 * instead of CLDR's "AM/PM".
 */
export function formatTime(dt: ISODateTime, lang: Lang): string {
  const d = new Date(dt)
  const parts = new Intl.DateTimeFormat('en-GB', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
    timeZone: DEMO_TIMEZONE,
  }).formatToParts(d)
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0)
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
  const h12 = h % 12 === 0 ? 12 : h % 12
  const mm = formatNumber(m, lang).padStart(2, lang === 'bn' ? '০' : '0')
  if (lang === 'en') return `${h12}:${mm} ${h < 12 ? 'am' : 'pm'}`
  const period = h < 5 ? 'রাত' : h < 12 ? 'সকাল' : h < 15 ? 'দুপুর' : h < 18 ? 'বিকাল' : h < 20 ? 'সন্ধ্যা' : 'রাত'
  return `${period} ${formatNumber(h12, lang)}:${mm}`
}

/** Two-line time for ledger margins: ["সন্ধ্যা", "৬:৩২"] / ["6:32", "pm"]. */
export function formatTimeStacked(dt: ISODateTime, lang: Lang): string {
  const [a, b] = formatTime(dt, lang).split(' ')
  return `${a}\n${b}`
}

/** Replace {name} placeholders. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? `{${k}}`))
}

const BN = '০১২৩৪৫৬৭৮৯'

/** "017XX-421" → "০১৭XX-৪২১" (for phone numbers and editable inputs in Bangla mode). */
export function toBnDigits(s: string): string {
  return s.replace(/[0-9]/g, (d) => BN[Number(d)])
}

/** Accepts Bangla or Latin digits, returns Latin digits only. */
export function fromBnDigits(s: string): string {
  return s.replace(/[০-৯]/g, (d) => String(BN.indexOf(d))).replace(/[^0-9]/g, '')
}

export function localDigits(s: string, lang: Lang): string {
  return lang === 'bn' ? toBnDigits(s) : s
}
