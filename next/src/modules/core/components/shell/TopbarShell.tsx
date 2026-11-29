import { AppName } from '@/modules/core/components/shell/AppName'
import { MainContent } from '@/modules/core/components/shell/MainContent'
import { MobileHeader } from '@/modules/core/components/shell/MobileHeader'
import { NavigationLink } from '@/modules/core/components/shell/NavigationLink'
import type { ShellProps } from '@/modules/core/components/shell/types'
import { coreMessages } from '@/modules/core/messages'
import { getT } from '@/modules/core/server/i18n'

export async function TopbarShell({ children, ...slots }: ShellProps) {
  const t = await getT(coreMessages)

  return (
    <div className="min-h-dvh">
      <header data-surface="rail" className="hidden bg-rail px-12 text-rail-ink lg:block">
        <div className="mx-auto flex h-24 max-w-6xl items-center gap-10">
          <AppName />

          <nav aria-label={t('navigation')} className="flex-1">
            <ul className="flex items-center gap-1">
              {slots.navigationItems.map((item) => (
                <li key={item.path}>
                  <NavigationLink item={item} />
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            {slots.balance}
            {slots.account}
          </div>
        </div>
      </header>

      <MobileHeader {...slots} />
      <MainContent>{children}</MainContent>
    </div>
  )
}
