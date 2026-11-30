import 'dotenv/config';
import mongoose from 'mongoose';
import { Category } from '../models/Category';
import { Product } from '../models/Product';
import { Campaign } from '../models/Campaign';
import { Pandit } from '../models/Pandit';
import { Coupon } from '../models/Coupon';
import { Order } from '../models/Order';
import { Subscription } from '../models/Subscription';

const categoriesData = [
  {
    name: 'Pooja Samagri',
    slug: 'pooja-samagri',
    description: '100% pure and unadulterated essentials for daily and festive rituals',
    sortOrder: 1,
    image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=600&q=80',
  },
  {
    name: 'Pooja Kits',
    slug: 'pooja-kits',
    description: 'Curated all-inclusive kits designed by Vedic scholars for every ceremony',
    sortOrder: 2,
    image: 'https://images.unsplash.com/photo-1545232979-fbf678888b64?w=600&q=80',
  },
  {
    name: 'Idols & Murtis',
    slug: 'idols-murtis',
    description: 'Ashtadhatu, brass, and marble murtis carved by traditional sthapatis',
    sortOrder: 3,
    image: 'https://images.unsplash.com/photo-1567591414240-e547fa9d29f0?w=600&q=80',
  },
  {
    name: 'Diyas & Brassware',
    slug: 'diyas-brassware',
    description: 'Pure bell metal and brass lamps that retain sacred luster across generations',
    sortOrder: 4,
    image: 'https://images.unsplash.com/photo-1514517521153-1be72277b32f?w=600&q=80',
  },
  {
    name: 'Incense & Dhoop',
    slug: 'incense-dhoop',
    description: 'Natural resin dhoop, temple flowers agarbatti, and pure cow dung sambrani',
    sortOrder: 5,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80',
  },
  {
    name: 'Sacred Flowers',
    slug: 'sacred-flowers',
    description: 'Fresh farm-harvested loose flowers, garlands, and daily altar offerings',
    sortOrder: 6,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80',
  },
  {
    name: 'Pandit Clothes',
    slug: 'pandit-clothes',
    description: 'Vedic silk dhotis, pure cotton angavastrams, and sacred ritual attire',
    sortOrder: 7,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
  },
];

const initialPandits = [
  {
    id: 'pandit-1',
    name: 'Pt. Ramesh Sharma',
    title: 'Senior Vedic Acharya',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    experience: '25+ Years Experience',
    yearsOfExperience: 25,
    location: 'Varanasi, UP (Serving NCR)',
    rating: 4.98,
    reviewCount: 142,
    languages: ['Hindi', 'Sanskrit', 'English'],
    specialties: ['Satyanarayan Vrat', 'Griha Pravesh', 'Rudrabhishek', 'Navchandi Yagya'],
    priceWithoutSamagri: 2100,
    priceWithSamagri: 3500,
    verified: true,
    bio: 'Acharya Ramesh Sharma is a gold medalist from Sampurnanand Sanskrit Vishwavidyalaya, Varanasi. He has presided over 1,200+ Vedic ceremonies with impeccable mantra uccharana.',
    videos: [
      {
        title: 'Maha Rudrabhishek Vidhi at Kashi Temple',
        url: 'https://ik.imagekit.io/poojabandhar/sample-video.mp4',
        duration: '12:45 min',
        thumbnail: 'https://images.unsplash.com/photo-1545232979-fbf678888b64?w=400&q=80',
      },
      {
        title: 'Griha Pravesh Vastu Pooja Mantras',
        url: 'https://ik.imagekit.io/poojabandhar/sample-video.mp4',
        duration: '08:20 min',
        thumbnail: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=400&q=80',
      },
      {
        title: 'Shri Satyanarayan Katha Recitation Sample',
        url: 'https://ik.imagekit.io/poojabandhar/sample-video.mp4',
        duration: '15:10 min',
        thumbnail: 'https://images.unsplash.com/photo-1514517521153-1be72277b32f?w=400&q=80',
      },
    ],
    photos: [
      'https://images.unsplash.com/photo-1545232979-fbf678888b64?w=600&q=80',
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=600&q=80',
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80',
    ],
    reviews: [
      {
        author: 'Anil Agarwal, Delhi',
        rating: 5,
        date: '2026-11-20',
        text: 'Pandit ji conducted our Griha Pravesh with profound sanctity. He explained the significance of each mantra to my children.',
        ritual: 'Griha Pravesh Pooja',
      },
      {
        author: 'Sunita Mehra, Noida',
        rating: 5,
        date: '2026-11-12',
        text: 'The Satyanarayan pooja was conducted strictly on time. The samagri provided by Pooja Bhandar was 100% pure.',
        ritual: 'Satyanarayan Vrat',
      },
    ],
    isActive: true,
  },
  {
    id: 'pandit-2',
    name: 'Pt. Devkinandan Shastri',
    title: 'Vedic Scholar & Vastu Consultant',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    experience: '18+ Years Experience',
    yearsOfExperience: 18,
    location: 'Mathura & Vrindavan',
    rating: 4.95,
    reviewCount: 98,
    languages: ['Hindi', 'Sanskrit', 'Gujarati'],
    specialties: ['Vivah Sanskar', 'Vedic Havan', 'Sundarkand Path', 'Bhagwat Saptah'],
    priceWithoutSamagri: 2500,
    priceWithSamagri: 4100,
    verified: true,
    bio: 'Pt. Shastri specializes in Vedic marriage rituals and home purification Havans with deep knowledge of Shastras.',
    videos: [
      {
        title: 'Vedic Vivah Havan & Saptapadi Mantras',
        url: 'https://ik.imagekit.io/poojabandhar/sample-video.mp4',
        duration: '14:30 min',
        thumbnail: 'https://images.unsplash.com/photo-1567591414240-e547fa9d29f0?w=400&q=80',
      },
    ],
    photos: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
      'https://images.unsplash.com/photo-1514517521153-1be72277b32f?w=600&q=80',
    ],
    reviews: [
      {
        author: 'Mahesh Joshi, Gurgaon',
        rating: 5,
        date: '2026-10-25',
        text: 'Conducted our son’s thread ceremony (Janeu) with supreme devotion and grace.',
        ritual: 'Upanayana Sanskar',
      },
    ],
    isActive: true,
  },
];

