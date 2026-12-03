import { LangToggle } from '../components/LangToggle'
import { useT } from '../i18n/useT'
import { FoundationSection } from './FoundationSection'

/** Hidden review page: design foundation + component kit. Not linked from the product. */
export default function KitPage() {
  const { t } = useT()
  return (
    <div className="paper-grain paper-wash min-h-dvh">
      <header className="sticky top-0 z-20 border-b border-paper-line bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <p className="font-head text-2xl text-lal-deep">
            {t.brand.name} <span className="font-figures text-sm text-ink-soft">/kit</span>
          </p>
          <LangToggle />
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-16 px-4 py-10">
        <FoundationSection />
      </main>
    </div>
  )
}
