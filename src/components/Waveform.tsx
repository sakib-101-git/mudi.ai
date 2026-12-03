interface WaveformProps {
  active: boolean
  bars?: number
  className?: string
  /** Tailwind height class for the tallest bar. */
  height?: string
}

// Hand-tuned so the bars feel like speech, not a metronome.
const DUR = [0.9, 0.62, 1.1, 0.74, 0.95, 0.58, 1.02, 0.7, 0.86, 0.66, 1.14, 0.78]
const REST = [0.35, 0.55, 0.4, 0.7, 0.45, 0.6, 0.3, 0.5, 0.65, 0.4, 0.55, 0.35]

/** Live waveform bars (CSS animation, disabled by prefers-reduced-motion). Uses currentColor. */
export function Waveform({ active, bars = 12, className = '', height = 'h-8' }: WaveformProps) {
  return (
    <span aria-hidden="true" className={`inline-flex items-center gap-[3px] ${height} ${className}`}>
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className="h-full w-[3px] origin-center rounded-full bg-current"
          style={
            active
              ? { animation: `wave ${DUR[i % DUR.length]}s ease-in-out ${(i % 5) * -0.17}s infinite` }
              : { transform: `scaleY(${REST[i % REST.length] * 0.5})` }
          }
        />
      ))}
    </span>
  )
}
