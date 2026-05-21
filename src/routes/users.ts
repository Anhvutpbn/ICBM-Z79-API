import { Router, Response } from 'express';
import { z } from 'zod';
import { verifyJWT, AuthRequest } from '../middleware/auth';
import { User } from '../models/User';

const router = Router();

const UpdateUserSchema = z.object({
  name:   z.string().min(1).optional(),
  avatar: z.string().min(1).optional(),
}).refine(data => data.name !== undefined || data.avatar !== undefined, {
  message: 'Cần ít nhất một trường name hoặc avatar',
});

// GET /api/users/:id — lấy profile
router.get('/:id', verifyJWT, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.params.id).select('-passwordHash -refreshToken');
    if (!user) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Không tìm thấy user' } });
      return;
    }
    res.json({ success: true, data: { user } });
  } catch {
    res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: 'Lỗi máy chủ' } });
  }
});

// PUT /api/users/:id — cập nhật name, avatar (chỉ được sửa profile của chính mình)
router.put('/:id', verifyJWT, async (req: AuthRequest, res: Response): Promise<void> => {
  if (req.params.id !== req.userId) {
    res.status(403).json({ success: false, error: { code: 'FORBIDDEN', message: 'Không có quyền sửa profile này' } });
    return;
  }

  const parsed = UpdateUserSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: parsed.error.errors[0].message } });
    return;
  }

  try {
    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: parsed.data },
      { new: true, runValidators: true }
    ).select('-passwordHash -refreshToken');

    if (!user) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Không tìm thấy user' } });
      return;
    }

    res.json({ success: true, data: { user } });
  } catch {
    res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: 'Lỗi máy chủ' } });
  }
});

export default router;
