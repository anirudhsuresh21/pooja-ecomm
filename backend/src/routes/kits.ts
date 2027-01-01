import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { Kit } from '../models/Kit';
import { Flower } from '../models/Flower';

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

function getContextualKeywordsForKit(kit: any): string[] {
  const hay = `${kit.name || ''} ${kit.occasion || ''} ${(kit.deities || []).join(' ')} ${kit.category || ''}`.toLowerCase();
  const kws: string[] = [];

  if (hay.includes('ganesh') || hay.includes('vinayak')) {
    kws.push('hibiscus', 'durva', 'marigold', 'red rose', 'rose', 'garland', 'mixed', 'lotus', 'jasmine');
  }
  if (hay.includes('lakshmi') || hay.includes('diwali') || hay.includes('dhanteras') || hay.includes('kuber')) {
    kws.push('lotus', 'red rose', 'rose', 'marigold', 'garland', 'jasmine', 'mogra', 'mixed', 'champa');
  }
  if (hay.includes('shiva') || hay.includes('shiv') || hay.includes('rudra') || hay.includes('shravan')) {
    kws.push('bel', 'bilva', 'dhatura', 'datura', 'white', 'mogra', 'jasmine', 'kaner', 'marigold', 'garland', 'mixed');
  }
  if (hay.includes('vishnu') || hay.includes('satyanarayan') || hay.includes('krishna') || hay.includes('ekadashi') || hay.includes('tulsi')) {
    kws.push('tulsi', 'lotus', 'marigold', 'garland', 'jasmine', 'mogra', 'rose', 'parijat', 'mixed');
  }
  if (hay.includes('durga') || hay.includes('navratri') || hay.includes('kali') || hay.includes('devi') || hay.includes('saraswati')) {
    kws.push('hibiscus', 'red rose', 'rose', 'marigold', 'garland', 'jasmine', 'aparajita', 'lotus', 'white', 'mixed');
  }
  if (hay.includes('surya') || hay.includes('chhath') || hay.includes('sankranti')) {
    kws.push('marigold', 'sunflower', 'hibiscus', 'lotus', 'rose', 'garland', 'mixed');
  }
  if (hay.includes('hanuman')) {
    kws.push('marigold', 'jasmine', 'rose', 'hibiscus', 'garland', 'tulsi', 'mixed');
  }
  if (kws.length === 0) {
    kws.push('marigold', 'rose', 'toran', 'garland', 'lotus', 'jasmine', 'tulsi', 'mixed', 'mogra');
  }
  return Array.from(new Set(kws));
}

function formatFlowerSuggestion(fl: any, overrides?: { defaultQty?: number; isMandatory?: boolean; sortOrder?: number }) {
  return {
    flowerId: fl.id || fl.slug || String(fl._id),
    slug: fl.slug,
    name: fl.name,
    nameHi: fl.nameHi || fl.name,
    price: Number(fl.discountedPrice ?? fl.price ?? 0),
    originalPrice: Number(fl.price ?? 0),
    imageUrl: fl.images?.[0]?.url || '/assets/products/marigold.jpg',
    quantityUnit: fl.quantityUnit || 'pack',
    defaultQuantity: Number(overrides?.defaultQty ?? fl.defaultQuantity ?? 1),
    stock: Number(fl.stock ?? 0),
    availability: fl.availability || (fl.stock > 0 ? 'in_stock' : 'out_of_stock'),
    isMandatory: Boolean(overrides?.isMandatory),
    sortOrder: Number(overrides?.sortOrder ?? 0),
    categoryName: fl.categoryName || 'Sacred Flowers',
  };
}

