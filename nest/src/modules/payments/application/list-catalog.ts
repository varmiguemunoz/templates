import type { Product } from '@/modules/payments/domain/product'
import type { ProductCatalog } from '@/modules/payments/domain/product-catalog'

export class ListCatalog {
  constructor(private readonly catalog: ProductCatalog) {}

  async execute() {
    const products = await this.catalog.list()
    const publicProducts = products.map(toPublicProduct)

    return {
      plans: publicProducts.filter((product) => product.kind === 'plan'),
      packs: publicProducts.filter((product) => product.kind === 'pack'),
    }
  }
}

function toPublicProduct(product: Product) {
  return {
    id: product.id,
    kind: product.kind,
    name: product.name,
    credits: product.credits,
    interval: product.interval,
    price: product.price,
  }
}
