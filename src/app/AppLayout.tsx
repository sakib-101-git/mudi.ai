import { SvgDefs } from '../components/SvgDefs'
import { useMediaQuery } from '../lib/useMediaQuery'
import { AppStateProvider } from './state'
import { AppScreen } from './AppShell'
import { DesktopStage } from './stage/DesktopStage'

/**
 * /app root. Phones and tablets get the app full screen; ≥1024px gets the judges' stage
 * (screen rail · device frame · annotations). State lives above both, so resizing keeps it.
 */
export default function AppLayout() {
  const desktop = useMediaQuery('(min-width: 1024px)')
  return (
    <AppStateProvider>
      <SvgDefs />
      {desktop ? (
        <DesktopStage />
      ) : (
        <div className="paper-wash h-dvh md:py-6">
          <div className="mx-auto h-full w-full max-w-[430px] overflow-hidden md:rounded-sheet md:shadow-lift">
            <AppScreen />
          </div>
        </div>
      )}
    </AppStateProvider>
  )
}
