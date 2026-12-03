import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowCounterClockwise, Info, Package, Warning } from '@phosphor-icons/react'
import { Button } from '../../components/Button'
import { Stamp } from '../../components/Stamp'
import { memo } from '../../data/memoScan'
import { useT } from '../../i18n/useT'
import { useApp } from '../state'
import { ScreenHeader } from '../components/ScreenHeader'
import { ExtractedTable } from './scan/ExtractedTable'
import { MemoPaper } from './scan/MemoPaper'

type Phase = 'aim' | 'scanning' | 'review' | 'saved'

/** Scripted memo scan: viewfinder → scan line → extracted rows → confirm into stock. */
export default function Scan() {
  const { t, f, digits } = useT()
  const navigate = useNavigate()
  const app = useApp()
  const [phase, setPhase] = useState<Phase>('aim')

  useEffect(() => {
    if (phase !== 'scanning') return
    const timer = setTimeout(() => setPhase('review'), 2400)
    return () => clearTimeout(timer)
  }, [phase])

  const confirm = () => {
    setPhase('saved')
    app.addStock()
    app.addEntry({
      type: 'purchase',
      amount: memo.rows.reduce((s, r) => s + r.qty * r.buyPrice, 0),
      party: memo.supplier,
      item: { bn: `মেমো স্ক্যান: ${memo.rows.length}টি পণ্য`, en: `Memo scan: ${memo.rows.length} items` },
      source: 'scan',
    })
    setTimeout(() => {
      app.showToast(f(t.scan.added, { n: memo.rows.length }))
      navigate('/app/stock')
    }, 1200)
  }

  const reviewing = phase === 'review' || phase === 'saved'

  return (
    <div className="pb-8">
      <ScreenHeader title={t.scan.title} back backTo="/app/home" kicker={f(t.scan.memoNo, { no: digits(memo.memoNo) })} />

      <div className={`relative mx-4 mt-4 overflow-hidden rounded-sheet bg-ink transition-[height] duration-500 ${reviewing ? 'h-44' : 'h-[33rem]'}`}>
        {/* camera noise + vignette */}
        <div className="night-grain absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_40%,color-mix(in_srgb,var(--ink-soft)_45%,transparent),transparent)]" aria-hidden="true" />
        <motion.div
          animate={{ scale: reviewing ? 0.4 : 1, y: reviewing ? -16 : 0 }}
          transition={{ type: 'spring', stiffness: 160, damping: 22 }}
          className="absolute inset-x-9 top-9 origin-top -rotate-2"
        >
          <MemoPaper />
        </motion.div>

        {!reviewing && (
          <>
            {/* corner brackets */}
            {['top-5 left-5 border-t-4 border-l-4 rounded-tl-xl', 'top-5 right-5 border-t-4 border-r-4 rounded-tr-xl', 'bottom-28 left-5 border-b-4 border-l-4 rounded-bl-xl', 'bottom-28 right-5 border-b-4 border-r-4 rounded-br-xl'].map((c) => (
              <span key={c} aria-hidden="true" className={`absolute size-9 border-haldi ${c}`} />
            ))}
            {phase === 'scanning' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-6 top-6 h-1 rounded-full bg-haldi shadow-[0_0_24px_6px_color-mix(in_srgb,var(--haldi)_70%,transparent)]"
                style={{ animation: 'scanline 1.2s ease-in-out infinite alternate', ['--scan-distance' as string]: '23rem' }}
              />
            )}
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 bg-linear-to-t from-ink to-transparent pt-6 pb-4">
              <p className="text-sm font-semibold text-paper" aria-live="polite">
                {phase === 'scanning' ? t.scan.scanning : t.scan.hint}
              </p>
              <button
                type="button"
                onClick={() => setPhase('scanning')}
                disabled={phase === 'scanning'}
                aria-label={t.scan.capture}
                className="grid size-[72px] place-items-center rounded-full border-4 border-paper/90 disabled:opacity-60"
              >
                <span className="size-14 rounded-full bg-paper" />
              </button>
            </div>
          </>
        )}
      </div>

      <AnimatePresence>
        {reviewing && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative space-y-4 px-4 pt-5">
            <div>
              <h2 className="text-2xl text-ink">{f(t.scan.found, { n: memo.rows.length })}</h2>
              <p className="mt-1 flex items-start gap-1.5 text-sm font-semibold text-haldi-ink">
                <Warning size={18} weight="fill" className="mt-0.5 shrink-0" aria-hidden="true" />
                {t.scan.checkHighlighted}
              </p>
            </div>
            <ExtractedTable />
            <div className="flex gap-2">
              <Button variant="ghost" className="shrink-0 whitespace-nowrap px-3" onClick={() => setPhase('aim')} icon={<ArrowCounterClockwise size={18} weight="bold" aria-hidden="true" />}>
                {t.scan.rescan}
              </Button>
              <Button block className="min-w-0 flex-1 whitespace-nowrap" disabled={phase === 'saved'} onClick={confirm} icon={<Package size={20} weight="duotone" aria-hidden="true" />}>
                {t.scan.addToStock}
              </Button>
            </div>
            {phase === 'saved' && (
              <div className="pointer-events-none absolute inset-0 grid place-items-center">
                <Stamp variant="stock" size="lg" thump className="bg-paper/85" />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <p className="mx-4 mt-5 flex gap-2 rounded-slip bg-teal/10 p-3 text-xs text-teal-ink">
        <Info size={16} className="shrink-0" aria-hidden="true" />
        {t.scan.simNote}
      </p>
    </div>
  )
}
