import { motion } from 'motion/react'

export interface ComparisonItem {
  id: string
  label: string
  value: number
  display: string
  sub?: string
}

interface ComparisonBarsProps {
  items: ComparisonItem[]
  tone?: 'kochu' | 'haldi' | 'teal'
  label: string
  className?: string
}

const FILL = { kochu: 'bg-kochu', haldi: 'bg-haldi', teal: 'bg-teal' }

/** Ranked horizontal bars for best / slowest sellers. HTML so long Bangla names wrap cleanly. */
export function ComparisonBars({ items, tone = 'kochu', label, className = '' }: ComparisonBarsProps) {
  const max = Math.max(...items.map((i) => i.value), 1)
  return (
    <ol aria-label={label} className={`space-y-3 ${className}`}>
      {items.map((it, idx) => (
        <li key={it.id} className="grid grid-cols-[1.25rem_1fr_auto] items-center gap-x-2 gap-y-1">
          <span className="figures text-xs text-ink-soft">{idx + 1}</span>
          <span className="min-w-0 truncate text-sm font-semibold text-ink">{it.label}</span>
          <span className="figures text-sm text-ink-blue">{it.display}</span>
          <span aria-hidden="true" />
          <span className="col-span-2 h-2.5 overflow-hidden rounded-full bg-paper-line/70">
            <motion.span
              className={`block h-full rounded-full ${FILL[tone]}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${Math.max(4, (it.value / max) * 100)}%` }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            />
          </span>
        </li>
      ))}
    </ol>
  )
}
