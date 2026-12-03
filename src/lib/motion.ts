import type { Variants } from 'motion/react'

/** Ink easing: quick start, soft landing — like a pen stroke. */
export const EASE_INK: [number, number, number, number] = [0.2, 0.8, 0.2, 1]

/** Container that reveals its children one by one (40–70ms steps, CLAUDE.md §5 Motion). */
export function stagger(step = 0.055, delay = 0.05): Variants {
  return {
    hidden: {},
    show: { transition: { staggerChildren: step, delayChildren: delay } },
  }
}

/** Child: translate 10px + fade. MotionConfig reducedMotion="user" removes the translate. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_INK } },
}

export const riseFromSide: Variants = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE_INK } },
}
