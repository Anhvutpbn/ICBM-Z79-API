import { Schema, model, Document, Types } from 'mongoose';

export interface IUserSticker extends Document {
  userId: Types.ObjectId;
  stickerIndex: number;
  unlockedAt: Date;
}

const UserStickerSchema = new Schema<IUserSticker>({
  userId:       { type: Schema.Types.ObjectId, ref: 'User', required: true },
  stickerIndex: { type: Number, required: true, min: 0, max: 59 },
  unlockedAt:   { type: Date, default: Date.now },
});

UserStickerSchema.index({ userId: 1, stickerIndex: 1 }, { unique: true });
UserStickerSchema.index({ userId: 1 });

export const UserSticker = model<IUserSticker>('UserSticker', UserStickerSchema);
