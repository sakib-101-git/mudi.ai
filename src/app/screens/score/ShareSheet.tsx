import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Bank, ShieldCheck } from '@phosphor-icons/react'
import { BottomSheet } from '../../../components/BottomSheet'
import { Button } from '../../../components/Button'
import { lender } from '../../../data/lender'
import { useT } from '../../../i18n/useT'
import { DEMO_DATE, addDays } from '../../../lib/dates'
import type { ConsentField } from '../../../types'
import { Segmented } from '../../components/Field'
import { useApp } from '../../state'

const FIELDS: ConsentField[] = ['score', 'sales', 'baki', 'stock', 'identity']
const DAYS = ['7', '30', '90'] as const

/** Consent sheet: choose fields + validity → a QR (fake demo URL) the lender scans. */
export function ShareSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, l, f, date, num } = useT()
  const { showToast } = useApp()
  const [fields, setFields] = useState<Set<ConsentField>>(new Set(['score', 'sales', 'baki']))
  const [days, setDays] = useState<(typeof DAYS)[number]>('30')
  const toggle = (k: ConsentField) =>
    setFields((s) => {
      const n = new Set(s)
      if (n.has(k)) n.delete(k)
      else n.add(k)
      return n
    })
  // Fictional, non-resolving demo URL (.example is a reserved TLD). Nothing is sent anywhere.
  const url = `https://mudi.example/share/A-1042?f=${FIELDS.filter((k) => fields.has(k)).join(',')}&d=${days}`

  return (
    <BottomSheet open={open} onClose={onClose} title={t.score.shareTitle} kicker={t.score.shareKicker}>
      <div className="space-y-5">
        <ul className="divide-y divide-paper-line rounded-card bg-paper-2/70 shadow-[inset_0_0_0_1px_var(--paper-line)]">
          {FIELDS.map((k) => {
            const on = fields.has(k)
            const locked = k === 'score'
            return (
              <li key={k}>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  disabled={locked}
                  onClick={() => toggle(k)}
                  className="flex min-h-14 w-full items-center gap-3 px-4 text-left disabled:cursor-default"
                >
                  <span className="min-w-0 flex-1 font-semibold text-ink">
                    {t.score.fields[k]}
                    {locked && <span className="ml-2 text-xs font-normal text-ink-soft">({t.score.required})</span>}
                  </span>
                  <span aria-hidden="true" className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${on ? 'bg-kochu' : 'bg-paper-line'} ${locked ? 'opacity-70' : ''}`}>
                    <span className={`absolute top-1 size-5 rounded-full bg-paper shadow transition-[left] ${on ? 'left-6' : 'left-1'}`} />
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <div>
          <p className="mb-2 text-sm font-semibold text-ink-soft">{t.score.validity}</p>
          <Segmented label={t.score.validity} value={days} onChange={setDays} options={DAYS.map((d) => ({ value: d, label: f(t.score.validDays, { n: Number(d) }) }))} />
        </div>

        <div className="flex items-center gap-4 rounded-card bg-paper-2/70 p-4 shadow-[inset_0_0_0_1px_var(--paper-line)]">
          <div className="shrink-0 rounded-slip bg-paper p-2.5 text-ink shadow-slip">
            <QRCodeSVG value={url} size={116} bgColor="transparent" fgColor="currentColor" level="M" title={t.score.qrLabel} />
          </div>
          <div className="min-w-0 space-y-1.5">
            <p className="text-xs text-ink-soft">{t.score.lenderLabel}</p>
            <p className="flex items-center gap-1.5 font-semibold text-ink">
              <Bank size={18} weight="duotone" className="shrink-0 text-teal-ink" aria-hidden="true" />
              {l(lender.name)}
            </p>
            <p className="text-xs text-ink-soft">{t.score.qrHint}</p>
            <p className="figures text-xs text-ink-soft">{date(addDays(DEMO_DATE, Number(days)))} · {num(fields.size)}/{num(FIELDS.length)}</p>
          </div>
        </div>

        <p className="flex gap-2 text-sm text-kochu">
          <ShieldCheck size={20} weight="duotone" className="shrink-0" aria-hidden="true" />
          {t.score.privacy}
        </p>

        <Button
          block
          size="lg"
          onClick={() => {
            onClose()
            showToast(f(t.score.shareDone, { date: date(addDays(DEMO_DATE, Number(days))) }))
          }}
        >
          {t.score.activate}
        </Button>
      </div>
    </BottomSheet>
  )
}
