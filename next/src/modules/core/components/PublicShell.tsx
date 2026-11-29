import type { ReactNode } from 'react'
import { LocaleSwitch } from '@/modules/core/components/LocaleSwitch'
import { LocalizedLink } from '@/modules/core/components/LocalizedLink'
import { SkipToContentLink } from '@/modules/core/components/SkipToContentLink'
import { appConfig } from '@/modules/core/lib/app-config'

interface PublicShellProps {
  headerAction?: ReactNode
  children: ReactNode
}

export function PublicShell({ headerAction, children }: PublicShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipToContentLink />

      <header className="border-b border-line bg-surface px-4 sm:px-8">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4">
          <LocalizedLink href="/" className="title-display rounded-ui text-xl">
            {appConfig.name}
          </LocalizedLink>
          <div className="flex items-center gap-3">
            <LocaleSwitch />
            {headerAction}
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="flex-1 px-4 py-10 outline-none sm:px-8 lg:py-16">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  )
}
