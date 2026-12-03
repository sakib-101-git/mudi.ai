import { useId } from 'react'

interface SparklineProps {
  values: number[]
  /** Tailwind stroke/fill colour token, e.g. 'teal', 'lal', 'kochu', 'haldi'. */
  tone?: 'teal' | 'lal' | 'kochu' | 'haldi' | 'night'
  className?: string
  ariaLabel?: string
}

const STROKE = { teal: 'stroke-teal', lal: 'stroke-lal', kochu: 'stroke-kochu', haldi: 'stroke-haldi', night: 'stroke-teal-night' }
const FILL = { teal: 'var(--teal)', lal: 'var(--lal)', kochu: 'var(--kochu)', haldi: 'var(--haldi)', night: 'var(--teal-night)' }
const DOT = { teal: 'fill-teal', lal: 'fill-lal', kochu: 'fill-kochu', haldi: 'fill-haldi', night: 'fill-teal-night' }

/** Smooth (Catmull-Rom) line with a soft area and a dot on the latest value. */
export function Sparkline({ values, tone = 'teal', className = '', ariaLabel }: SparklineProps) {
  const id = 'spark' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const W = 120
  const H = 36
  const pad = 4
  const min = Math.min(...values)
  const max = Math.max(...values)
  const pts = values.map((v, i) => ({
    x: pad + (i * (W - pad * 2)) / Math.max(1, values.length - 1),
    y: pad + (H - pad * 2) * (1 - (v - min) / Math.max(1e-9, max - min)),
  }))
  let d = `M${pts[0].x},${pts[0].y}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    d += ` C${p1.x + (p2.x - p0.x) / 6},${p1.y + (p2.y - p0.y) / 6} ${p2.x - (p3.x - p1.x) / 6},${p2.y - (p3.y - p1.y) / 6} ${p2.x},${p2.y}`
  }
  const last = pts[pts.length - 1]
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`block ${className}`}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    >
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={FILL[tone]} stopOpacity=".28" />
          <stop offset="1" stopColor={FILL[tone]} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L${last.x},${H} L${pts[0].x},${H} Z`} fill={`url(#${id})`} />
      <path d={d} fill="none" className={STROKE[tone]} strokeWidth="2" strokeLinecap="round" />
      <circle cx={last.x} cy={last.y} r="3.2" className={DOT[tone]} />
    </svg>
  )
}