function resolveKitRecommendedFlowers(kit: any, allFlowers: any[]) {
  if (kit.enableFlowerRecommendations === false) return [];

  const flowerByKey = new Map<string, any>();
  for (const fl of allFlowers) {
    if (fl._id) flowerByKey.set(String(fl._id), fl);
    if (fl.id) flowerByKey.set(String(fl.id), fl);
    if (fl.slug) flowerByKey.set(String(fl.slug), fl);
  }

  const configured = Array.isArray(kit.recommendedFlowers)
    ? kit.recommendedFlowers.filter((rf: any) => rf && rf.isActive !== false)
    : [];

  if (configured.length > 0) {
    return configured
      .slice()
      .sort((a: any, b: any) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
      .map((rf: any) => {
        const fl =
          (rf.flower && typeof rf.flower === 'object' && rf.flower.name ? rf.flower : null) ||
          flowerByKey.get(String(rf.flowerId || '')) ||
          flowerByKey.get(String(rf.flower || ''));
        if (!fl) return null;
        return formatFlowerSuggestion(fl, {
          defaultQty: rf.defaultQty,
          isMandatory: rf.isMandatory,
          sortOrder: rf.sortOrder,
        });
      })
      .filter(Boolean);
  }

  // Contextual automatic matching when admin hasn't overridden recommendations
  const kws = getContextualKeywordsForKit(kit);
  const scored = allFlowers
    .map((fl) => {
      const hay = `${fl.name || ''} ${fl.description || ''} ${fl.categoryName || ''} ${(fl.deityOffering || []).join(' ')} ${(fl.tags || []).join(' ')}`.toLowerCase();
      let score = 0;
      kws.forEach((kw, idx) => {
        if (hay.includes(kw)) score += Math.max(1, kws.length - idx);
      });
      if (fl.stock > 0 && fl.availability !== 'out_of_stock') score += 1;
      return { fl, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored
    .slice(0, 14)
    .map(({ fl }, idx) => formatFlowerSuggestion(fl, { defaultQty: 1, isMandatory: false, sortOrder: idx }));
}

// GET /api/kits
router.get('/', async (req: Request, res: Response) => {
  try {
    const showAll = req.query.all === 'true';
    const parsedMonth = req.query.month ? parseInt(String(req.query.month), 10) : NaN;
    const currentMonth =
      Number.isInteger(parsedMonth) && parsedMonth >= 1 && parsedMonth <= 12
        ? parsedMonth
        : new Date().getMonth() + 1;

    let [allActive, allFlowers] = await Promise.all([
      Kit.find({ isActive: true })
        .populate('components.product')
        .populate('recommendedFlowers.flower')
        .sort({ isFeatured: -1, createdAt: -1 })
        .lean(),
      Flower.find({ isActive: true }).sort({ id: 1 }).lean(),
    ]);

    if (allActive.length === 0) {
      await Kit.insertMany(DEFAULT_KITS, { ordered: false }).catch(() => {});
      allActive = await Kit.find({ isActive: true })
        .populate('components.product')
        .populate('recommendedFlowers.flower')
        .sort({ isFeatured: -1, createdAt: -1 })
        .lean();
    }

    const filteredKits = showAll
      ? allActive
      : allActive.filter((k: any) => {
          const months: number[] = Array.isArray(k.activeMonths) ? k.activeMonths : [];
          return months.length === 0 || months.includes(currentMonth);
        });

    const kits = filteredKits.map((k: any) => ({
      ...k,
      resolvedRecommendedFlowers: resolveKitRecommendedFlowers(k, allFlowers),
    }));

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
    const [kit, allFlowers] = await Promise.all([
      Kit.findOne({
        $or: [{ slug: req.params.slug }, ...(isObjId ? [{ _id: req.params.slug }] : [])],
        isActive: true,
      })
        .populate('components.product')
        .populate('recommendedFlowers.flower')
        .lean(),
      Flower.find({ isActive: true }).sort({ id: 1 }).lean(),
    ]);
    if (!kit) return res.status(404).json({ error: 'Kit not found.' });
    return res.json({
      success: true,
      kit: {
        ...kit,
        resolvedRecommendedFlowers: resolveKitRecommendedFlowers(kit, allFlowers),
      },
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch kit.' });
  }
});

export default router;
