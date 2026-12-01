import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  res.json({
    success: true,
    data: {
      status: 'ok',
      service: 'Pooja Bhandar API',
      version: '1.0.0',
      database: dbStatus,
      mongoConfigured: Boolean(process.env.MONGO_URI),
      timestamp: new Date().toISOString(),
    },
  });
});

export default router;
