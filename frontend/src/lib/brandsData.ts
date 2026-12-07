export interface BrandItem {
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
  bannerMobile: string;
  ctaText: string;
  ctaUrl: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  order: number;
  badge: string;
  accentColor: string;
}

export const familiarBrands: BrandItem[] = [
  {
    id: 'phool',
    name: 'Phool',
    tagline: 'Temple Flower Organic Incense',
    logoText: 'PHOOL',
    logoBg: '#1B4D3E',
    logoTextColor: '#FFFFFF',
    destinationUrl: '/products?category=Incense+%26+Fragrances&brand=phool',
    category: 'Incense & Havan Cups',
    productCount: 16,
  },
  {
    id: 'cycle-pure',
    name: 'Cycle Pure',
    tagline: '75+ Years Sacred Heritage',
    logoText: 'CYCLE',
    logoBg: '#8F1D21',
    logoTextColor: '#FFFFFF',
    destinationUrl: '/products?category=Incense+%26+Fragrances&brand=cycle-pure',
    category: 'Agarbatti & Dhoop',
    productCount: 24,
  },
  {
    id: 'patanjali',
    name: 'Patanjali',
    tagline: '100% Shudh Desi Cow Ghee',
    logoText: 'PATANJALI',
    logoBg: '#C25E00',
    logoTextColor: '#FFFFFF',
    destinationUrl: '/products?category=Pooja+Samagri&brand=patanjali',
    category: 'Desi Cow Ghee & Samagri',
    productCount: 18,
  },
  {
    id: 'isha-life',
    name: 'Isha Life',
    tagline: 'Consecrated Copper & Brass',
    logoText: 'ISHA LIFE',
    logoBg: '#2C2A29',
    logoTextColor: '#D4AF37',
    destinationUrl: '/products?category=Brass+%26+Copper+Items&brand=isha-life',
    category: 'Copper & Brass Vessels',
    productCount: 14,
  },
  {
    id: 'mangaldeep',
    name: 'Mangaldeep',
    tagline: 'ITC Devotional Aromas',
    logoText: 'MANGALDEEP',
    logoBg: '#800020',
    logoTextColor: '#FFFFFF',
    destinationUrl: '/products?category=Incense+%26+Fragrances&brand=mangaldeep',
    category: 'Fragrances & Agarbatti',
    productCount: 20,
  },
  {
    id: 'zed-black',
    name: 'Zed Black',
    tagline: 'Manthan Dhoop & Chandan',
    logoText: 'ZED BLACK',
    logoBg: '#111827',
    logoTextColor: '#F59E0B',
    destinationUrl: '/products?category=Incense+%26+Fragrances&brand=zed-black',
    category: 'Dhoop & Fragrance',
    productCount: 12,
  },
  {
    id: 'nirmalaya',
    name: 'Nirmalaya',
    tagline: 'Temple Waste Charcoal-Free Cups',
    logoText: 'NIRMALAYA',
    logoBg: '#064E3B',
    logoTextColor: '#FFFFFF',
    destinationUrl: '/products?category=Incense+%26+Fragrances&brand=nirmalaya',
    category: 'Organic Havan Cups',
    productCount: 15,
  },
  {
    id: 'moksh',
    name: 'Moksh Agarbatti',
    tagline: 'Pure Holy Swarna Chandan',
    logoText: 'MOKSH',
    logoBg: '#581C87',
    logoTextColor: '#FFFFFF',
    destinationUrl: '/products?category=Incense+%26+Fragrances&brand=moksh',
    category: 'Spiritual Sticks',
    productCount: 11,
  },
];

