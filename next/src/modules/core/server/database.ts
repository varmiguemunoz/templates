import 'server-only'
import mongoose from 'mongoose'
import { io } from 'next/cache'
import { serverEnv } from '@/modules/core/server/env'

const globalForMongoose = globalThis as typeof globalThis & { mongooseConnection?: Promise<typeof mongoose> }

export async function connectToDatabase() {
  await io()
  globalForMongoose.mongooseConnection ??= mongoose.connect(serverEnv().MONGODB_URI)
  return globalForMongoose.mongooseConnection
}
