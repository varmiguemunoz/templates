import { MainContent } from '@/modules/core/components/shell/MainContent'
import { MobileHeader } from '@/modules/core/components/shell/MobileHeader'
import type { ShellProps } from '@/modules/core/components/shell/types'
import { VerticalNavigation } from '@/modules/core/components/shell/VerticalNavigation'

export function RailShell({ children, ...slots }: ShellProps) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh lg:block">
        <VerticalNavigation {...slots} />
      </aside>
      <MobileHeader {...slots} />
      <MainContent>{children}</MainContent>
    </div>
  )
}
