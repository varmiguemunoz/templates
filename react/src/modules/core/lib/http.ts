import { getToken } from '@clerk/react'
import axios, { type InternalAxiosRequestConfig, isAxiosError } from 'axios'
import { env } from '@/modules/core/lib/env'

export const UNAUTHORIZED_EVENT = 'unauthorized'
export const PAYMENT_REQUIRED_EVENT = 'payment-required'

export interface PaymentRequiredDetail {
  required: number
  balance: number
}

export const httpEvents = new EventTarget()

export const http = axios.create({ baseURL: env.VITE_API_URL, timeout: 20_000 })

http.interceptors.request.use(addSessionToken)
http.interceptors.response.use(undefined, announceFailedRequest)

async function addSessionToken(config: InternalAxiosRequestConfig) {
  const token = await getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
}

function announceFailedRequest(error: unknown) {
  if (isAxiosError(error)) {
    const status = error.response?.status

    if (status === 401) {
      httpEvents.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
    }

    if (status === 402) {
      const detail = readPaymentRequiredDetail(error.response?.data)
      httpEvents.dispatchEvent(new CustomEvent(PAYMENT_REQUIRED_EVENT, { detail }))
    }
  }

  return Promise.reject(error)
}

function readPaymentRequiredDetail(data: unknown): PaymentRequiredDetail {
  const body = (data ?? {}) as Partial<PaymentRequiredDetail>
  return { required: body.required ?? 0, balance: body.balance ?? 0 }
}
