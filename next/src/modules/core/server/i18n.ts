import 'server-only'
import { locale as readLocaleSegment } from 'next/root-params'
import { createTranslator, type Dictionary, type Locale, toLocale } from '@/modules/core/lib/i18n'

export async function getLocale(): Promise<Locale> {
  return toLocale(await readLocaleSegment())
}

export async function getT<Key extends string>(dictionary: Dictionary<Key>) {
  return createTranslator(dictionary, await getLocale())
}
