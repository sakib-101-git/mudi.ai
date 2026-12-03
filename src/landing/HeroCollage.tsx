import { ArrowDown, Microphone } from '@phosphor-icons/react'
import { FloralCorner } from '../components/FloralCorner'
import { ScoreGauge } from '../components/ScoreGauge'
import { Stamp } from '../components/Stamp'
import { Waveform } from '../components/Waveform'
import { score } from '../data/score'
import { bn } from '../i18n/bn'
import { useT } from '../i18n/useT'

/** The story in one picture: a red khata, a spoken line becoming a ledger line, and the score it earns. */
export function HeroCollage() {
  const { t, lang, money } = useT()
  const h = t.landing.hero
  return (
    <div aria-hidden="true" className="relative mx-auto h-[460px] w-full max-w-[460px] sm:h-[520px]">
      {/* the lal khata: cloth binding, darker spine, a turmeric label */}
      <div className="absolute top-6 right-2 h-[78%] w-[62%] rotate-6 rounded-[18px] bg-lal shadow-lift [background-image:repeating-linear-gradient(90deg,rgba(0,0,0,.05)_0_2px,transparent_2px_5px),repeating-linear-gradient(0deg,rgba(255,255,255,.04)_0_2px,transparent_2px_6px)]">
        <span className="absolute inset-y-0 left-0 w-9 rounded-l-[18px] bg-lal-deep" />
        <span className="absolute top-[46%] left-1/2 -translate-x-1/3 rounded-slip border-2 border-lal-deep/40 bg-haldi px-5 py-2 font-bn-display text-2xl text-lal-deep">{bn.landing.hero.bookLabel}</span>
      </div>

      {/* voice → ledger slip */}
      <div className="slip absolute top-0 left-0 w-[74%] -rotate-3 p-4">
        <p className="flex items-center gap-2 text-xs font-semibold text-ink-soft">
          <span className="grid size-7 place-items-center rounded-full bg-sindoor text-white">
            <Microphone size={14} weight="fill" />
          </span>
          {h.slipSaid}
          <Waveform active bars={7} height="h-4" className="ml-auto text-sindoor" />
        </p>
        <p lang="bn" className="mt-2 font-bn-display text-xl leading-snug text-ink-blue">{bn.landing.hero.slipSaidText}</p>
        {lang === 'en' && <p className="text-sm text-ink-soft italic">{h.slipSaidText}</p>}
        <ArrowDown size={18} weight="bold" className="my-1.5 text-ink-soft" />
        <div className="ledger-margin flex items-center gap-3 rounded-slip bg-paper py-2 pr-3 pl-10 [--margin:1.75rem]">
          <span className="flex-1">
            <span className="block text-xs text-ink-soft">{h.slipLedger}</span>
            <span className="block font-semibold text-ink">{h.slipLedgerText}</span>
          </span>
          <span className="figures text-lg text-lal">{money(200)}</span>
        </div>
        <Stamp variant="saved" size="sm" className="absolute -bottom-4 left-8" />
      </div>

      {/* the score it earns */}
      <div className="slip absolute bottom-0 left-[10%] w-[66%] rotate-2 overflow-hidden px-4 pt-7 pb-3">
        <FloralCorner className="absolute -top-2 -right-2 w-20" />
        <ScoreGauge value={score.value} className="max-w-[230px]" />
      </div>
    </div>
  )
}

