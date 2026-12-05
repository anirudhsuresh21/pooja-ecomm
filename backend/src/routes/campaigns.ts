import { Router, Request, Response } from 'express';
import { Campaign } from '../models/Campaign';

const router = Router();

/**
 * GET /api/campaigns
 * Retrieves active brand campaigns within validity schedule
 */
router.get('/', async (_req: Request, res: Response) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const campaigns = await Campaign.find({
      isActive: { $ne: false },
      $or: [
        { startDate: { $lte: today }, endDate: { $gte: today } },
        { startDate: { $exists: false } },
        { endDate: { $exists: false } },
      ],
    }).sort({ order: 1, createdAt: -1 });

    return res.json({ campaigns });
  } catch (error: any) {
    return res.status(500).json({ error: 'Failed to fetch brand campaigns.' });
  }
});

/**
 * POST /api/campaigns
 * Admin create campaign
 */
router.post('/', async (req: Request, res: Response) => {
  try {
    const payload = {
      ...req.body,
      bannerMobile: req.body.bannerMobile || req.body.bannerDesktop || '/assets/fresh-flowers-market.jpg',
      offerTag: req.body.offerTag || 'SPECIAL OFFER',
    };
    const campaign = await Campaign.create(payload);
    return res.status(201).json({ message: 'Campaign created', campaign });
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
});

/**
 * PUT /api/campaigns/:id
 * Admin update campaign
 */
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const updated = await Campaign.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return res.json({ message: 'Campaign updated', campaign: updated });
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
});

/**
 * DELETE /api/campaigns/:id
 * Admin delete campaign
 */
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await Campaign.findByIdAndDelete(req.params.id);
    return res.json({ message: 'Campaign deleted' });
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
});

export default router;
