import type { Product } from './product'

export const PAYMENT_GATEWAY = Symbol('PaymentGateway')

export interface CheckoutRequest {
  product: Product
  userId: string
  customerId: string | null
  successUrl: string
  cancelUrl: string
}

export interface PaymentGateway {
  createCheckout(request: CheckoutRequest): Promise<{ url: string }>
  createPortal(customerId: string, returnUrl: string): Promise<{ url: string }>
}
