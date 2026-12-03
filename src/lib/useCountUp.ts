import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

/**
 * Counts from 0 to `target` the first time the element scrolls into view.
 * Jumps straight to the value when reduced motion is requested.
 */
export function useCountUp<T extends Element>(target: number, duration = 1.1) {
  const ref = useRef<T>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? target : 0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setValue(target)
      return
    }
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(v),
    })
    return () => controls.stop()
  }, [inView, reduce, target, duration])

  return [ref, value] as const
}
