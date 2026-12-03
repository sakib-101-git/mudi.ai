import { motion } from 'motion/react'
import { useT } from '../../i18n/useT'

export interface BarDatum {
  key: string
  label?: string
  value: number
  tone?: 'normal' | 'highlight' | 'missing'
  /** Part of a highlighted period (e.g. salary week): painted haldi band behind. */
  band?: boolean
}

interface BarChartProps {
  data: BarDatum[]
  ariaLabel: string
  height?: number
  /** Label printed over the band region. */
  bandLabel?: string
  /** Formatter for the value shown above highlighted bars. */
  formatValue?: (n: number) => string
  className?: string
}

const W = 320
const LABEL_H = 20
const TOP = 22

/** Daily-sales bars on ledger rules. Missing days show as dashed "not recorded" slips. */
export function BarChart({ data, ariaLabel, height = 170, bandLabel, formatValue, className = '' }: BarChartProps) {
  const { t } = useT()
  const n = data.length
  const gap = n > 20 ? 2 : 6
  const bw = (W - gap * (n - 1)) / n
  const plotH = height - LABEL_H - TOP
  const max = Math.max(...data.map((d) => d.value), 1) * 1.05
  const avg = data.filter((d) => d.tone !== 'missing').reduce((s, d) => s + d.value, 0) / Math.max(1, n)
  const x = (i: number) => i * (bw + gap)
  const h = (v: number) => (v / max) * plotH
  const bandIdx = data.map((d, i) => (d.band ? i : -1)).filter((i) => i >= 0)

  return (
    <svg viewBox={`0 0 ${W} ${height}`} role="img" aria-label={ariaLabel} className={`block w-full ${className}`}>
      {/* ledger rules */}
      {[0.25, 0.5, 0.75, 1].map((p) => (
        <line key={p} x1="0" x2={W} y1={TOP + plotH * (1 - p)} y2={TOP + plotH * (1 - p)} className="stroke-paper-line" strokeWidth="1" />
      ))}
      <line x1="0" x2={W} y1={TOP + plotH} y2={TOP + plotH} className="stroke-ink-soft/40" strokeWidth="1.2" />

      {bandIdx.length > 0 && (
        <g>
          <rect
            x={x(bandIdx[0]) - gap / 2}
            y={TOP - 4}
            width={x(bandIdx[bandIdx.length - 1]) + bw - x(bandIdx[0]) + gap}
            height={plotH + 4}
            rx="4"
            className="fill-haldi/20"
          />
          {bandLabel && (
            <text x={x(bandIdx[0])} y={TOP - 8} className="fill-haldi-ink text-[10px] font-semibold">
              {bandLabel}
            </text>
          )}
        </g>
      )}

      {data.map((d, i) => {
        if (d.tone === 'missing') {
          const mh = h(avg) * 0.6
          return (
            <g key={d.key}>
              <rect x={x(i) + 0.5} y={TOP + plotH - mh} width={bw - 1} height={mh} rx="2" className="fill-none stroke-ink-soft/60" strokeDasharray="2 2" />
              <title>{t.chart.missing}</title>
            </g>
          )
        }
        const bh = Math.max(1.5, h(d.value))
        return (
          <g key={d.key}>
            <motion.rect
              x={x(i)}
              y={TOP + plotH - bh}
              width={bw}
              height={bh}
              rx={Math.min(3, bw / 3)}
              className={d.tone === 'highlight' ? 'fill-lal' : 'fill-teal'}
              style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * (n > 20 ? 0.012 : 0.04), duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            />
            {d.tone === 'highlight' && formatValue && (
              <text x={W} y={TOP - 8} textAnchor="end" className="figures fill-lal text-[11px] font-semibold">
                {formatValue(d.value)}
              </text>
            )}
          </g>
        )
      })}

      {data.map((d, i) =>
        d.label ? (
          <text key={d.key} x={x(i) + bw / 2} y={height - 5} textAnchor="middle" className="fill-ink-soft text-[10px]">
            {d.label}
          </text>
        ) : null,
      )}
    </svg>
  )
}
