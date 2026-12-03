import { Skeleton } from '../../components/Skeleton'
import { useT } from '../../i18n/useT'

/** Generic loading state for an app screen: hero block + ledger lines. */
export function ScreenSkeleton({ hero = true }: { hero?: boolean }) {
  const { t } = useT()
  return (
    <div className="space-y-5 px-4 py-5" aria-busy="true" aria-label={t.common.loading}>
      {hero && (
        <div className="space-y-3">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-14 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      )}
      <Skeleton className="h-24" />
      <div className="space-y-3">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="size-9 shrink-0 rounded-full" />
            <Skeleton lines={2} className="flex-1" />
            <Skeleton className="h-5 w-16" />
          </div>
        ))}
      </div>
    </div>
  )
}
