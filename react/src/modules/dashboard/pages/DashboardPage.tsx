import { useQuery } from '@tanstack/react-query'
import { authQueries } from '@/modules/auth'
import { PageHeader } from '@/modules/core/components/PageHeader'
import { useT } from '@/modules/core/lib/i18n'
import { AccountSummary } from '@/modules/dashboard/components/AccountSummary'
import { DemoActionPanel } from '@/modules/dashboard/components/DemoActionPanel'
import { dashboardMessages } from '@/modules/dashboard/messages'

export function DashboardPage() {
  const t = useT(dashboardMessages)
  const { data: currentUser } = useQuery(authQueries.currentUser())

  const firstName = currentUser?.name?.split(' ')[0]
  const title = firstName ? t('greeting', { name: firstName }) : t('home')

  return (
    <>
      <PageHeader title={title} description={t('description')} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <DemoActionPanel />
        <AccountSummary />
      </div>
    </>
  )
}
