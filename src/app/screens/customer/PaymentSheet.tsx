import { useState } from 'react'
import { Check } from '@phosphor-icons/react'
import { BottomSheet } from '../../../components/BottomSheet'
import { Button } from '../../../components/Button'
import { Chip } from '../../../components/Chip'
import { useT } from '../../../i18n/useT'
import { fromBnDigits } from '../../../lib/format'
import { FieldShell, TextInput } from '../../components/Field'

interface PaymentSheetProps {
  open: boolean
  onClose: () => void
  balance: number
  name: string
  onSave: (amount: number) => void
}

/** Record a joma: quick amounts (full / ৫০০ / ১,০০০) or type one. */
export function PaymentSheet({ open, onClose, balance, name, onSave }: PaymentSheetProps) {
  const { t, money, digits } = useT()
  const [amount, setAmount] = useState(String(balance))
  const quick = [balance, 500, 1000].filter((v, i, a) => v > 0 && v <= balance && a.indexOf(v) === i)
  return (
    <BottomSheet open={open} onClose={onClose} title={t.customer.paymentTitle} kicker={name}>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {quick.map((v) => (
            <Chip key={v} selected={Number(amount) === v} tone="kochu" onClick={() => setAmount(String(v))}>
              {v === balance ? `${t.customer.fullAmount} · ${money(v)}` : money(v)}
            </Chip>
          ))}
        </div>
        <FieldShell label={t.voice.amount}>
          {(id) => (
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-soft">৳</span>
              <TextInput id={id} inputMode="numeric" value={digits(amount)} onChange={(e) => setAmount(fromBnDigits(e.target.value))} className="figures pl-7 text-2xl text-kochu" />
            </div>
          )}
        </FieldShell>
        <Button
          block
          size="lg"
          disabled={!Number(amount) || Number(amount) > balance}
          onClick={() => onSave(Number(amount))}
          icon={<Check size={20} weight="bold" aria-hidden="true" />}
        >
          {t.customer.recordPayment}
        </Button>
      </div>
    </BottomSheet>
  )
}
