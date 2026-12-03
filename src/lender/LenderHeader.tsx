import { Link } from 'react-router'
import { Bank, DeviceMobile, Storefront } from '@phosphor-icons/react'
import { LangToggle } from '../components/LangToggle'
import { lender } from '../data/lender'
import { useT } from '../i18n/useT'

/** Night-ledger top bar: the (fictional) lender, the officer, links back to the other two surfaces. */
export function LenderHeader() {
  const { t, l, f } = useT()
  return (
    <header className="border-b border-night-line">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 md:px-8">
        <div className="flex w-full min-w-0 items-center gap-3 sm:w-auto sm:flex-1">
          <span className="grid size-10 shrink-0 place-items-center rounded-slip bg-night-2 text-teal-night shadow-[inset_0_0_0_1px_var(--night-line)]">
            <Bank size={22} weight="duotone" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold text-night-text">{l(lender.name)}</p>
            <p className="truncate text-xs text-night-soft">
              {l(lender.branch)} · {f(t.lender.officer, { name: l(lender.officer) })}
            </p>
          </div>
        </div>
        <nav aria-label={t.nav.main} className="-ml-3 flex flex-1 items-center gap-1 text-sm sm:ml-0 sm:flex-none">
          <Link to="/app/home" className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 font-semibold text-teal-night hover:bg-night-2">
            <DeviceMobile size={18} weight="duotone" aria-hidden="true" />
            <span className="hidden sm:inline">{t.lender.shopApp}</span>
          </Link>
          <Link to="/" className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 font-semibold text-teal-night hover:bg-night-2">
            <Storefront size={18} weight="duotone" aria-hidden="true" />
            <span className="hidden sm:inline">{t.lender.landing}</span>
          </Link>
        </nav>
        <LangToggle tone="night" />
      </div>
    </header>
  )
}
