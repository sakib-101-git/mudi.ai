/**
 * The one rickshaw-art motif: a hand-painted shapla-style flower with leaves, a dotted border and
 * bold ink outlines. Use ONLY on the Bhorsha Score card, the festival card and the landing hero.
 */
type Corner = 'tr' | 'tl' | 'br' | 'bl'

const FLIP: Record<Corner, string> = {
  tr: '',
  tl: 'scale(-1 1) translate(-200 0)',
  br: 'scale(1 -1) translate(0 -200)',
  bl: 'scale(-1 -1) translate(-200 -200)',
}

const PETAL = 'M0 0 C -11 -12 -10 -30 0 -37 C 10 -30 11 -12 0 0 Z'
const PETAL_SHINE = 'M0 -11 C -2 -18 -2 -25 0 -30'
const INNER = 'M0 0 C -7 -7 -7 -17 0 -22 C 7 -17 7 -7 0 0 Z'
const LEAF = 'M0 0 C 8 -11 24 -13 36 0 C 24 13 8 11 0 0 Z'

function Leaf({ x, y, r, tone }: { x: number; y: number; r: number; tone: 'kochu' | 'teal' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <path d={LEAF} className={`${tone === 'kochu' ? 'fill-kochu' : 'fill-teal'} stroke-ink`} strokeWidth="2" strokeLinejoin="round" />
      <path d="M4 0 C 14 -1 22 -1 30 0" className="fill-none stroke-paper" strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
    </g>
  )
}

export function FloralCorner({ corner = 'tr', className = '' }: { corner?: Corner; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`pointer-events-none ${className}`} aria-hidden="true" focusable="false">
      <g transform={FLIP[corner]} filter="url(#mudi-hand)">
        {/* painted border: solid + dotted, hugging the corner */}
        <path d="M56 6 H194 V144" className="fill-none stroke-lal-deep" strokeWidth="3" strokeLinecap="round" />
        <path d="M74 13 H187 V126" className="fill-none stroke-haldi" strokeWidth="2.4" strokeDasharray="0.1 7" strokeLinecap="round" />

        {/* vines */}
        <path d="M60 30 C 80 22, 98 32, 108 48" className="fill-none stroke-kochu" strokeWidth="3" strokeLinecap="round" />
        <path d="M180 140 C 184 118, 174 100, 160 92" className="fill-none stroke-kochu" strokeWidth="3" strokeLinecap="round" />
        <path d="M56 30 C 52 22 58 16 64 20 C 66 26 62 31 56 30 Z" className="fill-haldi stroke-ink" strokeWidth="1.6" />
        <path d="M180 144 C 174 148 172 156 178 158 C 184 156 186 150 180 144 Z" className="fill-lal stroke-ink" strokeWidth="1.6" />

        <Leaf x={104} y={54} r={196} tone="kochu" />
        <Leaf x={112} y={84} r={142} tone="teal" />
        <Leaf x={158} y={96} r={96} tone="kochu" />
        <Leaf x={82} y={26} r={-28} tone="teal" />

        {/* dot garland */}
        {Array.from({ length: 9 }, (_, i) => {
          const a = ((200 + i * 10.5) * Math.PI) / 180
          return <circle key={i} cx={140 + 50 * Math.cos(a)} cy={60 - 50 * Math.sin(a)} r="2.3" className="fill-teal" />
        })}

        {/* the flower */}
        <g transform="translate(140 60)">
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 45})`}>
              <path d={PETAL} className="fill-lal stroke-ink" strokeWidth="2" strokeLinejoin="round" />
              <path d={PETAL_SHINE} className="fill-none stroke-paper" strokeWidth="1.7" strokeLinecap="round" opacity=".75" />
            </g>
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={INNER} transform={`rotate(${22.5 + i * 45})`} className="fill-haldi stroke-ink" strokeWidth="1.6" strokeLinejoin="round" />
          ))}
          <circle r="10" className="fill-kochu stroke-ink" strokeWidth="2" />
          <circle r="4.5" className="fill-paper" />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4
            return <circle key={i} cx={15 * Math.cos(a)} cy={15 * Math.sin(a)} r="1.6" className="fill-lal-deep" />
          })}
        </g>
      </g>
    </svg>
  )
}
