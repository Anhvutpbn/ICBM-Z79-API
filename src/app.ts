import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import authRouter        from './routes/auth';
import resultsRouter    from './routes/results';
import summaryRouter    from './routes/summary';
import leaderboardRouter from './routes/leaderboard';
import usersRouter      from './routes/users';
import stickersRouter   from './routes/stickers';
import logger from './utils/logger';
import { setupSwagger } from './swagger';

const app = express();

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',').map(o => o.trim())
  : '*';

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());

// Morgan streams access logs through winston
app.use(morgan('combined', {
  stream: { write: (msg) => logger.info(msg.trim()) },
  skip: (_req, res) => res.statusCode < 400 && process.env.NODE_ENV === 'production',
}));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: { code: 'RATE_LIMIT', message: 'Quá nhiều yêu cầu, thử lại sau' } },
}));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

setupSwagger(app);

app.use('/api/auth',        authRouter);
app.use('/api/results',     resultsRouter);
app.use('/api/summary',     summaryRouter);
app.use('/api/leaderboard', leaderboardRouter);
app.use('/api/users',       usersRouter);
app.use('/api/stickers',    stickersRouter);

export default app;
