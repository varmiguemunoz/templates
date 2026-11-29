import { Suspense } from 'react'
import { AccountSummary } from '@/modules/dashboard/components/AccountSummary'
import { DashboardHeader, DashboardHeaderFallback } from '@/modules/dashboard/components/DashboardHeader'
import { DemoActionPanel } from '@/modules/dashboard/components/DemoActionPanel'

export default function DashboardPage() {
  return (
    <>
      <Suspense fallback={<DashboardHeaderFallback />}>
        <DashboardHeader />
      </Suspense>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <DemoActionPanel />
        <AccountSummary />
      </div>
    </>
  )
}
