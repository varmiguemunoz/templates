import type { Product } from './product'

export const PRODUCT_CATALOG = Symbol('ProductCatalog')

export interface ProductCatalog {
  list(): Promise<Product[]>
  find(productId: string): Promise<Product | null>
}
