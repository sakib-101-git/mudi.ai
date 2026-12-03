import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { CaretLeft } from '@phosphor-icons/react'
import { useT } from '../../i18n/useT'

interface ScreenHeaderProps {
  title: string
  /** Show a back button (goes back in history, or to `backTo`). */
  back?: boolean
  backTo?: string
  right?: ReactNode
  kicker?: string
}

/** Sticky screen title on paper, with an optional back arrow. */
export function ScreenHeader({ title, back = false, backTo, right, kicker }: ScreenHeaderProps) {
  const { t } = useT()
  const navigate = useNavigate()
  return (
    <header className="sticky top-0 z-20 flex min-h-16 items-center gap-2 border-b border-paper-line/70 bg-paper/92 px-3 py-2 backdrop-blur-sm">
      {back && (
        <button
          type="button"
          onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
          aria-label={t.common.back}
          className="grid size-12 shrink-0 place-items-center rounded-full text-ink hover:bg-ink/5"
        >
          <CaretLeft size={24} weight="bold" aria-hidden="true" />
        </button>
      )}
      <div className={`min-w-0 flex-1 ${back ? '' : 'pl-2'}`}>
        {kicker && <p className="truncate text-xs font-semibold text-lal">{kicker}</p>}
        <h1 className="truncate text-2xl leading-tight text-ink">{title}</h1>
      </div>
      {right}
    </header>
  )
}
