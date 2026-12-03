import { useState } from 'react'
import { ArrowRight, Microphone, ShareNetwork } from '@phosphor-icons/react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Chip } from '../components/Chip'
import { RiskBadge } from '../components/RiskBadge'
import { Stamp } from '../components/Stamp'
import { useT } from '../i18n/useT'
import { KitBlock } from './KitBlock'

/** Buttons, cards, stamps, chips, risk badges. */
export function KitControls() {
  const { t, num } = useT()
  const [bucket, setBucket] = useState<'all' | '0-30' | '31-60' | '60+'>('all')
  const [thumpKey, setThumpKey] = useState(0)
  return (
    <>
      <KitBlock title="Button">
        <div className="flex flex-wrap items-center gap-3">
          <Button icon={<Microphone size={20} weight="fill" aria-hidden="true" />}>{t.nav.mic}</Button>
          <Button variant="secondary" icon={<ShareNetwork size={20} weight="duotone" aria-hidden="true" />}>
            {t.common.edit}
          </Button>
          <Button variant="ghost" iconEnd={<ArrowRight size={18} aria-hidden="true" />}>
            {t.common.seeAll}
          </Button>
          <Button variant="quiet">{t.common.cancel}</Button>
          <Button size="lg">{t.common.confirm}</Button>
          <Button disabled>{t.common.save}</Button>
        </div>
      </KitBlock>

      <KitBlock title="Card · Stamp">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="flex min-h-40 flex-col justify-between">
            <p className="font-head text-2xl">{t.entryType.joma}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Stamp variant="paid" />
              <Stamp variant="risk" />
              <Stamp variant="expiring" />
              <Stamp variant="new" />
            </div>
          </Card>
          <Card torn className="flex min-h-40 flex-col items-center justify-center gap-3">
            <Stamp key={thumpKey} variant="saved" size="lg" thump />
            <Button variant="ghost" onClick={() => setThumpKey((k) => k + 1)}>
              thump ↻
            </Button>
          </Card>
        </div>
      </KitBlock>

      <KitBlock title="Chip · RiskBadge">
        <div className="flex flex-wrap gap-2">
          {(['all', '0-30', '31-60', '60+'] as const).map((b, i) => (
            <Chip
              key={b}
              selected={bucket === b}
              tone={b === '60+' ? 'lal' : 'ink'}
              count={num([14, 8, 3, 3][i])}
              onClick={() => setBucket(b)}
            >
              {t.ageing[b]}
            </Chip>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <RiskBadge level="low" />
          <RiskBadge level="medium" />
          <RiskBadge level="high" />
        </div>
      </KitBlock>
    </>
  )
}
