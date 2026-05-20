import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import authRouter from './routes/auth';
import resultsRouter from './routes/results';
import summaryRouter from './routes/summary';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/api/auth',    authRouter);
app.use('/api/results', resultsRouter);
app.use('/api/summary', summaryRouter);

export default app;
