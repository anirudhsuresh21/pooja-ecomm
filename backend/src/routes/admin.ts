import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { Order } from '../models/Order';
import { Product } from '../models/Product';
import { Category } from '../models/Category';
import { Subscription } from '../models/Subscription';
import { Pandit } from '../models/Pandit';
import { Campaign } from '../models/Campaign';
import { User } from '../models/User';
import { AuditLog } from '../models/AuditLog';
import { StoreSettings } from '../models/StoreSettings';
import { Brand } from '../models/Brand';
import { Kit } from '../models/Kit';

const DEFAULT_BRANDS = [
  { name: 'Phool', slug: 'phool', tagline: 'Temple-Flower Natural Incense', logoText: 'PHOOL', logoBg: '#2F4838', logoTextColor: '#FAF7F0', category: 'Incense & Dhoop' },
  { name: 'Cycle Pure', slug: 'cycle', tagline: 'Agarbatti & Prayer Essentials', logoText: 'CYCLE', logoBg: '#8F1D21', logoTextColor: '#FAF7F0', category: 'Incense & Dhoop' },
  { name: 'Patanjali', slug: 'patanjali', tagline: '100% Shudh Desi Cow Ghee', logoText: 'PATAN', logoBg: '#D97706', logoTextColor: '#FFFFFF', category: 'Pooja Samagri' },
  { name: 'Isha Life', slug: 'isha', tagline: 'Consecrated Copper & Brass', logoText: 'ISHA', logoBg: '#201B19', logoTextColor: '#E5B56A', category: 'Diyas & Brassware' },
  { name: 'Mangaldeep', slug: 'mangaldeep', tagline: 'ITC Devotional Aromas', logoText: 'MANGAL', logoBg: '#7A1619', logoTextColor: '#FFFFFF', category: 'Incense & Dhoop' },
  { name: 'Zed Black', slug: 'zedblack', tagline: 'Manthan Dhoop & Chandan', logoText: 'ZED', logoBg: '#1E293B', logoTextColor: '#FBBF24', category: 'Incense & Dhoop' },
  { name: 'Nirmalaya', slug: 'nirmalaya', tagline: 'Temple Waste Charcoal-Free Cups', logoText: 'NIRMAL', logoBg: '#064E3B', logoTextColor: '#FFFFFF', category: 'Incense & Dhoop' },
  { name: 'Moksh Agarbatti', slug: 'moksh', tagline: 'Swarna Champa & Havan', logoText: 'MOKSH', logoBg: '#B78332', logoTextColor: '#FFFFFF', category: 'Incense & Dhoop' },
];

const router = Router();

async function recordAudit(
  actor: string,
  action: string,
  entityType: 'order' | 'product' | 'subscription' | 'campaign' | 'pandit' | 'settings' | 'payment' | 'category',
  entityId: string,
  details: string,
  metadata?: Record<string, any>
) {
  try {
    await AuditLog.create({ actor, action, entityType, entityId, details, metadata });
  } catch (err) {
    console.warn('Audit log write failed:', err);
  }
}

/**
 * GET /api/admin/overview?days=30
 * Aggregated business KPIs, sales timeseries, category revenue, attention items, and highlights
 */
