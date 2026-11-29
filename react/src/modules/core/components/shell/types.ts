import type { ReactNode } from 'react'

export interface NavigationItem {
  path: string
  label: string
  icon: ReactNode
  matchExactPath?: boolean
}

export interface ShellProps {
  navigationItems: NavigationItem[]
  balance: ReactNode
  account: ReactNode
}
