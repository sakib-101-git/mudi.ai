import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle } from '@phosphor-icons/react'
import { useApp } from '../state'

/** Paper toast at the top of the screen. Announced politely to screen readers. */
export function Toast() {
  const { toast } = useApp()
  const [visible, setVisible] = useState<typeof toast>(null)

  useEffect(() => {
    if (!toast) return
    setVisible(toast)
    const t = setTimeout(() => setVisible(null), 2800)
    return () => clearTimeout(t)
  }, [toast])

  return (
    <div role="status" aria-live="polite" className="pointer-events-none absolute inset-x-0 top-3 z-[60] flex justify-center px-4">
      <AnimatePresence>
        {visible && (
          <motion.div
            key={visible.id}
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="flex max-w-full items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-lift"
          >
            <CheckCircle size={20} weight="fill" className="shrink-0 text-haldi" aria-hidden="true" />
            <span className="min-w-0">{visible.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
