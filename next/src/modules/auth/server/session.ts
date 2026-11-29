import 'server-only'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { localePath } from '@/modules/core/lib/i18n'
import { getLocale } from '@/modules/core/server/i18n'

export async function requireUserId() {
  const { userId } = await auth()
  if (userId) return userId

  redirect(localePath(await getLocale(), '/sign-in'))
}
