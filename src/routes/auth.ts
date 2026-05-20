import { Router, Request, Response } from 'express';

// TODO: implement in Sprint 1
const router = Router();

router.post('/register', (_req: Request, res: Response) => {
  res.json({ success: true, data: { message: 'TODO: register' } });
});

router.post('/login', (_req: Request, res: Response) => {
  res.json({ success: true, data: { message: 'TODO: login' } });
});

router.post('/refresh', (_req: Request, res: Response) => {
  res.json({ success: true, data: { message: 'TODO: refresh token' } });
});

router.post('/logout', (_req: Request, res: Response) => {
  res.json({ success: true, data: { message: 'TODO: logout' } });
});

router.get('/me', (_req: Request, res: Response) => {
  res.json({ success: true, data: { message: 'TODO: get current user' } });
});

export default router;
