import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import { Category } from '../models/Category';
import { Brand } from '../models/Brand';
import { Product } from '../models/Product';
import { Flower } from '../models/Flower';
import { FlowerDayRule } from '../models/FlowerDayRule';
import { Kit } from '../models/Kit';
import { Pandit } from '../models/Pandit';
import { Ceremony } from '../models/Ceremony';
import { Campaign } from '../models/Campaign';
import { Coupon } from '../models/Coupon';
import { Review } from '../models/Review';
import { StoreSettings } from '../models/StoreSettings';

const seedPath = path.join(__dirname, 'seed-data.json');
const seedData = JSON.parse(fs.readFileSync(seedPath, 'utf8'));

const initialCoupons = [
  {
    code: 'POOJA10',
    description: '10% instant discount on sacred samagri and festive Pooja Kits',
    discountType: 'percentage',
    discountValue: 10,
    minOrderValue: 299,
    maxDiscount: 300,
    validTill: new Date('2027-12-31'),
    isActive: true,
  },
  {
    code: 'VEDIC10',
    description: '10% instant discount on sacred samagri and festive collections',
    discountType: 'percentage',
    discountValue: 10,
    minOrderValue: 499,
    maxDiscount: 250,
    validTill: new Date('2027-12-31'),
    isActive: true,
  },
  {
    code: 'FESTIVAL100',
    description: 'Flat ₹100 discount on Pooja Kits and complete ceremony sets',
    discountType: 'flat',
    discountValue: 100,
    minOrderValue: 999,
    validTill: new Date('2027-12-31'),
    isActive: true,
  },
  {
    code: 'SHUDDH50',
    description: 'Flat ₹50 off on Fresh Daily Flower Subscriptions',
    discountType: 'flat',
    discountValue: 50,
    minOrderValue: 399,
    validTill: new Date('2027-12-31'),
    isActive: true,
  },
];

