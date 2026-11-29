import { Router, Request, Response } from 'express';
import { Subscription } from '../models/Subscription';

const router = Router();

// GET /api/subscriptions/:phone
router.get('/:phone', async (req: Request, res: Response) => {
  try {
    const rawPhone = req.params.phone.trim();
    const phoneFilter = rawPhone.startsWith('+91') ? rawPhone : `+91${rawPhone.replace(/^0+/, '')}`;

    const subscriptions = await Subscription.find({
      $or: [{ 'customer.phone': phoneFilter }, { 'customer.phone': rawPhone }],
    })
      .sort({ createdAt: -1 })
      .lean();

    return res.json({ success: true, subscriptions });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch subscriptions' });
  }
});

// POST /api/subscriptions
router.post('/', async (req: Request, res: Response) => {
  const { customer, flowerName, flowerSlug, frequency, durationMonths, dailyGrams, startDate, pricePerDelivery, shippingAddress } = req.body;

  if (!customer?.phone || !flowerName || !startDate || !shippingAddress) {
    return res.status(400).json({ error: 'Customer phone, flower details, start date, and address are required.' });
  }

  try {
    const subscriptionNumber = `SUB-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
    const totalDeliveries = (durationMonths || 1) * (frequency === 'daily' ? 30 : frequency === 'alternate' ? 15 : 4);

    // Generate initial delivery schedule for first 7 days
    const deliveries = [];
    const start = new Date(startDate);
    for (let i = 0; i < Math.min(14, totalDeliveries); i++) {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      deliveries.push({
        date: d.toISOString().split('T')[0],
        status: 'Scheduled',
        deliveredAt: undefined,
      });
    }

    const sub = await Subscription.create({
      subscriptionNumber,
      customer,
      flowerName,
      flowerSlug: flowerSlug || 'fresh-flowers',
      frequency: frequency || 'daily',
      durationMonths: durationMonths || 1,
      dailyGrams: dailyGrams || 250,
      startDate,
      status: 'active',
      pausedDates: [],
      pricePerDelivery: pricePerDelivery || 39,
      totalDeliveries,
      completedDeliveries: 0,
      shippingAddress,
      deliveries,
    });

    return res.status(201).json({ success: true, subscription: sub });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to create subscription' });
  }
});

// PATCH /api/subscriptions/:id/skip-date (Add or remove a paused calendar date)
router.patch('/:id/skip-date', async (req: Request, res: Response) => {
  const { date, action } = req.body; // action: 'skip' | 'unskip'

  if (!date) {
    return res.status(400).json({ error: 'Date is required (YYYY-MM-DD).' });
  }

  try {
    const sub = await Subscription.findOne({
      $or: [{ _id: req.params.id }, { subscriptionNumber: req.params.id }],
    });

    if (!sub) {
      return res.status(404).json({ error: 'Subscription not found.' });
    }

    if (action === 'unskip') {
      sub.pausedDates = sub.pausedDates.filter((d) => d !== date);
    } else {
      if (!sub.pausedDates.includes(date)) {
        sub.pausedDates.push(date);
      }
    }

    // Update delivery entry if in schedule
    const del = sub.deliveries.find((d) => d.date === date);
    if (del) {
      del.status = action === 'unskip' ? 'Scheduled' : 'Skipped';
    }

    await sub.save();
    return res.json({ success: true, subscription: sub });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to update skip date' });
  }
});

// PATCH /api/subscriptions/:id/status (pause, resume, cancel)
router.patch('/:id/status', async (req: Request, res: Response) => {
  const { status } = req.body; // 'active' | 'paused' | 'cancelled'

  if (!['active', 'paused', 'cancelled'].includes(status)) {
    return res.status(400).json({ error: 'Status must be active, paused, or cancelled.' });
  }

  try {
    const sub = await Subscription.findOneAndUpdate(
      { $or: [{ _id: req.params.id }, { subscriptionNumber: req.params.id }] },
      { status },
      { new: true }
    );

    if (!sub) {
      return res.status(404).json({ error: 'Subscription not found.' });
    }

    return res.json({ success: true, subscription: sub });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to update subscription status' });
  }
});

export default router;
