import { SvgDefs } from '../components/SvgDefs'
import { AppStateProvider } from './state'
import { AppScreen } from './AppShell'

/** /app root. Mobile: full screen. Desktop: a phone-width column (device stage comes in Phase 4). */
export default function AppLayout() {
  return (
    <AppStateProvider>
      <SvgDefs />
      <div className="paper-wash h-dvh lg:py-6">
        <div className="mx-auto h-full w-full max-w-[430px] overflow-hidden lg:rounded-sheet lg:shadow-lift">
          <AppScreen />
        </div>
      </div>
    </AppStateProvider>
  )
}
