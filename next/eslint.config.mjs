import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import boundaries from 'eslint-plugin-boundaries'

const allowedImportsByModule = {
  core: [],
  auth: ['core'],
  credits: ['core', 'auth'],
  payments: ['core', 'auth', 'credits'],
  dashboard: ['core', 'auth', 'credits', 'payments'],
}

const moduleNames = Object.keys(allowedImportsByModule)

const modulePolicies = moduleNames.map((name) => ({
  from: { element: { type: name } },
  allow: { to: { element: { types: [name, ...allowedImportsByModule[name], 'config'] } } },
}))

const appPolicy = {
  from: { element: { types: ['app', 'proxy'] } },
  allow: { to: { element: { types: ['app', ...moduleNames, 'config'] } } },
}

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts', '.agents/**', '.claude/**', '.opencode/**', '.impeccable/**']),
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries },
    settings: {
      'import/resolver': { typescript: true },
      'boundaries/elements': [
        ...moduleNames.map((name) => ({ type: name, pattern: `src/modules/${name}` })),
        { type: 'app', pattern: 'src/app' },
        { type: 'config', pattern: 'src/config' },
        { type: 'config', pattern: 'src/themes' },
        { type: 'proxy', pattern: 'src' },
      ],
    },
    rules: {
      'boundaries/dependencies': ['error', { default: 'disallow', policies: [...modulePolicies, appPolicy] }],
      'boundaries/no-unknown-files': 'error',
    },
  },
])
