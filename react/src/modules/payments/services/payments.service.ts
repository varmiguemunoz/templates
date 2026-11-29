import { z } from 'zod'
import { http } from '@/modules/core/lib/http'

const productSchema = z.object({
  id: z.string(),
  kind: z.enum(['plan', 'pack']),
  name: z.string(),
  credits: z.number(),
  interval: z.enum(['month', 'year', 'lifetime']).nullable(),
  price: z.object({ amountInCents: z.number(), currency: z.string() }),
})

const catalogSchema = z.object({
  plans: z.array(productSchema),
  packs: z.array(productSchema),
})

const subscriptionStatusSchema = z.enum(['active', 'trialing', 'past_due', 'unpaid', 'canceled', 'incomplete', 'lifetime'])

const subscriptionInfoSchema = z.object({
  subscription: z
    .object({
      productId: z.string(),
      status: subscriptionStatusSchema,
      currentPeriodEnd: z.string().nullable(),
      cancelAtPeriodEnd: z.boolean(),
    })
    .nullable(),
  hasActivePlan: z.boolean(),
  canManageBilling: z.boolean(),
})

const stripeRedirectSchema = z.object({ url: z.url().startsWith('https://') })

export type Product = z.infer<typeof productSchema>
export type BillingInterval = NonNullable<Product['interval']>
export type Catalog = z.infer<typeof catalogSchema>
export type SubscriptionInfo = z.infer<typeof subscriptionInfoSchema>
export type SubscriptionStatus = z.infer<typeof subscriptionStatusSchema>

export const paymentsService = {
  getCatalog: async () => {
    const response = await http.get('/payments/catalog')
    return catalogSchema.parse(response.data)
  },

  getSubscription: async () => {
    const response = await http.get('/payments/subscription')
    return subscriptionInfoSchema.parse(response.data)
  },

  startCheckout: async (productId: string) => {
    const response = await http.post('/payments/checkout', { productId })
    return stripeRedirectSchema.parse(response.data)
  },

  openBillingPortal: async () => {
    const response = await http.post('/payments/portal')
    return stripeRedirectSchema.parse(response.data)
  },
}
