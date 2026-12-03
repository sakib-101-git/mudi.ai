import { useEffect, useState } from 'react'

const seen = new Set<string>()

/**
 * Simulated loading: the first visit to a screen shows its skeleton briefly, later visits are instant.
 * (There is no network — this only demonstrates the loading state.)
 */
export function useFirstVisit(key: string, ms = 450) {
  const [loading, setLoading] = useState(() => !seen.has(key))
  useEffect(() => {
    if (!loading) return
    const t = setTimeout(() => {
      seen.add(key)
      setLoading(false)
    }, ms)
    return () => clearTimeout(t)
  }, [key, ms, loading])
  return loading
}
