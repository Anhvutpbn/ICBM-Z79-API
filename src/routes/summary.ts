import { Router, Response } from 'express';
import { Types } from 'mongoose';
import { verifyJWT, AuthRequest } from '../middleware/auth';
import { GameResult } from '../models/GameResult';
import { UserSkillProgress } from '../models/UserSkillProgress';

const router = Router();

function toDateStr(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function calcStreak(playDates: string[]): number {
  if (playDates.length === 0) return 0;
  const dateSet = new Set(playDates);
  const today = new Date();
  const todayStr = toDateStr(new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())));
  // Grace period: nếu hôm nay chưa chơi, tính streak từ hôm qua
  const startOffset = dateSet.has(todayStr) ? 0 : 1;
  let streak = 0;
  for (let i = startOffset; i < 365; i++) {
    const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - i));
    if (dateSet.has(toDateStr(d))) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

// GET /api/summary/me — tổng quan tiến độ
router.get('/me', verifyJWT, async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.userId!;
  try {
    const [skills, totalGames] = await Promise.all([
      UserSkillProgress.find({ userId }),
      GameResult.countDocuments({ userId }),
    ]);

    const totalStars  = skills.reduce((sum, s) => sum + s.bestStars, 0);
    const maxStars    = skills.length * 3;

    res.json({
      success: true,
      data: {
        totalSkills:        skills.length,
        totalGames,
        totalStars,
        maxPossibleStars:   maxStars,
        completionPercent:  maxStars > 0 ? Math.round((totalStars / maxStars) * 100) : 0,
      },
    });
  } catch {
    res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: 'Lỗi máy chủ' } });
  }
});

// GET /api/summary/me/skills — tiến độ từng skill
router.get('/me/skills', verifyJWT, async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.userId!;
  try {
    const skills = await UserSkillProgress.find({ userId }).sort({ skillId: 1 });
    res.json({ success: true, data: { skills } });
  } catch {
    res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: 'Lỗi máy chủ' } });
  }
});

// GET /api/summary/me/streak — chuỗi ngày học liên tiếp
router.get('/me/streak', verifyJWT, async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.userId!;
  try {
    const results = await GameResult.find({ userId }, { completedAt: 1 });
    const playDates = [...new Set(results.map(r => toDateStr(new Date(r.completedAt))))];
    const streak = calcStreak(playDates);
    res.json({ success: true, data: { streak } });
  } catch {
    res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: 'Lỗi máy chủ' } });
  }
});

// GET /api/summary/me/weekly — thống kê 7 ngày gần nhất
router.get('/me/weekly', verifyJWT, async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.userId!;
  try {
    const since = new Date();
    since.setUTCDate(since.getUTCDate() - 6);
    since.setUTCHours(0, 0, 0, 0);

    const weekly = await GameResult.aggregate([
      { $match: { userId: new Types.ObjectId(userId), completedAt: { $gte: since } } },
      {
        $group: {
          _id:   { $dateToString: { format: '%Y-%m-%d', date: '$completedAt', timezone: 'UTC' } },
          games: { $sum: 1 },
          stars: { $sum: '$stars' },
        },
      },
      { $sort: { _id: 1 } },
      { $project: { _id: 0, date: '$_id', games: 1, stars: 1 } },
    ]);

    res.json({ success: true, data: { weekly } });
  } catch {
    res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: 'Lỗi máy chủ' } });
  }
});

export default router;
