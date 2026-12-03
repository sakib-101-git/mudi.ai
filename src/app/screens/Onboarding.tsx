import { useState } from 'react'
import { useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, CheckCircle } from '@phosphor-icons/react'
import { Button } from '../../components/Button'
import { shop } from '../../data/shop'
import { useT } from '../../i18n/useT'
import { FieldShell, TextInput } from '../components/Field'
import { OfflineIllustration } from './onboarding/OfflineIllustration'
import { StepDialect } from './onboarding/StepDialect'

const ONBOARDED_KEY = 'mudi.onboarded'
const TOTAL = 3

function markDone() {
  try {
    sessionStorage.setItem(ONBOARDED_KEY, '1')
  } catch {
    /* ignore */
  }
}

export default function Onboarding() {
  const { t, l, f, digits } = useT()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({ name: l(shop.name), owner: l(shop.owner), area: `${l(shop.area)}, ${l(shop.city)}`, bkash: digits(shop.bkash) })
  const finish = () => {
    markDone()
    navigate('/app/home')
  }

  return (
    <div className="flex min-h-full flex-col">
      <header className="flex items-center justify-between gap-3 px-4 pt-4">
        <div className="flex items-center gap-1.5" aria-label={f(t.onboarding.step, { n: step + 1, total: TOTAL })} role="img">
          {Array.from({ length: TOTAL }, (_, i) => (
            <span key={i} className={`h-2 rounded-full transition-all ${i === step ? 'w-8 bg-lal' : i < step ? 'w-2 bg-lal/60' : 'w-2 bg-paper-line'}`} />
          ))}
        </div>
        <button type="button" onClick={finish} className="min-h-11 rounded-full px-3 text-sm font-semibold text-ink-soft hover:text-ink">
          {t.onboarding.skip}
        </button>
      </header>

      <div className="flex-1 px-4 pt-5 pb-4">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28 }}>
            {step === 0 && <StepDialect />}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h1 className="text-3xl leading-tight text-ink">{t.onboarding.shopTitle}</h1>
                  <p className="mt-1 text-ink-soft">{t.onboarding.shopBody}</p>
                </div>
                <div className="slip ledger-margin space-y-4 p-4 pl-12 [--margin:2rem]">
                  {(['name', 'owner', 'area', 'bkash'] as const).map((k) => (
                    <FieldShell key={k} label={k === 'name' ? t.onboarding.shopName : k === 'owner' ? t.onboarding.shopOwner : k === 'area' ? t.onboarding.shopArea : t.onboarding.bkash}>
                      {(id) => <TextInput id={id} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={k === 'name' ? 'font-head text-xl text-lal-deep' : ''} />}
                    </FieldShell>
                  ))}
                </div>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-5">
                <OfflineIllustration className="mx-auto w-full max-w-xs" />
                <div>
                  <h1 className="text-3xl leading-tight text-ink">{t.onboarding.offlineTitle}</h1>
                  <p className="mt-1 text-ink-soft">{t.onboarding.offlineBody}</p>
                </div>
                <ul className="space-y-2.5">
                  {t.onboarding.offlinePoints.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-ink">
                      <CheckCircle size={22} weight="duotone" className="shrink-0 text-kochu" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="sticky bottom-0 bg-linear-to-t from-paper via-paper to-transparent px-4 pt-6 pb-5">
        <Button block size="lg" onClick={step < TOTAL - 1 ? () => setStep(step + 1) : finish} iconEnd={<ArrowRight size={20} weight="bold" aria-hidden="true" />}>
          {step < TOTAL - 1 ? t.onboarding.next : t.onboarding.start}
        </Button>
      </div>
    </div>
  )
}
