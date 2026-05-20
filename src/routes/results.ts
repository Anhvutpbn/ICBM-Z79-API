import { Router, Response } from 'express';
import { verifyJWT, AuthRequest } from '../middleware/auth';

// TODO: implement in Sprint 2
const router = Router();

router.post('/', verifyJWT, (_req: AuthRequest, res: Response) => {
  res.json({ success: true, data: { message: 'TODO: submit game result' } });
});

router.get('/me', verifyJWT, (_req: AuthRequest, res: Response) => {
  res.json({ success: true, data: { message: 'TODO: get result history' } });
});

export default router;