router.get('/overview', async (req: Request, res: Response) => {
  try {
    const daysParam = parseInt((req.query.days as string) || '30', 10);
    const days = Number.isFinite(daysParam) && daysParam > 0 ? Math.min(daysParam, 365) : 30;
    const sinceDate = new Date();
    sinceDate.setDate(sinceDate.getDate() - days);

    const [ordersInPeriod, allProducts, categories, settingsDoc] = await Promise.all([
      Order.find({ createdAt: { $gte: sinceDate } }).sort({ createdAt: -1 }).lean(),
      Product.find({ isActive: true }).populate('category', 'name slug').lean(),
      Category.find({ isActive: true }).lean(),
      StoreSettings.findOne({ key: 'default' }).lean(),
    ]);

    const lowStockThreshold = settingsDoc?.lowStockThreshold ?? 15;

    let verifiedRevenue = 0;
    let pendingPaymentsTotal = 0;
    let awaitingConfirmation = 0;
    let readyForDispatch = 0;
    let paymentsToReview = 0;
    const uniquePhones = new Set<string>();
    const dailyMap = new Map<string, { date: string; revenue: number; orders: number }>();

    // Seed daily buckets for the period (up to 30 points for clean chart)
    const chartDays = Math.min(days, 30);
    for (let i = chartDays - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      dailyMap.set(key, { date: key, revenue: 0, orders: 0 });
    }

    const categoryRevenueMap = new Map<string, number>();
    const productCategoryLookup = new Map<string, string>();
    for (const p of allProducts) {
      const catName = (p.category as any)?.name || 'Pooja Essentials';
      productCategoryLookup.set(p.slug, catName);
      productCategoryLookup.set(String(p._id), catName);
      productCategoryLookup.set(p.name, catName);
    }

    for (const ord of ordersInPeriod) {
      const total = ord.pricing?.finalTotal || 0;
      const isCancelled = ord.status === 'Cancelled';
      const isPaid = ord.paymentStatus === 'Paid';

      if (!isCancelled) {
        if (isPaid) {
          verifiedRevenue += total;
        } else {
          pendingPaymentsTotal += total;
          paymentsToReview += 1;
        }
      }

      if (ord.status === 'Pending') awaitingConfirmation += 1;
      if (ord.status === 'Confirmed' || ord.status === 'Packed') readyForDispatch += 1;
      if (ord.customer?.phone) uniquePhones.add(ord.customer.phone);

      const dateKey = new Date(ord.createdAt).toISOString().split('T')[0];
      if (dailyMap.has(dateKey)) {
        const bucket = dailyMap.get(dateKey)!;
        bucket.orders += 1;
        if (!isCancelled && isPaid) {
          bucket.revenue += total;
        }
      }

      if (!isCancelled) {
        for (const item of ord.items || []) {
          const catName =
            productCategoryLookup.get(item.productId) ||
            productCategoryLookup.get(item.name) ||
            (item.type === 'kit'
              ? 'Pooja Kits'
              : item.type === 'subscription'
              ? 'Flowers'
              : item.type === 'clothes'
              ? 'Pandit Clothes'
              : item.type === 'pandit'
              ? 'Pandit Bookings'
              : 'Samagri');
          categoryRevenueMap.set(catName, (categoryRevenueMap.get(catName) || 0) + (item.price || 0) * (item.qty || 1));
        }
      }
    }

    const totalOrders = ordersInPeriod.length;
    const averageOrderValue = totalOrders > 0 ? Math.round((verifiedRevenue + pendingPaymentsTotal) / totalOrders) : 0;

    const lowStockProducts = allProducts
      .filter((p) => (p.stock ?? 0) <= lowStockThreshold)
      .sort((a, b) => (a.stock ?? 0) - (b.stock ?? 0));

    const totalCatRev = Array.from(categoryRevenueMap.values()).reduce((a, b) => a + b, 0) || 1;
    const revenueByCategory = Array.from(categoryRevenueMap.entries())
      .map(([name, amount]) => ({
        name,
        amount,
        percent: Math.round((amount / totalCatRev) * 100),
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    const notifications = [
      ...ordersInPeriod
        .filter((o) => o.paymentStatus !== 'Paid' && o.status !== 'Cancelled')
        .slice(0, 5)
        .map((o) => ({
          id: `pay-${o.orderNumber}`,
          type: 'payment',
          title: 'Payment awaiting verification',
          subtitle: `${o.orderNumber} · ${o.customer?.name || 'Devotee'} · ₹${o.pricing?.finalTotal || 0}`,
          targetTab: 'payments',
          entityId: o.orderNumber,
        })),
      ...lowStockProducts.slice(0, 6).map((p) => ({
        id: `stock-${p._id}`,
        type: (p.stock ?? 0) === 0 ? 'out_of_stock' : 'low_stock',
        title: (p.stock ?? 0) === 0 ? 'Out of stock' : 'Low inventory',
        subtitle: `${p.name} · ${p.stock ?? 0} units remaining`,
        targetTab: 'inventory',
        entityId: String(p._id),
      })),
    ];

    return res.json({
      success: true,
      kpis: {
        verifiedRevenue,
        pendingPaymentsTotal,
        totalOrders,
        awaitingConfirmation,
        uniqueCustomers: uniquePhones.size,
        averageOrderValue,
        activeProducts: allProducts.length,
        totalCategories: categories.length,
      },
      needsAttention: {
        ordersToConfirm: awaitingConfirmation,
        readyForDispatch,
        paymentsToReview,
        lowStockCount: lowStockProducts.length,
      },
      salesPerformance: Array.from(dailyMap.values()),
      revenueByCategory,
      recentOrders: ordersInPeriod.slice(0, 8),
      catalogueHighlights: allProducts.slice(0, 5),
      inventoryWatch: lowStockProducts.slice(0, 5),
      notifications,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to load admin overview.' });
  }
});

/**
 * GET /api/admin/orders
 */
router.get('/orders', async (req: Request, res: Response) => {
  try {
    const { status, paymentStatus, search } = req.query;
    const filter: Record<string, any> = {};
    if (status && status !== 'all') filter.status = status;
    if (paymentStatus && paymentStatus !== 'all') filter.paymentStatus = paymentStatus;
    if (search && typeof search === 'string' && search.trim()) {
      const q = search.trim();
      filter.$or = [
        { orderNumber: { $regex: q, $options: 'i' } },
        { 'customer.name': { $regex: q, $options: 'i' } },
        { 'customer.phone': { $regex: q, $options: 'i' } },
      ];
    }

    const orders = await Order.find(filter).sort({ createdAt: -1 }).limit(150).lean();
    return res.json({ success: true, orders });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch orders.' });
  }
});

/**
 * PATCH /api/admin/orders/:orderNumber
 * Update order fulfillment status, payment verification, courier, tracking, or notes
 */
router.patch('/orders/:orderNumber', async (req: Request, res: Response) => {
  try {
    const { status, paymentStatus, courierPartner, trackingNumber, adminNotes, actor } = req.body;
    const update: Record<string, any> = {};
    if (status) update.status = status;
    if (paymentStatus) update.paymentStatus = paymentStatus;
    if (courierPartner !== undefined) update.courierPartner = courierPartner;
    if (trackingNumber !== undefined) update.trackingNumber = trackingNumber;
    if (adminNotes !== undefined) update.adminNotes = adminNotes;

    const isObjId = mongoose.isValidObjectId(req.params.orderNumber);
    const existingOrder = await Order.findOne({
      $or: [{ orderNumber: req.params.orderNumber }, ...(isObjId ? [{ _id: req.params.orderNumber }] : [])],
    });
    if (!existingOrder) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    const wasNotCancelled = existingOrder.status !== 'Cancelled';
    const order = await Order.findOneAndUpdate(
      { _id: existingOrder._id },
      update,
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    // Restore product stock if Admin transitions an active order to Cancelled
    if (status === 'Cancelled' && wasNotCancelled) {
      for (const item of existingOrder.items || []) {
        if (item.productId && item.type !== 'pandit' && item.type !== 'subscription') {
          await Product.findOneAndUpdate(
            { $or: [{ slug: item.productId }, ...(mongoose.isValidObjectId(item.productId) ? [{ _id: item.productId }] : [])] },
            { $inc: { stock: item.qty || 1 }, availability: 'in_stock' }
          );
        }
        if (item.type === 'kit' && Array.isArray((item as any).details?.components)) {
          for (const comp of (item as any).details.components) {
            if (comp.productId) {
              await Product.findOneAndUpdate(
                { slug: comp.productId },
                { $inc: { stock: (comp.qty || 1) * (item.qty || 1) }, availability: 'in_stock' }
              );
            }
          }
        }
      }
    }

    const changes = Object.entries(update)
      .map(([k, v]) => `${k}=${v}`)
      .join(', ');
    await recordAudit(
      actor || 'Admin',
      'ORDER_UPDATED',
      paymentStatus ? 'payment' : 'order',
      order.orderNumber,
      `Updated ${order.orderNumber}: ${changes}`,
      update
    );

    return res.json({ success: true, order });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to update order.' });
  }
});

/**
 * GET /api/admin/bookings
 * Pandit bookings extracted from orders + available pandits list
 */
router.get('/bookings', async (_req: Request, res: Response) => {
  try {
    const [orders, pandits] = await Promise.all([
      Order.find({ 'items.type': 'pandit' }).sort({ createdAt: -1 }).limit(100).lean(),
      Pandit.find().sort({ rating: -1 }).lean(),
    ]);
    return res.json({ success: true, bookings: orders, pandits });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch pandit bookings.' });
  }
});

/**
 * GET /api/admin/subscriptions
 */
router.get('/subscriptions', async (_req: Request, res: Response) => {
  try {
    const subscriptions = await Subscription.find().sort({ createdAt: -1 }).limit(100).lean();
    return res.json({ success: true, subscriptions });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch subscriptions.' });
  }
});

/**
 * PATCH /api/admin/subscriptions/:id/status
 */
router.patch('/subscriptions/:id/status', async (req: Request, res: Response) => {
  try {
    const { status, actor } = req.body;
    if (!['active', 'paused', 'cancelled'].includes(status)) {
      return res.status(400).json({ error: 'Invalid subscription status.' });
    }
    const isObjId = mongoose.isValidObjectId(req.params.id);
    const sub = await Subscription.findOneAndUpdate(
      { $or: [{ subscriptionNumber: req.params.id }, ...(isObjId ? [{ _id: req.params.id }] : [])] },
      { status },
      { new: true }
    );
    if (!sub) return res.status(404).json({ error: 'Subscription not found.' });

    await recordAudit(
      actor || 'Admin',
      'SUBSCRIPTION_STATUS_CHANGED',
      'subscription',
      sub.subscriptionNumber,
      `Subscription ${sub.subscriptionNumber} changed to ${status}`
    );

    return res.json({ success: true, subscription: sub });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to update subscription.' });
  }
});

/**
 * GET /api/admin/products
 */
router.get('/products', async (_req: Request, res: Response) => {
  try {
    const products = await Product.find().populate('category', 'name slug').sort({ createdAt: -1 }).lean();
    return res.json({ success: true, products });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch products.' });
  }
});

/**
 * POST /api/admin/products
 */
router.post('/products', async (req: Request, res: Response) => {
  try {
    const { name, price, discountedPrice, description, shortDescription, category, categorySlug, brand, imageUrl, stock, tags, actor } = req.body;
    if (!name || price === undefined) {
      return res.status(400).json({ error: 'Product name and price are required.' });
    }

    let categoryId = category;
    if (!categoryId || !mongoose.isValidObjectId(categoryId)) {
      const catDoc = await Category.findOne({
        $or: [{ slug: categorySlug || category }, { name: new RegExp(`^${category || ''}$`, 'i') }],
      });
      if (catDoc) {
        categoryId = catDoc._id;
      } else {
        const firstCat = await Category.findOne();
        if (!firstCat) return res.status(400).json({ error: 'No categories exist in database.' });
        categoryId = firstCat._id;
      }
    }

    const slugBase = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const numericStock = Math.max(0, parseInt(stock ?? 50, 10));
    const availability = numericStock === 0 ? 'out_of_stock' : numericStock <= 15 ? 'limited' : 'in_stock';

    const product = await Product.create({
      name: name.trim(),
      slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
      description: description || name.trim(),
      shortDescription: shortDescription || description || name.trim(),
      price: Number(price),
      discountedPrice: discountedPrice ? Number(discountedPrice) : Number(price),
      category: categoryId,
      brand: brand ? String(brand).trim() : undefined,
      images: [
        {
          url: imageUrl || 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=600&q=80',
          alt: name.trim(),
          isPrimary: true,
        },
      ],
      stock: numericStock,
      availability,
      tags: Array.isArray(tags) ? tags : ['pooja'],
      isActive: true,
    });

    await recordAudit(actor || 'Admin', 'PRODUCT_CREATED', 'product', product.slug, `Created product "${product.name}" (₹${product.price}, stock ${numericStock})`);

    return res.status(201).json({ success: true, product });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to create product.' });
  }
});

/**
 * PATCH /api/admin/products/:id
 */
router.patch('/products/:id', async (req: Request, res: Response) => {
  try {
    const { stock, price, discountedPrice, availability, isActive, name, brand, actor } = req.body;
    const isObjId = mongoose.isValidObjectId(req.params.id);
    const product = await Product.findOne({
      $or: [{ slug: req.params.id }, ...(isObjId ? [{ _id: req.params.id }] : [])],
    });
    if (!product) return res.status(404).json({ error: 'Product not found.' });

    if (stock !== undefined) {
      product.stock = Math.max(0, Number(stock));
      product.availability = product.stock === 0 ? 'out_of_stock' : product.stock <= 15 ? 'limited' : 'in_stock';
    }
    if (availability !== undefined) product.availability = availability;
    if (price !== undefined) product.price = Number(price);
    if (discountedPrice !== undefined) product.discountedPrice = Number(discountedPrice);
    if (isActive !== undefined) product.isActive = Boolean(isActive);
    if (name !== undefined) product.name = name;
    if (brand !== undefined) product.brand = brand;

    await product.save();
    await recordAudit(actor || 'Admin', 'PRODUCT_UPDATED', 'product', product.slug, `Updated ${product.name}: stock=${product.stock}, price=₹${product.price}`);

    return res.json({ success: true, product });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to update product.' });
  }
});

/**
 * GET /api/admin/categories
 */
router.get('/categories', async (_req: Request, res: Response) => {
  try {
    const [categories, counts] = await Promise.all([
      Category.find().sort({ sortOrder: 1, name: 1 }).lean(),
      Product.aggregate([{ $match: { isActive: true } }, { $group: { _id: '$category', count: { $sum: 1 } } }]),
    ]);

    const countMap = new Map<string, number>();
    for (const c of counts) countMap.set(String(c._id), c.count);

    const data = categories.map((cat) => ({
      ...cat,
      productCount: countMap.get(String(cat._id)) || 0,
    }));

    return res.json({ success: true, categories: data });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch categories.' });
  }
});

/**
 * POST /api/admin/categories
 */
router.post('/categories', async (req: Request, res: Response) => {
  try {
    const { name, description, image, actor } = req.body;
    if (!name) return res.status(400).json({ error: 'Category name is required.' });
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const cat = await Category.create({
      name: name.trim(),
      slug,
      description: description || '',
      image: image || '',
      isActive: true,
    });
    await recordAudit(actor || 'Admin', 'CATEGORY_CREATED', 'category', cat.slug, `Created category "${cat.name}"`);
    return res.status(201).json({ success: true, category: cat });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to create category.' });
  }
});

/**
 * GET /api/admin/brands
 * List all brands with mapped product IDs & counts
 */
router.get('/brands', async (_req: Request, res: Response) => {
  try {
    let brands = await Brand.find().sort({ name: 1 }).lean();
    if (brands.length === 0) {
      await Brand.insertMany(DEFAULT_BRANDS, { ordered: false }).catch(() => {});
      brands = await Brand.find().sort({ name: 1 }).lean();
    }

    const products = await Product.find({ isActive: true }).select('_id name slug brand price discountedPrice images').lean();

    const data = brands.map((b) => {
      const mapped = products.filter(
        (p) =>
          (p.brand && (p.brand.toLowerCase() === b.slug.toLowerCase() || p.brand.toLowerCase() === b.name.toLowerCase())) ||
          p.name.toLowerCase().includes(b.name.toLowerCase())
      );
      return {
        ...b,
        productCount: mapped.length,
        products: mapped,
      };
    });

    return res.json({ success: true, brands: data });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch brands.' });
  }
});

/**
 * POST /api/admin/brands
 * Create a new partner brand
 */
router.post('/brands', async (req: Request, res: Response) => {
  try {
    const { name, tagline, logoText, logoBg, category, actor } = req.body;
    if (!name || !String(name).trim()) {
      return res.status(400).json({ error: 'Brand name is required.' });
    }
    const cleanName = String(name).trim();
    const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const brand = await Brand.create({
      name: cleanName,
      slug: `${slug}-${Date.now().toString().slice(-3)}`,
      tagline: tagline?.trim() || 'Authentic Sacred Essentials',
      logoText: (logoText?.trim() || cleanName.slice(0, 6)).toUpperCase(),
      logoBg: logoBg || '#8F1D21',
      logoTextColor: '#FFFFFF',
      category: category || 'Pooja Essentials',
      isActive: true,
    });

    await recordAudit(actor || 'Admin', 'BRAND_CREATED', 'category', brand.slug, `Created brand "${brand.name}"`);
    return res.status(201).json({ success: true, brand });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to create brand.' });
  }
});

/**
 * PUT /api/admin/brands/:id/products
 * Map selected product IDs to a brand
 */
router.put('/brands/:id/products', async (req: Request, res: Response) => {
  try {
    const { productIds, actor } = req.body;
    if (!Array.isArray(productIds)) {
      return res.status(400).json({ error: 'productIds array is required.' });
    }

    const isObjId = mongoose.isValidObjectId(req.params.id);
    const brand = await Brand.findOne({
      $or: [{ slug: req.params.id }, ...(isObjId ? [{ _id: req.params.id }] : [])],
    });
    if (!brand) return res.status(404).json({ error: 'Brand not found.' });

    // Unmap products previously mapped exclusively to this brand slug/name
    await Product.updateMany(
      { $or: [{ brand: brand.slug }, { brand: brand.name }] },
      { $unset: { brand: '' } }
    );

    // Map selected products to this brand
    if (productIds.length > 0) {
      const objIds = productIds.filter((id) => mongoose.isValidObjectId(id));
      const slugs = productIds.filter((id) => !mongoose.isValidObjectId(id));
      await Product.updateMany(
        { $or: [...(objIds.length ? [{ _id: { $in: objIds } }] : []), ...(slugs.length ? [{ slug: { $in: slugs } }] : [])] },
        { $set: { brand: brand.slug } }
      );
    }

    await recordAudit(
      actor || 'Admin',
      'BRAND_PRODUCTS_MAPPED',
      'category',
      brand.slug,
      `Mapped ${productIds.length} products to brand "${brand.name}"`
    );

    return res.json({ success: true, brandSlug: brand.slug, mappedCount: productIds.length });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to map products to brand.' });
  }
});

/**
 * GET /api/admin/customers
 * Aggregated devotee customers from Orders & Users
 */
router.get('/customers', async (_req: Request, res: Response) => {
  try {
    const [orders, users] = await Promise.all([
      Order.find().sort({ createdAt: -1 }).lean(),
      User.find().lean(),
    ]);

    const customerMap = new Map<string, any>();

    for (const u of users) {
      customerMap.set(u.phone, {
        name: u.name || 'Devotee',
        phone: u.phone,
        email: u.email || '',
        ordersCount: 0,
        totalSpent: 0,
        latestOrder: null,
        latestOrderDate: u.createdAt,
      });
    }

    for (const o of orders) {
      const phone = o.customer?.phone || o.customer?.name || 'unknown';
      const existing = customerMap.get(phone) || {
        name: o.customer?.name || 'Devotee',
        phone: o.customer?.phone || 'N/A',
        email: o.customer?.email || '',
        ordersCount: 0,
        totalSpent: 0,
        latestOrder: null,
        latestOrderDate: o.createdAt,
      };
      existing.ordersCount += 1;
      if (o.status !== 'Cancelled') {
        existing.totalSpent += o.pricing?.finalTotal || 0;
      }
      if (!existing.latestOrder) {
        existing.latestOrder = o.orderNumber;
        existing.latestOrderDate = o.createdAt;
      }
      if (o.customer?.name && existing.name === 'Devotee') {
        existing.name = o.customer.name;
      }
      customerMap.set(phone, existing);
    }

    const customers = Array.from(customerMap.values()).sort((a, b) => b.totalSpent - a.totalSpent);
    return res.json({ success: true, customers });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to aggregate customers.' });
  }
});

/**
 * GET /api/admin/campaigns
 */
router.get('/campaigns', async (_req: Request, res: Response) => {
  try {
    const campaigns = await Campaign.find().sort({ order: 1, createdAt: -1 }).lean();
    return res.json({ success: true, campaigns });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch campaigns.' });
  }
});

/**
 * GET /api/admin/audit-logs
 */
router.get('/audit-logs', async (_req: Request, res: Response) => {
  try {
    const logs = await AuditLog.find().sort({ createdAt: -1 }).limit(100).lean();
    return res.json({ success: true, logs });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch audit logs.' });
  }
});

/**
 * GET /api/admin/settings & PUT /api/admin/settings
 */
router.get('/settings', async (_req: Request, res: Response) => {
  try {
    let settings: any = await StoreSettings.findOne({ key: 'default' }).lean();
    if (!settings) {
      const created = await StoreSettings.create({ key: 'default' });
      settings = created.toObject();
    }
    return res.json({ success: true, settings });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to load settings.' });
  }
});

router.put('/settings', async (req: Request, res: Response) => {
  try {
    const { actor, ...payload } = req.body;
    const settings = await StoreSettings.findOneAndUpdate(
      { key: 'default' },
      { $set: payload },
      { new: true, upsert: true }
    );
    await recordAudit(actor || 'Admin', 'SETTINGS_UPDATED', 'settings', 'default', 'Updated Pooja Bhandar store settings');
    return res.json({ success: true, settings });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to save settings.' });
  }
});

/**
 * GET /api/admin/kits
 * List all Pooja Kits (active & inactive)
 */
router.get('/kits', async (_req: Request, res: Response) => {
  try {
    const kits = await Kit.find()
      .populate('components.product')
      .populate('recommendedFlowers.flower')
      .sort({ createdAt: -1 })
      .lean();
    return res.json({ success: true, kits });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch kits.' });
  }
});

/**
 * POST /api/admin/kits
 * Create a new customizable Pooja Kit
 */
router.post('/kits', async (req: Request, res: Response) => {
  try {
    const {
      name,
      nameHi,
      occasion,
      description,
      image,
      discountPercent,
      allowAllProductsAsOptional,
      enableFlowerRecommendations,
      components,
      recommendedFlowers,
      isFeatured,
      actor,
    } = req.body;
    if (!name || !occasion) {
      return res.status(400).json({ error: 'Kit name and occasion are required.' });
    }
    const slugBase = String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const kit = await Kit.create({
      name: String(name).trim(),
      nameHi: nameHi?.trim(),
      slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
      occasion: String(occasion).trim(),
      description: description?.trim() || '',
      image: image || '/assets/products/satyanarayan-pooja-kit.jpg',
      discountPercent: Number(discountPercent ?? 10),
      allowAllProductsAsOptional: allowAllProductsAsOptional !== false,
      enableFlowerRecommendations: enableFlowerRecommendations !== false,
      components: Array.isArray(components) ? components : [],
      recommendedFlowers: Array.isArray(recommendedFlowers) ? recommendedFlowers : [],
      isFeatured: Boolean(isFeatured),
      isActive: true,
    });

    await recordAudit(actor || 'Admin', 'KIT_CREATED', 'product', kit.slug, `Created Pooja Kit "${kit.name}" with ${kit.components.length} items`);
    return res.status(201).json({ success: true, kit });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to create kit.' });
  }
});

/**
 * PUT /api/admin/kits/:id
 * Update a Pooja Kit and its mandatory/optional products
 */
router.put('/kits/:id', async (req: Request, res: Response) => {
  try {
    const isObjId = mongoose.isValidObjectId(req.params.id);
    const { actor, ...payload } = req.body;
    const kit = await Kit.findOneAndUpdate(
      { $or: [{ slug: req.params.id }, ...(isObjId ? [{ _id: req.params.id }] : [])] },
      { $set: payload },
      { new: true }
    )
      .populate('components.product')
      .populate('recommendedFlowers.flower');
    if (!kit) return res.status(404).json({ error: 'Kit not found.' });

    await recordAudit(actor || 'Admin', 'KIT_UPDATED', 'product', kit.slug, `Updated Pooja Kit "${kit.name}"`);
    return res.json({ success: true, kit });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to update kit.' });
  }
});

/**
 * DELETE /api/admin/kits/:id
 */
router.delete('/kits/:id', async (req: Request, res: Response) => {
  try {
    const isObjId = mongoose.isValidObjectId(req.params.id);
    const kit = await Kit.findOneAndDelete({
      $or: [{ slug: req.params.id }, ...(isObjId ? [{ _id: req.params.id }] : [])],
    });
    if (!kit) return res.status(404).json({ error: 'Kit not found.' });

    await recordAudit('Admin', 'KIT_DELETED', 'product', kit.slug, `Deleted Pooja Kit "${kit.name}"`);
    return res.json({ success: true });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to delete kit.' });
  }
});

export default router;
