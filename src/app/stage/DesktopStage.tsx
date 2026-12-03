import { useEffect, useState } from 'react'
import { DeviceFrame, SCREEN_H } from '../../components/DeviceFrame'
import { useT } from '../../i18n/useT'
import { AppScreen } from '../AppShell'
import { AnnotationPanel } from './AnnotationPanel'
import { ScreenRail } from './ScreenRail'

const FRAME_H = SCREEN_H + 24
const CHROME = 96 // page padding + the label under the phone

/** Scale the phone so the whole device fits the viewport height. */
function useFitScale() {
  const calc = () => Math.max(0.62, Math.min(1, (window.innerHeight - CHROME) / FRAME_H))
  const [scale, setScale] = useState(calc)
  useEffect(() => {
    const onResize = () => setScale(calc())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return scale
}

/** ≥1024px: screen rail · phone in a device frame · annotation panel, on a ruled-paper backdrop. */
export function DesktopStage() {
  const { t } = useT()
  const scale = useFitScale()
  return (
    <div className="paper-wash paper-grain relative h-dvh overflow-hidden">
      <a
        href="#app-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {t.app.skipToContent}
      </a>
      <div aria-hidden="true" className="ledger-ruled pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto grid h-full max-w-[1440px] grid-cols-[230px_1fr_300px] gap-6 px-6 py-6 xl:grid-cols-[270px_1fr_360px] xl:gap-10 xl:px-10">
        <ScreenRail />
        <div className="flex min-h-0 flex-col items-center justify-center">
          <DeviceFrame scale={scale} landmark={false}>
            <div className="absolute inset-0">
              <AppScreen skipLink={false} />
            </div>
          </DeviceFrame>
          {/* Visual caption only: the rail already announces "prototype · sample data". */}
          <p aria-hidden="true" className="mt-4 text-xs font-semibold text-ink-soft">{t.brand.prototype}</p>
        </div>
        <AnnotationPanel />
      </div>
    </div>
  )
}
