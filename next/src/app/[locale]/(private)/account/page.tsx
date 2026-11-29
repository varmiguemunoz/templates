import { AccountProfile } from '@/modules/auth/components/AccountProfile'
import { authMessages } from '@/modules/auth/messages'
import { PageHeader } from '@/modules/core/components/PageHeader'
import { getT } from '@/modules/core/server/i18n'

export default async function AccountPage() {
  const t = await getT(authMessages)

  return (
    <>
      <PageHeader title={t('account')} description={t('accountDescription')} />
      <AccountProfile />
    </>
  )
}