async function seedDatabase() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI is missing in environment!');
    process.exit(1);
  }

  console.log('Connecting to MongoDB Atlas...');
  await mongoose.connect(uri);
  console.log('Connected! Seeding full Pooja Bhandar catalog...');

  // 1. Categories
  await Category.deleteMany({});
  const categoryDocs = (seedData.categories || []).map((c: any, idx: number) => ({
    name: c.name,
    nameHi: c.nameHi || c.name,
    slug: c.slug,
    description: c.description || '',
    icon: c.icon || '🪔',
    color: c.color || '#FAF0E0',
    sortOrder: idx + 1,
    isActive: true,
  }));
  // Ensure pandit-cloth category also exists for nav link
  if (!categoryDocs.some((c: any) => c.slug === 'pandit-cloth')) {
    categoryDocs.push({
      name: 'Pandit Clothes',
      nameHi: 'पंडित वस्त्र',
      slug: 'pandit-cloth',
      description: 'Vedic silk dhotis, pure cotton angavastrams, and sacred ritual attire',
      icon: '👘',
      color: '#FAF0E0',
      sortOrder: categoryDocs.length + 1,
      isActive: true,
    });
  }
  const insertedCategories = await Category.insertMany(categoryDocs);
  const catBySlug = new Map<string, mongoose.Types.ObjectId>();
  const catByOldId = new Map<string, mongoose.Types.ObjectId>();
  insertedCategories.forEach((doc, idx) => {
    catBySlug.set(doc.slug, doc._id as mongoose.Types.ObjectId);
    const src = seedData.categories[idx];
    if (src?.id) catByOldId.set(src.id, doc._id as mongoose.Types.ObjectId);
  });
  console.log(`Seeded ${insertedCategories.length} categories.`);

  // 2. Brands
  await Brand.deleteMany({});
  const brandDocs = (seedData.brands || []).map((b: any) => ({
    name: b.name,
    slug: b.id || b.slug || b.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    tagline: b.tagline || 'Authentic Sacred Essentials',
    logoText: b.logoText || b.name.slice(0, 5).toUpperCase(),
    logoBg: b.logoBg || '#8F1D21',
    logoTextColor: b.logoTextColor || '#FFFFFF',
    category: b.category || 'Pooja Samagri',
    isActive: true,
  }));
  const insertedBrands = await Brand.insertMany(brandDocs);
  const brandBySlug = new Map<string, mongoose.Types.ObjectId>();
  const brandByName = new Map<string, mongoose.Types.ObjectId>();
  insertedBrands.forEach((b) => {
    brandBySlug.set(b.slug.toLowerCase(), b._id as mongoose.Types.ObjectId);
    brandByName.set(b.name.toLowerCase(), b._id as mongoose.Types.ObjectId);
  });
  console.log(`Seeded ${insertedBrands.length} brands.`);

  // 3. Products (48 items including all ImageKit Samagri images)
  await Product.deleteMany({});
  const productDocs = (seedData.products || []).map((p: any) => {
    const catId =
      catByOldId.get(p.categoryId) ||
      catBySlug.get(p.categoryId) ||
      insertedCategories[0]._id;
    const bKey = String(p.brand || '').toLowerCase();
    const bId = brandBySlug.get(bKey) || brandByName.get(bKey);
    return {
      name: p.name,
      nameHi: p.nameHi || p.name,
      slug: p.slug,
      description: p.description || p.shortDescription || p.name,
      shortDescription: p.shortDescription || p.description || p.name,
      price: Number(p.price || 0),
      discountedPrice: Number(p.discountedPrice || p.price || 0),
      discountPercent: Number(p.discountPercent || 0),
      images: (p.images || []).map((img: any, i: number) => ({
        url: typeof img === 'string' ? img : img.url,
        alt: img.alt || p.name,
        isPrimary: img.isPrimary ?? i === 0,
      })),
      category: catId,
      brandId: bId,
      brand: p.brand || 'Pooja Bhandar',
      tags: p.tags || [],
      specifications: p.specifications || [],
      availability: p.availability || 'in_stock',
      stock: Number(p.stock ?? 50),
      rating: Number(p.rating ?? 4.8),
      reviewCount: Number(p.reviewCount ?? 25),
      isFeatured: Boolean(p.isFeatured),
      isBestseller: Boolean(p.isBestseller),
      isTrending: Boolean(p.isTrending),
      occasion: p.occasion || [],
      complementaryProductIds: p.complementaryProductIds || [],
      relatedKitIds: p.relatedKitIds || [],
      isActive: true,
    };
  });
  const insertedProducts = await Product.insertMany(productDocs);
  const productBySlug = new Map<string, any>();
  insertedProducts.forEach((doc) => productBySlug.set(doc.slug, doc));
  console.log(`Seeded ${insertedProducts.length} products.`);

  // 4. Flowers (42 items)
  await Flower.deleteMany({});
  const insertedFlowers = await Flower.insertMany(
    (seedData.flowers || []).map((f: any) => ({ ...f, isActive: true }))
  );
  console.log(`Seeded ${insertedFlowers.length} flowers.`);

  // 5. Pooja Kits
  await Kit.deleteMany({});
  const kitDocs = (seedData.poojaKits || []).map((k: any) => ({
    name: k.name,
    nameHi: k.nameHi || k.name,
    slug: k.slug || k.id,
    occasion: k.occasion || 'Sacred Pooja',
    description: k.description || '',
    image: k.imageUrl || '/assets/products/satyanarayan-pooja-kit.jpg',
    discountPercent: 10,
    allowAllProductsAsOptional: true,
    components: (k.components || []).map((c: any) => ({
      productId: c.productId,
      productName: c.productName,
      price: Number(c.price || 0),
      defaultQty: Number(c.quantity || 1),
      minQty: Number(c.minQty ?? 1),
      maxQty: Number(c.maxQty ?? 5),
      isMandatory: Boolean(c.isMandatory),
      isOptional: !Boolean(c.isMandatory),
    })),
    isActive: true,
    isFeatured: true,
  }));
  const insertedKits = await Kit.insertMany(kitDocs);
  console.log(`Seeded ${insertedKits.length} pooja kits.`);

  // 6. Pandits
  await Pandit.deleteMany({});
  const panditDocs = (seedData.pandits || []).map((p: any) => ({
    id: p.id,
    name: p.name,
    title: p.specializations?.[0] ? `${p.specializations[0]} Acharya` : 'Verified Vedic Acharya',
    image: p.photo || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    experience: `${p.experience}+ Years Experience`,
    yearsOfExperience: Number(p.experience || 15),
    location: p.location || 'Varanasi, UP',
    rating: Number(p.rating || 4.9),
    reviewCount: Number(p.reviewCount || 100),
    languages: p.languages || ['Hindi', 'Sanskrit'],
    specialties: p.specializations || [],
    priceWithoutSamagri: Number(p.pricePerPooja || 2100),
    priceWithSamagri: Number(p.pricePerPooja || 2100) + 1200,
    verified: true,
    bio: p.bio || '',
    videos: [
      {
        title: `${p.specializations?.[0] || 'Vedic'} Chanting & Vidhi Sample`,
        url: 'https://ik.imagekit.io/poojabandhar/sample-video.mp4',
        duration: '10:30 min',
        thumbnail: p.photo || 'https://images.unsplash.com/photo-1545232979-fbf678888b64?w=400&q=80',
      },
    ],
    photos: [
      p.photo || 'https://images.unsplash.com/photo-1545232979-fbf678888b64?w=600&q=80',
    ],
    reviews: [],
    isActive: true,
  }));
  const insertedPandits = await Pandit.insertMany(panditDocs);
  console.log(`Seeded ${insertedPandits.length} pandits.`);

  // 7. Ceremonies
  await Ceremony.deleteMany({});
  const insertedCeremonies = await Ceremony.insertMany(
    (seedData.ceremonies || []).map((c: any) => ({ ...c, isActive: true }))
  );
  console.log(`Seeded ${insertedCeremonies.length} ceremonies.`);

  // 8. Campaigns
  await Campaign.deleteMany({});
  const insertedCampaigns = await Campaign.insertMany(
    (seedData.campaigns || []).map((c: any, i: number) => ({
      brandId: c.brandId,
      brandName: c.brandName,
      brandLogoText: c.brandLogoText || c.brandName.slice(0, 5).toUpperCase(),
      headline: c.headline,
      headlineHi: c.headlineHi || c.headline,
      description: c.description || '',
      offerTag: c.offerTag || '',
      badge: c.badge || 'Sacred Partner',
      bannerDesktop: c.bannerDesktop,
      bannerMobile: c.bannerMobile || c.bannerDesktop,
      ctaUrl: c.ctaUrl || '/products',
      ctaText: c.ctaText || 'Explore Now',
      accentColor: c.accentColor || '#8F1D21',
      startDate: c.startDate || '2026-01-01',
      endDate: c.endDate || '2027-12-31',
      isActive: c.isActive !== false,
      order: c.order ?? i + 1,
    }))
  );
  console.log(`Seeded ${insertedCampaigns.length} campaigns.`);

  // 9. Coupons
  await Coupon.deleteMany({});
  const insertedCoupons = await Coupon.insertMany(initialCoupons);
  console.log(`Seeded ${insertedCoupons.length} coupons.`);

  // 10. Reviews
  await Review.deleteMany({});
  const reviewDocs = (seedData.reviews || []).map((r: any) => ({
    productId: r.productId || 'storefront',
    userPhone: 'Verified Devotee',
    userName: `${r.userName}${r.location ? `, ${r.location}` : ''}`,
    rating: Number(r.rating || 5),
    title: r.title || 'Sacred Offering Review',
    comment: r.body || r.comment || '',
    verifiedPurchase: r.verified !== false,
    photos: [],
  }));
  const insertedReviews = await Review.insertMany(reviewDocs);
  console.log(`Seeded ${insertedReviews.length} reviews.`);

  // 11. Seed Flower Day -> Deity -> Offering Flowers Rules
  const flowerDayRules = [
    { day: 'sunday', dayLabel: 'Sunday (Ravivar)', sortOrder: 1, deity: 'Surya Dev', flowers: ['marigold', 'rose', 'hibiscus', 'lotus', 'tuberose', 'kaner', 'chrysanthemum', 'sunflower', 'champa', 'jasmine', 'mogra', 'aparajita'] },
    { day: 'monday', dayLabel: 'Monday (Somvar)', sortOrder: 2, deity: 'Chandra Dev', flowers: ['marigold', 'rose', 'white lotus', 'lotus', 'jasmine', 'mogra', 'parijat', 'tuberose'] },
    { day: 'monday', dayLabel: 'Monday (Somvar)', sortOrder: 2, deity: 'Lord Shiva', flowers: ['bel', 'bilva', 'dhatura', 'datura', 'akanda', 'arka', 'kaner', 'hibiscus', 'marigold', 'rose', 'jasmine', 'mogra', 'banana', 'aparajita', 'parijat', 'sevanthi'] },
    { day: 'tuesday', dayLabel: 'Tuesday (Mangalvar)', sortOrder: 3, deity: 'Mangal Dev', flowers: ['marigold', 'rose', 'hibiscus', 'arka', 'kaner', 'jasmine', 'chrysanthemum', 'parijat', 'aparajita'] },
    { day: 'tuesday', dayLabel: 'Tuesday (Mangalvar)', sortOrder: 3, deity: 'Hanuman', flowers: ['marigold', 'rose', 'jasmine', 'mogra', 'hibiscus', 'aparajita', 'arka'] },
    { day: 'tuesday', dayLabel: 'Tuesday (Mangalvar)', sortOrder: 3, deity: 'Lord Kartikeya / Murugan', flowers: ['red rose', 'rose', 'jasmine', 'arka', 'kaner'] },
    { day: 'tuesday', dayLabel: 'Tuesday (Mangalvar)', sortOrder: 3, deity: 'Narasimha', flowers: ['red lotus', 'lotus', 'jasmine', 'marigold'] },
    { day: 'wednesday', dayLabel: 'Wednesday (Budhvar)', sortOrder: 4, deity: 'Budh Dev', flowers: ['lotus', 'jasmine', 'marigold', 'rose', 'tuberose'] },
    { day: 'wednesday', dayLabel: 'Wednesday (Budhvar)', sortOrder: 4, deity: 'Lord Ganesha', flowers: ['durva', 'hibiscus', 'marigold', 'lotus', 'rose', 'jasmine', 'mogra', 'aparajita', 'parijat', 'chrysanthemum', 'tuberose', 'banana'] },
    { day: 'wednesday', dayLabel: 'Wednesday (Budhvar)', sortOrder: 4, deity: 'Lord Vishnu', flowers: ['tulsi', 'lotus', 'rose', 'marigold', 'jasmine', 'mogra', 'parijat', 'tuberose', 'aparajita', 'juhi', 'kevda', 'kewda', 'chrysanthemum', 'banana'] },
    { day: 'wednesday', dayLabel: 'Wednesday (Budhvar)', sortOrder: 4, deity: 'Lord Krishna', flowers: ['tulsi', 'lotus', 'marigold', 'parijat', 'kadamba', 'jasmine', 'mogra'] },
    { day: 'wednesday', dayLabel: 'Wednesday (Budhvar)', sortOrder: 4, deity: 'Lord Balaji (Venkateswara)', flowers: ['tulsi', 'lotus', 'jasmine', 'mogra', 'marigold'] },
    { day: 'thursday', dayLabel: 'Thursday (Guruvar)', sortOrder: 5, deity: 'Brihaspati Dev', flowers: ['marigold', 'lotus', 'rose', 'jasmine', 'mogra', 'tuberose', 'parijat', 'aparajita', 'juhi', 'chrysanthemum', 'banana', 'kaner', 'kevda', 'kewda'] },
    { day: 'thursday', dayLabel: 'Thursday (Guruvar)', sortOrder: 5, deity: 'Lord Vishnu', flowers: ['tulsi', 'lotus', 'marigold', 'rose', 'jasmine', 'mogra', 'parijat', 'juhi', 'aparajita', 'kevda', 'kewda', 'tuberose', 'chrysanthemum'] },
    { day: 'thursday', dayLabel: 'Thursday (Guruvar)', sortOrder: 5, deity: 'Saraswati Mata', flowers: ['white lotus', 'lotus', 'white rose', 'rose', 'jasmine', 'white chrysanthemum', 'chrysanthemum'] },
    { day: 'thursday', dayLabel: 'Thursday (Guruvar)', sortOrder: 5, deity: 'Lord Dattatreya', flowers: ['lotus', 'juhi', 'jasmine', 'champa'] },
    { day: 'thursday', dayLabel: 'Thursday (Guruvar)', sortOrder: 5, deity: 'Lord Jagannath', flowers: ['champa', 'lotus', 'marigold', 'jasmine'] },
    { day: 'thursday', dayLabel: 'Thursday (Guruvar)', sortOrder: 5, deity: 'Sai Baba', flowers: ['lotus', 'jasmine', 'rose'] },
    { day: 'friday', dayLabel: 'Friday (Shukravar)', sortOrder: 6, deity: 'Shukra Dev', flowers: ['lotus', 'marigold', 'rose', 'jasmine'] },
    { day: 'friday', dayLabel: 'Friday (Shukravar)', sortOrder: 6, deity: 'Lakshmi Mata', flowers: ['lotus', 'marigold', 'rose', 'jasmine', 'mogra', 'tuberose', 'parijat', 'kaner', 'juhi', 'chrysanthemum', 'banana'] },
    { day: 'friday', dayLabel: 'Friday (Shukravar)', sortOrder: 6, deity: 'Santoshi Mata', flowers: ['marigold', 'rose', 'jasmine', 'tuberose', 'juhi', 'chrysanthemum', 'parijat'] },
    { day: 'friday', dayLabel: 'Friday (Shukravar)', sortOrder: 6, deity: 'Durga Mata', flowers: ['hibiscus', 'lotus', 'marigold', 'rose', 'jasmine', 'mogra', 'tuberose', 'parijat', 'kaner', 'aparajita', 'juhi', 'chrysanthemum', 'banana'] },
    { day: 'friday', dayLabel: 'Friday (Shukravar)', sortOrder: 6, deity: 'Kali Mata', flowers: ['red hibiscus', 'hibiscus', 'red rose', 'rose', 'lotus', 'parijat', 'jasmine', 'marigold', 'kaner', 'chrysanthemum', 'tuberose', 'juhi', 'banana'] },
    { day: 'friday', dayLabel: 'Friday (Shukravar)', sortOrder: 6, deity: 'Gayatri Mata', flowers: ['lotus', 'jasmine', 'marigold', 'rose'] },
    { day: 'saturday', dayLabel: 'Saturday (Shanivar)', sortOrder: 7, deity: 'Shani Dev', flowers: ['blue aparajita', 'aparajita', 'yellow marigold', 'marigold', 'white chrysanthemum', 'chrysanthemum', 'sevanthi', 'kaner', 'arka'] },
    { day: 'saturday', dayLabel: 'Saturday (Shanivar)', sortOrder: 7, deity: 'Hanuman', flowers: ['marigold', 'jasmine', 'rose', 'hibiscus', 'aparajita'] },
    { day: 'saturday', dayLabel: 'Saturday (Shanivar)', sortOrder: 7, deity: 'Lord Rama', flowers: ['lotus', 'marigold', 'rose', 'jasmine', 'mogra', 'tuberose', 'parijat', 'banana'] },
    { day: 'saturday', dayLabel: 'Saturday (Shanivar)', sortOrder: 7, deity: 'Sita Mata', flowers: ['lotus', 'jasmine', 'rose'] },
    { day: 'saturday', dayLabel: 'Saturday (Shanivar)', sortOrder: 7, deity: 'Lakshman', flowers: ['lotus', 'jasmine', 'marigold'] },
    { day: 'saturday', dayLabel: 'Saturday (Shanivar)', sortOrder: 7, deity: 'Lord Vishwakarma', flowers: ['lotus', 'jasmine', 'marigold', 'rose'] },
    { day: 'daily', dayLabel: 'Daily (Universal Worship)', sortOrder: 8, deity: 'Tulsi Mata', flowers: ['tulsi', 'lotus', 'marigold'] },
    { day: 'daily', dayLabel: 'Daily (Universal Worship)', sortOrder: 8, deity: 'Ganga Mata', flowers: ['white lotus', 'lotus', 'jasmine', 'white rose', 'rose'] },
    { day: 'daily', dayLabel: 'Daily (Universal Worship)', sortOrder: 8, deity: 'Lord Rishabhdev', flowers: ['lotus', 'jasmine', 'champa'] },
    { day: 'daily', dayLabel: 'Daily (Universal Worship)', sortOrder: 8, deity: 'Lord Ayyappa', flowers: ['lotus', 'jasmine', 'marigold', 'tulsi'] },
    { day: 'daily', dayLabel: 'Daily (Universal Worship)', sortOrder: 8, deity: 'Lord Bhairav', flowers: ['red hibiscus', 'hibiscus', 'red rose', 'rose', 'marigold'] },
  ];
  await FlowerDayRule.deleteMany({});
  const insertedFlowerRules = await FlowerDayRule.insertMany(flowerDayRules);
  console.log(`Seeded ${insertedFlowerRules.length} flower day-deity rules.`);

  // 12. Default StoreSettings (Auspicious Muhurat dates)
  await StoreSettings.findOneAndUpdate(
    { key: 'default' },
    {
      $setOnInsert: {
        key: 'default',
        auspiciousDates: [
          '2026-12-06',
          '2026-12-10',
          '2026-12-11',
          '2026-12-14',
          '2026-12-18',
          '2026-12-21',
          '2026-12-25',
        ],
      },
    },
    { upsert: true }
  );

  console.log('Full Pooja Bhandar database seeded successfully!');
  process.exit(0);
}

seedDatabase().catch((err) => {
  console.error('Seeding error:', err);
  process.exit(1);
});
