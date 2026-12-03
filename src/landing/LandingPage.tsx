import { useEffect } from 'react'
import { SvgDefs } from '../components/SvgDefs'
import { useT } from '../i18n/useT'
import { Hero } from './Hero'
import { HowItWorks } from './HowItWorks'
import { LandingHeader } from './LandingHeader'
import { ScreenTour } from './ScreenTour'
import { Story } from './Story'

/** `/`: the showcase. Story → how it works → live phone tour. */
export default function LandingPage() {
  const { t } = useT()
  useEffect(() => {
    document.title = `Mudi.ai — ${t.brand.tagline}`
  }, [t])
  return (
    <div className="paper-wash paper-grain min-h-dvh">
      <SvgDefs />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {t.app.skipToContent}
      </a>
      <LandingHeader />
      <main id="main">
        <Hero />
        <Story />
        <HowItWorks />
        <ScreenTour />
      </main>
    </div>
  )
}
