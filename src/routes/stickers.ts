import { Router, Response } from 'express';
import { verifyJWT, AuthRequest } from '../middleware/auth';
import { UserSticker } from '../models/UserSticker';

const router = Router();

// GET /api/stickers/me — danh sách sticker đã mở
router.get('/me', verifyJWT, async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.userId!;
  try {
    const stickers = await UserSticker.find({ userId })
      .sort({ unlockedAt: 1 })
      .select('stickerIndex unlockedAt -_id');

    res.json({
      success: true,
      data: {
        unlockedIndices: stickers.map(s => s.stickerIndex),
        count: stickers.length,
      },
    });
  } catch {
    res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: 'Lỗi máy chủ' } });
  }
});

export default router;
