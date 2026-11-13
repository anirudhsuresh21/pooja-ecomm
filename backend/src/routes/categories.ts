import { Router, Request, Response, NextFunction } from 'express';
import { Category } from '../models/Category';
import { createError } from '../middleware/errorHandler';

const router = Router();

// GET /api/categories
router.get('/', async (_req: Request, res: Response) => {
  const categories = await Category.find({ isActive: true })
    .sort({ sortOrder: 1, name: 1 })
    .lean();
  res.json({ success: true, data: categories });
});

// GET /api/categories/:slug
router.get('/:slug', async (req: Request, res: Response, next: NextFunction) => {
  const category = await Category.findOne({
    slug: req.params['slug'],
    isActive: true,
  }).lean();
  if (!category) return next(createError('Category not found', 404));
  res.json({ success: true, data: category });
});

export default router;
