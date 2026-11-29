import { getT } from '@/modules/core/server/i18n'
import { coreMessages } from '@/modules/core/messages'

export async function SkipToContentLink() {
  const t = await getT(coreMessages)

  return (
    <a
      href="#main"
      className="sr-only z-50 rounded-ui bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {t('skipToContent')}
    </a>
  )
}
