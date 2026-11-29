import 'server-only'
import { clerkClient } from '@clerk/nextjs/server'
import { type UserDocument, UserModel, type UserProfile } from '@/modules/auth/server/user.model'
import { connectToDatabase } from '@/modules/core/server/database'

export async function ensureUser(userId: string): Promise<UserDocument> {
  await connectToDatabase()
  const existingUser = await UserModel.findById(userId).lean()
  if (existingUser) return existingUser

  const profile = await fetchClerkProfile(userId)
  return saveUserProfile(userId, profile)
}

export async function saveUserProfile(userId: string, profile: UserProfile): Promise<UserDocument> {
  await connectToDatabase()
  const update = { ...profile, $setOnInsert: { createdAt: new Date() } }
  return UserModel.findByIdAndUpdate(userId, update, { upsert: true, returnDocument: 'after' }).lean<UserDocument>().orFail()
}

export async function removeUser(userId: string) {
  await connectToDatabase()
  await UserModel.deleteOne({ _id: userId })
}

async function fetchClerkProfile(userId: string): Promise<UserProfile> {
  const clerk = await clerkClient()
  const user = await clerk.users.getUser(userId)

  return {
    email: user.primaryEmailAddress?.emailAddress ?? null,
    name: user.fullName,
    imageUrl: user.imageUrl,
  }
}
