import 'server-only'
import { appConfig } from '@/modules/core/lib/app-config'
import { type Theme, themeSchema } from '@/modules/core/theme/theme.schema'
import { themes } from '@/themes'

function loadTheme(themeName: string): Theme {
  const themeFile = themes[themeName]
  if (!themeFile) {
    const availableThemes = Object.keys(themes).join(', ')
    throw new Error(`Theme "${themeName}" does not exist. Available themes: ${availableThemes}`)
  }
  return themeSchema.parse(themeFile)
}

export const activeTheme = loadTheme(process.env.APP_THEME ?? appConfig.theme)
