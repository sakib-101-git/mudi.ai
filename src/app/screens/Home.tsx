import { motion } from 'motion/react'
import { LangToggle } from '../../components/LangToggle'
import { LedgerList } from '../../components/LedgerList'
import { Stamp } from '../../components/Stamp'
import { shop } from '../../data/shop'
import { DEMO_DATE } from '../../lib/dates'
import { stagger, rise } from '../../lib/motion'
import { useT } from '../../i18n/useT'
import { useApp } from '../state'
import { Section } from '../components/Section'
import { AlertsStrip } from './home/AlertsStrip'
import { HomeHero } from './home/HomeHero'
import { MicSlip } from './home/MicSlip'
import { Shortcuts } from './home/Shortcuts'

export default function Home() {
  const { t, l, f, date, timeStacked } = useT()
  const { entries, lastAddedId } = useApp()
  // No simulated loading here: Home is the first screen people see, and nothing is fetched. The real
  // wait (the lazy route chunk) already shows ScreenSkeleton through the Suspense fallback in AppShell.

  return (
    <motion.div variants={stagger(0.06)} initial="hidden" animate="show" className="space-y-6 px-4 pt-4 pb-8">
      <motion.header variants={rise} className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-lal">
            {l(shop.name)} · {l(shop.area)}
          </p>
          <p className="text-sm text-ink-soft">{date(DEMO_DATE, 'weekday')}</p>
          <h1 className="mt-1 text-3xl leading-tight text-ink">{f(t.app.greeting, { name: t.app.ownerShort })}</h1>
        </div>
        <LangToggle className="shrink-0" />
      </motion.header>

      <HomeHero />
      <AlertsStrip />
      <MicSlip />

      <Section title={t.home.recent} id="recent">
        <LedgerList
          label={t.home.recent}
          rows={entries.slice(0, 7).map((e) => ({
            id: e.id,
            margin: timeStacked(e.time),
            title: e.party ? l(e.party) : e.item ? l(e.item) : t.entryType[e.type],
            subtitle: [e.party && e.item ? l(e.item) : null, t.source[e.source]].filter(Boolean).join(' · '),
            amount: e.amount,
            kind: e.type,
            href: e.customerId ? `/app/baki/${e.customerId}` : undefined,
            highlight: e.id === lastAddedId,
            extra: e.id === lastAddedId ? <Stamp variant="new" size="sm" thump /> : undefined,
          }))}
        />
      </Section>

      <Shortcuts />
    </motion.div>
  )
}
