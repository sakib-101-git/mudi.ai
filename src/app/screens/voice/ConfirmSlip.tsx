import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowCounterClockwise, ChatText, Check } from '@phosphor-icons/react'
import { BottomSheet } from '../../../components/BottomSheet'
import { Button } from '../../../components/Button'
import { Stamp } from '../../../components/Stamp'
import { customers, getCustomer } from '../../../data/customers'
import { shop } from '../../../data/shop'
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
  open: boolean
  script: VoiceScript
  saved: ConfirmedEntry | null
  onConfirm: (e: ConfirmedEntry) => void
  onRetry: () => void
  onClose: () => void
}

/**
 * The ledger slip, as a bottom sheet so it is always in view on a 360–390px phone.
 * Every field is editable before confirming; once saved, a stamp thumps and a (simulated) SMS line appears.
 */
export function ConfirmSlip({ open, script, saved, onConfirm, onRetry, onClose }: ConfirmSlipProps) {
  const { t } = useT()
  return (
    <BottomSheet open={open} onClose={saved ? () => {} : onClose} title={t.voice.confirmTitle} kicker={t.dialect[script.dialect]}>
      {/* keyed by script so switching phrases resets the fields */}
      <SlipFields key={script.id} script={script} saved={saved} onConfirm={onConfirm} onRetry={onRetry} />
    </BottomSheet>
  )
}

function SlipFields({ script, saved, onConfirm, onRetry }: Pick<ConfirmSlipProps, 'script' | 'saved' | 'onConfirm' | 'onRetry'>) {
  const { t, l, digits } = useT()
  const [customerId, setCustomerId] = useState(script.parsed.customerId ?? '')
  const [amount, setAmount] = useState(String(script.parsed.amount))
  const [type, setType] = useState(script.parsed.type)
  const [item, setItem] = useState(script.parsed.item ? l(script.parsed.item) : '')

  return (
    <div className="relative">
      <p className="mb-4 border-b border-dashed border-paper-line pb-3">
        <span className="block text-sm font-semibold text-ink-soft">{t.voice.understood}</span>
        <span lang="bn" className="block font-bn-display text-lg leading-snug text-ink-blue">
          {script.normalised}
        </span>
      </p>
      <div className="grid grid-cols-2 gap-3">
        <FieldShell label={t.voice.customer} className="col-span-2">
          {(id) => (
            <SelectInput id={id} value={customerId} disabled={!!saved} onChange={(e) => setCustomerId(e.target.value)}>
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
                disabled={!!saved}
                onChange={(e) => setAmount(fromBnDigits(e.target.value))}
                className="figures pl-7 text-xl text-ink-blue"
              />
            </div>
          )}
        </FieldShell>
        <FieldShell label={t.voice.item}>
          {(id) => <TextInput id={id} value={item} disabled={!!saved} placeholder={t.voice.itemPlaceholder} onChange={(e) => setItem(e.target.value)} />}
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

      <AnimatePresence mode="wait">
        {saved ? (
          <SmsLine key="sms" entry={saved} />
        ) : (
          <motion.div key="actions" exit={{ opacity: 0 }} className="mt-5 space-y-1">
            <Button
              block
              size="lg"
              disabled={!Number(amount)}
              onClick={() => onConfirm({ customerId: customerId || null, amount: Number(amount), type, item })}
              icon={<Check size={20} weight="bold" aria-hidden="true" />}
            >
              {t.voice.confirm}
            </Button>
            <Button block variant="ghost" onClick={onRetry} icon={<ArrowCounterClockwise size={18} weight="bold" aria-hidden="true" />}>
              {t.voice.retry}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {saved && (
        <div className="pointer-events-none absolute inset-x-0 top-16 grid place-items-center">
          <Stamp variant="saved" size="lg" thump className="bg-paper/85" />
        </div>
      )}
    </div>
  )
}

/** Mock confirmation that the customer was texted. Nothing is sent: there is no SMS gateway in this prototype. */
function SmsLine({ entry }: { entry: ConfirmedEntry }) {
  const { t, f, l, money } = useT()
  const c = entry.customerId ? getCustomer(entry.customerId) : undefined
  const ref = useRef<HTMLDivElement>(null)
  // On short phones the line lands below the sheet's fold: bring it into view once it fades in.
  useEffect(() => {
    const id = setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 500)
    return () => clearTimeout(id)
  }, [])
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45 }}
      className="mt-5 rounded-slip bg-kochu/10 p-3"
      role="status"
    >
      {c ? (
        <>
          <p className="flex items-start gap-2">
            <ChatText size={22} weight="duotone" className="mt-0.5 shrink-0 text-kochu" aria-hidden="true" />
            <span>
              <span className="block font-semibold text-kochu">{f(t.voice.smsSent, { name: l(c.name) })}</span>
              <span className="figures block text-xs text-ink-soft">{c.phone}</span>
            </span>
          </p>
          <p className="mt-1.5 border-l-2 border-kochu/40 pl-2.5 text-sm text-ink">
            {f(t.voice.smsBody, { type: t.entryType[entry.type], amount: money(entry.amount), shop: l(shop.name) })}
          </p>
        </>
      ) : (
        <p className="flex items-center gap-2 font-semibold text-kochu">
          <Check size={18} weight="bold" aria-hidden="true" /> {t.voice.noSms}
        </p>
      )}
      <p className="mt-1.5 text-xs text-ink-soft">{t.voice.smsSimulated}</p>
    </motion.div>
  )
}
