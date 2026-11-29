import 'server-only'
import Stripe from 'stripe'
import { serverEnv } from '@/modules/core/server/env'

let client: Stripe | undefined

export function stripe() {
  client ??= new Stripe(serverEnv().STRIPE_SECRET_KEY)
  return client
}
