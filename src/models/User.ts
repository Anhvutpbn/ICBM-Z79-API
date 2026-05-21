import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  name: string;
  avatar: string;
  passwordHash: string;
  refreshToken?: string | null;
}

const UserSchema = new Schema<IUser>(
  {
    email:        { type: String, required: true, unique: true, lowercase: true, trim: true },
    name:         { type: String, required: true, trim: true },
    avatar:       { type: String, default: '😊' },
    passwordHash: { type: String, required: true },
    refreshToken: { type: String, default: null },
  },
  { timestamps: true }
);

export const User = model<IUser>('User', UserSchema);
