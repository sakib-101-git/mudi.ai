import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { rise } from '../../lib/motion'

interface SectionProps {
  title?: string
  action?: ReactNode
  children: ReactNode
  className?: string
  id?: string
}

/** A staggered-reveal block with an optional small heading. Use inside a `stagger` container. */
export function Section({ title, action, children, className = '', id }: SectionProps) {
  return (
    <motion.section variants={rise} className={className} aria-labelledby={title && id ? id : undefined}>
      {title && (
        <div className="mb-2.5 flex items-baseline justify-between gap-3 px-1">
          <h2 id={id} className="font-body text-base font-semibold text-ink-soft">
            {title}
          </h2>
          {action}
        </div>
      )}
      {children}
    </motion.section>
  )
}
