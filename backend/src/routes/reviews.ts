import { Router, Request, Response } from 'express';
import { Review } from '../models/Review';
import { Product } from '../models/Product';

const router = Router();

// GET /api/reviews (All latest verified reviews for storefront)
router.get('/', async (_req: Request, res: Response) => {
  try {
    const reviews = await Review.find({}).sort({ createdAt: -1 }).limit(20).lean();
    return res.json({ success: true, reviews });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch reviews' });
  }
});

// GET /api/reviews/:productId
router.get('/:productId', async (req: Request, res: Response) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId })
      .sort({ createdAt: -1 })
      .lean();

    const count = reviews.length;
    const avgRating = count > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / count : 0;

    return res.json({
      success: true,
      reviews,
      count,
      averageRating: parseFloat(avgRating.toFixed(1)),
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch reviews' });
  }
});

// POST /api/reviews
router.post('/', async (req: Request, res: Response) => {
  const { productId, userPhone, userName, rating, title, comment, photos } = req.body;

  if (!productId || !userName || !rating || !comment) {
    return res.status(400).json({ error: 'Product ID, reviewer name, rating, and comment are required.' });
  }

  try {
    const review = await Review.create({
      productId,
      userPhone: userPhone || 'Verified Devotee',
      userName,
      rating: Math.min(5, Math.max(1, parseInt(rating, 10))),
      title: title || 'Sacred Offering Review',
      comment,
      photos: Array.isArray(photos) ? photos : [],
      verifiedPurchase: true,
    });

    // Update product rating and review count
    const allProductReviews = await Review.find({ productId });
    const count = allProductReviews.length;
    const avg = allProductReviews.reduce((sum, r) => sum + r.rating, 0) / count;

    await Product.findOneAndUpdate(
      { slug: productId },
      { rating: parseFloat(avg.toFixed(1)), reviewCount: count }
    );

    return res.status(201).json({ success: true, review });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to submit review' });
  }
});

export default router;
