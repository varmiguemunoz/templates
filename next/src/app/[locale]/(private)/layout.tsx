import { Suspense } from 'react'
import { getNavigationItems } from '@/app/navigation'
import { UserMenu } from '@/modules/auth/components/UserMenu'
import { LocaleSwitch } from '@/modules/core/components/LocaleSwitch'
import { AppShell } from '@/modules/core/components/shell/AppShell'
import { BalanceStamp, BalanceStampSkeleton } from '@/modules/credits/components/BalanceStamp'

export default async function PrivateLayout({ children }: LayoutProps<'/[locale]'>) {
  const navigationItems = await getNavigationItems()

  const balance = (
    <Suspense fallback={<BalanceStampSkeleton />}>
      <BalanceStamp linksToCreditsPage />
    </Suspense>
  )

  const account = (
    <>
      <UserMenu />
      <LocaleSwitch onRail />
    </>
  )

  return (
    <AppShell navigationItems={navigationItems} balance={balance} account={account}>
      {children}
    </AppShell>
  )
}
