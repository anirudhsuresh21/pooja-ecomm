import { Router, Request, Response, NextFunction } from 'express';
import { Product } from '../models/Product';
import { createError } from '../middleware/errorHandler';

const router = Router();

// GET /api/products?page=1&limit=12&category=&search=&featured=
router.get('/', async (req: Request, res: Response) => {
  const page = Math.max(1, parseInt(req.query['page'] as string) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query['limit'] as string) || 12));
  const skip = (page - 1) * limit;

  const filter: Record<string, unknown> = { isActive: true };

  if (req.query['category']) {
    filter['category'] = req.query['category'];
  }
  if (req.query['featured'] === 'true') {
    filter['isFeatured'] = true;
  }
  if (req.query['search']) {
    filter['$text'] = { $search: req.query['search'] as string };
  }

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: products,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

// GET /api/products/:slug
router.get('/:slug', async (req: Request, res: Response, next: NextFunction) => {
  const product = await Product.findOne({ slug: req.params['slug'], isActive: true })
    .populate('category', 'name slug')
    .populate('subcategory', 'name slug')
    .populate('complementaryProducts', 'name slug price discountedPrice images')
    .lean();

  if (!product) return next(createError('Product not found', 404));
  res.json({ success: true, data: product });
});

export default router;
