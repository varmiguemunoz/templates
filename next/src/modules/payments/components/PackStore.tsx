import { Skeleton } from '@/modules/core/design-system/Skeleton'
import { PackList } from '@/modules/payments/components/PackList'
import { getCatalog } from '@/modules/payments/server/catalog'

export async function PackStore() {
  const catalog = await getCatalog()
  return <PackList packs={catalog.packs} />
}

export function PackStoreSkeleton() {
  return (
    <div aria-hidden className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <Skeleton className="h-36" />
      <Skeleton className="h-36" />
      <Skeleton className="h-36" />
    </div>
  )
}
