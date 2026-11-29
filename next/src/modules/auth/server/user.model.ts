import 'server-only'
import { type Model, model, models, Schema } from 'mongoose'

export interface UserProfile {
  email: string | null
  name: string | null
  imageUrl: string | null
}

export interface UserDocument extends UserProfile {
  _id: string
  createdAt: Date
}

const userSchema = new Schema<UserDocument>(
  {
    _id: { type: String, required: true },
    email: { type: String, default: null },
    name: { type: String, default: null },
    imageUrl: { type: String, default: null },
    createdAt: { type: Date, required: true },
  },
  { versionKey: false },
)

export const UserModel = (models.User as Model<UserDocument> | undefined) ?? model<UserDocument>('User', userSchema)
