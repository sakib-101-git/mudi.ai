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

/** `initial` is only passed by the build-time prerender (there is no localStorage in Node). */
export function LangProvider({ children, initial }: { children: ReactNode; initial?: Lang }) {
  const [lang, setLang] = useState<Lang>(() => initial ?? initialLang())

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  // Keep other same-origin documents in step (another tab, or the live phone iframe on the landing page).
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY && (e.newValue === 'bn' || e.newValue === 'en')) setLang(e.newValue)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const value = useMemo(() => ({ lang, setLang }), [lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}
