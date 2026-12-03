import { useEffect, useRef, useState } from 'react'
import { DeviceFrame } from '../components/DeviceFrame'
import { useT } from '../i18n/useT'

interface Props {
  /** Where the reader asked the phone to go. A new object navigates the running app (no reload). */
  request: { path: string; n: number }
  scale: number
  title: string
  /** Called when the reader navigates inside the phone. */
  onNavigate: (pathname: string) => void
}

/**
 * The real prototype running in a same-origin iframe inside the device frame. It is mounted only when
 * the tour scrolls near, so the landing page itself stays light.
 */
export function LivePhone({ request, scale, title, onNavigate }: Props) {
  const { t } = useT()
  const box = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [near, setNear] = useState(false)
  const [ready, setReady] = useState(false)
  const [initial] = useState(request.path)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '300px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Drive the app's router from outside: push the path and let it hear a popstate.
  useEffect(() => {
    const win = frame.current?.contentWindow
    if (!ready || !win || win.location.pathname === request.path) return
    win.history.pushState(null, '', request.path)
    win.dispatchEvent(new PopStateEvent('popstate'))
  }, [request, ready])

  // Follow taps inside the phone so the tour highlights the screen being shown.
  useEffect(() => {
    if (!ready) return
    let last = ''
    const timer = setInterval(() => {
      const p = frame.current?.contentWindow?.location.pathname ?? ''
      if (p && p !== last) {
        last = p
        onNavigate(p)
      }
    }, 600)
    return () => clearInterval(timer)
  }, [ready, onNavigate])

  return (
    <div ref={box}>
      <DeviceFrame scale={scale}>
        {near && (
          <iframe
            ref={frame}
            src={initial}
            title={title}
            onLoad={() => setReady(true)}
            className="absolute inset-0 h-full w-full border-0 bg-paper"
          />
        )}
        {!ready && (
          <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-paper">
            <p className="animate-pulse text-sm font-semibold text-ink-soft">{t.landing.tour.loading}</p>
          </div>
        )}
      </DeviceFrame>
    </div>
  )
}
