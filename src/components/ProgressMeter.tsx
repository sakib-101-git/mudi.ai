import { motion } from 'motion/react'
import { useT } from '../i18n/useT'
import { stagger } from '../lib/motion'

const cell = { hidden: { scaleY: 0.25, opacity: 0.4 }, show: { scaleY: 1, opacity: 1 } }

interface ProgressMeterProps {
  /** 0–1 */
  value: number
  label?: string
  hint?: string
  segments?: number
  className?: string
}

/**
 * Data-completeness meter drawn as a row of ledger boxes being filled in.
 * Below 60% the fill turns haldi (needs attention); at/above 90% kochu.
 */
export function ProgressMeter({ value, label, hint, segments = 12, className = '' }: ProgressMeterProps) {
  const { t, pct } = useT()
  const filled = Math.round(value * segments)
  const fill = value >= 0.9 ? 'bg-kochu' : value >= 0.6 ? 'bg-teal' : 'bg-haldi'
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <span className="text-sm font-semibold text-ink-soft">{label ?? t.meter.completeness}</span>
        <span className="font-head text-2xl text-ink-blue">{pct(value)}</span>
      </div>
      <motion.div
        variants={stagger(0.04, 0)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(value * 100)}
        aria-label={label ?? t.meter.completeness}
        className="flex gap-1"
      >
        {Array.from({ length: segments }, (_, i) => (
          <motion.span
            key={i}
            variants={cell}
            className={`block h-3 flex-1 origin-bottom rounded-[3px] ${i < filled ? fill : 'bg-paper-line'}`}
          />
        ))}
      </motion.div>
      {hint && <p className="mt-2 text-sm text-ink-soft">{hint}</p>}
    </div>
  )
}
