import { ensureUser } from '@/modules/auth/server/users'
import { requireUserId } from '@/modules/auth/server/session'
import { PageHeader } from '@/modules/core/components/PageHeader'
import { getT } from '@/modules/core/server/i18n'
import { dashboardMessages } from '@/modules/dashboard/messages'

export async function DashboardHeader() {
  const t = await getT(dashboardMessages)
  const user = await ensureUser(await requireUserId())

  const firstName = user.name?.split(' ')[0]
  const title = firstName ? t('greeting', { name: firstName }) : t('home')

  return <PageHeader title={title} description={t('description')} />
}

export async function DashboardHeaderFallback() {
  const t = await getT(dashboardMessages)
  return <PageHeader title={t('home')} description={t('description')} />
}
