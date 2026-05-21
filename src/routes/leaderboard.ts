import { Router, Response, Request } from 'express';
import { UserSkillProgress } from '../models/UserSkillProgress';

const router = Router();

// GET /api/leaderboard — top 20 theo tổng sao
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    const leaderboard = await UserSkillProgress.aggregate([
      {
        $group: {
          _id:         '$userId',
          totalStars:  { $sum: '$bestStars' },
          totalSkills: { $sum: 1 },
        },
      },
      { $sort: { totalStars: -1 } },
      { $limit: 20 },
      {
        $lookup: {
          from:         'users',
          localField:   '_id',
          foreignField: '_id',
          as:           'user',
        },
      },
      { $unwind: '$user' },
      {
        $project: {
          _id:         0,
          userId:      '$_id',
          name:        '$user.name',
          avatar:      '$user.avatar',
          totalStars:  1,
          totalSkills: 1,
        },
      },
    ]);

    res.json({ success: true, data: { leaderboard } });
  } catch {
    res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: 'Lỗi máy chủ' } });
  }
});

export default router;
