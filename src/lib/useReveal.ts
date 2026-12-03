import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useInView } from 'motion/react'

const noop = () => () => {}

/**
 * Scroll reveal that never hides prerendered content.
 *
 * The landing page ships as static HTML (scripts/prerender.mjs), and its scripts load after first
 * paint. If the reveal started from `initial="hidden"`, that HTML would carry `opacity:0` and stay
 * invisible until JavaScript arrived. So:
 * - prerender + hydration: everything renders visible (`initial={false}`, target `show`);
 * - after hydration, a block that is still below the fold is set to `hidden` (off-screen, so
 *   nobody sees it go) and revealed when scrolled into view; blocks already on screen stay put;
 * - a plain client render (English readers, client-side navigation) starts hidden as before.
 *
 * Spread the result on a `motion.*` element that has `variants` with `hidden` / `show`.
 */
export function useReveal<T extends Element = HTMLDivElement>(margin: `${number}px` = '-80px') {
  // false during server render and hydration, true for a client-only render
  const client = useSyncExternalStore(noop, () => true, () => false)
  const [fresh] = useState(client)
  const ref = useRef<T>(null)
  const inView = useInView(ref, { once: true, margin })
  const [armed, setArmed] = useState(fresh)

  useEffect(() => {
    if (fresh || !ref.current) return
    if (ref.current.getBoundingClientRect().top > window.innerHeight) setArmed(true)
  }, [fresh])

  return {
    ref,
    initial: fresh ? ('hidden' as const) : false,
    animate: !armed || inView ? ('show' as const) : ('hidden' as const),
  }
}
