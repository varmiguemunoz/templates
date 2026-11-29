'use client'

import { usePathname } from 'next/navigation'
import { LocalizedLink } from '@/modules/core/components/LocalizedLink'
import type { NavigationItem } from '@/modules/core/components/shell/types'
import { localePath } from '@/modules/core/lib/i18n'
import { useLocale } from '@/modules/core/lib/LocaleProvider'
import { cn } from '@/modules/core/utils/cn'

const activeClasses = 'bg-rail-raised font-semibold text-rail-ink'
const idleClasses = 'text-rail-muted hover:bg-rail-raised/60 hover:text-rail-ink'

function useIsActive(item: NavigationItem) {
  const pathname = usePathname()
  const itemPath = localePath(useLocale(), item.path)

  if (item.matchExactPath) return pathname === itemPath
  return pathname === itemPath || pathname.startsWith(`${itemPath}/`)
}

export function NavigationLink({ item, onClick }: { item: NavigationItem; onClick?: () => void }) {
  const isActive = useIsActive(item)

  return (
    <LocalizedLink
      href={item.path}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={cn('flex h-10 items-center gap-3 rounded-ui px-3 text-sm transition-colors', isActive ? activeClasses : idleClasses)}
    >
      <span aria-hidden className="text-lg">
        {item.icon}
      </span>
      {item.label}
    </LocalizedLink>
  )
}
