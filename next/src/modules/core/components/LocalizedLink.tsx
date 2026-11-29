'use client'

import Link from 'next/link'
import type { ComponentProps } from 'react'
import { localePath } from '@/modules/core/lib/i18n'
import { useLocale } from '@/modules/core/lib/LocaleProvider'

type LocalizedLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & { href: string }

export function LocalizedLink({ href, ...linkProps }: LocalizedLinkProps) {
  const locale = useLocale()
  return <Link href={localePath(locale, href)} {...linkProps} />
}
