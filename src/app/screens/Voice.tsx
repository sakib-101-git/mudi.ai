import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, Info } from '@phosphor-icons/react'
import { Chip } from '../../components/Chip'
import { MicButton, type MicState } from '../../components/MicButton'
import { getCustomer } from '../../data/customers'
import { voiceScripts } from '../../data/voiceScripts'
import { useT } from '../../i18n/useT'
import { useApp } from '../state'
import { ScreenHeader } from '../components/ScreenHeader'
import { ConfirmSlip, type ConfirmedEntry } from './voice/ConfirmSlip'

type Phase = 'ready' | 'listening' | 'transcribing' | 'understood' | 'confirm' | 'saved'

/** Scripted voice entry: listening → dialect words → normalised line → confirm slip → stamp. */
export default function Voice() {
  const { t, l, f, money } = useT()
  const navigate = useNavigate()
  const { addEntry, showToast, dialect } = useApp()
  const [scriptId, setScriptId] = useState(() => voiceScripts.find((s) => s.dialect === dialect)?.id ?? 'standard')
  const [phase, setPhase] = useState<Phase>('ready')
  const [shown, setShown] = useState(0)
  const script = voiceScripts.find((s) => s.id === scriptId) ?? voiceScripts[0]
  const words = script.heard.split(' ')

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    if (phase === 'listening') timer = setTimeout(() => setPhase('transcribing'), 2000)
    if (phase === 'transcribing') {
      timer =
        shown < words.length ? setTimeout(() => setShown((n) => n + 1), 230) : setTimeout(() => setPhase('understood'), 450)
    }
    if (phase === 'understood') timer = setTimeout(() => setPhase('confirm'), 900)
    return () => clearTimeout(timer)
  }, [phase, shown, words.length])

  const start = () => {
    setShown(0)
    setPhase('listening')
  }
  const micState: MicState = phase === 'listening' ? 'listening' : phase === 'transcribing' || phase === 'understood' ? 'processing' : 'idle'
  const busy = phase !== 'ready' && phase !== 'confirm'

  const confirm = (e: ConfirmedEntry) => {
    setPhase('saved')
    const c = e.customerId ? getCustomer(e.customerId) : undefined
    addEntry({
      type: e.type,
      amount: e.amount,
      party: c?.name,
      customerId: c?.id,
      item: e.item ? { bn: e.item, en: e.item } : undefined,
      source: 'voice',
    })
    setTimeout(() => {
      showToast(f(t.voice.savedToast, { name: c ? l(c.name) : t.voice.walkIn, type: t.entryType[e.type], amount: money(e.amount) }))
      navigate('/app/home')
    }, 1200)
  }

  return (
    <div className="pb-8">
      <ScreenHeader title={t.voice.title} back backTo="/app/home" />
      <div className="space-y-5 px-4 pt-4">
        <div>
          <p className="mb-2 text-sm font-semibold text-ink-soft">{t.voice.demoPhrases}</p>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
            {voiceScripts.map((s) => (
              <Chip key={s.id} selected={s.id === scriptId} tone="lal" disabled={busy} onClick={() => { setScriptId(s.id); setPhase('ready'); setShown(0) }}>
                {t.dialect[s.dialect]}
              </Chip>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 py-4">
          <MicButton size="xl" state={micState} onClick={phase === 'ready' || phase === 'confirm' ? start : undefined} />
          <p className="min-h-7 text-center font-semibold text-ink-soft" aria-live="polite">
            {phase === 'ready' ? t.voice.prompt : t.mic[micState]}
          </p>
        </div>

        <AnimatePresence>
          {phase !== 'ready' && phase !== 'listening' && (
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="slip ledger-ruled space-y-3 p-4 [--rule:2.6rem]"
              aria-live="polite"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-body text-sm font-semibold text-ink-soft">{t.voice.heard}</h2>
                <span className="rounded-full bg-lal/10 px-2 py-0.5 text-xs font-semibold text-lal">{t.dialect[script.dialect]}</span>
              </div>
              <p className="font-bn-display text-2xl leading-relaxed text-ink" lang="bn">
                {words.slice(0, shown).map((w, i) => (
                  <motion.span key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mr-[0.3em] inline-block">
                    {w}
                  </motion.span>
                ))}
              </p>
              {script.dialect !== 'standard' && (
                <p className="flex items-center gap-1 text-xs text-ink-soft">
                  <Info size={14} aria-hidden="true" /> {t.voice.unverified}
                </p>
              )}
              {(phase === 'understood' || phase === 'confirm' || phase === 'saved') && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-t border-dashed border-paper-line pt-3">
                  <h3 className="flex items-center gap-1 font-body text-sm font-semibold text-ink-soft">
                    <ArrowDown size={14} weight="bold" aria-hidden="true" /> {t.voice.understood}
                  </h3>
                  <p className="mt-1 font-bn-display text-xl text-ink-blue" lang="bn">
                    {script.normalised}
                  </p>
                  <p className="text-sm text-ink-soft [:root[lang=bn]_&]:hidden">{script.gloss}</p>
                </motion.div>
              )}
            </motion.section>
          )}
        </AnimatePresence>

        {(phase === 'confirm' || phase === 'saved') && (
          <ConfirmSlip key={script.id} script={script} saved={phase === 'saved'} onConfirm={confirm} onRetry={start} />
        )}

        <p className="flex gap-2 rounded-slip bg-teal/10 p-3 text-xs text-teal-ink">
          <Info size={16} className="shrink-0" aria-hidden="true" />
          {t.voice.demoNote}
        </p>
      </div>
    </div>
  )
}
