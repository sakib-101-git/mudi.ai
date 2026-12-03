import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'
import { useOverlayHost } from './overlay'

interface BottomSheetProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  /** Optional eyebrow above the title. */
  kicker?: string
}

/**
 * Modal sheet that slides up like a slip from the khata. Renders into the nearest OverlayHost
 * (the phone screen) so it stays inside the device frame on desktop. Esc closes; focus is trapped.
 */
export function BottomSheet({ open, onClose, title, children, kicker }: BottomSheetProps) {
  const { t } = useT()
  const host = useOverlayHost()
  const panel = useRef<HTMLDivElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    panel.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel.current) {
        const items = panel.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        )
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [open, onClose])

  const pos = host ? 'absolute' : 'fixed'
  const sheet = (
    <AnimatePresence>
      {open && (
        <div className={`${pos} inset-0 z-50 flex flex-col justify-end`}>
          <motion.div
            className="absolute inset-0 bg-ink/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            className="paper-grain relative mx-auto max-h-[88%] w-full max-w-lg overflow-y-auto rounded-t-sheet bg-paper px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-lift outline-none"
          >
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-paper-line" aria-hidden="true" />
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                {kicker && <p className="text-sm font-semibold text-lal">{kicker}</p>}
                <h2 id={titleId} className="text-2xl text-ink">
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.common.close}
                className="grid size-11 shrink-0 place-items-center rounded-full bg-paper-2 text-ink-soft hover:text-ink"
              >
                <X size={20} weight="bold" aria-hidden="true" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
  return createPortal(sheet, host ?? document.body)
}
