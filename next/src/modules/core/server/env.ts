import 'server-only'
import { z } from 'zod'

const serverEnvSchema = z.object({
  APP_URL: z.url(),
  MONGODB_URI: z.string().min(1),
  CLERK_SECRET_KEY: z.string().startsWith('sk_'),
  CLERK_WEBHOOK_SIGNING_SECRET: z.string().min(1),
  STRIPE_SECRET_KEY: z.string().startsWith('sk_'),
  STRIPE_WEBHOOK_SECRET: z.string().startsWith('whsec_'),
  FREE_CREDITS: z.coerce.number().int().min(0).default(10),
})

export type ServerEnv = z.infer<typeof serverEnvSchema>

let parsedEnv: ServerEnv | undefined

export function serverEnv(): ServerEnv {
  parsedEnv ??= parseServerEnv()
  return parsedEnv
}

function parseServerEnv() {
  const result = serverEnvSchema.safeParse(process.env)
  if (result.success) return result.data

  throw new Error('Invalid environment variables:\n' + z.prettifyError(result.error))
}
