import { useState } from 'react'
import { BottomNav } from '../components/BottomNav'
import { BottomSheet } from '../components/BottomSheet'
import { Button } from '../components/Button'
import { LedgerList, type LedgerRow } from '../components/LedgerList'
import { MicButton, type MicState } from '../components/MicButton'
import { Stamp } from '../components/Stamp'
import { Waveform } from '../components/Waveform'
import { recentEntries } from '../data/transactions'
import { useT } from '../i18n/useT'
import { KitBlock } from './KitBlock'

/** LedgerList, MicButton, Waveform, BottomNav, BottomSheet. */
export function KitLedger() {
  const { t, l, timeStacked } = useT()
  const [mic, setMic] = useState<MicState>('idle')
  const [sheet, setSheet] = useState(false)
  const rows: LedgerRow[] = recentEntries.slice(0, 5).map((e) => ({
    id: e.id,
    margin: timeStacked(e.time),
    title: e.party ? l(e.party) : e.item ? l(e.item) : '',
    subtitle: e.party && e.item ? l(e.item) : t.source[e.source],
    amount: e.amount,
    kind: e.type,
    extra: e.type === 'joma' ? <Stamp variant="paid" size="sm" /> : undefined,
  }))

  return (
    <>
      <KitBlock title="LedgerList">
        <LedgerList rows={rows} label={t.common.today} className="max-w-md" />
      </KitBlock>

      <KitBlock title="MicButton · Waveform">
        <div className="flex flex-wrap items-center gap-8">
          <MicButton
            size="xl"
            state={mic}
            onClick={() => setMic((m) => (m === 'idle' ? 'listening' : m === 'listening' ? 'processing' : 'idle'))}
          />
          <p className="font-semibold text-ink-soft">{t.mic[mic]}</p>
          <span className="text-sindoor">
            <Waveform active={mic === 'listening'} bars={16} height="h-10" />
          </span>
        </div>
      </KitBlock>

      <KitBlock title="BottomNav · BottomSheet">
        <div className="max-w-[390px] overflow-hidden rounded-card pt-10 shadow-[inset_0_0_0_1px_var(--paper-line)]">
          <BottomNav />
        </div>
        <Button variant="secondary" onClick={() => setSheet(true)}>
          BottomSheet
        </Button>
        <BottomSheet open={sheet} onClose={() => setSheet(false)} title={t.stamp.saved} kicker={t.brand.name}>
          <p className="text-ink-soft">{t.brand.tagline}</p>
          <Button block className="mt-6" onClick={() => setSheet(false)}>
            {t.common.close}
          </Button>
        </BottomSheet>
      </KitBlock>
    </>
  )
}
