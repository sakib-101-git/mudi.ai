import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { rise, stagger } from '../lib/motion'
import { useReveal } from '../lib/useReveal'

interface Props {
  id: string
  kicker: string
  title: string
  children: ReactNode
  className?: string
  /** Night sections (lender) invert the heading colours. */
  tone?: 'paper' | 'night'
}

/**
 * A landing section: kicker + title, then content; reveals once as it scrolls into view.
 * Prerendered HTML stays visible: see useReveal.
 */
export function LandingSection({ id, kicker, title, children, className = '', tone = 'paper' }: Props) {
  const reveal = useReveal()
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-16 ${className}`}>
      <motion.div
        variants={stagger(0.07)}
        {...reveal}
        className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24"
      >
        <motion.p variants={rise} className={`caps text-sm font-semibold ${tone === 'night' ? 'text-lal-night' : 'text-lal'}`}>
          {kicker}
        </motion.p>
        <motion.h2
          variants={rise}
          id={`${id}-title`}
          className={`mt-2 max-w-3xl font-head text-4xl leading-tight md:text-5xl ${tone === 'night' ? 'text-night-text' : 'text-ink'}`}
        >
          {title}
        </motion.h2>
        {children}
      </motion.div>
    </section>
  )
}
