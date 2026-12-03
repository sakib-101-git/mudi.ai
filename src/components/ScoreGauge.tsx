import { useT } from '../i18n/useT'
import { useCountUp } from '../lib/useCountUp'
import { bandFor } from '../data/score'
import type { ScoreBand } from '../types'

const CX = 150
const CY = 158
const R = 118
const START = 200 // degrees, lower-left
const SWEEP = 220
const STEP = 20 // points per painted segment

const BAND_TEXT: Record<'paper' | 'night', Record<ScoreBand, string>> = {
  paper: {
    building: 'bg-lal/12 text-lal',
    fair: 'bg-haldi/25 text-haldi-ink',
    good: 'bg-kochu/12 text-kochu',
    strong: 'bg-kochu text-paper',
  },
  night: {
    building: 'bg-lal-night/15 text-lal-night',
    fair: 'bg-haldi/20 text-haldi',
    good: 'bg-kochu-night/15 text-kochu-night',
    strong: 'bg-kochu-night text-night',
  },
}

/** Ink colours per surface: paper (shopkeeper app) or night ledger (lender). */
const TONE = {
  paper: { soft: 'stroke-ink-soft', softFill: 'fill-ink-soft', text: 'text-ink-soft', num: 'text-ink-blue', nib: 'fill-paper stroke-ink', dot: 'fill-ink-blue' },
  night: { soft: 'stroke-night-soft', softFill: 'fill-night-soft', text: 'text-night-soft', num: 'text-night-text', nib: 'fill-night stroke-night-text', dot: 'fill-haldi' },
}

function polar(angleDeg: number, r: number) {
  const a = (angleDeg * Math.PI) / 180
  return { x: CX + r * Math.cos(a), y: CY - r * Math.sin(a) }
}

function arc(v0: number, v1: number, max: number, r: number) {
  const a0 = START - (SWEEP * v0) / max
  const a1 = START - (SWEEP * v1) / max
  const p0 = polar(a0, r)
  const p1 = polar(a1, r)
  const large = a0 - a1 > 180 ? 1 : 0
  return `M${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A${r} ${r} 0 ${large} 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`
}

/** lal → haldi (0–500) → kochu (500–900), mixed in CSS so tokens stay the source of truth. */
function segColor(v: number, max: number) {
  const mid = (max * 5) / 9
  if (v <= mid) return `color-mix(in oklab, var(--haldi) ${Math.round((v / mid) * 100)}%, var(--lal))`
  return `color-mix(in oklab, var(--kochu) ${Math.round(((v - mid) / (max - mid)) * 100)}%, var(--haldi))`
}

const LABELS = [0, 300, 500, 650, 750, 900]

interface ScoreGaugeProps {
  value: number
  max?: number
  className?: string
  /** Show the band pill under the number. */
  showBand?: boolean
  tone?: 'paper' | 'night'
}

/** Hand-drawn scale: painted arc with ruler ticks, count-up number in Tiro Bangla. */
export function ScoreGauge({ value, max = 900, className = '', showBand = true, tone = 'paper' }: ScoreGaugeProps) {
  const c = TONE[tone]
  const { t, num, f } = useT()
  const [ref, v] = useCountUp<SVGSVGElement>(value, 1.6)
  const band = bandFor(value)
  const shown = Math.round(v)
  const tip = polar(START - (SWEEP * v) / max, R)

  return (
    <div
      role="img"
      aria-label={f(t.gauge.label, { value, max, band: t.band[band] })}
      className={`relative mx-auto w-full max-w-[340px] ${className}`}
    >
      <svg ref={ref} viewBox="0 0 300 222" className="block w-full overflow-visible" aria-hidden="true">
        <g filter="url(#mudi-hand)">
          {/* pencil baseline of the scale, just outside the painted band */}
          <path d={arc(0, max, max, R + 12)} className={`fill-none ${c.soft} opacity-60`} strokeWidth="1.2" />
          {/* painted band */}
          {Array.from({ length: max / STEP }, (_, i) => {
            const v0 = i * STEP
            const v1 = v0 + STEP + 0.6
            return (
              <path
                key={i}
                d={arc(v0, Math.min(v1, max), max, R)}
                fill="none"
                strokeWidth="18"
                style={{ stroke: segColor(v0 + STEP / 2, max), opacity: v0 < v ? 1 : 0.16 }}
              />
            )
          })}
          {/* ticks */}
          {Array.from({ length: max / 25 + 1 }, (_, i) => {
            const tv = i * 25
            const major = tv % 100 === 0
            const a = START - (SWEEP * tv) / max
            const p0 = polar(a, R + 12)
            const p1 = polar(a, R + (major ? 23 : 17))
            return (
              <line
                key={tv}
                x1={p0.x}
                y1={p0.y}
                x2={p1.x}
                y2={p1.y}
                className={c.soft}
                strokeWidth={major ? 1.8 : 0.9}
                strokeLinecap="round"
              />
            )
          })}
        </g>
        {LABELS.map((lv) => {
          const p = polar(START - (SWEEP * lv) / max, R + 34)
          return (
            <text key={lv} x={p.x} y={p.y + 4} textAnchor="middle" className={`figures ${c.softFill} text-[11px]`}>
              {num(lv)}
            </text>
          )
        })}
        {/* the nib */}
        <circle cx={tip.x} cy={tip.y} r="11" className={c.nib} strokeWidth="2.5" />
        <circle cx={tip.x} cy={tip.y} r="4.5" className={c.dot} />
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-[5%] flex flex-col items-center">
        <span className={`font-head text-7xl leading-none ${c.num}`}>
          {num(shown)}
        </span>
        <span className={`mt-1 text-sm ${c.text}`}>{f(t.gauge.outOf, { max })}</span>
        {showBand && (
          <span className={`mt-2 rounded-full px-3 py-0.5 text-sm font-semibold ${BAND_TEXT[tone][band]}`}>
            {t.band[band]}
          </span>
        )}
      </div>
    </div>
  )
}
