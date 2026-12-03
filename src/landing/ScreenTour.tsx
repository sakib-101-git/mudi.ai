import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowSquareOut, HandPointing } from '@phosphor-icons/react'
import { STAGE_SCREENS, screenKeyFor, type ScreenKey } from '../app/stage/screens'
import { useT } from '../i18n/useT'
import { rise } from '../lib/motion'
import { useMediaQuery } from '../lib/useMediaQuery'
import { LivePhone } from './LivePhone'
import { LandingSection } from './Section'

const STOPS: ScreenKey[] = ['home', 'voice', 'baki', 'scan', 'stock', 'forecast', 'score']
const FRAME_W = 390 + 24

/** Measured after mount (the landing page is prerendered, and there is no window at build time). */
function usePhoneScale(wide: boolean) {
  const [scale, setScale] = useState(0.78)
  useEffect(() => {
    const calc = () => setScale(wide ? 0.78 : Math.min(0.8, (window.innerWidth - 40) / FRAME_W))
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [wide])
  return scale
}

/** Tour stops on the left; the live prototype on the right follows them (and vice versa). */
export function ScreenTour() {
  const { t, f } = useT()
  const wide = useMediaQuery('(min-width: 1024px)')
  const scale = usePhoneScale(wide)
  // What the reader asked for (a new object each click, so re-clicking a stop navigates again)…
  const [request, setRequest] = useState({ path: '/app/home', n: 0 })
  // …and what the phone is actually showing (also follows taps inside the phone).
  const [active, setActive] = useState<ScreenKey>('home')
  const go = (k: ScreenKey) => {
    setActive(k)
    setRequest((r) => ({ path: STAGE_SCREENS.find((s) => s.key === k)!.path, n: r.n + 1 }))
  }
  const onNavigate = useCallback((p: string) => setActive(screenKeyFor(p)), [])
  const copy = t.stage.screens[active]

  return (
    <LandingSection id="tour" kicker={t.landing.tour.kicker} title={t.landing.tour.title}>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <motion.div variants={rise} className="min-w-0">
          <p className="mb-3 flex items-center gap-2 text-sm text-ink-soft">
            <HandPointing size={18} weight="duotone" aria-hidden="true" />
            {t.landing.tour.hint}
          </p>
          <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
            {STOPS.map((k) => {
              const s = STAGE_SCREENS.find((x) => x.key === k)!
              const on = k === active
              return (
                <li key={k} className="shrink-0 lg:border-b lg:border-paper-line">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => go(k)}
                    className={`flex min-h-12 w-full items-start gap-3 rounded-full px-4 py-2.5 text-left transition-colors lg:rounded-none lg:px-3 lg:py-4 ${
                      on ? 'bg-lal text-paper lg:bg-paper-2 lg:text-ink lg:shadow-[inset_4px_0_0_var(--lal)]' : 'bg-paper-2 text-ink lg:bg-transparent lg:hover:bg-paper-2/60'
                    }`}
                  >
                    <s.Icon size={22} weight="duotone" className={`shrink-0 ${on ? 'lg:text-lal' : 'text-lal-deep'}`} aria-hidden="true" />
                    <span className="whitespace-nowrap lg:whitespace-normal">
                      <span className="block font-semibold">{t.stage.screens[k].name}</span>
                      <span className={`mt-1 hidden text-sm text-ink-soft ${on ? 'lg:block' : ''}`}>{t.stage.screens[k].feature}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          <p className="mt-4 text-ink-soft lg:hidden" aria-live="polite">{copy.feature}</p>
          <p className="mt-4 -rotate-1 rounded-slip bg-haldi/30 p-4 text-ink shadow-slip">
            <span className="font-semibold text-haldi-ink">{t.stage.tryIt}: </span>
            {copy.tryIt}
          </p>
        </motion.div>

        <motion.div variants={rise} className="flex flex-col items-center lg:sticky lg:top-24">
          <LivePhone request={request} scale={scale} title={f(t.landing.tour.phoneLabel, { screen: copy.name })} onNavigate={onNavigate} />
          <Link to={STAGE_SCREENS.find((x) => x.key === active)!.path} className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-teal-ink hover:underline">
            {t.landing.tour.openFull}
            <ArrowSquareOut size={16} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </LandingSection>
  )
}
