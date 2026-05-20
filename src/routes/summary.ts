import { Router, Response } from 'express';
import { verifyJWT, AuthRequest } from '../middleware/auth';

// TODO: implement in Sprint 3
const router = Router();

router.get('/me',         verifyJWT, (_req: AuthRequest, res: Response) => {
  res.json({ success: true, data: { message: 'TODO: overall summary' } });
});

router.get('/me/skills',  verifyJWT, (_req: AuthRequest, res: Response) => {
  res.json({ success: true, data: { message: 'TODO: per-skill progress' } });
});

router.get('/me/streak',  verifyJWT, (_req: AuthRequest, res: Response) => {
  res.json({ success: true, data: { message: 'TODO: streak' } });
});

router.get('/me/weekly',  verifyJWT, (_req: AuthRequest, res: Response) => {
  res.json({ success: true, data: { message: 'TODO: weekly chart data' } });
});

router.get('/leaderboard', (_req, res: Response) => {
  res.json({ success: true, data: { message: 'TODO: leaderboard top 20' } });
});

export default router;
