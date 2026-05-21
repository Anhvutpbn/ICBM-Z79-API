import { Router, Response } from 'express';
import { z } from 'zod';
import { verifyJWT, AuthRequest } from '../middleware/auth';
import { GameResult } from '../models/GameResult';
import { UserSkillProgress } from '../models/UserSkillProgress';
import { UserSticker } from '../models/UserSticker';

const router = Router();

const TOTAL_STICKERS = 60;

const ResultSchema = z.object({
  skillId:        z.string().min(1),
  levelId:        z.number().int().positive(),
  score:          z.number().int().min(0),
  totalQuestions: z.number().int().positive().default(10),
  stars:          z.number().int().min(1).max(3),
  durationMs:     z.number().int().positive().optional(),
});

// POST /api/results
router.post('/', verifyJWT, async (req: AuthRequest, res: Response): Promise<void> => {
  const parsed = ResultSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: parsed.error.errors[0].message } });
    return;
  }

  const { skillId, levelId, score, totalQuestions, stars, durationMs } = parsed.data;
  const userId = req.userId!;

  try {
    const result = await GameResult.create({ userId, skillId, levelId, score, totalQuestions, stars, durationMs });

    await UserSkillProgress.findOneAndUpdate(
      { userId, skillId },
      {
        $max: { bestStars: stars },
        $inc: { totalPlays: 1 },
        $set: { lastPlayed: new Date() },
      },
      { upsert: true, new: true }
    );

    // Mở sticker ngẫu nhiên khi đạt 3★
    let newStickerIndex: number | null = null;
    if (stars === 3) {
      const unlocked = await UserSticker.find({ userId }, { stickerIndex: 1, _id: 0 });
      const unlockedSet = new Set(unlocked.map(s => s.stickerIndex));
      const locked = Array.from({ length: TOTAL_STICKERS }, (_, i) => i)
        .filter(i => !unlockedSet.has(i));

      if (locked.length > 0) {
        newStickerIndex = locked[Math.floor(Math.random() * locked.length)];
        await UserSticker.create({ userId, stickerIndex: newStickerIndex });
      }
    }

    res.status(201).json({ success: true, data: { result, newStickerIndex } });
  } catch {
    res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: 'Lỗi máy chủ' } });
  }
});

// GET /api/results/me?page=1&limit=20&skillId=f01
router.get('/me', verifyJWT, async (req: AuthRequest, res: Response): Promise<void> => {
  const page  = Math.max(1, parseInt(req.query.page  as string) || 1);
  const limit = Math.min(100, parseInt(req.query.limit as string) || 20);
  const skillId = req.query.skillId as string | undefined;
  const userId = req.userId!;

  try {
    const filter: Record<string, unknown> = { userId };
    if (skillId) filter.skillId = skillId;

    const [results, total] = await Promise.all([
      GameResult.find(filter)
        .sort({ completedAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      GameResult.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        results,
        pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
      },
    });
  } catch {
    res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: 'Lỗi máy chủ' } });
  }
});

export default router;
