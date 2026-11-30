import 'dotenv/config';
import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/database';
import { errorHandler } from './middleware/errorHandler';
import { notFound } from './middleware/notFound';

// Route imports
import healthRouter from './routes/health';
import authRouter from './routes/auth';
import productRouter from './routes/products';
import categoryRouter from './routes/categories';
import checkoutRouter from './routes/checkout';
import uploadRouter from './routes/upload';
import campaignsRouter from './routes/campaigns';
import reviewsRouter from './routes/reviews';
import couponsRouter from './routes/coupons';
import panditsRouter from './routes/pandits';
import subscriptionsRouter from './routes/subscriptions';

const app = express();

// ─── Security & Utility Middleware ────────────────────────────────────────────
app.set('etag', false);
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  next();
});
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ─── Rate Limiting ────────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/products', productRouter);
app.use('/api/categories', categoryRouter);
app.use('/api/checkout', checkoutRouter);
app.use('/api/upload', uploadRouter);
app.use('/api/campaigns', campaignsRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/coupons', couponsRouter);
app.use('/api/pandits', panditsRouter);
app.use('/api/subscriptions', subscriptionsRouter);

// ─── Error Handling ───────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Start ────────────────────────────────────────────────────────────────────
const PORT = parseInt(process.env.PORT || '5000', 10);

if (!process.env.VERCEL && !process.env.NEXT_RUNTIME) {
  (async () => {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🕉  Pooja Bhandar API running on port ${PORT} [${process.env.NODE_ENV || 'development'}]`);
    });
  })();
}

export { connectDB };
export default app;
