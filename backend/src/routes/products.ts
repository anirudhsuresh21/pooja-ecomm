import { Router, Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { Product } from '../models/Product';
import { Category } from '../models/Category';
import { Brand } from '../models/Brand';
import { createError } from '../middleware/errorHandler';

const router = Router();

// GET /api/products?page=1&limit=24&category=&search=&featured=
router.get('/', async (req: Request, res: Response) => {
  const page = Math.max(1, parseInt(req.query['page'] as string) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query['limit'] as string) || 24));
  const skip = (page - 1) * limit;

  const filter: Record<string, any> = { isActive: true };

  // Category filter by slug or ID
  if (req.query['category']) {
    const catParam = req.query['category'] as string;
    if (mongoose.isValidObjectId(catParam)) {
      filter['category'] = catParam;
    } else {
      const cat = await Category.findOne({ slug: catParam });
      if (cat) filter['category'] = cat._id;
    }
  }

  if (req.query['featured'] === 'true') {
    filter['isFeatured'] = true;
  }

  if (req.query['brand']) {
    const b = String(req.query['brand']).trim();
    filter['$and'] = filter['$and'] || [];
    filter['$and'].push({
      $or: [
        { brand: { $regex: b, $options: 'i' } },
        { name: { $regex: b, $options: 'i' } },
        { tags: { $regex: b, $options: 'i' } },
      ],
    });
  }

  // Flexible Regex or Text Search
  if (req.query['search']) {
    const s = req.query['search'] as string;
    filter['$or'] = [
      { name: { $regex: s, $options: 'i' } },
      { description: { $regex: s, $options: 'i' } },
      { tags: { $regex: s, $options: 'i' } },
    ];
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

// GET /api/products/brands
router.get('/brands', async (_req: Request, res: Response) => {
  const brands = await Brand.find({ isActive: true }).sort({ name: 1 }).lean();
  res.json({ success: true, data: brands });
});

// GET /api/products/:slug
router.get('/:slug', async (req: Request, res: Response, next: NextFunction) => {
  const isId = mongoose.isValidObjectId(req.params['slug']);
  const product = await Product.findOne({
    $or: [{ slug: req.params['slug'] }, ...(isId ? [{ _id: req.params['slug'] }] : [])],
    isActive: true,
  })
    .populate('category', 'name slug')
    .lean();

  if (!product) return next(createError('Product not found', 404));
  res.json({ success: true, data: product });
});

// POST /api/products (Admin Create Product)
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, price, discountedPrice, description, shortDescription, category, images, stock, tags } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ error: 'Name, price, and category are required.' });
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const newProduct = await Product.create({
      name,
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      price,
      discountedPrice: discountedPrice || price,
      description: description || name,
      shortDescription: shortDescription || description || name,
      category,
      images: images || [{ url: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=600&q=80', isPrimary: true }],
      stock: stock || 50,
      tags: tags || ['pooja'],
      availability: (stock || 50) > 0 ? 'in_stock' : 'out_of_stock',
      isActive: true,
    });

    return res.status(201).json({ success: true, product: newProduct });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to create product' });
  }
});

// PATCH /api/products/:id (Admin Update Product or Stock)
router.patch('/:id', async (req: Request, res: Response) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    return res.json({ success: true, product });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to update product' });
  }
});

// DELETE /api/products/:id (Admin Soft Delete Product)
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    return res.json({ success: true, message: 'Product archived successfully' });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to archive product' });
  }
});

export default router;
