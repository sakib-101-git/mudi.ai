import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { SvgDefs } from '../components/SvgDefs'
import { applicants } from '../data/lender'
import { useT } from '../i18n/useT'
import { DEMO_DATE } from '../lib/dates'
import { rise, stagger } from '../lib/motion'
import type { ScoreBand } from '../types'
import { LenderHeader } from './LenderHeader'
import { LenderSummary } from './LenderSummary'

/** /lender: the night ledger. Applicants who shared their Bhorsha Score. */
export default function LenderPage() {
  const { t, date } = useT()
  const [band, setBand] = useState<ScoreBand | null>(null)

  useEffect(() => {
    document.title = `${t.lender.pageTitle} · Mudi.ai`
  }, [t])

  return (
    <div className="night night-grain min-h-dvh">
      <SvgDefs />
      <LenderHeader />
      <motion.main variants={stagger(0.07)} initial="hidden" animate="show" className="mx-auto max-w-[1440px] space-y-8 px-4 py-6 md:px-8 md:py-8">
        <motion.div variants={rise} className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-head text-4xl text-night-text md:text-5xl">{t.lender.pageTitle}</h1>
          <p className="text-sm text-night-soft">
            {date(DEMO_DATE, 'long')} · {t.lender.sample}
          </p>
        </motion.div>
        <LenderSummary applicants={applicants} band={band} onBand={setBand} />
      </motion.main>
    </div>
  )
}
