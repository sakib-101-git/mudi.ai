import { Link, useLocation } from 'react-router'
import { Bank, Flask, Storefront } from '@phosphor-icons/react'
import { LangToggle } from '../../components/LangToggle'
import { useT } from '../../i18n/useT'
import { STAGE_SCREENS, screenKeyFor } from './screens'

/** Left rail on the desktop stage: the screen list as numbered ledger lines. */
export function ScreenRail() {
  const { t, num } = useT()
  const { pathname } = useLocation()
  const current = screenKeyFor(pathname)

  return (
    <nav aria-label={t.stage.railTitle} className="flex h-full min-h-0 flex-col">
      <div className="px-2">
        <Link to="/" className="inline-flex min-h-11 items-center rounded-slip">
          <span className="flex items-baseline gap-2">
            <span className="font-display text-3xl text-lal-deep italic">Mudi.ai</span>
            <span lang="bn" className="font-bn-display text-lg text-lal">মুদি</span>
          </span>
        </Link>
        <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-haldi/25 px-2.5 py-0.5 text-xs font-semibold text-haldi-ink">
          <Flask size={13} weight="bold" aria-hidden="true" />
          {t.brand.prototype}
        </p>
      </div>

      <h2 className="mt-6 px-2 font-head text-xl text-ink">{t.stage.railTitle}</h2>
      <p className="hidden px-2 text-sm text-ink-soft xl:block">{t.stage.railHint}</p>

      <ol className="no-scrollbar mt-3 min-h-0 flex-1 overflow-y-auto pr-1">
        {STAGE_SCREENS.map(({ key, path, Icon }, i) => {
          const active = key === current
          return (
            <li key={key}>
              <Link
                to={path}
                aria-current={active ? 'page' : undefined}
                className={`group relative flex min-h-10 items-center gap-3 border-b border-paper-line/80 px-2 py-1 xl:min-h-11 transition-colors ${
                  active ? 'bg-paper-2 text-lal-deep' : 'text-ink hover:bg-paper-2/60'
                }`}
              >
                <span aria-hidden="true" className={`absolute inset-y-1 left-0 w-1 rounded-full ${active ? 'bg-lal' : 'bg-transparent'}`} />
                <span className="figures w-6 text-right text-xs text-ink-soft">{num(i + 1)}</span>
                <Icon size={20} weight={active ? 'duotone' : 'regular'} className={active ? 'text-lal' : 'text-ink-soft'} aria-hidden="true" />
                <span className={`flex-1 ${active ? 'font-semibold' : ''}`}>{t.stage.screens[key].name}</span>
              </Link>
            </li>
          )
        })}
      </ol>

      <div className="mt-3 space-y-2 border-t border-paper-line px-2 pt-3">
        <LangToggle />
        <div className="flex flex-col text-sm">
          <Link to="/" className="inline-flex min-h-10 items-center gap-2 rounded-slip font-semibold text-teal-ink hover:underline">
            <Storefront size={18} weight="duotone" aria-hidden="true" />
            {t.stage.landing}
          </Link>
          <Link to="/lender" className="inline-flex min-h-10 items-center gap-2 rounded-slip font-semibold text-teal-ink hover:underline">
            <Bank size={18} weight="duotone" aria-hidden="true" />
            {t.stage.lender}
          </Link>
        </div>
      </div>
    </nav>
  )
}
