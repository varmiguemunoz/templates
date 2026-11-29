import type { UserJSON } from '@clerk/nextjs/server'
import { verifyWebhook } from '@clerk/nextjs/webhooks'
import type { NextRequest } from 'next/server'
import type { UserProfile } from '@/modules/auth/server/user.model'
import { removeUser, saveUserProfile } from '@/modules/auth/server/users'
import { serverEnv } from '@/modules/core/server/env'

export async function POST(request: NextRequest) {
  let event: Awaited<ReturnType<typeof verifyWebhook>>
  try {
    event = await verifyWebhook(request, { signingSecret: serverEnv().CLERK_WEBHOOK_SIGNING_SECRET })
  } catch {
    return Response.json({ message: 'Invalid webhook signature' }, { status: 400 })
  }

  if (event.type === 'user.created' || event.type === 'user.updated') {
    await saveUserProfile(event.data.id, toUserProfile(event.data))
  }

  if (event.type === 'user.deleted' && event.data.id) {
    await removeUser(event.data.id)
  }

  return Response.json({ received: true })
}

function toUserProfile(user: UserJSON): UserProfile {
  const primaryEmail = user.email_addresses.find((email) => email.id === user.primary_email_address_id)
  const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ')

  return {
    email: primaryEmail?.email_address ?? null,
    name: fullName || null,
    imageUrl: user.image_url,
  }
}
