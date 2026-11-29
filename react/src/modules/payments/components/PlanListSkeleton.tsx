import { Skeleton } from '@/modules/core/design-system/Skeleton'

export function PlanListSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden>
      <Skeleton className="h-10 w-72" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((key) => (
          <div key={key} className="flex flex-col gap-6 rounded-ui border border-line bg-surface p-6">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-10 w-36" />
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-10" />
          </div>
        ))}
      </div>
    </div>
  )
}
