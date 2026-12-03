import { DeviceFrame } from '../components/DeviceFrame'
import { LangToggle } from '../components/LangToggle'
import { SvgDefs } from '../components/SvgDefs'
import { Skeleton } from '../components/Skeleton'
import { useT } from '../i18n/useT'
import { FoundationSection } from './FoundationSection'
import { KitBlock } from './KitBlock'
import { KitControls } from './KitControls'
import { KitData } from './KitData'
import { KitLedger } from './KitLedger'

/** Hidden review page: design foundation + component kit. Not linked from the product. */
export default function KitPage() {
  const { t } = useT()
  return (
    <div className="paper-grain paper-wash min-h-dvh">
      <SvgDefs />
      <header className="sticky top-0 z-20 border-b border-paper-line bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <p className="font-head text-2xl text-lal-deep">
            {t.brand.name} <span className="font-figures text-sm text-ink-soft">/kit</span>
          </p>
          <LangToggle />
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-12 px-4 py-10">
        <FoundationSection />
        <h2 className="text-4xl text-lal-deep">Components</h2>
        <KitControls />
        <KitLedger />
        <KitData />
        <KitBlock title="DeviceFrame">
          <DeviceFrame scale={0.6}>
            <div className="space-y-3 p-5">
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="h-28" />
              <Skeleton lines={4} />
            </div>
          </DeviceFrame>
        </KitBlock>
      </main>
    </div>
  )
}
