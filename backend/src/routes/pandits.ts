import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { Pandit } from '../models/Pandit';
import { Ceremony } from '../models/Ceremony';
import { Order } from '../models/Order';
import { StoreSettings } from '../models/StoreSettings';

const router = Router();

// GET /api/pandits
router.get('/', async (req: Request, res: Response) => {
  try {
    const { language, location } = req.query;
    const filter: any = { isActive: true };

    if (language && language !== 'all') {
      filter.languages = language;
    }
    if (location && location !== 'all') {
      filter.location = { $regex: location, $options: 'i' };
    }

    const pandits = await Pandit.find(filter).sort({ rating: -1 }).lean();
    return res.json({ success: true, pandits });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch pandits' });
  }
});

// GET /api/pandits/auspicious-dates
router.get('/auspicious-dates', async (_req: Request, res: Response) => {
  try {
    let settings: any = await StoreSettings.findOne({ key: 'default' }).lean();
    if (!settings) {
      const created = await StoreSettings.create({ key: 'default' });
      settings = created.toObject();
    }
    return res.json({ success: true, auspiciousDates: settings?.auspiciousDates || [] });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch auspicious dates' });
  }
});

// GET /api/pandits/ceremonies
router.get('/ceremonies', async (_req: Request, res: Response) => {
  try {
    const ceremonies = await Ceremony.find({ isActive: true }).sort({ name: 1 }).lean();
    return res.json({ success: true, ceremonies });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch ceremonies' });
  }
});

// GET /api/pandits/ceremonies/:id
router.get('/ceremonies/:id', async (req: Request, res: Response) => {
  try {
    const ceremony = await Ceremony.findOne({ id: req.params.id, isActive: true }).lean();
    if (!ceremony) return res.status(404).json({ error: 'Ceremony not found.' });
    return res.json({ success: true, ceremony });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch ceremony' });
  }
});

// GET /api/pandits/:id
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const isObjectId = mongoose.isValidObjectId(req.params.id);
    const pandit = await Pandit.findOne({
      $or: [{ id: req.params.id }, ...(isObjectId ? [{ _id: req.params.id }] : [])],
      isActive: true,
    }).lean();

    if (!pandit) {
      return res.status(404).json({ error: 'Vedic Acharya profile not found.' });
    }

    return res.json({ success: true, pandit });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch pandit profile' });
  }
});

// POST /api/pandits/check-availability
router.post('/check-availability', async (req: Request, res: Response) => {
  const { panditId, date, timeSlot } = req.body;

  if (!panditId || !date || !timeSlot) {
    return res.status(400).json({ error: 'Pandit ID, date, and time slot are required.' });
  }

  try {
    // Check if an existing confirmed order has this pandit booked at this date and time
    const existing = await Order.findOne({
      'items.productId': panditId,
      'deliveryPreferences.preferredDate': date,
      'deliveryPreferences.preferredTimeSlot': timeSlot,
      status: { $in: ['Pending', 'Confirmed'] },
    });

    if (existing) {
      return res.json({
        available: false,
        message: 'This sacred Muhurat slot is already consecrated with another devotee.',
      });
    }

    return res.json({
      available: true,
      message: 'Acharya is available for this auspicious Muhurat.',
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to check availability' });
  }
});

export default router;
