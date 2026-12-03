import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowCounterClockwise, Check } from '@phosphor-icons/react'
import { Button } from '../../../components/Button'
import { Card } from '../../../components/Card'
import { Stamp } from '../../../components/Stamp'
import { customers } from '../../../data/customers'
import { useT } from '../../../i18n/useT'
import { fromBnDigits } from '../../../lib/format'
import type { VoiceScript } from '../../../types'
import { FieldShell, Segmented, SelectInput, TextInput } from '../../components/Field'

export interface ConfirmedEntry {
  customerId: string | null
  amount: number
  type: 'baki' | 'joma' | 'sale'
  item: string
}

interface ConfirmSlipProps {
  script: VoiceScript
  saved: boolean
  onConfirm: (e: ConfirmedEntry) => void
  onRetry: () => void
}

/** The ledger slip that tears out with the parsed entry. Every field is editable before confirming. */
export function ConfirmSlip({ script, saved, onConfirm, onRetry }: ConfirmSlipProps) {
  const { t, l, digits } = useT()
  const ref = useRef<HTMLDivElement>(null)
  const [customerId, setCustomerId] = useState(script.parsed.customerId ?? '')
  const [amount, setAmount] = useState(String(script.parsed.amount))
  const [type, setType] = useState(script.parsed.type)
  const [item, setItem] = useState(script.parsed.item ? l(script.parsed.item) : '')

  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [])

  return (
    <motion.div
      ref={ref}
      initial={{ y: 80, opacity: 0, rotate: -1.5 }}
      animate={{ y: 0, opacity: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      className="relative"
    >
      <Card torn className="space-y-4 px-4 pt-6 pb-4">
        <h2 className="text-2xl text-lal-deep">{t.voice.confirmTitle}</h2>
        <div className="grid grid-cols-2 gap-3">
          <FieldShell label={t.voice.customer} className="col-span-2">
            {(id) => (
              <SelectInput id={id} value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
                <option value="">{t.voice.walkIn}</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {l(c.name)}
                  </option>
                ))}
              </SelectInput>
            )}
          </FieldShell>
          <FieldShell label={t.voice.amount}>
            {(id) => (
              <div className="relative">
                <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-soft">৳</span>
                <TextInput
                  id={id}
                  inputMode="numeric"
                  value={digits(amount)}
                  onChange={(e) => setAmount(fromBnDigits(e.target.value))}
                  className="figures pl-7 text-xl text-ink-blue"
                />
              </div>
            )}
          </FieldShell>
          <FieldShell label={t.voice.item}>
            {(id) => <TextInput id={id} value={item} placeholder={t.voice.itemPlaceholder} onChange={(e) => setItem(e.target.value)} />}
          </FieldShell>
          <div className="col-span-2">
            <p className="mb-1 text-sm font-semibold text-ink-soft">{t.voice.type}</p>
            <Segmented
              label={t.voice.type}
              value={type}
              onChange={setType}
              options={(['baki', 'joma', 'sale'] as const).map((v) => ({ value: v, label: t.entryType[v] }))}
            />
          </div>
        </div>
        <div className="flex gap-2 pt-1">
          <Button variant="ghost" onClick={onRetry} icon={<ArrowCounterClockwise size={18} weight="bold" aria-hidden="true" />}>
            {t.voice.retry}
          </Button>
          <Button
            block
            disabled={saved || !Number(amount)}
            onClick={() => onConfirm({ customerId: customerId || null, amount: Number(amount), type, item })}
            icon={<Check size={20} weight="bold" aria-hidden="true" />}
            className="flex-1"
          >
            {t.voice.confirm}
          </Button>
        </div>
      </Card>
      {saved && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <Stamp variant="saved" size="lg" thump className="bg-paper/85" />
        </div>
      )}
    </motion.div>
  )
}
