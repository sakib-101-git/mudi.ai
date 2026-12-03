import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Torn top edge, like a slip pulled out of the khata. */
  torn?: boolean
  padded?: boolean
}

/** A slip of ledger paper: inner hairline, warm shadow. No glass, no gradients. */
export function Card({ torn = false, padded = true, className = '', children, ...rest }: CardProps) {
  return (
    <div
      className={`slip ${padded ? 'p-4' : ''} ${torn ? 'rounded-t-none [mask:radial-gradient(6px_at_50%_0,#0000_96%,#000)_50%_0/14px_100%_repeat-x]' : ''} ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
