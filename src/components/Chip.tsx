import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Tone = 'ink' | 'lal' | 'haldi' | 'kochu'

const ACTIVE: Record<Tone, string> = {
  ink: 'bg-ink text-paper',
  lal: 'bg-lal text-paper',
  haldi: 'bg-haldi text-ink',
  kochu: 'bg-kochu text-paper',
}

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean
  tone?: Tone
  count?: ReactNode
  icon?: ReactNode
  /** false for one-off action chips (no aria-pressed). */
  toggle?: boolean
}

/** Filter chip (ageing buckets, tabs) with aria-pressed, or an action chip with toggle={false}. */
export function Chip({ selected = false, tone = 'ink', count, icon, toggle = true, className = '', children, ...rest }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={toggle ? selected : undefined}
      className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold whitespace-nowrap transition-colors ${
        selected
          ? ACTIVE[tone]
          : 'bg-paper-2 text-ink-soft shadow-[inset_0_0_0_1px_var(--paper-line)] hover:text-ink'
      } ${className}`}
      {...rest}
    >
      {icon}
      <span>{children}</span>
      {count !== undefined && (
        <span
          className={`figures rounded-full px-1.5 text-xs ${selected ? 'bg-white/20' : 'bg-ink/8 text-ink-soft'}`}
        >
          {count}
        </span>
      )}
    </button>
  )
}
