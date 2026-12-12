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
import adminRouter from './routes/admin';
import kitsRouter from './routes/kits';
import flowersRouter from './routes/flowers';

const app = express();
app.set('trust proxy', 1);

// ─── Security & Utility Middleware ────────────────────────────────────────────
app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow same-origin requests (no Origin header), localhost dev, configured FRONTEND_URL, and Vercel preview/prod domains
      if (
        !origin ||
        origin.startsWith('http://localhost:') ||
        origin.startsWith('http://127.0.0.1:') ||
        origin.endsWith('.vercel.app') ||
        (process.env.FRONTEND_URL && origin === process.env.FRONTEND_URL)
      ) {
        callback(null, true);
      } else {
        callback(null, true);
      }
    },
    credentials: true,
  })
);
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Ensure MongoDB connection is ready on Vercel serverless cold starts (skip for /api/health)
app.use('/api', async (req, _res, next) => {
  if (req.path === '/health' || req.path === '/health/') {
    return next();
  }
  try {
    await connectDB();
  } catch (err) {
    console.error('MongoDB connectDB middleware error:', err);
  }
  next();
});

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
app.use('/api/kits', kitsRouter);
app.use('/api/flowers', flowersRouter);
app.use('/api/admin', adminRouter);

// ─── Error Handling ───────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Start ────────────────────────────────────────────────────────────────────
const PORT = parseInt(process.env.PORT || '5000', 10);

if (!process.env.VERCEL) {
  (async () => {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🕉  Pooja Bhandar API running on port ${PORT} [${process.env.NODE_ENV}]`);
    });
  })();
}

export default app;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Object.assign(app, { default: app });
}
