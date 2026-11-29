import { useNavigationItems } from '@/app/useNavigationItems'
import { useRedirectToSignInWhenUnauthorized, UserMenu } from '@/modules/auth'
import { LocaleSwitch } from '@/modules/core/components/LocaleSwitch'
import { AppShell } from '@/modules/core/components/shell/AppShell'
import { BalanceStamp, InsufficientCreditsModal } from '@/modules/credits'

export function PrivateLayout() {
  useRedirectToSignInWhenUnauthorized()
  const navigationItems = useNavigationItems()

  const balance = <BalanceStamp linksToCreditsPage />
  const account = (
    <>
      <UserMenu />
      <LocaleSwitch onRail />
    </>
  )

  return (
    <>
      <AppShell navigationItems={navigationItems} balance={balance} account={account} />
      <InsufficientCreditsModal />
    </>
  )
}
