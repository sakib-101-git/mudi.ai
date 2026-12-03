import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react'

const BASE =
  'min-h-12 w-full rounded-slip bg-paper px-3 text-base text-ink shadow-[inset_0_0_0_1.5px_var(--paper-line)] placeholder:text-ink-soft/70 focus:shadow-[inset_0_0_0_2px_var(--ink-blue)] focus:outline-none'

interface FieldShellProps {
  label: string
  children: (id: string) => ReactNode
  className?: string
  tone?: 'normal' | 'warn'
  note?: string
}

/** Label + control, styled like a ledger line. `tone="warn"` = haldi highlight (low confidence). */
export function FieldShell({ label, children, className = '', tone = 'normal', note }: FieldShellProps) {
  const id = useId()
  return (
    <div className={`${className} ${tone === 'warn' ? 'rounded-slip bg-haldi/25 p-1.5' : ''}`}>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-ink-soft">
        {label}
      </label>
      {children(id)}
      {note && <p className="mt-1 text-xs font-semibold text-haldi-ink">{note}</p>}
    </div>
  )
}

export function TextInput({ className = '', ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`${BASE} ${className}`} {...rest} />
}

export function SelectInput({ className = '', children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={`${BASE} appearance-none bg-[length:14px] bg-[right_0.9rem_center] bg-no-repeat pr-9 ${className}`} style={{ backgroundImage: 'linear-gradient(45deg, transparent 50%, var(--ink-soft) 50%), linear-gradient(135deg, var(--ink-soft) 50%, transparent 50%)', backgroundSize: '6px 6px, 6px 6px', backgroundPosition: 'right 1.1rem center, right 0.75rem center' }} {...rest}>
      {children}
    </select>
  )
}

interface SegmentedProps<T extends string> {
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
  label: string
  className?: string
}

/** Segmented radio group (keyboard: Tab to group, arrows move). */
export function Segmented<T extends string>({ value, options, onChange, label, className = '' }: SegmentedProps<T>) {
  return (
    <div role="radiogroup" aria-label={label} className={`flex rounded-full bg-paper-2 p-1 shadow-[inset_0_0_0_1px_var(--paper-line)] ${className}`}>
      {options.map((o, i) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault()
                const next = options[(i + (e.key === 'ArrowRight' ? 1 : options.length - 1)) % options.length]
                onChange(next.value)
                ;(e.currentTarget.parentElement?.children[options.indexOf(next)] as HTMLElement | undefined)?.focus()
              }
            }}
            className={`min-h-11 flex-1 rounded-full px-3 text-sm font-semibold whitespace-nowrap transition-colors ${
              active ? 'bg-ink text-paper shadow-slip' : 'text-ink-soft hover:text-ink'
            }`}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
