import { SessionButton } from '@/modules/auth/components/SessionButton'
import { PublicShell } from '@/modules/core/components/PublicShell'

export default function PublicLayout({ children }: LayoutProps<'/[locale]'>) {
  return <PublicShell headerAction={<SessionButton />}>{children}</PublicShell>
}
