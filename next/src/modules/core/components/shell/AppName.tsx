import { LocalizedLink } from '@/modules/core/components/LocalizedLink'
import { appConfig } from '@/modules/core/lib/app-config'

export function AppName({ onClick }: { onClick?: () => void }) {
  return (
    <LocalizedLink href="/" onClick={onClick} className="title-display rounded-ui px-2 text-xl">
      {appConfig.name}
    </LocalizedLink>
  )
}
