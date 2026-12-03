import { NavLink, useNavigate } from 'react-router'
import { Gauge, House, Notebook, Package, SquaresFour, type Icon } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'
import type { Dict } from '../i18n/bn'
import { MicButton } from './MicButton'

type NavKey = keyof Pick<Dict['nav'], 'home' | 'baki' | 'stock' | 'score' | 'more'>

const LEFT: { key: NavKey; to: string; Icon: Icon }[] = [
  { key: 'home', to: '/app/home', Icon: House },
  { key: 'baki', to: '/app/baki', Icon: Notebook },
]
const RIGHT: { key: NavKey; to: string; Icon: Icon }[] = [
  { key: 'stock', to: '/app/stock', Icon: Package },
  { key: 'score', to: '/app/score', Icon: Gauge },
  { key: 'more', to: '/app/more', Icon: SquaresFour },
]

function Item({ k, to, Icon }: { k: NavKey; to: string; Icon: Icon }) {
  const { t } = useT()
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `group flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 rounded-slip text-xs font-semibold ${
          isActive ? 'text-lal-deep' : 'text-ink-soft hover:text-ink'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon size={24} weight={isActive ? 'duotone' : 'regular'} aria-hidden="true" />
          <span>{t.nav[k]}</span>
          <span
            aria-hidden="true"
            className={`h-[3px] w-5 rounded-full transition-colors ${isActive ? 'bg-lal' : 'bg-transparent'}`}
          />
        </>
      )}
    </NavLink>
  )
}

/** হোম · বাকি · [mic] · স্টক · স্কোর · আরও — the mic sits raised in the exact centre. */
export function BottomNav() {
  const { t } = useT()
  const navigate = useNavigate()
  return (
    <nav
      aria-label={t.nav.main}
      className="relative z-30 border-t border-paper-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm"
    >
      <div className="grid grid-cols-[1fr_88px_1fr] items-end px-1">
        <div className="flex">
          {LEFT.map((i) => (
            <Item key={i.key} k={i.key} to={i.to} Icon={i.Icon} />
          ))}
        </div>
        <div className="relative flex justify-center">
          <span aria-hidden="true" className="absolute -top-[34px] size-[92px] rounded-full bg-paper shadow-[0_-1px_0_var(--paper-line)]" />
          <MicButton size="md" className="relative -mt-9 mb-1" onClick={() => navigate('/app/voice')} />
        </div>
        <div className="flex">
          {RIGHT.map((i) => (
            <Item key={i.key} k={i.key} to={i.to} Icon={i.Icon} />
          ))}
        </div>
      </div>
    </nav>
  )
}
