import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Flask } from '@phosphor-icons/react'
import { WHAT_IF, bandFor, score, simulateScore } from '../../../data/score'
import { useT } from '../../../i18n/useT'
import { Segmented } from '../../components/Field'

/** "What if…" simulator: move three levers, see the score change under simple mock rules. */
export function WhatIf() {
  const { t, f, num, money } = useT()
  const w = t.score.whatIf
  const [collected, setCollected] = useState(10000)
  const [cashDays, setCashDays] = useState('0')
  const [memoMonths, setMemoMonths] = useState('0')
  const sim = simulateScore({ oldBakiCollected: collected, cashDays: Number(cashDays), memoMonths: Number(memoMonths) })
  const bandNow = bandFor(score.value)
  const bandNext = bandFor(sim.value)

  return (
    <div className="slip space-y-5 p-4">
      <p className="text-sm text-ink-soft">{w.intro}</p>

      <div>
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="whatif-baki" className="font-semibold text-ink">{w.collect}</label>
          <span className="figures shrink-0 text-lg text-kochu">{money(collected)}</span>
        </div>
        <input
          id="whatif-baki"
          type="range"
          min={0}
          max={WHAT_IF.oldBaki.max}
          step={WHAT_IF.oldBaki.step}
          value={collected}
          onChange={(e) => setCollected(Number(e.target.value))}
          aria-valuetext={money(collected)}
          className="mt-2 h-11 w-full cursor-pointer accent-[var(--kochu)]"
        />
        <p className="flex justify-between text-xs text-ink-soft">
          <span>{money(0)}</span>
          <span>{f(w.collectMax, { amount: money(WHAT_IF.oldBaki.max) })}</span>
        </p>
      </div>

      <div>
        <p className="mb-1.5 font-semibold text-ink">{w.cash}</p>
        <Segmented
          label={w.cash}
          value={cashDays}
          onChange={setCashDays}
          options={WHAT_IF.cashDays.options.map((n) => ({ value: String(n), label: f(w.days, { n }) }))}
        />
      </div>

      <div>
        <p className="mb-1.5 font-semibold text-ink">{w.memos}</p>
        <Segmented
          label={w.memos}
          value={memoMonths}
          onChange={setMemoMonths}
          options={WHAT_IF.memoMonths.options.map((n) => ({ value: String(n), label: f(w.months, { n }) }))}
        />
      </div>

      <div className="rounded-card bg-paper p-4 shadow-[inset_0_0_0_1px_var(--paper-line)]" aria-live="polite">
        <p className="text-sm font-semibold text-ink-soft">{w.result}</p>
        <div className="mt-1 flex items-center gap-3">
          <span className="figures text-2xl text-ink-soft">{num(score.value)}</span>
          <ArrowRight size={20} weight="bold" className="shrink-0 text-ink-soft" aria-hidden="true" />
          <span className="font-head text-5xl leading-none text-ink-blue">{num(sim.value)}</span>
          <AnimatePresence mode="popLayout">
            <motion.span
              key={sim.gain}
              initial={{ scale: 1.25, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`ml-auto rounded-full px-2.5 py-1 text-sm font-bold whitespace-nowrap ${sim.gain > 0 ? 'bg-kochu/12 text-kochu' : 'bg-ink/5 text-ink-soft'}`}
            >
              {f(t.score.points, { n: `+${num(sim.gain)}` })}
            </motion.span>
          </AnimatePresence>
        </div>
        <p className="mt-2 text-sm text-ink">
          {bandNext === bandNow ? f(w.bandSame, { band: t.band[bandNow] }) : f(w.bandUp, { from: t.band[bandNow], to: t.band[bandNext] })}
        </p>
        <ul className="mt-3 space-y-1 border-t border-dashed border-paper-line pt-3 text-sm text-ink-soft">
          <li className="flex justify-between gap-3"><span>{w.partBaki}</span><span className="figures">+{num(sim.parts.oldBaki)}</span></li>
          <li className="flex justify-between gap-3"><span>{w.partCash}</span><span className="figures">+{num(sim.parts.cash)}</span></li>
          <li className="flex justify-between gap-3"><span>{w.partMemos}</span><span className="figures">+{num(sim.parts.memos)}</span></li>
        </ul>
      </div>

      <p className="flex gap-2 text-xs text-ink-soft">
        <Flask size={15} className="shrink-0" aria-hidden="true" />
        {w.note}
      </p>
    </div>
  )
}
