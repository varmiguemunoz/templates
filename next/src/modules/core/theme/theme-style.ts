import 'server-only'
import type { CSSProperties } from 'react'
import { FONT_STACKS } from '@/modules/core/theme/font-stacks'
import type { Theme } from '@/modules/core/theme/theme.schema'

type CssVariables = Record<`--${string}`, string>

function toKebabCase(name: string) {
  return name.replace(/[A-Z0-9]+/g, (match) => `-${match.toLowerCase()}`)
}

function fontVariables(fonts: Theme['fonts']): CssVariables {
  return {
    '--app-font-display': FONT_STACKS[fonts.display],
    '--app-font-body': FONT_STACKS[fonts.body],
    '--app-font-label': FONT_STACKS[fonts.label],
    '--app-font-numeral': FONT_STACKS[fonts.numeral],
  }
}

function prefixedVariables(prefix: string, values: Record<string, string | number>): CssVariables {
  const variables: CssVariables = {}
  for (const [name, value] of Object.entries(values)) {
    variables[`--${prefix}${toKebabCase(name)}`] = String(value)
  }
  return variables
}

export function themeStyle(theme: Theme): CSSProperties {
  return {
    colorScheme: theme.colorScheme,
    fontSize: theme.rootFontSize,
    '--app-radius': theme.radius,
    ...fontVariables(theme.fonts),
    ...prefixedVariables('app-type-', theme.type),
    ...prefixedVariables('app-', theme.colors),
  } as CSSProperties
}
