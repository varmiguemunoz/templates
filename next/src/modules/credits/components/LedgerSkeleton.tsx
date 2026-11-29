import { Skeleton } from '@/modules/core/design-system/Skeleton'

const ROWS = [1, 2, 3, 4, 5]

export function LedgerSkeleton() {
  return (
    <div aria-hidden className="rounded-ui border border-line bg-surface">
      {ROWS.map((row) => (
        <div key={row} className="flex items-center gap-6 border-b border-line px-4 py-3.5 last:border-0">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-12" />
        </div>
      ))}
    </div>
  )
}
