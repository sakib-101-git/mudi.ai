import { ArrowRight } from '@phosphor-icons/react'
import { ButtonLink } from '../components/Button'
import { LangToggle } from '../components/LangToggle'
import { useT } from '../i18n/useT'

const SECTIONS = ['story', 'how', 'tour', 'score', 'lender', 'model', 'faq', 'roadmap'] as const

export function LandingHeader() {
  const { t } = useT()
  return (
    <header className="sticky top-0 z-30 border-b border-paper-line bg-paper/95">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5 md:px-6">
        {/* min-h-11: a 44px touch target; the inner span keeps the two wordmarks on one baseline */}
        <a href="#top" className="flex min-h-11 items-center rounded-slip">
          <span className="flex items-baseline gap-2">
            <span className="font-display text-2xl text-lal-deep italic">Mudi.ai</span>
            <span lang="bn" className="hidden font-bn-display text-base text-lal sm:inline">মুদি</span>
          </span>
        </a>
        <nav aria-label={t.landing.nav.label} className="hidden flex-1 justify-center lg:flex">
          <ul className="flex gap-1">
            {SECTIONS.map((s) => (
              <li key={s}>
                <a href={`#${s}`} className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-ink-soft hover:bg-paper-2 hover:text-ink">
                  {t.landing.nav[s]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <LangToggle />
          <ButtonLink to="/app" variant="secondary" className="max-sm:hidden" iconEnd={<ArrowRight size={16} weight="bold" aria-hidden="true" />}>
            {t.landing.openApp}
          </ButtonLink>
        </div>
      </div>
    </header>
  )
}
