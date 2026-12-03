import { Link } from 'react-router'
import { Code, Flask } from '@phosphor-icons/react'
import { BUILT_FOR } from '../i18n/landing'
import { useT } from '../i18n/useT'

const REPO = 'https://github.com/sakib-101-git/mudi.ai'

/** The cloth binding of the khata: deep red, paper-coloured type. */
export function Footer() {
  const { t } = useT()
  const s = t.landing.footer
  const links: [string, string][] = [
    ['/app', t.landing.openApp],
    ['/lender', t.stage.lender],
  ]
  return (
    <footer className="bg-lal-deep text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.4fr_1fr] md:px-6">
        <div>
          <p className="flex items-baseline gap-2">
            <span className="font-display text-4xl italic">Mudi.ai</span>
            <span lang="bn" className="font-bn-display text-2xl text-haldi">মুদি</span>
          </p>
          <p className="mt-2 max-w-md text-paper/85">{s.tagline}</p>
          <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-paper/10 px-3 py-1 text-sm font-semibold">
            <Flask size={15} weight="bold" aria-hidden="true" />
            {t.brand.prototype}
          </p>
          <p className="mt-3 text-sm text-paper/80">{s.fictional}</p>
        </div>
        <div className="space-y-4">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {links.map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">{label}</Link>
              </li>
            ))}
            <li>
              <a href={REPO} rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline-offset-4 hover:underline">
                <Code size={18} weight="bold" aria-hidden="true" />
                {s.repo}
              </a>
            </li>
          </ul>
          <p className="text-sm text-paper/80">{s.licence}</p>
          <p lang="en" className="text-sm text-paper/80">{BUILT_FOR}</p>
        </div>
      </div>
    </footer>
  )
}
