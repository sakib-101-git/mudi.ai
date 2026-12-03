interface SkeletonProps {
  className?: string
  /** Render n stacked text lines instead of a block. */
  lines?: number
}

const SHIMMER =
  'bg-[linear-gradient(90deg,var(--paper-2)_0%,color-mix(in_srgb,var(--paper-line)_80%,var(--paper))_50%,var(--paper-2)_100%)] bg-[length:200%_100%] animate-[shimmer_1.4s_ease-in-out_infinite]'

/** Loading placeholder in paper tones (no grey). */
export function Skeleton({ className = '', lines }: SkeletonProps) {
  if (lines) {
    return (
      <div className={`space-y-2 ${className}`} aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => (
          <div key={i} className={`h-3.5 rounded-full ${SHIMMER}`} style={{ width: `${92 - ((i * 17) % 40)}%` }} />
        ))}
      </div>
    )
  }
  return <div aria-hidden="true" className={`rounded-slip ${SHIMMER} ${className}`} />
}
