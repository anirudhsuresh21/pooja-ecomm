// TypeScript definitions & brand-inference helper only.
// All brands & campaigns are fetched dynamically from the backend API.

export interface FamiliarBrand {
  id: string;
  name: string;
  tagline: string;
  logoText: string;
  logoBg: string;
  logoTextColor: string;
  destinationUrl: string;
  category: string;
  productCount: number;
}

export interface BrandCampaign {
  id: string;
  brandId: string;
  brandName: string;
  brandLogoText: string;
  headline: string;
  headlineHi?: string;
  description: string;
  offerTag: string;
  bannerDesktop: string;
  bannerMobile?: string;
  ctaText: string;
  ctaUrl: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  order: number;
  badge?: string;
  accentColor?: string;
}

export function inferProductBrand(p: {
  brand?: string;
  name?: string;
  tags?: string[];
  categoryId?: string;
}): string {
  if (p.brand && p.brand.trim()) return p.brand.toLowerCase().trim();
  const hay = `${p.name || ''} ${(p.tags || []).join(' ')}`.toLowerCase();
  if (hay.includes('phool') || hay.includes('gulab') || hay.includes('attar') || hay.includes('gulal')) return 'phool';
  if (hay.includes('cycle') || hay.includes('panchdeepam') || hay.includes('agarbatti')) return 'cycle';
  if (hay.includes('patanjali') || hay.includes('ghee') || hay.includes('gangajal') || hay.includes('gaumutra') || hay.includes('haldi') || hay.includes('honey')) return 'patanjali';
  if (hay.includes('isha') || hay.includes('copper') || hay.includes('kalash') || hay.includes('brass') || hay.includes('chowki') || hay.includes('idol') || hay.includes('ashtagandha') || hay.includes('shiv chandan')) return 'isha';
  if (hay.includes('mangaldeep') || hay.includes('camphor') || hay.includes('kapoor') || hay.includes('kalawa') || hay.includes('janeu') || hay.includes('supari') || hay.includes('cotton')) return 'mangaldeep';
  if (hay.includes('zed') || hay.includes('dhoop') || hay.includes('loban') || hay.includes('jau') || hay.includes('til')) return 'zedblack';
  if (hay.includes('nirmalaya') || hay.includes('havan') || hay.includes('samidha') || hay.includes('cow dung') || hay.includes('navgraha')) return 'nirmalaya';
  if (hay.includes('moksh') || hay.includes('lavender') || hay.includes('diya')) return 'moksh';
  if (p.categoryId === 'cat-2' || p.categoryId === 'cat-5') return 'isha';
  if (p.categoryId === 'cat-4') return 'cycle';
  if (p.categoryId === 'cat-3') return 'moksh';
  return 'patanjali';
}
