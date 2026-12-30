import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { Kit } from '../models/Kit';

const router = Router();

const DEFAULT_KITS = [
  {
    name: 'Daily Nitya Pooja Essentials Kit',
    nameHi: 'नित्य पूजा आवश्यक सामग्री किट',
    slug: 'daily-nitya-pooja-kit',
    occasion: 'Daily Worship',
    description: 'Complete everyday altar essentials for morning & evening Aarti.',
    image: '/assets/products/satyanarayan-pooja-kit.jpg',
    discountPercent: 10,
    allowAllProductsAsOptional: true,
    isFeatured: true,
    components: [
      { productId: 'pure-desi-ghee', productName: 'Shuddha Desi Cow Ghee (250ml)', price: 299, defaultQty: 1, minQty: 1, maxQty: 5, isMandatory: true, isOptional: false },
      { productId: 'bhimseni-camphor', productName: 'Pure Bhimseni Camphor (100g)', price: 180, defaultQty: 1, minQty: 1, maxQty: 5, isMandatory: true, isOptional: false },
      { productId: 'cotton-batti', productName: 'Hand-Rolled Cotton Wicks (100 pcs)', price: 45, defaultQty: 1, minQty: 1, maxQty: 10, isMandatory: true, isOptional: false },
      { productId: 'brass-akhand-diya', productName: 'Pure Brass Akhand Diya (Medium)', price: 499, defaultQty: 1, minQty: 1, maxQty: 3, isMandatory: false, isOptional: true },
    ],
  },
  {
    name: 'Satyanarayan Vrat Pooja Kit',
    nameHi: 'श्री सत्यनारायण व्रत पूजा किट',
    slug: 'satyanarayan-vrat-kit',
    occasion: 'Satyanarayan Puja',
    description: 'Everything needed for Purnima & family Satyanarayan Vrat Katha.',
    image: '/assets/products/satyanarayan-pooja-kit.jpg',
    discountPercent: 12,
    allowAllProductsAsOptional: true,
    isFeatured: true,
    components: [
      { productId: 'kalash-nariyal', productName: 'Brass Kalash & Pooja Coconut', price: 349, defaultQty: 1, minQty: 1, maxQty: 3, isMandatory: true, isOptional: false },
      { productId: 'roli-kumkum-akshat', productName: 'Roli, Kumkum, Chandan & Akshat Set', price: 149, defaultQty: 1, minQty: 1, maxQty: 5, isMandatory: true, isOptional: false },
      { productId: 'havan-samagri', productName: 'Vedic Havan Samagri (500g)', price: 220, defaultQty: 1, minQty: 1, maxQty: 5, isMandatory: false, isOptional: true },
    ],
  },
];

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// GET /api/kits
router.get('/', async (req: Request, res: Response) => {
  try {
    const showAll = req.query.all === 'true';
    const parsedMonth = req.query.month ? parseInt(String(req.query.month), 10) : NaN;
    const currentMonth =
      Number.isInteger(parsedMonth) && parsedMonth >= 1 && parsedMonth <= 12
        ? parsedMonth
        : new Date().getMonth() + 1;

    let allActive = await Kit.find({ isActive: true })
      .populate('components.product')
      .sort({ isFeatured: -1, createdAt: -1 })
      .lean();

    if (allActive.length === 0) {
      await Kit.insertMany(DEFAULT_KITS, { ordered: false }).catch(() => {});
      allActive = await Kit.find({ isActive: true })
        .populate('components.product')
        .sort({ isFeatured: -1, createdAt: -1 })
        .lean();
    }

    const kits = showAll
      ? allActive
      : allActive.filter((k: any) => {
          const months: number[] = Array.isArray(k.activeMonths) ? k.activeMonths : [];
          // Empty activeMonths means year-round kit; otherwise only show in matching calendar months
          return months.length === 0 || months.includes(currentMonth);
        });

    return res.json({
      success: true,
      currentMonth,
      currentMonthName: MONTH_NAMES[currentMonth - 1],
      kits,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch pooja kits.' });
  }
});

// GET /api/kits/:slug
router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const isObjId = mongoose.isValidObjectId(req.params.slug);
    const kit = await Kit.findOne({
      $or: [{ slug: req.params.slug }, ...(isObjId ? [{ _id: req.params.slug }] : [])],
      isActive: true,
    })
      .populate('components.product')
      .lean();
    if (!kit) return res.status(404).json({ error: 'Kit not found.' });
    return res.json({ success: true, kit });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch kit.' });
  }
});

export default router;
