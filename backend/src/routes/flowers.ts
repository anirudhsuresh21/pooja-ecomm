import { Router, Request, Response, NextFunction } from 'express';
import { Flower } from '../models/Flower';
import { FlowerDayRule } from '../models/FlowerDayRule';
import { createError } from '../middleware/errorHandler';

const router = Router();

// GET /api/flowers/worship-rules
router.get('/worship-rules', async (_req: Request, res: Response) => {
  const rules = await FlowerDayRule.find({ isActive: true }).sort({ sortOrder: 1, deity: 1 }).lean();

  const dayMap = new Map<string, string>();
  const rulesByDay: Record<string, Array<{ deity: string; flowers: string[] }>> = {};

  for (const r of rules) {
    if (!dayMap.has(r.day)) dayMap.set(r.day, r.dayLabel);
    if (!rulesByDay[r.day]) rulesByDay[r.day] = [];
    rulesByDay[r.day].push({ deity: r.deity, flowers: r.flowers || [] });
  }

  const days = [
    { label: 'All Days', value: 'all' },
    ...Array.from(dayMap.entries()).map(([value, label]) => ({ value, label })),
  ];

  res.json({ success: true, days, rulesByDay });
});

// GET /api/flowers?category=&search=&day=&deity=
router.get('/', async (req: Request, res: Response) => {
  const filter: Record<string, any> = { isActive: true };
  if (req.query['category']) {
    filter['categoryId'] = String(req.query['category']);
  }
  if (req.query['search']) {
    const s = String(req.query['search']);
    filter['$or'] = [
      { name: { $regex: s, $options: 'i' } },
      { description: { $regex: s, $options: 'i' } },
      { tags: { $regex: s, $options: 'i' } },
    ];
  }

  let flowers = await Flower.find(filter).sort({ id: 1 }).lean();

  const dayParam = req.query['day'] ? String(req.query['day']).toLowerCase() : '';
  const deityParam = req.query['deity'] ? String(req.query['deity']) : '';

  if ((dayParam && dayParam !== 'all') || (deityParam && deityParam !== 'all')) {
    const ruleFilter: Record<string, any> = { isActive: true };
    if (dayParam && dayParam !== 'all') ruleFilter.day = dayParam;
    if (deityParam && deityParam !== 'all') ruleFilter.deity = deityParam;
    const matchedRules = await FlowerDayRule.find(ruleFilter).lean();
    const kwSet = new Set<string>();
    const deityNames: string[] = [];
    matchedRules.forEach((r) => {
      (r.flowers || []).forEach((kw) => kwSet.add(kw.toLowerCase()));
      deityNames.push(
        r.deity
          .replace(/^(Lord|Mata)\s+/i, '')
          .replace(/\s+Dev$|\s+Mata$/i, '')
          .split('/')[0]
          .split('(')[0]
          .trim()
          .toLowerCase()
      );
    });
    const kws = Array.from(kwSet);
    flowers = flowers.filter((fl: any) => {
      const hay = `${fl.name} ${fl.description} ${(fl.deityOffering || []).join(' ')} ${(fl.tags || []).join(' ')}`.toLowerCase();
      return kws.some((kw) => hay.includes(kw)) || deityNames.some((dn) => dn && hay.includes(dn));
    });
  }

  res.json({ success: true, data: flowers });
});

// GET /api/flowers/:slug
router.get('/:slug', async (req: Request, res: Response, next: NextFunction) => {
  const slugOrId = req.params['slug'];
  const flower = await Flower.findOne({
    $or: [{ slug: slugOrId }, { id: slugOrId }],
    isActive: true,
  }).lean();

  if (!flower) return next(createError('Flower not found', 404));
  res.json({ success: true, data: flower });
});

export default router;
