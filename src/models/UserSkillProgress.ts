import { Schema, model, Document, Types } from 'mongoose';

export interface IUserSkillProgress extends Document {
  userId: Types.ObjectId;
  skillId: string;
  bestStars: number;
  totalPlays: number;
  lastPlayed?: Date;
}

const UserSkillProgressSchema = new Schema<IUserSkillProgress>({
  userId:     { type: Schema.Types.ObjectId, ref: 'User', required: true },
  skillId:    { type: String, required: true },
  bestStars:  { type: Number, default: 0 },
  totalPlays: { type: Number, default: 0 },
  lastPlayed: { type: Date },
});

UserSkillProgressSchema.index({ userId: 1, skillId: 1 }, { unique: true });

export const UserSkillProgress = model<IUserSkillProgress>('UserSkillProgress', UserSkillProgressSchema);
