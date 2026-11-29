import 'server-only'
import { io } from 'next/cache'
import type Stripe from 'stripe'
import { z } from 'zod'
import catalogFile from '@/config/catalog.json'
import type { Catalog, Product } from '@/modules/payments/lib/types'
import { stripe } from '@/modules/payments/server/stripe'

const FIVE_MINUTES = 5 * 60_000

const commonFields = {
  id: z.string(),
  name: z.string(),
  credits: z.number().int().positive(),
  lookupKey: z.string(),
}

const planSchema = z.object({ ...commonFields, kind: z.literal('plan'), interval: z.enum(['month', 'year', 'lifetime']) })
const packSchema = z.object({ ...commonFields, kind: z.literal('pack') })
const catalogFileSchema = z.object({ products: z.array(z.discriminatedUnion('kind', [planSchema, packSchema])) })

type CatalogEntry = z.infer<typeof catalogFileSchema>['products'][number]

export interface PricedProduct extends Product {
  stripePriceId: string
}

const catalogEntries = catalogFileSchema.parse(catalogFile).products

let cachedProducts: PricedProduct[] = []
let cacheExpiresAt = 0

export async function listProducts() {
  await io()
  if (Date.now() < cacheExpiresAt) return cachedProducts

  cachedProducts = await loadProductsWithStripePrices()
  cacheExpiresAt = Date.now() + FIVE_MINUTES
  return cachedProducts
}

export async function findProduct(productId: string) {
  const products = await listProducts()
  return products.find((product) => product.id === productId) ?? null
}

export async function getCatalog(): Promise<Catalog> {
  const products = (await listProducts()).map(toPublicProduct)
  return {
    plans: products.filter((product) => product.kind === 'plan'),
    packs: products.filter((product) => product.kind === 'pack'),
  }
}

async function loadProductsWithStripePrices() {
  const lookupKeys = catalogEntries.map((entry) => entry.lookupKey)
  const prices = await stripe().prices.list({ lookup_keys: lookupKeys, active: true, limit: 100 })

  const products: PricedProduct[] = []
  for (const entry of catalogEntries) {
    const price = prices.data.find((candidate) => candidate.lookup_key === entry.lookupKey)
    if (price) {
      products.push(toPricedProduct(entry, price))
    } else {
      console.warn(`No active Stripe price with lookup key "${entry.lookupKey}"`)
    }
  }
  return products
}

function toPricedProduct(entry: CatalogEntry, price: Stripe.Price): PricedProduct {
  return {
    id: entry.id,
    kind: entry.kind,
    name: entry.name,
    credits: entry.credits,
    interval: entry.kind === 'plan' ? entry.interval : null,
    price: { amountInCents: price.unit_amount ?? 0, currency: price.currency },
    stripePriceId: price.id,
  }
}

function toPublicProduct(product: PricedProduct): Product {
  return {
    id: product.id,
    kind: product.kind,
    name: product.name,
    credits: product.credits,
    interval: product.interval,
    price: product.price,
  }
}

export function isSubscription(product: Product) {
  return product.kind === 'plan' && product.interval !== 'lifetime'
}
