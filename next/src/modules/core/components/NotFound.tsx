import { LuMapPinOff } from 'react-icons/lu'
import { StateMessage } from '@/modules/core/components/StateMessage'
import { ButtonLink } from '@/modules/core/design-system/Button'
import { coreMessages } from '@/modules/core/messages'
import { getT } from '@/modules/core/server/i18n'

export async function NotFound() {
  const t = await getT(coreMessages)

  const homeLink = (
    <ButtonLink href="/" variant="secondary">
      {t('backHome')}
    </ButtonLink>
  )

  return (
    <StateMessage
      headingLevel="h1"
      icon={<LuMapPinOff aria-hidden className="size-5" />}
      title={t('notFoundTitle')}
      body={t('notFoundBody')}
      action={homeLink}
    />
  )
}
