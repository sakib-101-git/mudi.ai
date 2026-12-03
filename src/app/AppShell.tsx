import { Suspense, useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { BottomNav } from '../components/BottomNav'
import { OverlayHost } from '../components/overlay'
import { useT } from '../i18n/useT'
import { Toast } from './components/Toast'
import { ScreenSkeleton } from './components/ScreenSkeleton'

/** Full-screen flows hide the bottom navigation. */
const NO_NAV = ['/app/onboarding', '/app/voice', '/app/scan']

/**
 * The phone screen: scrolling content + bottom nav + overlay host (sheets/toasts render here so
 * they stay inside the DeviceFrame on desktop).
 */
/** `skipLink`: off on the desktop stage, which puts its own skip link first on the page. */
export function AppScreen({ skipLink = true }: { skipLink?: boolean }) {
  const { t } = useT()
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const [host, setHost] = useState<HTMLDivElement | null>(null)
  const showNav = !NO_NAV.some((p) => pathname.startsWith(p))

  useEffect(() => {
    main.current?.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <OverlayHost.Provider value={host}>
      <div className="paper-grain relative flex h-full flex-col overflow-hidden bg-paper">
        {skipLink && (
          <a
            href="#app-main"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
          >
            {t.app.skipToContent}
          </a>
        )}
        <main id="app-main" ref={main} data-scroll className={`relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain ${showNav ? 'pb-6' : ''}`}>
          <Suspense fallback={<ScreenSkeleton />}>
            <Outlet />
          </Suspense>
        </main>
        {showNav && <BottomNav />}
        <div ref={setHost} className="pointer-events-none absolute inset-0 z-50 [&>*]:pointer-events-auto" />
        <Toast />
      </div>
    </OverlayHost.Provider>
  )
}
