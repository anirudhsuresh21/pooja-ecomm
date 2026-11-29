import { Router, Request, Response } from 'express';
import { Coupon } from '../models/Coupon';

const router = Router();

// GET /api/coupons/active
router.get('/active', async (_req: Request, res: Response) => {
  try {
    const coupons = await Coupon.find({
      isActive: true,
      validTill: { $gte: new Date() },
    })
      .select('code description discountType discountValue minOrderValue maxDiscount')
      .lean();

    return res.json({ success: true, coupons });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch coupons' });
  }
});

// POST /api/coupons/validate
router.post('/validate', async (req: Request, res: Response) => {
  const { code, cartTotal } = req.body;

  if (!code || typeof cartTotal !== 'number') {
    return res.status(400).json({ error: 'Coupon code and cart total are required.' });
  }

  try {
    const coupon = await Coupon.findOne({
      code: code.trim().toUpperCase(),
      isActive: true,
      validTill: { $gte: new Date() },
    });

    if (!coupon) {
      return res.status(404).json({ error: 'Invalid or expired sacred promo code.' });
    }

    if (cartTotal < coupon.minOrderValue) {
      return res.status(400).json({
        error: `Minimum order value of ₹${coupon.minOrderValue} required for ${coupon.code}.`,
      });
    }

    let discountAmount = 0;
    if (coupon.discountType === 'flat') {
      discountAmount = coupon.discountValue;
    } else if (coupon.discountType === 'percentage') {
      discountAmount = Math.round((cartTotal * coupon.discountValue) / 100);
      if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
        discountAmount = coupon.maxDiscount;
      }
    }

    discountAmount = Math.min(discountAmount, cartTotal);

    return res.json({
      success: true,
      code: coupon.code,
      discountAmount,
      description: coupon.description,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to validate coupon' });
  }
});

export default router;