export const initialBrandCampaigns: BrandCampaign[] = [
  {
    id: 'camp-phool-1',
    brandId: 'phool',
    brandName: 'Phool',
    brandLogoText: 'PHOOL',
    headline: 'Sacred Fragrance Born From Consecrated Flowers',
    headlineHi: 'पवित्र मंदिर पुष्पों से निर्मित सुगंध',
    description: '100% charcoal-free, organic temple-flower dhoop cones & pure guggal havan cups. Handcrafted by women artisans with zero chemicals.',
    offerTag: 'Flat 20% Off on Pure Sambrani Havan Cups',
    bannerDesktop: '/assets/fresh-flowers-market.jpg',
    bannerMobile: '/assets/fresh-flowers-market.jpg',
    ctaText: 'Explore Phool Collection',
    ctaUrl: '/products?category=Incense+%26+Fragrances',
    startDate: '2026-11-01',
    endDate: '2026-12-31',
    isActive: true,
    order: 1,
    badge: 'ECO-SACRED VERIFIED',
    accentColor: '#1B4D3E',
  },
  {
    id: 'camp-cycle-2',
    brandId: 'cycle-pure',
    brandName: 'Cycle Pure Agarbathies',
    brandLogoText: 'CYCLE',
    headline: 'Parampara Mysore Sandalwood & Akhand Wicks',
    headlineHi: 'परम्परा मैसूर चंदन एवं अखंड बाती',
    description: 'Immerse your daily puja in timeless royal Mysore Chandan sticks, certified carbon-neutral agarbattis, and premium cow-ghee round wicks.',
    offerTag: 'Special Festival Heritage Gift Pack • 25% Off',
    bannerDesktop: '/assets/panoramic-diya-banner.jpg',
    bannerMobile: '/assets/panoramic-diya-banner.jpg',
    ctaText: 'Shop Cycle Pure Heritage',
    ctaUrl: '/products?category=Incense+%26+Fragrances',
    startDate: '2026-11-01',
    endDate: '2026-12-31',
    isActive: true,
    order: 2,
    badge: 'HERITAGE SINCE 1948',
    accentColor: '#8F1D21',
  },
  {
    id: 'camp-patanjali-3',
    brandId: 'patanjali',
    brandName: 'Patanjali Divya Samagri',
    brandLogoText: 'PATANJALI',
    headline: '100% Pure Indigenous Desi Cow Ghee for Agnihotra',
    headlineHi: 'शुद्ध देशी गौ घृत एवं वैदिक समिधा',
    description: 'A2 Vedic Bilona Cow Ghee certified pure for daily home havan, brass diya lighting, and Panchamrit abhishek without synthetic adulterants.',
    offerTag: 'Buy 1L Pure Cow Ghee & Get Free Camphor Tablets',
    bannerDesktop: '/assets/categories/samagri.jpg',
    bannerMobile: '/assets/categories/samagri.jpg',
    ctaText: 'View Authentic Samagri',
    ctaUrl: '/products?category=Pooja+Samagri',
    startDate: '2026-11-01',
    endDate: '2026-12-31',
    isActive: true,
    order: 3,
    badge: '100% SHUDH GAU GHRIT',
    accentColor: '#C25E00',
  },
  {
    id: 'camp-isha-4',
    brandId: 'isha-life',
    brandName: 'Isha Life',
    brandLogoText: 'ISHA LIFE',
    headline: 'Energized Handcrafted Copper & Pure Brass Vessels',
    headlineHi: 'हस्तनिर्मित तांबा एवं पीतल के पावन पात्र',
    description: 'Traditional hammered copper water lotas, consecrated panchamrit bowls, and pure brass oil lamps shaped for high spiritual resonance.',
    offerTag: 'Handcrafted Brass Aarti Thali Sets • Special Festive Price',
    bannerDesktop: '/assets/hero-sacred-home.jpg',
    bannerMobile: '/assets/hero-sacred-home.jpg',
    ctaText: 'Explore Isha Life Vessels',
    ctaUrl: '/products?category=Brass+%26+Copper+Items',
    startDate: '2026-11-01',
    endDate: '2026-12-31',
    isActive: true,
    order: 4,
    badge: 'CONSECRATED ARTISAN CRAFT',
    accentColor: '#2C2A29',
  },
];

// Helper to retrieve active campaigns
export function getActiveCampaigns(): BrandCampaign[] {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('pb-brand-campaigns');
      if (stored) {
        const parsed: BrandCampaign[] = JSON.parse(stored);
        const today = new Date().toISOString().split('T')[0];
        const active = parsed.filter(
          (c) => c.isActive && (!c.startDate || c.startDate <= today) && (!c.endDate || c.endDate >= today)
        );
        if (active.length > 0) {
          return active.sort((a, b) => a.order - b.order);
        }
      }
    } catch {
      // Fallback
    }
  }

  const today = new Date().toISOString().split('T')[0];
  return initialBrandCampaigns
    .filter((c) => c.isActive && (!c.startDate || c.startDate <= today) && (!c.endDate || c.endDate >= today))
    .sort((a, b) => a.order - b.order);
}

/**
 * Resolves the brand slug for a product (uses explicit DB brand first, then deterministic mapping).
 */
export function inferProductBrand(p: {
  brand?: string;
  name?: string;
  categoryId?: string;
  slug?: string;
  id?: string;
  tags?: string[];
}): string {
  if (p.brand && p.brand.trim()) return p.brand.trim().toLowerCase();

  const nameLow = (p.name || '').toLowerCase();
  const tagsLow = (p.tags || []).join(' ').toLowerCase();
  const combined = `${nameLow} ${tagsLow}`;

  for (const b of familiarBrands) {
    if (combined.includes(b.id) || combined.includes(b.name.toLowerCase())) {
      return b.id;
    }
  }

  const cat = (p.categoryId || '').toLowerCase();
  if (cat.includes('brass') || cat.includes('diya') || cat.includes('idol')) return 'isha';
  if (combined.includes('ghee') || combined.includes('honey') || combined.includes('havan')) return 'patanjali';
  if (combined.includes('dhoop') || combined.includes('loban')) return 'zedblack';
  if (combined.includes('sambrani') || combined.includes('cup')) return 'nirmalaya';
  if (combined.includes('agarbatti') || combined.includes('incense')) return 'cycle';
  if (combined.includes('rose') || combined.includes('flower') || combined.includes('natural')) return 'phool';
  if (cat.includes('kit') || cat.includes('cloth')) return 'mangaldeep';
  return 'moksh';
}