const initialCoupons = [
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

const initialCampaignsData = [
  {
    brandId: 'phool',
    brandName: 'Phool',
    brandLogoText: 'PHOOL',
    headline: 'Charcoal-Free Temple Flower Incense',
    headlineHi: 'मंदिर के पावन पुष्पों से निर्मित अगरबत्ती',
    description: 'Handcrafted by rural women artisans from sacred temple offerings. Infused with 100% natural organic essential oils.',
    offerTag: 'Festive Pack: Buy 2 Get 1 Free',
    badge: 'Eco-Spiritual Certified',
    bannerDesktop: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1400&q=85',
    bannerMobile: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=85',
    ctaUrl: '/products?search=Phool',
    ctaText: 'Shop Phool Sacred Fragrances',
    accentColor: '#B78332',
    startDate: '2026-01-01',
    endDate: '2027-12-31',
    isActive: true,
    order: 1,
  },
  {
    brandId: 'cycle-pure',
    brandName: 'Cycle Pure',
    brandLogoText: 'CYCLE',
    headline: '75+ Years of Pure Devotional Agarbatti',
    headlineHi: 'शुद्ध सुगंध जो हर प्रार्थना को पावन बनाए',
    description: 'From the makers of Three Roses and Parampara. Certified carbon-neutral manufacturing for mindful, heartfelt devotion.',
    offerTag: 'Flat 20% Off Heritage Gift Boxes',
    badge: 'Heritage Agarbatti',
    bannerDesktop: 'https://images.unsplash.com/photo-1514517521153-1be72277b32f?w=1400&q=85',
    bannerMobile: 'https://images.unsplash.com/photo-1514517521153-1be72277b32f?w=800&q=85',
    ctaUrl: '/products?search=Cycle',
    ctaText: 'Explore Cycle Pure Range',
    accentColor: '#8F1D21',
    startDate: '2026-01-01',
    endDate: '2027-12-31',
    isActive: true,
    order: 2,
  },
];

async function seedDatabase() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI is missing!');
    process.exit(1);
  }

  console.log('Connecting to MongoDB Atlas...');
  await mongoose.connect(uri);
  console.log('Connected! Starting data seeding...');

  // 1. Seed Categories
  await Category.deleteMany({});
  const insertedCategories = await Category.insertMany(categoriesData);
  console.log(`Seeded ${insertedCategories.length} categories.`);

  const catMap = new Map();
  insertedCategories.forEach((c) => catMap.set(c.slug, c._id));

  // 2. Seed Products
  const productsToSeed = [
    {
      name: 'Pure Brass Akhand Diya (Medium)',
      slug: 'pure-brass-akhand-diya-medium',
      description: 'Handcrafted Akhand Diya made of pure virgin brass with borosilicate glass chimney ensuring continuous flame for 24+ hours.',
      shortDescription: '24-hour continuous flame virgin brass diya with glass guard.',
      price: 649,
      discountedPrice: 499,
      discountPercent: 23,
      images: [
        { url: 'https://images.unsplash.com/photo-1514517521153-1be72277b32f?w=600&q=80', isPrimary: true },
      ],
      category: catMap.get('diyas-brassware') || insertedCategories[0]._id,
      tags: ['diya', 'brass', 'akhand diya', 'navratri', 'diwali'],
      specifications: [
        { key: 'Material', value: '100% Pure Virgin Brass' },
        { key: 'Burn Time', value: '24+ Hours' },
      ],
      availability: 'in_stock',
      stock: 45,
      rating: 4.9,
      reviewCount: 38,
      isFeatured: true,
      isActive: true,
    },
    {
      name: 'Vedic Lakshmi Ganesha Brass Murtis (Pair)',
      slug: 'vedic-lakshmi-ganesha-brass-murtis',
      description: 'Solid brass hand-finished murti pair of Lord Ganesha and Goddess Lakshmi for Diwali Puja and home temple altar.',
      shortDescription: 'Solid cast virgin brass murti pair with antique lacquer.',
      price: 1899,
      discountedPrice: 1449,
      discountPercent: 24,
      images: [
        { url: 'https://images.unsplash.com/photo-1567591414240-e547fa9d29f0?w=600&q=80', isPrimary: true },
      ],
      category: catMap.get('idols-murtis') || insertedCategories[0]._id,
      tags: ['murti', 'ganesha', 'lakshmi', 'brass', 'diwali'],
      specifications: [
        { key: 'Weight', value: '1.2 kg' },
        { key: 'Finish', value: 'Antique Golden Lacquer' },
      ],
      availability: 'in_stock',
      stock: 22,
      rating: 4.95,
      reviewCount: 52,
      isFeatured: true,
      isActive: true,
    },
    {
      name: 'Complete Griha Pravesh Pooja Kit',
      slug: 'complete-griha-pravesh-pooja-kit',
      description: 'Comprehensive 42-item ceremonial kit verified by Kashi scholars including Navgraha samidha, Gangajal, kalash, and coconut.',
      shortDescription: 'All-inclusive 42-item ceremonial samagri kit for new home entry.',
      price: 2499,
      discountedPrice: 1999,
      discountPercent: 20,
      images: [
        { url: 'https://images.unsplash.com/photo-1545232979-fbf678888b64?w=600&q=80', isPrimary: true },
      ],
      category: catMap.get('pooja-kits') || insertedCategories[0]._id,
      tags: ['kit', 'griha pravesh', 'vastu', 'havan'],
      specifications: [
        { key: 'Items Count', value: '42 Vedic items' },
        { key: 'Packaging', value: 'Aroma-sealed individual pouches' },
      ],
      availability: 'in_stock',
      stock: 18,
      rating: 4.92,
      reviewCount: 64,
      isFeatured: true,
      isActive: true,
    },
    {
      name: 'Shuddha Desi Cow Ghee (500ml)',
      slug: 'shuddha-desi-cow-ghee-500ml',
      description: 'Bilona method prepared A2 Desi Cow Ghee for sacred havan, akhand jyot, and daily altar offerings.',
      shortDescription: 'Pure traditional Bilona method cow ghee for sacred rituals.',
      price: 599,
      discountedPrice: 520,
      discountPercent: 13,
      images: [
        { url: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=600&q=80', isPrimary: true },
      ],
      category: catMap.get('pooja-samagri') || insertedCategories[0]._id,
      tags: ['ghee', 'cow ghee', 'havan', 'aarti'],
      specifications: [
        { key: 'Volume', value: '500 ml' },
        { key: 'Method', value: 'Vedic Bilona Churned' },
      ],
      availability: 'in_stock',
      stock: 60,
      rating: 4.88,
      reviewCount: 41,
      isFeatured: true,
      isActive: true,
    },
    {
      name: 'Phool Natural Temple Flower Incense Sticks',
      slug: 'phool-natural-temple-flower-incense-sticks',
      description: 'Charcoal-free organic incense hand-rolled from upcycled sacred temple flowers, dipped in therapeutic natural oils.',
      shortDescription: 'Charcoal-free temple flower incense box of 40 sticks.',
      price: 195,
      discountedPrice: 175,
      discountPercent: 10,
      images: [
        { url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80', isPrimary: true },
      ],
      category: catMap.get('incense-dhoop') || insertedCategories[0]._id,
      tags: ['agarbatti', 'phool', 'organic', 'incense'],
      specifications: [
        { key: 'Sticks', value: '40 Sticks + Ceramic Holder' },
        { key: 'Fragrance', value: 'Nargis & Sandalwood' },
      ],
      availability: 'in_stock',
      stock: 80,
      rating: 4.96,
      reviewCount: 94,
      isFeatured: true,
      isActive: true,
    },
    {
      name: 'Fresh Orange Marigold Loose Flowers (250g)',
      slug: 'fresh-orange-marigold-loose-flowers-250g',
      description: 'Plucked at dawn from natural organic flower farms. Delivered fresh with morning dew for altar worship.',
      shortDescription: 'Farm fresh morning marigolds for daily pooja.',
      price: 99,
      discountedPrice: 79,
      discountPercent: 20,
      images: [
        { url: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80', isPrimary: true },
      ],
      category: catMap.get('sacred-flowers') || insertedCategories[0]._id,
      tags: ['flower', 'marigold', 'gendaphool', 'daily pooja'],
      specifications: [
        { key: 'Weight', value: '250 grams' },
        { key: 'Harvest', value: '4:00 AM Dawn Harvest' },
      ],
      availability: 'in_stock',
      stock: 100,
      rating: 4.9,
      reviewCount: 30,
      isFeatured: false,
      isActive: true,
    },
    {
      name: 'Pure Mulmul Cotton Vedic Pandit Dhoti & Angavastram Set',
      slug: 'pure-mulmul-cotton-vedic-pandit-dhoti-set',
      description: 'Traditional unstitched pure soft mulmul cotton dhoti (4.5m) with gold zari border and matching angavastram.',
      shortDescription: 'Pure white cotton ritual dhoti set with golden zari border.',
      price: 899,
      discountedPrice: 749,
      discountPercent: 17,
      images: [
        { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80', isPrimary: true },
      ],
      category: catMap.get('pandit-clothes') || insertedCategories[0]._id,
      tags: ['dhoti', 'pandit cloth', 'angavastram', 'cotton'],
      specifications: [
        { key: 'Material', value: '100% Mulmul Cotton' },
        { key: 'Length', value: '4.5 meters + 2.25m Angavastram' },
      ],
      availability: 'in_stock',
      stock: 35,
      rating: 4.85,
      reviewCount: 19,
      isFeatured: false,
      isActive: true,
    },
  ];

  await Product.deleteMany({});
  const insertedProducts = await Product.insertMany(productsToSeed);
  console.log(`Seeded ${insertedProducts.length} products.`);

  // 3. Seed Pandits
  await Pandit.deleteMany({});
  const insertedPandits = await Pandit.insertMany(initialPandits);
  console.log(`Seeded ${insertedPandits.length} pandits.`);

  // 4. Seed Coupons
  await Coupon.deleteMany({});
  const insertedCoupons = await Coupon.insertMany(initialCoupons);
  console.log(`Seeded ${insertedCoupons.length} coupons.`);

  // 5. Seed Campaigns
  await Campaign.deleteMany({});
  const insertedCampaigns = await Campaign.insertMany(initialCampaignsData);
  console.log(`Seeded ${insertedCampaigns.length} brand campaigns.`);

  console.log('✅  MongoDB Atlas seeding complete!');
  process.exit(0);
}

seedDatabase().catch((err) => {
  console.error('Seeding error:', err);
  process.exit(1);
});
