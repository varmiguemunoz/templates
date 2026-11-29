import { Injectable, Logger } from '@nestjs/common'
import type Stripe from 'stripe'
import type { Product } from '@/modules/payments/domain/product'
import type { ProductCatalog } from '@/modules/payments/domain/product-catalog'
import { stripe } from '@/modules/payments/infrastructure/stripe/stripe.client'
import { type CatalogEntry, readCatalogFile } from './catalog-file'

const FIVE_MINUTES = 5 * 60_000

@Injectable()
export class StripeProductCatalog implements ProductCatalog {
  private readonly logger = new Logger(StripeProductCatalog.name)
  private readonly entries = readCatalogFile()
  private cachedProducts: Product[] = []
  private cacheExpiresAt = 0

  async list() {
    if (Date.now() < this.cacheExpiresAt) return this.cachedProducts

    this.cachedProducts = await this.loadProductsWithStripePrices()
    this.cacheExpiresAt = Date.now() + FIVE_MINUTES
    return this.cachedProducts
  }

  async find(productId: string) {
    const products = await this.list()
    return products.find((product) => product.id === productId) ?? null
  }

  private async loadProductsWithStripePrices() {
    const lookupKeys = this.entries.map((entry) => entry.lookupKey)
    const prices = await stripe.prices.list({ lookup_keys: lookupKeys, active: true, limit: 100 })

    const products: Product[] = []
    for (const entry of this.entries) {
      const price = prices.data.find((candidate) => candidate.lookup_key === entry.lookupKey)
      if (price) {
        products.push(toProduct(entry, price))
      } else {
        this.logger.warn(`No active Stripe price with lookup key "${entry.lookupKey}"`)
      }
    }
    return products
  }
}

function toProduct(entry: CatalogEntry, price: Stripe.Price): Product {
  return {
    id: entry.id,
    kind: entry.kind,
    name: entry.name,
    credits: entry.credits,
    interval: entry.kind === 'plan' ? entry.interval : null,
    price: { amountInCents: price.unit_amount ?? 0, currency: price.currency },
    gatewayPriceId: price.id,
  }
}
