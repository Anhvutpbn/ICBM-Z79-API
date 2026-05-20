import { Schema, model, Document, Types } from 'mongoose';

export interface IGameResult extends Document {
  userId: Types.ObjectId;
  skillId: string;
  levelId: number;
  score: number;
  totalQuestions: number;
  stars: number;
  durationMs?: number;
  completedAt: Date;
}

const GameResultSchema = new Schema<IGameResult>({
  userId:         { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  skillId:        { type: String, required: true },
  levelId:        { type: Number, required: true },
  score:          { type: Number, required: true },
  totalQuestions: { type: Number, default: 10 },
  stars:          { type: Number, required: true, min: 1, max: 3 },
  durationMs:     { type: Number },
  completedAt:    { type: Date, default: Date.now },
});

GameResultSchema.index({ userId: 1, completedAt: -1 });
GameResultSchema.index({ userId: 1, skillId: 1 });

export const GameResult = model<IGameResult>('GameResult', GameResultSchema);
