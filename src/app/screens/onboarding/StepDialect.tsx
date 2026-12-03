import { useEffect, useState } from 'react'
import { Info, Play } from '@phosphor-icons/react'
import { LangToggle } from '../../../components/LangToggle'
import { Waveform } from '../../../components/Waveform'
import { voiceScripts } from '../../../data/voiceScripts'
import { useT } from '../../../i18n/useT'
import type { Dialect } from '../../../types'
import { useApp } from '../../state'

/** Step 1: UI language + dialect cards, each with an animated (silent) sample. */
export function StepDialect() {
  const { t } = useT()
  const { dialect, setDialect } = useApp()
  const [playing, setPlaying] = useState<Dialect | null>(null)

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setPlaying(null), 2400)
    return () => clearTimeout(timer)
  }, [playing])

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl leading-tight text-ink">{t.onboarding.langTitle}</h1>
        <p className="mt-1 text-ink-soft">{t.onboarding.langBody}</p>
      </div>
      <div className="flex items-center justify-between rounded-card bg-paper-2/70 px-4 py-2.5">
        <span className="text-sm font-semibold text-ink-soft">{t.onboarding.uiLanguage}</span>
        <LangToggle />
      </div>
      <div role="radiogroup" aria-label={t.more.dialect} className="space-y-3">
        {voiceScripts.map((s) => {
          const selected = dialect === s.dialect
          return (
            <div
              key={s.id}
              className={`rounded-card p-4 transition-shadow ${selected ? 'bg-paper-2 shadow-[inset_0_0_0_2px_var(--lal),var(--shadow-card)]' : 'bg-paper-2/60 shadow-[inset_0_0_0_1px_var(--paper-line)]'}`}
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setDialect(s.dialect)}
                  className="flex min-h-12 flex-1 items-start gap-3 text-left"
                >
                  <span aria-hidden="true" className={`mt-1 grid size-5 shrink-0 place-items-center rounded-full border-2 ${selected ? 'border-lal' : 'border-ink-soft/60'}`}>
                    {selected && <span className="size-2.5 rounded-full bg-lal" />}
                  </span>
                  <span>
                    <span className="block text-lg font-semibold text-ink">{t.dialect[s.dialect]}</span>
                    <span className="block text-sm text-ink-soft">{t.onboarding.dialectHint[s.dialect]}</span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPlaying(s.dialect)}
                  aria-label={`${t.onboarding.playSample}: ${t.dialect[s.dialect]}`}
                  className="flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-lal/10 px-3 text-sm font-semibold text-lal-deep"
                >
                  {playing === s.dialect ? <Waveform active bars={6} height="h-5" /> : <Play size={18} weight="fill" aria-hidden="true" />}
                  <span className="sr-only" aria-live="polite">{playing === s.dialect ? t.onboarding.playing : ''}</span>
                </button>
              </div>
              <p lang="bn" className="mt-2 border-t border-dashed border-paper-line pt-2 font-bn-display text-lg text-ink-blue">
                “{s.heard}”
              </p>
            </div>
          )
        })}
      </div>
      <p className="flex items-start gap-2 text-xs text-ink-soft">
        <Info size={16} className="shrink-0" aria-hidden="true" />
        {t.onboarding.dialectNote}
      </p>
    </div>
  )
}
