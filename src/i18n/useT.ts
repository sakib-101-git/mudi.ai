import { useContext, useMemo } from 'react'
import type { ISODate, ISODateTime, L10n, Lang } from '../types'
import {
  fill,
  formatDate,
  formatMoney,
  formatMoneyCompact,
  formatNumber,
  formatPercent,
  formatTime,
  formatTimeStacked,
  localDigits,
} from '../lib/format'
import { bn, type Dict } from './bn'
import { en } from './en'
import { LangContext } from './context'

const dicts: Record<Lang, Dict> = { bn, en }

/**
 * `const { t, l, money } = useT()`
 * - `t`: typed dictionary for the active language
 * - `l(x)`: pick the active language from an L10n data field
 * - `f(template, values)`: fill {placeholders}, numbers are localised
 */
export function useT() {
  const { lang, setLang } = useContext(LangContext)
  return useMemo(() => {
    const num = (n: number, digits = 0) => formatNumber(n, lang, digits)
    return {
      t: dicts[lang],
      lang,
      setLang,
      toggle: () => setLang(lang === 'bn' ? 'en' : 'bn'),
      l: (x: L10n) => x[lang],
      num,
      money: (n: number, opts?: { sign?: boolean }) => formatMoney(n, lang, opts),
      moneyCompact: (n: number) => formatMoneyCompact(n, lang),
      pct: (fraction: number) => formatPercent(fraction, lang),
      date: (iso: ISODate, style?: 'short' | 'long' | 'weekday') => formatDate(iso, lang, style),
      time: (dt: ISODateTime) => formatTime(dt, lang),
      timeStacked: (dt: ISODateTime) => formatTimeStacked(dt, lang),
      digits: (s: string) => localDigits(s, lang),
      f: (template: string, values: Record<string, string | number>) =>
        fill(
          template,
          Object.fromEntries(Object.entries(values).map(([k, v]) => [k, typeof v === 'number' ? num(v) : v])),
        ),
    }
  }, [lang, setLang])
}

export type TFn = ReturnType<typeof useT>
