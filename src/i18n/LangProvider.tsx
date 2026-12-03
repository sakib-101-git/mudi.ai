import { useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang } from '../types'
import { LangContext } from './context'

const KEY = 'mudi.lang'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'bn' || saved === 'en') return saved
  } catch {
    /* storage unavailable: fall back to Bangla */
  }
  return 'bn'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  const value = useMemo(() => ({ lang, setLang }), [lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}
