import { RailShell } from '@/modules/core/components/shell/RailShell'
import { TopbarShell } from '@/modules/core/components/shell/TopbarShell'
import type { ShellProps } from '@/modules/core/components/shell/types'
import { SkipToContentLink } from '@/modules/core/components/SkipToContentLink'
import { activeTheme } from '@/modules/core/theme/active-theme'

export function AppShell(props: ShellProps) {
  return (
    <>
      <SkipToContentLink />
      {activeTheme.layout === 'topbar' ? <TopbarShell {...props} /> : <RailShell {...props} />}
    </>
  )
}
