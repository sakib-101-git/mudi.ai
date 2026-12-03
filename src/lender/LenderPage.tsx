import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle, MagnifyingGlass } from '@phosphor-icons/react'
import { SvgDefs } from '../components/SvgDefs'
import { applicants as seed } from '../data/lender'
import { useT } from '../i18n/useT'
import { DEMO_DATE } from '../lib/dates'
import { rise, stagger } from '../lib/motion'
import { useMediaQuery } from '../lib/useMediaQuery'
import type { Applicant, ApplicantStatus, ScoreBand } from '../types'
import { ApplicantDetail } from './ApplicantDetail'
import { ApplicantTable, type Sort } from './ApplicantTable'
import { LenderHeader } from './LenderHeader'
import { LenderSummary } from './LenderSummary'

const value = (a: Applicant, k: Sort['key']) =>
  k === 'shared' ? a.sharedOn : k === 'sales' ? a.monthlySales : k === 'recovery' ? a.bakiRecoveryPct : a[k]

/** /lender: the night ledger. Applicants who shared their Bhorsha Score, with reasons and consent. */
export default function LenderPage() {
  const { t, l, f, date } = useT()
  // Side-by-side detail only when the table has room for all its columns.
  const desktop = useMediaQuery('(min-width: 1400px)')
  const [params, setParams] = useSearchParams()
  const [statuses, setStatuses] = useState<Record<string, ApplicantStatus>>({})
  const [band, setBand] = useState<ScoreBand | null>(null)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<Sort>({ key: 'shared', dir: 'desc' })
  const [toast, setToast] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  const all = useMemo(() => seed.map((a) => ({ ...a, status: statuses[a.id] ?? a.status })), [statuses])
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return all
      .filter((a) => !band || a.band === band)
      .filter((a) => !q || [a.shop.bn, a.shop.en, a.area.bn, a.area.en, a.owner.bn, a.owner.en].some((s) => s.toLowerCase().includes(q)))
      .sort((x, y) => {
        const a = value(x, sort.key)
        const b = value(y, sort.key)
        return (a < b ? -1 : a > b ? 1 : 0) * (sort.dir === 'asc' ? 1 : -1)
      })
  }, [all, band, query, sort])

  const picked = params.get('a')
  const selectedId = picked ?? (desktop ? (rows[0]?.id ?? null) : null)
  const selected = all.find((a) => a.id === selectedId) ?? null
  const select = (id: string | null) => setParams(id ? { a: id } : {}, { replace: true })

  useEffect(() => {
    document.title = `${t.lender.pageTitle} · Mudi.ai`
  }, [t])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(timer)
  }, [toast])
  // Phone/tablet: the detail is a full-screen dialog. Focus it, close on Escape.
  const dialogOpen = !desktop && !!selected
  useEffect(() => {
    if (!dialogOpen) return
    dialogRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && select(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const setStatus = (a: Applicant, s: ApplicantStatus) => {
    setStatuses((m) => ({ ...m, [a.id]: s }))
    setToast(f(s === 'approved' ? t.lender.detail.approvedToast : t.lender.detail.moreInfoToast, { shop: l(a.shop) }))
  }

  return (
    <div className="night night-grain min-h-dvh">
      <SvgDefs />
      <a
        href="#lender-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-night-text focus:px-4 focus:py-2 focus:text-night"
      >
        {t.app.skipToContent}
      </a>
      <LenderHeader />
      <motion.main id="lender-main" tabIndex={-1} variants={stagger(0.07)} initial="hidden" animate="show" className="mx-auto max-w-[1440px] space-y-8 px-4 py-6 md:px-8 md:py-8">
        <motion.div variants={rise} className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-head text-4xl text-night-text md:text-5xl">{t.lender.pageTitle}</h1>
          <p className="text-sm text-night-soft">
            {date(DEMO_DATE, 'long')} · {t.lender.sample}
          </p>
        </motion.div>

        <LenderSummary applicants={all} band={band} onBand={setBand} />

        <motion.div variants={rise} className="grid items-start gap-8 min-[1400px]:grid-cols-[minmax(0,1fr)_400px]">
          <section aria-label={t.lender.pageTitle} className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <label className="relative block w-full sm:w-80">
                <span className="sr-only">{t.lender.search}</span>
                <MagnifyingGlass size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-night-soft" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.lender.search}
                  className="min-h-12 w-full rounded-full bg-night-2 pr-4 pl-10 text-night-text shadow-[inset_0_0_0_1px_var(--night-line)] placeholder:text-night-soft"
                />
              </label>
              <p className="text-sm text-night-soft" aria-live="polite">
                {f(t.lender.count, { n: rows.length })}
                {band && (
                  <button type="button" onClick={() => setBand(null)} className="ml-2 min-h-10 rounded-full px-2 font-semibold text-teal-night underline">
                    {t.lender.filterAll}
                  </button>
                )}
              </p>
            </div>
            {rows.length ? (
              <div className="overflow-x-auto">
                <ApplicantTable rows={rows} selected={selectedId} onSelect={select} sort={sort} onSort={setSort} />
              </div>
            ) : (
              <p className="rounded-card bg-night-2 p-8 text-center text-night-soft">{t.lender.noResults}</p>
            )}
          </section>

          {desktop && (
            <aside aria-label={t.lender.detail.label} className="no-scrollbar sticky top-6 max-h-[calc(100dvh-3rem)] overflow-y-auto rounded-sheet bg-night-2/60 p-6 shadow-[inset_0_0_0_1px_var(--night-line)]">
              {selected ? (
                <ApplicantDetail a={selected} onStatus={(s) => setStatus(selected, s)} />
              ) : (
                <p className="py-16 text-center text-night-soft">{t.lender.detail.empty}</p>
              )}
            </aside>
          )}
        </motion.div>
      </motion.main>

      {dialogOpen && selected && (
        <>
          <div aria-hidden="true" onClick={() => select(null)} className="fixed inset-0 z-40 hidden bg-black/50 md:block" />
          <div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={t.lender.detail.label}
            className="night fixed inset-y-0 right-0 z-50 w-full overflow-y-auto p-4 pb-10 outline-none md:w-[460px] md:p-6 md:shadow-lift"
          >
            <ApplicantDetail a={selected} onClose={() => select(null)} onStatus={(s) => setStatus(selected, s)} />
          </div>
        </>
      )}

      <AnimatePresence>
        {toast && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-night-text px-5 py-3 font-semibold text-night shadow-lift"
          >
            <CheckCircle size={20} weight="fill" className="text-kochu" aria-hidden="true" />
            {toast}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
