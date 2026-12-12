import { Router, Request, Response, NextFunction } from 'express';
import { Flower } from '../models/Flower';
import { createError } from '../middleware/errorHandler';

const router = Router();

// GET /api/flowers
router.get('/', async (req: Request, res: Response) => {
  const filter: Record<string, any> = { isActive: true };
  if (req.query['category']) {
    filter['categoryId'] = String(req.query['category']);
  }
  if (req.query['search']) {
    const s = String(req.query['search']);
    filter['$or'] = [
      { name: { $regex: s, $options: 'i' } },
      { description: { $regex: s, $options: 'i' } },
      { tags: { $regex: s, $options: 'i' } },
    ];
  }

  const flowers = await Flower.find(filter).sort({ id: 1 }).lean();
  res.json({ success: true, data: flowers });
});

// GET /api/flowers/:slug
router.get('/:slug', async (req: Request, res: Response, next: NextFunction) => {
  const slugOrId = req.params['slug'];
  const flower = await Flower.findOne({
    $or: [{ slug: slugOrId }, { id: slugOrId }],
    isActive: true,
  }).lean();

  if (!flower) return next(createError('Flower not found', 404));
  res.json({ success: true, data: flower });
});

export default router;
