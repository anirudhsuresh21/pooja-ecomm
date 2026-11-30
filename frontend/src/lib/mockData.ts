// ─── Mock Data for Pooja Bhandar Demo ──────────────────────────────────────
// All prices in INR. Product IDs are consistent across the app.

export interface ProductImage {
  url: string;
  alt: string;
  isPrimary: boolean;
}

export interface ProductSpecification {
  key: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  nameHi: string;
  slug: string;
  shortDescription: string;
  description: string;
  price: number;
  discountedPrice: number;
  discountPercent: number;
  images: ProductImage[];
  categoryId: string;
  categoryName: string;
  subcategoryId?: string;
  tags: string[];
  specifications: ProductSpecification[];
  availability: 'in_stock' | 'out_of_stock' | 'limited';
  stock: number;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isBestseller: boolean;
  isTrending: boolean;
  complementaryProductIds: string[];
  relatedKitIds: string[];
  occasion?: string[];
}

export interface Category {
  id: string;
  name: string;
  nameHi: string;
  slug: string;
  description: string;
  icon: string;
  productCount: number;
  color: string;
}

export interface KitComponent {
  productId: string;
  productName: string;
  productNameHi: string;
  price: number;
  quantity: number;
  isMandatory: boolean;
  minQty: number;
  maxQty: number;
  imageUrl: string;
}

export interface PoojaKit {
  id: string;
  name: string;
  nameHi: string;
  slug: string;
  description: string;
  occasion: string;
  imageUrl: string;
  basePrice: number;
  components: KitComponent[];
  estimatedDuration: string;
  deity?: string;
}

export interface Pandit {
  id: string;
  name: string;
  photo: string;
  bio: string;
  languages: string[];
  experience: number;
  specializations: string[];
  location: string;
  rating: number;
  reviewCount: number;
  pricePerPooja: number;
  availableServices: { name: string; price: number; duration: string }[];
  isAvailable: boolean;
}

export interface Review {
  id: string;
  productId?: string;
  userName: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
  avatar: string;
}

export interface FestivalCollection {
  id: string;
  name: string;
  nameHi: string;
  slug: string;
  description: string;
  imageUrl: string;
  productIds: string[];
  color: string;
}

// ─── CATEGORIES ─────────────────────────────────────────────────────────────

export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Pooja Samagri',
    nameHi: 'पूजा सामग्री',
    slug: 'pooja-samagri',
    description: 'Complete pooja ingredients and materials',
    icon: '🌺',
    productCount: 48,
    color: '#FFF3E0',
  },
  {
    id: 'cat-2',
    name: 'Brass & Copper Items',
    nameHi: 'पीतल और तांबे के बर्तन',
    slug: 'brass-copper',
    description: 'Authentic brass and copper pooja items',
    icon: '🏺',
    productCount: 36,
    color: '#FFF8E1',
  },
  {
    id: 'cat-3',
    name: 'Diyas & Lighting',
    nameHi: 'दीये और प्रकाश',
    slug: 'diyas-lighting',
    description: 'Traditional diyas, lamps and candles',
    icon: '🪔',
    productCount: 24,
    color: '#FFF9C4',
  },
  {
    id: 'cat-4',
    name: 'Incense & Fragrances',
    nameHi: 'अगरबत्ती और सुगंध',
    slug: 'incense-fragrances',
    description: 'Premium agarbatti, dhoop and fragrances',
    icon: '🌿',
    productCount: 32,
    color: '#E8F5E9',
  },
  {
    id: 'cat-5',
    name: 'Idols & Murtis',
    nameHi: 'मूर्तियाँ',
    slug: 'idols-murtis',
    description: 'Divine idols and sacred murtis',
    icon: '🙏',
    productCount: 28,
    color: '#FCE4EC',
  },
  {
    id: 'cat-6',
    name: 'Pooja Accessories',
    nameHi: 'पूजा सहायक सामग्री',
    slug: 'pooja-accessories',
    description: 'Kalash, aarti thali, and accessories',
    icon: '⚱️',
    productCount: 42,
    color: '#EDE7F6',
  },
  {
    id: 'cat-7',
    name: 'Pooja Kits',
    nameHi: 'पूजा किट',
    slug: 'pooja-kits',
    description: 'Complete ready-made pooja kits',
    icon: '📦',
    productCount: 18,
    color: '#E3F2FD',
  },
  {
    id: 'cat-8',
    name: 'Books & Spiritual',
    nameHi: 'पुस्तकें और अध्यात्म',
    slug: 'books-spiritual',
    description: 'Sacred texts, mantras and spiritual guides',
    icon: '📚',
    productCount: 20,
    color: '#F3E5F5',
  },
];

// ─── PRODUCTS ────────────────────────────────────────────────────────────────

export const products: Product[] = [
  // ── Brass & Copper ───
  {
    id: 'prod-1',
    name: 'Brass Pooja Thali Set',
    nameHi: 'पीतल की पूजा थाली सेट',
    slug: 'brass-pooja-thali-set',
    shortDescription: 'Complete 7-piece brass thali set with diya, bell, and incense holder',
    description: 'A premium 7-piece brass pooja thali set handcrafted by skilled artisans. This set includes a large thali, small diya, bell (ghanti), incense stick holder, kesar (saffron) bowl, sindoor dani, and charanamrit bowl. The intricate floral engravings reflect traditional Indian craftsmanship. Pure brass ensures longevity and an authentic spiritual experience.',
    price: 1299,
    discountedPrice: 999,
    discountPercent: 23,
    images: [
      { url: '/images/products/brass-pooja-thali-set.svg', alt: 'brass-pooja-thali-set', isPrimary: true },
      { url: '/images/products/brass-pooja-thali-set-alt.svg', alt: 'brass-pooja-thali-set Detail View', isPrimary: false },
    ],
    categoryId: 'cat-2',
    categoryName: 'Brass & Copper Items',
    tags: ['brass', 'thali', 'pooja set', 'gift', 'traditional'],
    specifications: [
      { key: 'Material', value: 'Pure Brass' },
      { key: 'Thali Diameter', value: '30 cm' },
      { key: 'Pieces', value: '7' },
      { key: 'Weight', value: '850g' },
      { key: 'Finish', value: 'Antique Gold' },
      { key: 'Origin', value: 'Moradabad, UP' },
    ],
    availability: 'in_stock',
    stock: 45,
    rating: 4.7,
    reviewCount: 234,
    isFeatured: true,
    isBestseller: true,
    isTrending: false,
    complementaryProductIds: ['prod-4', 'prod-5', 'prod-9', 'prod-11'],
    relatedKitIds: ['kit-1', 'kit-3'],
    occasion: ['daily', 'diwali', 'navratri'],
  },
  {
    id: 'prod-2',
    name: 'Pure Copper Kalash',
    nameHi: 'शुद्ध तांबे का कलश',
    slug: 'pure-copper-kalash',
    shortDescription: 'Sacred copper kalash for religious ceremonies, 500ml capacity',
    description: 'A sacred copper kalash essential for all Hindu rituals and ceremonies. Made from 99% pure copper, this kalash is used in Satyanarayan Pooja, Griha Pravesh, and all major religious ceremonies. Copper is believed to have purifying properties that enhance the spiritual energy of the water kept inside. Comes with a coconut holder lid.',
    price: 649,
    discountedPrice: 499,
    discountPercent: 23,
    images: [
      { url: '/images/products/pure-copper-kalash.svg', alt: 'pure-copper-kalash', isPrimary: true },
      { url: '/images/products/pure-copper-kalash-alt.svg', alt: 'pure-copper-kalash Detail View', isPrimary: false },
    ],
    categoryId: 'cat-2',
    categoryName: 'Brass & Copper Items',
    tags: ['copper', 'kalash', 'ceremony', 'satyanarayan', 'griha pravesh'],
    specifications: [
      { key: 'Material', value: '99% Pure Copper' },
      { key: 'Capacity', value: '500ml' },
      { key: 'Height', value: '22 cm' },
      { key: 'Weight', value: '350g' },
      { key: 'Includes', value: 'Coconut holder lid' },
    ],
    availability: 'in_stock',
    stock: 78,
    rating: 4.8,
    reviewCount: 189,
    isFeatured: true,
    isBestseller: true,
    isTrending: true,
    complementaryProductIds: ['prod-1', 'prod-9', 'prod-13', 'prod-14'],
    relatedKitIds: ['kit-3'],
    occasion: ['satyanarayan', 'griha pravesh', 'daily'],
  },
  {
    id: 'prod-akhand-diya',
    name: 'Pure Brass Akhand Diya (Medium)',
    nameHi: 'शुद्ध पीतल अखंड दीया (मध्यम)',
    slug: 'pure-brass-akhand-diya-medium',
    shortDescription: '24-hour continuous flame virgin brass diya with borosilicate glass guard',
    description: 'Handcrafted Akhand Diya made of pure virgin brass with borosilicate glass chimney ensuring continuous flame for 24+ hours. Crafted specifically for sacred Hindu worship. Each piece is cleansed and packed with utmost sanctity.',
    price: 649,
    discountedPrice: 499,
    discountPercent: 23,
    images: [
      { url: '/images/products/brass-deepak-diya-set-5.svg', alt: 'Pure Brass Akhand Diya (Medium)', isPrimary: true },
      { url: '/images/products/brass-deepak-diya-set-5-alt.svg', alt: 'Pure Brass Akhand Diya (Medium) Detail View', isPrimary: false },
    ],
    categoryId: 'cat-3',
    categoryName: 'Diyas & Lighting',
    tags: ['diya', 'brass', 'akhand diya', 'navratri', 'diwali', 'lamp'],
    specifications: [
      { key: 'Material', value: '100% Pure Virgin Brass' },
      { key: 'Burn Time', value: '24+ Hours' },
      { key: 'Chimney', value: 'Heat-Resistant Borosilicate Glass' },
      { key: 'Dimensions', value: '15 cm height x 10 cm base' },
    ],
    availability: 'in_stock',
    stock: 45,
    rating: 4.9,
    reviewCount: 38,
    isFeatured: true,
    isBestseller: true,
    isTrending: true,
    complementaryProductIds: ['prod-5', 'prod-6'],
    relatedKitIds: ['kit-2', 'kit-3'],
    occasion: ['daily', 'navratri', 'diwali', 'akhand-path'],
  },
  {
    id: 'prod-3',
    name: 'Brass Deepak Diya (Set of 5)',
    nameHi: 'पीतल का दीपक दीया (5 का सेट)',
    slug: 'brass-deepak-diya-set-5',
    shortDescription: 'Traditional brass oil lamps for daily aarti and festivals',
    description: 'Set of 5 handcrafted brass deepak diyas, perfect for daily pooja, aarti, and festival celebrations. Each diya features a wide oil basin and twisted handle for easy handling. The traditional design is inspired by Rajasthani artcraft. Suitable for coconut oil, sesame oil, and ghee.',
    price: 599,
    discountedPrice: 449,
    discountPercent: 25,
    images: [
      { url: '/images/products/brass-deepak-diya-set-5.svg', alt: 'brass-deepak-diya-set-5', isPrimary: true },
      { url: '/images/products/brass-deepak-diya-set-5-alt.svg', alt: 'brass-deepak-diya-set-5 Detail View', isPrimary: false },
    ],
    categoryId: 'cat-3',
    categoryName: 'Diyas & Lighting',
    tags: ['diya', 'deepak', 'brass', 'aarti', 'lamp', 'diwali'],
    specifications: [
      { key: 'Material', value: 'Brass' },
      { key: 'Quantity', value: '5 pieces' },
      { key: 'Diameter', value: '7 cm each' },
      { key: 'Height', value: '4 cm each' },
      { key: 'Oil Type', value: 'Ghee, Coconut Oil, Sesame Oil' },
    ],
    availability: 'in_stock',
    stock: 120,
    rating: 4.6,
    reviewCount: 312,
    isFeatured: false,
    isBestseller: true,
    isTrending: true,
    complementaryProductIds: ['prod-5', 'prod-6', 'prod-1', 'prod-10'],
    relatedKitIds: ['kit-2'],
    occasion: ['daily', 'diwali', 'navratri', 'karthik'],
  },
  {
    id: 'prod-4',
    name: 'Brass Bell (Ghanti) with Handle',
    nameHi: 'पीतल की घंटी',
    slug: 'brass-bell-ghanti',
    shortDescription: 'Melodious brass temple bell for daily pooja and aarti',
    description: 'A beautifully crafted brass temple bell (ghanti) that produces a pure, resonant tone. The bell is an essential part of Hindu worship — its sound is believed to ward off evil spirits and invoke divine presence. Features an ornate handle with Lakshmi motif. Used in daily aarti, temple worship, and festive occasions.',
    price: 399,
    discountedPrice: 299,
    discountPercent: 25,
    images: [
      { url: '/images/products/brass-bell-ghanti.svg', alt: 'brass-bell-ghanti', isPrimary: true },
      { url: '/images/products/brass-bell-ghanti-alt.svg', alt: 'brass-bell-ghanti Detail View', isPrimary: false },
    ],
    categoryId: 'cat-2',
    categoryName: 'Brass & Copper Items',
    tags: ['bell', 'ghanti', 'brass', 'aarti', 'temple'],
    specifications: [
      { key: 'Material', value: 'Brass' },
      { key: 'Height', value: '15 cm' },
      { key: 'Bell Diameter', value: '8 cm' },
      { key: 'Weight', value: '280g' },
      { key: 'Sound Quality', value: 'Pure resonant tone' },
    ],
    availability: 'in_stock',
    stock: 95,
    rating: 4.8,
    reviewCount: 445,
    isFeatured: false,
    isBestseller: true,
    isTrending: false,
    complementaryProductIds: ['prod-1', 'prod-3', 'prod-9'],
    relatedKitIds: ['kit-1'],
    occasion: ['daily', 'diwali', 'temple'],
  },
  {
    id: 'prod-5',
    name: 'Premium Cow Ghee Diya Wicks (100 pcs)',
    nameHi: 'गाय घी बत्ती (100 नग)',
    slug: 'cow-ghee-diya-wicks-100',
    shortDescription: 'Pure cotton wicks for ghee lamp — 100 pieces',
    description: 'High-quality cotton wicks specifically designed for use with ghee diyas. These wicks provide a steady, long-lasting flame and minimal smoke. Each wick is made from pure cotton thread, hand-rolled for consistent burning. Ideal for daily pooja, aarti, and festival decorations. Each pack contains 100 wicks.',
    price: 79,
    discountedPrice: 59,
    discountPercent: 25,
    images: [
      { url: '/images/products/cow-ghee-diya-wicks-100.svg', alt: 'cow-ghee-diya-wicks-100', isPrimary: true },
      { url: '/images/products/cow-ghee-diya-wicks-100-alt.svg', alt: 'cow-ghee-diya-wicks-100 Detail View', isPrimary: false },
    ],
    categoryId: 'cat-1',
    categoryName: 'Pooja Samagri',
    tags: ['wicks', 'batti', 'cotton', 'diya', 'ghee lamp', 'samagri'],
    specifications: [
      { key: 'Material', value: 'Pure Cotton' },
      { key: 'Quantity', value: '100 pieces' },
      { key: 'Length', value: '5 cm each' },
      { key: 'Suitable For', value: 'Ghee, Oil Diyas' },
    ],
    availability: 'in_stock',
    stock: 500,
    rating: 4.5,
    reviewCount: 678,
    isFeatured: false,
    isBestseller: true,
    isTrending: false,
    complementaryProductIds: ['prod-3', 'prod-6', 'prod-15'],
    relatedKitIds: ['kit-1', 'kit-2'],
    occasion: ['daily', 'diwali'],
  },
  {
    id: 'prod-6',
    name: 'Pure Desi Cow Ghee (1 Litre)',
    nameHi: 'शुद्ध देसी गाय घी (1 लीटर)',
    slug: 'pure-desi-cow-ghee-1-litre',
    shortDescription: 'Authentic A2 cow ghee from grass-fed cows for pooja and cooking',
    description: 'Pure A2 Desi Cow Ghee made using the traditional Bilona method. This ghee is sourced from free-range, grass-fed Gir cows and is perfect for pooja havans, diyas, and cooking. The golden, aromatic ghee carries the blessings of the sacred cow. Free from additives, preservatives, and artificial colors.',
    price: 849,
    discountedPrice: 749,
    discountPercent: 12,
    images: [
      { url: '/images/products/pure-desi-cow-ghee-1-litre.svg', alt: 'pure-desi-cow-ghee-1-litre', isPrimary: true },
      { url: '/images/products/pure-desi-cow-ghee-1-litre-alt.svg', alt: 'pure-desi-cow-ghee-1-litre Detail View', isPrimary: false },
    ],
    categoryId: 'cat-1',
    categoryName: 'Pooja Samagri',
    tags: ['ghee', 'cow ghee', 'a2', 'havan', 'pooja', 'organic'],
    specifications: [
      { key: 'Type', value: 'A2 Desi Cow Ghee' },
      { key: 'Volume', value: '1 Litre' },
      { key: 'Method', value: 'Traditional Bilona' },
      { key: 'Source', value: 'Gir Cow' },
      { key: 'Shelf Life', value: '12 months' },
    ],
    availability: 'in_stock',
    stock: 234,
    rating: 4.9,
    reviewCount: 892,
    isFeatured: true,
    isBestseller: true,
    isTrending: true,
    complementaryProductIds: ['prod-5', 'prod-3', 'prod-7'],
    relatedKitIds: ['kit-1', 'kit-3'],
    occasion: ['daily', 'havan', 'satyanarayan'],
  },
  {
    id: 'prod-7',
    name: 'Premium Chandan Dhoop Sticks (25 pcs)',
    nameHi: 'प्रीमियम चंदन धूप (25 नग)',
    slug: 'premium-chandan-dhoop-sticks',
    shortDescription: 'Authentic sandalwood dhoop sticks for divine fragrance',
    description: 'Premium quality sandalwood (chandan) dhoop sticks that fill your home with a divine, calming fragrance. Made from pure sandalwood powder, natural resins, and herbal extracts without any harmful chemicals. Each stick burns for 25-30 minutes providing a continuous, smooth fragrance ideal for meditation and pooja.',
    price: 299,
    discountedPrice: 229,
    discountPercent: 23,
    images: [
      { url: '/images/products/premium-chandan-dhoop-sticks.svg', alt: 'premium-chandan-dhoop-sticks', isPrimary: true },
      { url: '/images/products/premium-chandan-dhoop-sticks-alt.svg', alt: 'premium-chandan-dhoop-sticks Detail View', isPrimary: false },
    ],
    categoryId: 'cat-4',
    categoryName: 'Incense & Fragrances',
    tags: ['dhoop', 'chandan', 'sandalwood', 'incense', 'fragrance', 'meditation'],
    specifications: [
      { key: 'Fragrance', value: 'Sandalwood (Chandan)' },
      { key: 'Quantity', value: '25 sticks' },
      { key: 'Burn Time', value: '25-30 minutes each' },
      { key: 'Ingredients', value: 'Natural sandalwood, resins, herbs' },
      { key: 'Chemical Free', value: 'Yes' },
    ],
    availability: 'in_stock',
    stock: 345,
    rating: 4.7,
    reviewCount: 567,
    isFeatured: false,
    isBestseller: true,
    isTrending: true,
    complementaryProductIds: ['prod-8', 'prod-9', 'prod-1'],
    relatedKitIds: ['kit-1', 'kit-3'],
    occasion: ['daily', 'meditation', 'satyanarayan'],
  },
  {
    id: 'prod-8',
    name: 'Rose & Jasmine Agarbatti Set',
    nameHi: 'गुलाब और चमेली अगरबत्ती सेट',
    slug: 'rose-jasmine-agarbatti-set',
    shortDescription: 'Combo pack of rose and jasmine incense sticks — 200 sticks total',
    description: 'A beautiful combo of rose and jasmine agarbatti — two of the most beloved fragrances in Hindu worship. Each stick is hand-dipped in premium fragrance oils and burns cleanly for 45-50 minutes. The pack contains 100 sticks each of rose and jasmine varieties. Presented in an elegant box — perfect as a gift.',
    price: 249,
    discountedPrice: 199,
    discountPercent: 20,
    images: [
      { url: '/images/products/rose-jasmine-agarbatti-set.svg', alt: 'rose-jasmine-agarbatti-set', isPrimary: true },
      { url: '/images/products/rose-jasmine-agarbatti-set-alt.svg', alt: 'rose-jasmine-agarbatti-set Detail View', isPrimary: false },
    ],
    categoryId: 'cat-4',
    categoryName: 'Incense & Fragrances',
    tags: ['agarbatti', 'incense', 'rose', 'jasmine', 'fragrance', 'gift'],
    specifications: [
      { key: 'Variants', value: 'Rose + Jasmine' },
      { key: 'Total Sticks', value: '200 (100 each)' },
      { key: 'Burn Time', value: '45-50 minutes each' },
      { key: 'Packaging', value: 'Gift Box' },
    ],
    availability: 'in_stock',
    stock: 456,
    rating: 4.6,
    reviewCount: 823,
    isFeatured: false,
    isBestseller: true,
    isTrending: false,
    complementaryProductIds: ['prod-7', 'prod-1', 'prod-9'],
    relatedKitIds: ['kit-1', 'kit-2'],
    occasion: ['daily', 'diwali'],
  },
  {
    id: 'prod-9',
    name: 'Brass Incense Stick Holder',
    nameHi: 'पीतल का अगरबत्ती स्टैंड',
    slug: 'brass-incense-stick-holder',
    shortDescription: 'Elegant brass agarbatti stand with ash catcher',
    description: 'A beautifully crafted brass incense stick holder with an elongated ash catcher tray. This holder can accommodate all standard incense sticks and prevents ash from falling. The intricate lotus design at the base adds an aesthetic touch to your pooja space. Easy to clean and extremely durable.',
    price: 349,
    discountedPrice: 279,
    discountPercent: 20,
    images: [
      { url: '/images/products/brass-incense-stick-holder.svg', alt: 'brass-incense-stick-holder', isPrimary: true },
      { url: '/images/products/brass-incense-stick-holder-alt.svg', alt: 'brass-incense-stick-holder Detail View', isPrimary: false },
    ],
    categoryId: 'cat-6',
    categoryName: 'Pooja Accessories',
    tags: ['incense holder', 'agarbatti stand', 'brass', 'ash catcher'],
    specifications: [
      { key: 'Material', value: 'Brass' },
      { key: 'Length', value: '25 cm' },
      { key: 'Design', value: 'Lotus base with floral engravings' },
      { key: 'Compatible With', value: 'All standard agarbatti sticks' },
    ],
    availability: 'in_stock',
    stock: 167,
    rating: 4.5,
    reviewCount: 234,
    isFeatured: false,
    isBestseller: false,
    isTrending: true,
    complementaryProductIds: ['prod-7', 'prod-8', 'prod-1'],
    relatedKitIds: ['kit-1'],
    occasion: ['daily'],
  },
  {
    id: 'prod-10',
    name: 'Terracotta Earthen Diya Set (12 pcs)',
    nameHi: 'मिट्टी का दीया सेट (12 नग)',
    slug: 'terracotta-earthen-diya-12',
    shortDescription: 'Traditional handmade clay diyas — set of 12 for Diwali',
    description: 'Handcrafted terracotta diyas made by skilled potters from Rajasthan. These traditional clay diyas carry the earthy essence of Indian heritage and are most auspicious for Diwali celebrations. Each diya is hand-painted with natural colors in Rajasthani patterns. Set of 12 — enough to light up your home for Diwali.',
    price: 149,
    discountedPrice: 119,
    discountPercent: 20,
    images: [
      { url: '/images/products/terracotta-earthen-diya-12.svg', alt: 'terracotta-earthen-diya-12', isPrimary: true },
      { url: '/images/products/terracotta-earthen-diya-12-alt.svg', alt: 'terracotta-earthen-diya-12 Detail View', isPrimary: false },
    ],
    categoryId: 'cat-3',
    categoryName: 'Diyas & Lighting',
    tags: ['diya', 'terracotta', 'clay', 'diwali', 'handmade', 'earthen'],
    specifications: [
      { key: 'Material', value: 'Terracotta (Clay)' },
      { key: 'Quantity', value: '12 pieces' },
      { key: 'Diameter', value: '7 cm each' },
      { key: 'Design', value: 'Rajasthani hand-painted' },
      { key: 'Origin', value: 'Rajasthan' },
    ],
    availability: 'in_stock',
    stock: 289,
    rating: 4.6,
    reviewCount: 445,
    isFeatured: true,
    isBestseller: true,
    isTrending: true,
    complementaryProductIds: ['prod-5', 'prod-6', 'prod-3'],
    relatedKitIds: ['kit-2'],
    occasion: ['diwali', 'karthik'],
  },
  {
    id: 'prod-11',
    name: 'Brass Lakshmi Ganesh Idol Set',
    nameHi: 'पीतल की लक्ष्मी गणेश मूर्ति सेट',
    slug: 'brass-lakshmi-ganesh-idol-set',
    shortDescription: 'Auspicious brass Lakshmi-Ganesh idol set for home and office',
    description: 'A magnificent pair of Goddess Lakshmi and Lord Ganesha idols crafted in solid brass. This divine duo is considered most auspicious for home, office, and business premises. The intricate detailing of the idols reflects master craftsmanship from Rajasthan. Perfect for Diwali pooja, housewarming gifts, and daily worship.',
    price: 1899,
    discountedPrice: 1499,
    discountPercent: 21,
    images: [
      { url: '/images/products/brass-lakshmi-ganesh-idol-set.svg', alt: 'brass-lakshmi-ganesh-idol-set', isPrimary: true },
      { url: '/images/products/brass-lakshmi-ganesh-idol-set-alt.svg', alt: 'brass-lakshmi-ganesh-idol-set Detail View', isPrimary: false },
    ],
    categoryId: 'cat-5',
    categoryName: 'Idols & Murtis',
    tags: ['lakshmi', 'ganesh', 'brass idol', 'murti', 'diwali', 'gift'],
    specifications: [
      { key: 'Material', value: 'Solid Brass' },
      { key: 'Height (Lakshmi)', value: '15 cm' },
      { key: 'Height (Ganesh)', value: '13 cm' },
      { key: 'Weight', value: '1.2 kg (pair)' },
      { key: 'Finish', value: 'Antique Brass' },
      { key: 'Origin', value: 'Jaipur, Rajasthan' },
    ],
    availability: 'in_stock',
    stock: 56,
    rating: 4.8,
    reviewCount: 334,
    isFeatured: true,
    isBestseller: true,
    isTrending: true,
    complementaryProductIds: ['prod-1', 'prod-7', 'prod-8', 'prod-3'],
    relatedKitIds: ['kit-2'],
    occasion: ['diwali', 'navratri', 'griha pravesh'],
  },
  {
    id: 'prod-12',
    name: 'Marble Finish Ganesha Idol',
    nameHi: 'संगमरमर गणेश मूर्ति',
    slug: 'marble-finish-ganesha-idol',
    shortDescription: 'Elegant white marble finish Lord Ganesha murti — 20cm',
    description: 'A serene and elegant Lord Ganesha idol crafted in white marble finish polyresin. The idol features a seated Ganesha with intricate detailing — from the ornate crown to the lotus base. Perfect for home temples, living rooms, and office spaces. Comes in an attractive gift box.',
    price: 999,
    discountedPrice: 799,
    discountPercent: 20,
    images: [
      { url: '/images/products/marble-finish-ganesha-idol.svg', alt: 'marble-finish-ganesha-idol', isPrimary: true },
      { url: '/images/products/marble-finish-ganesha-idol-alt.svg', alt: 'marble-finish-ganesha-idol Detail View', isPrimary: false },
    ],
    categoryId: 'cat-5',
    categoryName: 'Idols & Murtis',
    tags: ['ganesh', 'ganesha', 'marble', 'idol', 'gift', 'home decor'],
    specifications: [
      { key: 'Material', value: 'Marble Finish Resin' },
      { key: 'Height', value: '20 cm' },
      { key: 'Color', value: 'White with gold accents' },
      { key: 'Packaging', value: 'Gift Box' },
    ],
    availability: 'in_stock',
    stock: 89,
    rating: 4.6,
    reviewCount: 198,
    isFeatured: false,
    isBestseller: false,
    isTrending: true,
    complementaryProductIds: ['prod-7', 'prod-8', 'prod-9'],
    relatedKitIds: [],
    occasion: ['ganesh chaturthi', 'diwali', 'griha pravesh'],
  },
  {
    id: 'prod-13',
    name: 'Panchamrit Set (Copper Bowls)',
    nameHi: 'पंचामृत सेट',
    slug: 'panchamrit-copper-bowls-set',
    shortDescription: '5-bowl copper panchamrit set for abhishek and aarti',
    description: 'A complete Panchamrit set with 5 small copper bowls for holding milk (dugdha), curd (dadhi), honey (madhu), jaggery (guda), and ghee. Used in abhishek, aarti, and all major Hindu rituals. Each bowl is made of pure copper and holds approximately 100ml. The set comes in a wooden tray.',
    price: 549,
    discountedPrice: 429,
    discountPercent: 22,
    images: [
      { url: '/images/products/panchamrit-copper-bowls-set.svg', alt: 'panchamrit-copper-bowls-set', isPrimary: true },
      { url: '/images/products/panchamrit-copper-bowls-set-alt.svg', alt: 'panchamrit-copper-bowls-set Detail View', isPrimary: false },
    ],
    categoryId: 'cat-6',
    categoryName: 'Pooja Accessories',
    tags: ['panchamrit', 'copper bowl', 'abhishek', 'aarti', 'ritual'],
    specifications: [
      { key: 'Material', value: 'Pure Copper' },
      { key: 'Pieces', value: '5 bowls + wooden tray' },
      { key: 'Each Bowl Capacity', value: '100ml' },
      { key: 'Tray Size', value: '25x15 cm' },
    ],
    availability: 'in_stock',
    stock: 123,
    rating: 4.7,
    reviewCount: 167,
    isFeatured: false,
    isBestseller: false,
    isTrending: false,
    complementaryProductIds: ['prod-2', 'prod-1', 'prod-6'],
    relatedKitIds: ['kit-3'],
    occasion: ['satyanarayan', 'daily', 'havan'],
  },
  {
    id: 'prod-14',
    name: 'Havan Kund (Copper) Small',
    nameHi: 'हवन कुंड (तांबा) छोटा',
    slug: 'copper-havan-kund-small',
    shortDescription: 'Pure copper havan kund for home yagnas and havan ceremonies',
    description: 'A small but beautifully crafted copper havan kund for performing home yagnas and havan ceremonies. Copper is the prescribed metal for havan according to Vedic scriptures. Features a traditional pyramid design with engraved sacred symbols. Suitable for 2-4 people. Comes with a copper tripod stand.',
    price: 1199,
    discountedPrice: 949,
    discountPercent: 21,
    images: [
      { url: '/images/products/copper-havan-kund-small.svg', alt: 'copper-havan-kund-small', isPrimary: true },
      { url: '/images/products/copper-havan-kund-small-alt.svg', alt: 'copper-havan-kund-small Detail View', isPrimary: false },
    ],
    categoryId: 'cat-6',
    categoryName: 'Pooja Accessories',
    tags: ['havan kund', 'yagna', 'copper', 'havan', 'ceremony'],
    specifications: [
      { key: 'Material', value: 'Pure Copper' },
      { key: 'Size', value: '20x20x15 cm' },
      { key: 'Includes', value: 'Tripod stand' },
      { key: 'Suitable For', value: '2-4 person havan' },
    ],
    availability: 'in_stock',
    stock: 34,
    rating: 4.8,
    reviewCount: 89,
    isFeatured: false,
    isBestseller: false,
    isTrending: false,
    complementaryProductIds: ['prod-6', 'prod-7', 'prod-15', 'prod-2'],
    relatedKitIds: [],
    occasion: ['havan', 'satyanarayan'],
  },
  {
    id: 'prod-15',
    name: 'Havan Samagri (500g)',
    nameHi: 'हवन सामग्री (500 ग्राम)',
    slug: 'havan-samagri-500g',
    shortDescription: 'Pure herbal havan samagri with 51 medicinal herbs',
    description: 'Premium havan samagri made from 51 pure medicinal herbs, roots, and aromatic ingredients as prescribed in Ayurveda. This samagri purifies the atmosphere, reduces stress, and spreads positive energy. Free from chemical dyes and artificial fragrances. Can be used for daily havan, Navratri havan, and all major ceremonies.',
    price: 299,
    discountedPrice: 249,
    discountPercent: 17,
    images: [
      { url: '/images/products/havan-samagri-500g.svg', alt: 'havan-samagri-500g', isPrimary: true },
      { url: '/images/products/havan-samagri-500g-alt.svg', alt: 'havan-samagri-500g Detail View', isPrimary: false },
    ],
    categoryId: 'cat-1',
    categoryName: 'Pooja Samagri',
    tags: ['havan samagri', 'herbal', 'yagna', 'havan', 'navratri'],
    specifications: [
      { key: 'Weight', value: '500g' },
      { key: 'Ingredients', value: '51 medicinal herbs' },
      { key: 'Chemical Free', value: 'Yes' },
      { key: 'Shelf Life', value: '18 months' },
    ],
    availability: 'in_stock',
    stock: 234,
    rating: 4.6,
    reviewCount: 345,
    isFeatured: false,
    isBestseller: false,
    isTrending: false,
    complementaryProductIds: ['prod-14', 'prod-6', 'prod-7'],
    relatedKitIds: [],
    occasion: ['havan', 'navratri', 'satyanarayan'],
  },
  {
    id: 'prod-16',
    name: 'Puja Chowki (Wooden, Carved)',
    nameHi: 'पूजा चौकी (लकड़ी, नक्काशीदार)',
    slug: 'carved-wooden-puja-chowki',
    shortDescription: 'Handcarved sheesham wood chowki for pooja altar',
    description: 'An exquisite handcarved sheesham (Indian Rosewood) chowki for your pooja altar. Featuring intricate floral and geometric patterns on all four sides, this chowki elevates the aesthetics of your puja space. The natural dark grain of sheesham wood makes each piece unique. Available in two sizes.',
    price: 899,
    discountedPrice: 749,
    discountPercent: 17,
    images: [
      { url: '/images/products/carved-wooden-puja-chowki.svg', alt: 'carved-wooden-puja-chowki', isPrimary: true },
      { url: '/images/products/carved-wooden-puja-chowki-alt.svg', alt: 'carved-wooden-puja-chowki Detail View', isPrimary: false },
    ],
    categoryId: 'cat-6',
    categoryName: 'Pooja Accessories',
    tags: ['chowki', 'wooden', 'altar', 'sheesham', 'carved', 'puja platform'],
    specifications: [
      { key: 'Material', value: 'Sheesham Wood (Indian Rosewood)' },
      { key: 'Size', value: '30x30x8 cm' },
      { key: 'Finish', value: 'Natural oil polish' },
      { key: 'Origin', value: 'Saharanpur, UP' },
    ],
    availability: 'in_stock',
    stock: 67,
    rating: 4.7,
    reviewCount: 123,
    isFeatured: false,
    isBestseller: false,
    isTrending: true,
    complementaryProductIds: ['prod-1', 'prod-11', 'prod-7'],
    relatedKitIds: ['kit-1'],
    occasion: ['daily', 'griha pravesh'],
  },
  {
    id: 'prod-17',
    name: 'Bhagavad Gita (Hindi, Hardcover)',
    nameHi: 'श्रीमद्भगवद्गीता (हिंदी, हार्डकवर)',
    slug: 'bhagavad-gita-hindi-hardcover',
    shortDescription: 'Complete Bhagavad Gita with Hindi translation and explanation',
    description: 'A beautifully printed edition of the Bhagavad Gita with original Sanskrit shlokas, Roman transliteration, Hindi translation, and detailed commentary. Hardcover with embossed cover design. This edition is widely regarded for its accuracy and depth of explanation. Available with and without pocket commentary.',
    price: 299,
    discountedPrice: 249,
    discountPercent: 17,
    images: [
      { url: '/images/products/bhagavad-gita-hindi-hardcover.svg', alt: 'bhagavad-gita-hindi-hardcover', isPrimary: true },
      { url: '/images/products/bhagavad-gita-hindi-hardcover-alt.svg', alt: 'bhagavad-gita-hindi-hardcover Detail View', isPrimary: false },
    ],
    categoryId: 'cat-8',
    categoryName: 'Books & Spiritual',
    tags: ['gita', 'bhagavad gita', 'book', 'scripture', 'hindi', 'spiritual'],
    specifications: [
      { key: 'Language', value: 'Sanskrit + Hindi' },
      { key: 'Pages', value: '612' },
      { key: 'Binding', value: 'Hardcover' },
      { key: 'Publisher', value: 'Gita Press, Gorakhpur' },
    ],
    availability: 'in_stock',
    stock: 345,
    rating: 4.9,
    reviewCount: 1234,
    isFeatured: false,
    isBestseller: true,
    isTrending: false,
    complementaryProductIds: ['prod-18', 'prod-7'],
    relatedKitIds: [],
    occasion: ['daily', 'gift'],
  },
  {
    id: 'prod-18',
    name: 'Panchangam 2026 (Vikram Samvat 2083)',
    nameHi: 'पंचांग 2026 (विक्रम संवत 2083)',
    slug: 'panchangam-2026',
    shortDescription: 'Complete Hindu calendar with festivals, auspicious dates and muhurat',
    description: 'The authoritative Panchangam for Vikram Samvat 2083 (2026 CE). Contains all festival dates, auspicious muhurat timings, eclipse dates, tithi, nakshatra, yoga, and karana information. Essential for planning religious ceremonies, pujas, and life events. Bilingual (Hindi-English) edition.',
    price: 149,
    discountedPrice: 129,
    discountPercent: 13,
    images: [
      { url: '/images/products/panchangam-2026.svg', alt: 'panchangam-2026', isPrimary: true },
      { url: '/images/products/panchangam-2026-alt.svg', alt: 'panchangam-2026 Detail View', isPrimary: false },
    ],
    categoryId: 'cat-8',
    categoryName: 'Books & Spiritual',
    tags: ['panchangam', 'calendar', 'muhurat', 'festival dates', '2026'],
    specifications: [
      { key: 'Year', value: 'Vikram Samvat 2083 (2026 CE)' },
      { key: 'Language', value: 'Hindi-English Bilingual' },
      { key: 'Pages', value: '240' },
      { key: 'Format', value: 'A5 Booklet' },
    ],
    availability: 'in_stock',
    stock: 456,
    rating: 4.5,
    reviewCount: 345,
    isFeatured: false,
    isBestseller: true,
    isTrending: false,
    complementaryProductIds: ['prod-17'],
    relatedKitIds: [],
    occasion: ['daily'],
  },
  {
    id: 'prod-19',
    name: 'Sindoor & Kumkum Box Set',
    nameHi: 'सिंदूर और कुमकुम बॉक्स सेट',
    slug: 'sindoor-kumkum-box-set',
    shortDescription: 'Brass sindoor and kumkum containers — set of 2',
    description: 'A matching pair of ornate brass containers for sindoor (vermillion) and kumkum. The lids feature intricate floral engravings and a small mirror on the inside. Essential for sauhaag pooja, Navratri worship, and daily devotion. The compact design makes them easy to store and handle.',
    price: 299,
    discountedPrice: 229,
    discountPercent: 23,
    images: [
      { url: '/assets/products/kumkum.jpg', alt: 'sindoor-kumkum-box-set', isPrimary: true },
      { url: '/images/products/sindoor-kumkum-box-set.svg', alt: 'sindoor-kumkum-box-set Detail View', isPrimary: false },
    ],
    categoryId: 'cat-6',
    categoryName: 'Pooja Accessories',
    tags: ['sindoor', 'kumkum', 'brass box', 'navratri', 'women'],
    specifications: [
      { key: 'Material', value: 'Brass' },
      { key: 'Set Contents', value: '2 boxes' },
      { key: 'Diameter', value: '6 cm each' },
      { key: 'Inside Mirror', value: 'Yes' },
    ],
    availability: 'in_stock',
    stock: 234,
    rating: 4.6,
    reviewCount: 189,
    isFeatured: false,
    isBestseller: false,
    isTrending: true,
    complementaryProductIds: ['prod-1', 'prod-20'],
    relatedKitIds: [],
    occasion: ['navratri', 'daily', 'sauhaag'],
  },
  {
    id: 'prod-20',
    name: 'Roli Akshat Kalawa Set',
    nameHi: 'रोली अक्षत कलावा सेट',
    slug: 'roli-akshat-kalawa-set',
    shortDescription: 'Complete pooja samagri: roli, akshat, and mauli thread',
    description: 'A complete set of essential pooja materials: pure roli (red kumkum), akshat (whole unbroken rice grains), and mauli kalawa (sacred red thread). These three items are used in virtually every Hindu puja. The set is packed in individual airtight containers to maintain freshness.',
    price: 99,
    discountedPrice: 79,
    discountPercent: 20,
    images: [
      { url: '/images/products/roli-akshat-kalawa-set.svg', alt: 'roli-akshat-kalawa-set', isPrimary: true },
      { url: '/images/products/roli-akshat-kalawa-set-alt.svg', alt: 'roli-akshat-kalawa-set Detail View', isPrimary: false },
    ],
    categoryId: 'cat-1',
    categoryName: 'Pooja Samagri',
    tags: ['roli', 'akshat', 'kalawa', 'mauli', 'samagri', 'daily pooja'],
    specifications: [
      { key: 'Contents', value: 'Roli 100g + Akshat 200g + Mauli 10m' },
      { key: 'Purity', value: '100% natural, chemical-free' },
      { key: 'Packaging', value: 'Individual airtight containers' },
    ],
    availability: 'in_stock',
    stock: 678,
    rating: 4.7,
    reviewCount: 892,
    isFeatured: false,
    isBestseller: true,
    isTrending: false,
    complementaryProductIds: ['prod-5', 'prod-19', 'prod-1'],
    relatedKitIds: ['kit-1', 'kit-3'],
    occasion: ['daily', 'all festivals'],
  },
  {
    id: 'prod-21',
    name: 'Diwali Decoration Rangoli Kit',
    nameHi: 'दिवाली रंगोली किट',
    slug: 'diwali-rangoli-kit',
    shortDescription: 'Premium rangoli kit with 12 vibrant colors and stencils',
    description: 'A comprehensive rangoli kit perfect for Diwali celebrations. Contains 12 vibrant, non-toxic rangoli colors in a beautiful tin box, along with 10 traditional pattern stencils. All colors are made from natural flower petals and minerals. Includes a practice sheet and design booklet.',
    price: 449,
    discountedPrice: 349,
    discountPercent: 22,
    images: [
      { url: '/images/products/diwali-rangoli-kit.svg', alt: 'diwali-rangoli-kit', isPrimary: true },
      { url: '/images/products/diwali-rangoli-kit-alt.svg', alt: 'diwali-rangoli-kit Detail View', isPrimary: false },
    ],
    categoryId: 'cat-1',
    categoryName: 'Pooja Samagri',
    tags: ['rangoli', 'diwali', 'colors', 'decoration', 'festival'],
    specifications: [
      { key: 'Colors', value: '12 vibrant shades' },
      { key: 'Stencils', value: '10 traditional patterns' },
      { key: 'Includes', value: 'Color tin, stencils, design booklet' },
      { key: 'Non-Toxic', value: 'Yes' },
    ],
    availability: 'in_stock',
    stock: 234,
    rating: 4.5,
    reviewCount: 356,
    isFeatured: true,
    isBestseller: false,
    isTrending: true,
    complementaryProductIds: ['prod-10', 'prod-11', 'prod-3'],
    relatedKitIds: ['kit-2'],
    occasion: ['diwali'],
  },
  {
    id: 'prod-22',
    name: 'Camphor Tablets (Kapoor) - 100g',
    nameHi: 'कपूर की टिकिया (100 ग्राम)',
    slug: 'camphor-kapoor-tablets-100g',
    shortDescription: 'Pure camphor tablets for aarti and room purification',
    description: 'Pure, pharmaceutical-grade camphor (kapoor) tablets for pooja aarti and spiritual purification. When burned, camphor releases a pure white flame and divine fragrance that is believed to purify the atmosphere and invite positive energy. Used in daily aarti, havan, and as mosquito repellent.',
    price: 89,
    discountedPrice: 69,
    discountPercent: 22,
    images: [
      { url: '/images/products/camphor-kapoor-tablets-100g.svg', alt: 'camphor-kapoor-tablets-100g', isPrimary: true },
      { url: '/images/products/camphor-kapoor-tablets-100g-alt.svg', alt: 'camphor-kapoor-tablets-100g Detail View', isPrimary: false },
    ],
    categoryId: 'cat-1',
    categoryName: 'Pooja Samagri',
    tags: ['camphor', 'kapoor', 'aarti', 'purification', 'samagri'],
    specifications: [
      { key: 'Weight', value: '100g' },
      { key: 'Purity', value: 'Pharmaceutical Grade' },
      { key: 'Form', value: 'Tablets' },
      { key: 'Packaging', value: 'Sealed pouch' },
    ],
    availability: 'in_stock',
    stock: 789,
    rating: 4.8,
    reviewCount: 1123,
    isFeatured: false,
    isBestseller: true,
    isTrending: false,
    complementaryProductIds: ['prod-1', 'prod-4', 'prod-7'],
    relatedKitIds: ['kit-1', 'kit-2', 'kit-3'],
    occasion: ['daily', 'all festivals'],
  },
  {
    id: 'prod-23',
    name: 'Navratri Pooja Thali Set',
    nameHi: 'नवरात्रि पूजा थाली सेट',
    slug: 'navratri-pooja-thali-set',
    shortDescription: 'Special Navratri thali with Durga photo, sindoor, kumkum, and diya',
    description: 'A specially curated Navratri pooja thali set containing everything needed for 9 nights of Durga worship. Includes a Durga photo frame with 9 goddesses, red chunni, sindoor, kumkum, 9 small diyas, camphor, incense sticks, and roli. Each item is authentic and traditionally blessed.',
    price: 599,
    discountedPrice: 449,
    discountPercent: 25,
    images: [
      { url: '/images/products/navratri-pooja-thali-set.svg', alt: 'navratri-pooja-thali-set', isPrimary: true },
      { url: '/images/products/navratri-pooja-thali-set-alt.svg', alt: 'navratri-pooja-thali-set Detail View', isPrimary: false },
    ],
    categoryId: 'cat-6',
    categoryName: 'Pooja Accessories',
    tags: ['navratri', 'durga', 'thali', 'festival kit', 'pooja set'],
    specifications: [
      { key: 'Contents', value: '11 items (see description)' },
      { key: 'Occasion', value: 'Navratri (9 nights)' },
      { key: 'Durga Photo Size', value: '20x15 cm' },
    ],
    availability: 'limited',
    stock: 45,
    rating: 4.7,
    reviewCount: 123,
    isFeatured: true,
    isBestseller: false,
    isTrending: true,
    complementaryProductIds: ['prod-7', 'prod-8', 'prod-15'],
    relatedKitIds: [],
    occasion: ['navratri'],
  },
  {
    id: 'prod-24',
    name: 'Copper Water Bottle (1 Litre)',
    nameHi: 'तांबे की पानी की बोतल (1 लीटर)',
    slug: 'copper-water-bottle-1-litre',
    shortDescription: 'Pure copper water bottle for health and spiritual wellness',
    description: 'A pure copper water bottle for storing drinking water. According to Ayurveda, water stored in copper vessels for 8+ hours becomes charged with antimicrobial and health-giving properties. The bottle features a leak-proof lid and a beautiful hammered finish. Comes in a protective cloth pouch.',
    price: 599,
    discountedPrice: 479,
    discountPercent: 20,
    images: [
      { url: '/images/products/copper-water-bottle-1-litre.svg', alt: 'copper-water-bottle-1-litre', isPrimary: true },
      { url: '/images/products/copper-water-bottle-1-litre-alt.svg', alt: 'copper-water-bottle-1-litre Detail View', isPrimary: false },
    ],
    categoryId: 'cat-2',
    categoryName: 'Brass & Copper Items',
    tags: ['copper', 'water bottle', 'ayurveda', 'health', 'wellness'],
    specifications: [
      { key: 'Material', value: 'Pure Copper' },
      { key: 'Capacity', value: '1 Litre' },
      { key: 'Finish', value: 'Hammered' },
      { key: 'Includes', value: 'Protective cloth pouch' },
    ],
    availability: 'in_stock',
    stock: 123,
    rating: 4.6,
    reviewCount: 456,
    isFeatured: false,
    isBestseller: true,
    isTrending: true,
    complementaryProductIds: ['prod-2', 'prod-13'],
    relatedKitIds: [],
    occasion: ['daily', 'gift'],
  },
];

// ─── POOJA KITS ─────────────────────────────────────────────────────────────

export const poojaKits: PoojaKit[] = [
  {
    id: 'kit-1',
    name: 'Daily Pooja Kit',
    nameHi: 'दैनिक पूजा किट',
    slug: 'daily-pooja-kit',
    description: 'Everything you need for daily morning and evening pooja. A complete set of essential pooja items curated for daily devotion.',
    occasion: 'Daily Worship',
    imageUrl: '/assets/products/ganesh-pooja-kit.jpg',
    basePrice: 1299,
    deity: 'All Deities',
    estimatedDuration: '20-30 minutes',
    components: [
      { productId: 'prod-1', productName: 'Brass Pooja Thali Set', productNameHi: 'पीतल की पूजा थाली सेट', price: 999, quantity: 1, isMandatory: true, minQty: 1, maxQty: 1, imageUrl: '/images/products/brass-pooja-thali-set.svg' },
      { productId: 'prod-5', productName: 'Cotton Diya Wicks (100 pcs)', productNameHi: 'रुई बत्ती (100 नग)', price: 59, quantity: 1, isMandatory: true, minQty: 1, maxQty: 2, imageUrl: '/images/products/cow-ghee-diya-wicks-100.svg' },
      { productId: 'prod-6', productName: 'Desi Cow Ghee (1 Litre)', productNameHi: 'देसी गाय घी (1 लीटर)', price: 749, quantity: 1, isMandatory: true, minQty: 1, maxQty: 2, imageUrl: '/images/products/pure-desi-cow-ghee-1-litre.svg' },
      { productId: 'prod-7', productName: 'Chandan Dhoop Sticks', productNameHi: 'चंदन धूप', price: 229, quantity: 1, isMandatory: true, minQty: 1, maxQty: 3, imageUrl: '/images/products/premium-chandan-dhoop-sticks.svg' },
      { productId: 'prod-20', productName: 'Roli Akshat Kalawa Set', productNameHi: 'रोली अक्षत कलावा', price: 79, quantity: 1, isMandatory: true, minQty: 1, maxQty: 2, imageUrl: '/images/products/roli-akshat-kalawa-set.svg' },
      { productId: 'prod-22', productName: 'Camphor Tablets (100g)', productNameHi: 'कपूर टिकिया', price: 69, quantity: 1, isMandatory: true, minQty: 1, maxQty: 2, imageUrl: '/images/products/camphor-kapoor-tablets-100g.svg' },
      { productId: 'prod-4', productName: 'Brass Bell (Ghanti)', productNameHi: 'पीतल की घंटी', price: 299, quantity: 1, isMandatory: false, minQty: 0, maxQty: 1, imageUrl: '/images/products/brass-bell-ghanti.svg' },
      { productId: 'prod-9', productName: 'Brass Incense Holder', productNameHi: 'पीतल का अगरबत्ती स्टैंड', price: 279, quantity: 1, isMandatory: false, minQty: 0, maxQty: 1, imageUrl: '/images/products/brass-incense-stick-holder.svg' },
      { productId: 'prod-8', productName: 'Rose & Jasmine Agarbatti', productNameHi: 'गुलाब और चमेली अगरबत्ती', price: 199, quantity: 1, isMandatory: false, minQty: 0, maxQty: 2, imageUrl: '/images/products/rose-jasmine-agarbatti-set.svg' },
    ],
  },
  {
    id: 'kit-2',
    name: 'Diwali Pooja Kit',
    nameHi: 'दिवाली पूजा किट',
    slug: 'diwali-pooja-kit',
    description: 'Complete Diwali Lakshmi-Ganesh pooja kit with diyas, rangoli, and all festival essentials.',
    occasion: 'Diwali',
    imageUrl: '/assets/products/ganesh-kit-curated.jpg',
    basePrice: 2499,
    deity: 'Lakshmi & Ganesha',
    estimatedDuration: '1-2 hours',
    components: [
      { productId: 'prod-11', productName: 'Brass Lakshmi Ganesh Idol Set', productNameHi: 'पीतल की लक्ष्मी गणेश मूर्ति', price: 1499, quantity: 1, isMandatory: true, minQty: 1, maxQty: 1, imageUrl: '/images/products/brass-lakshmi-ganesh-idol-set.svg' },
      { productId: 'prod-10', productName: 'Terracotta Earthen Diya (12 pcs)', productNameHi: 'मिट्टी का दीया (12 नग)', price: 119, quantity: 1, isMandatory: true, minQty: 1, maxQty: 3, imageUrl: '/images/products/terracotta-earthen-diya-12.svg' },
      { productId: 'prod-21', productName: 'Diwali Rangoli Kit', productNameHi: 'दिवाली रंगोली किट', price: 349, quantity: 1, isMandatory: true, minQty: 1, maxQty: 1, imageUrl: '/images/products/diwali-rangoli-kit.svg' },
      { productId: 'prod-6', productName: 'Desi Cow Ghee (1 Litre)', productNameHi: 'देसी गाय घी', price: 749, quantity: 1, isMandatory: true, minQty: 1, maxQty: 2, imageUrl: '/images/products/pure-desi-cow-ghee-1-litre.svg' },
      { productId: 'prod-20', productName: 'Roli Akshat Kalawa Set', productNameHi: 'रोली अक्षत कलावा', price: 79, quantity: 1, isMandatory: true, minQty: 1, maxQty: 1, imageUrl: '/images/products/roli-akshat-kalawa-set.svg' },
      { productId: 'prod-22', productName: 'Camphor Tablets (100g)', productNameHi: 'कपूर टिकिया', price: 69, quantity: 1, isMandatory: true, minQty: 1, maxQty: 2, imageUrl: '/images/products/camphor-kapoor-tablets-100g.svg' },
      { productId: 'prod-3', productName: 'Brass Deepak Diya (Set of 5)', productNameHi: 'पीतल का दीपक दीया', price: 449, quantity: 1, isMandatory: false, minQty: 0, maxQty: 2, imageUrl: '/images/products/brass-deepak-diya-set-5.svg' },
      { productId: 'prod-8', productName: 'Rose & Jasmine Agarbatti', productNameHi: 'अगरबत्ती', price: 199, quantity: 1, isMandatory: false, minQty: 0, maxQty: 2, imageUrl: '/images/products/rose-jasmine-agarbatti-set.svg' },
      { productId: 'prod-7', productName: 'Chandan Dhoop Sticks', productNameHi: 'चंदन धूप', price: 229, quantity: 1, isMandatory: false, minQty: 0, maxQty: 2, imageUrl: '/images/products/premium-chandan-dhoop-sticks.svg' },
    ],
  },
  {
    id: 'kit-3',
    name: 'Satyanarayan Pooja Kit',
    nameHi: 'सत्यनारायण पूजा किट',
    slug: 'satyanarayan-pooja-kit',
    description: 'Complete Satyanarayan Pooja kit with all 108 essential items as prescribed in the Skanda Purana.',
    occasion: 'Satyanarayan Pooja',
    imageUrl: '/assets/products/satyanarayan-pooja-kit.jpg',
    basePrice: 1899,
    deity: 'Lord Vishnu (Satyanarayan)',
    estimatedDuration: '2-3 hours',
    components: [
      { productId: 'prod-2', productName: 'Pure Copper Kalash', productNameHi: 'शुद्ध तांबे का कलश', price: 499, quantity: 1, isMandatory: true, minQty: 1, maxQty: 1, imageUrl: '/images/products/pure-copper-kalash.svg' },
      { productId: 'prod-13', productName: 'Panchamrit Set (Copper Bowls)', productNameHi: 'पंचामृत सेट', price: 429, quantity: 1, isMandatory: true, minQty: 1, maxQty: 1, imageUrl: '/images/products/panchamrit-copper-bowls-set.svg' },
      { productId: 'prod-6', productName: 'Desi Cow Ghee (1 Litre)', productNameHi: 'देसी गाय घी', price: 749, quantity: 1, isMandatory: true, minQty: 1, maxQty: 2, imageUrl: '/images/products/pure-desi-cow-ghee-1-litre.svg' },
      { productId: 'prod-20', productName: 'Roli Akshat Kalawa Set', productNameHi: 'रोली अक्षत कलावा', price: 79, quantity: 2, isMandatory: true, minQty: 1, maxQty: 3, imageUrl: '/images/products/roli-akshat-kalawa-set.svg' },
      { productId: 'prod-7', productName: 'Chandan Dhoop Sticks', productNameHi: 'चंदन धूप', price: 229, quantity: 2, isMandatory: true, minQty: 1, maxQty: 3, imageUrl: '/images/products/premium-chandan-dhoop-sticks.svg' },
      { productId: 'prod-22', productName: 'Camphor Tablets (100g)', productNameHi: 'कपूर टिकिया', price: 69, quantity: 1, isMandatory: true, minQty: 1, maxQty: 2, imageUrl: '/images/products/camphor-kapoor-tablets-100g.svg' },
      { productId: 'prod-1', productName: 'Brass Pooja Thali Set', productNameHi: 'पीतल की पूजा थाली सेट', price: 999, quantity: 1, isMandatory: false, minQty: 0, maxQty: 1, imageUrl: '/images/products/brass-pooja-thali-set.svg' },
      { productId: 'prod-15', productName: 'Havan Samagri (500g)', productNameHi: 'हवन सामग्री', price: 249, quantity: 1, isMandatory: false, minQty: 0, maxQty: 2, imageUrl: '/images/products/havan-samagri-500g.svg' },
    ],
  },
];

// ─── PANDITS ─────────────────────────────────────────────────────────────────

export const pandits: Pandit[] = [
  {
    id: 'pandit-1',
    name: 'Pt. Ramesh Sharma',
    photo: '/images/pandits/pandit-1.svg',
    bio: 'A highly experienced Vedic pandit from Varanasi with over 25 years of expertise in Satyanarayan Pooja, Griha Pravesh, and Vivah ceremonies. Known for his melodious Sanskrit recitation and deep knowledge of scriptures.',
    languages: ['Hindi', 'Sanskrit', 'English'],
    experience: 25,
    specializations: ['Satyanarayan Pooja', 'Griha Pravesh', 'Vivah', 'Navagraha'],
    location: 'Varanasi, UP',
    rating: 4.9,
    reviewCount: 456,
    pricePerPooja: 2100,
    isAvailable: true,
    availableServices: [
      { name: 'Satyanarayan Pooja', price: 2100, duration: '2-3 hours' },
      { name: 'Griha Pravesh', price: 3100, duration: '3-4 hours' },
      { name: 'Vivah Ceremony', price: 11000, duration: '6-8 hours' },
      { name: 'Navagraha Shanti', price: 2500, duration: '2 hours' },
    ],
  },
  {
    id: 'pandit-2',
    name: 'Pt. Krishnamurthy Iyengar',
    photo: '/images/pandits/pandit-2.svg',
    bio: 'A South Indian Brahmin pandit specializing in Shaiva and Vaishnava traditions. Expert in Rudrabhishek, Sudarshana Homam, and Tirupati-style archana. Fluent in Tamil, Telugu, and Sanskrit.',
    languages: ['Tamil', 'Telugu', 'Hindi', 'Sanskrit', 'English'],
    experience: 18,
    specializations: ['Rudrabhishek', 'Sudarshana Homam', 'Lakshmi Puja', 'Navaratri Havan'],
    location: 'Bangalore, Karnataka',
    rating: 4.8,
    reviewCount: 334,
    pricePerPooja: 2500,
    isAvailable: true,
    availableServices: [
      { name: 'Rudrabhishek', price: 2500, duration: '2 hours' },
      { name: 'Sudarshana Homam', price: 5100, duration: '4 hours' },
      { name: 'Lakshmi Pooja', price: 2100, duration: '1.5 hours' },
      { name: 'Navaratri Havan', price: 7100, duration: '5 hours' },
    ],
  },
  {
    id: 'pandit-3',
    name: 'Pt. Mahesh Pandey',
    photo: '/images/pandits/pandit-3.svg',
    bio: 'A young and learned pandit from Ayodhya, trained in the Valmiki tradition. Known for his energetic and devotional recitation of Ramcharitmanas and Sunderkand. Specializes in Ram Navami and Hanuman pooja.',
    languages: ['Hindi', 'Sanskrit', 'Awadhi'],
    experience: 12,
    specializations: ['Sunderkand Path', 'Ram Navami', 'Hanuman Pooja', 'Mangal Dosh Puja'],
    location: 'Ayodhya, UP',
    rating: 4.7,
    reviewCount: 198,
    pricePerPooja: 1500,
    isAvailable: true,
    availableServices: [
      { name: 'Sunderkand Path', price: 1500, duration: '2-3 hours' },
      { name: 'Ram Navami Pooja', price: 2100, duration: '2 hours' },
      { name: 'Hanuman Pooja', price: 1100, duration: '1.5 hours' },
      { name: 'Mangal Dosh Puja', price: 3100, duration: '3 hours' },
    ],
  },
  {
    id: 'pandit-4',
    name: 'Pt. Suresh Joshi',
    photo: '/images/pandits/pandit-4.svg',
    bio: 'An expert in Gujarati and Rajasthani pooja traditions. Specialized in Ganesh Chaturthi, Navratri, and business inaugurations (Muhurat). Over 15 years of experience across Gujarat and Maharashtra.',
    languages: ['Gujarati', 'Hindi', 'Marathi', 'Sanskrit'],
    experience: 15,
    specializations: ['Ganesh Chaturthi', 'Navratri', 'Muhurat Pooja', 'Business Inauguration'],
    location: 'Ahmedabad, Gujarat',
    rating: 4.8,
    reviewCount: 267,
    pricePerPooja: 1800,
    isAvailable: false,
    availableServices: [
      { name: 'Ganesh Chaturthi Puja', price: 2100, duration: '2-3 hours' },
      { name: 'Navratri Pooja (9 days)', price: 9000, duration: '1 hour/day' },
      { name: 'Business Inauguration', price: 3100, duration: '2 hours' },
      { name: 'Muhurat Puja', price: 1800, duration: '1 hour' },
    ],
  },
  {
    id: 'pandit-5',
    name: 'Pt. Anandrao Deshpande',
    photo: '/images/pandits/pandit-5.svg',
    bio: 'A Maharashtrian Brahmin pandit specializing in Ganapati traditions and Wari. Known for traditional Maharashtrian pooja methods, Satyanarayan Vrat, and Pitru Paksha rituals. Conducts poojas in Marathi, Hindi, and Sanskrit.',
    languages: ['Marathi', 'Hindi', 'Sanskrit'],
    experience: 20,
    specializations: ['Ganapati Pooja', 'Pitru Paksha', 'Satyanarayan', 'Vastu Shanti'],
    location: 'Pune, Maharashtra',
    rating: 4.9,
    reviewCount: 389,
    pricePerPooja: 2100,
    isAvailable: true,
    availableServices: [
      { name: 'Ganapati Pooja', price: 2100, duration: '2 hours' },
      { name: 'Pitru Paksha Rituals', price: 3100, duration: '3 hours' },
      { name: 'Vastu Shanti', price: 5100, duration: '4 hours' },
      { name: 'Satyanarayan Vrat', price: 2500, duration: '2-3 hours' },
    ],
  },
  {
    id: 'pandit-6',
    name: 'Pt. Vidyadhar Tripathi',
    photo: '/images/pandits/pandit-6.svg',
    bio: 'A Jyotish Acharya and Vedic astrologer from Ujjain. Combines traditional pooja with personalized remedies based on horoscope analysis. Expert in Kaal Sarp Dosh, Manglik remedies, and Mahamrityunjaya Homam.',
    languages: ['Hindi', 'Sanskrit', 'English'],
    experience: 22,
    specializations: ['Kaal Sarp Dosh', 'Mahamrityunjaya Homam', 'Jyotish Consultation', 'Shani Pooja'],
    location: 'Ujjain, MP',
    rating: 4.8,
    reviewCount: 512,
    pricePerPooja: 3100,
    isAvailable: true,
    availableServices: [
      { name: 'Kaal Sarp Dosh Puja', price: 5100, duration: '3-4 hours' },
      { name: 'Mahamrityunjaya Homam', price: 7100, duration: '5 hours' },
      { name: 'Shani Pooja', price: 2100, duration: '2 hours' },
      { name: 'Jyotish Consultation', price: 1100, duration: '1 hour' },
    ],
  },
];

// ─── REVIEWS ─────────────────────────────────────────────────────────────────

export const reviews: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    userName: 'Priya Sharma',
    location: 'Delhi',
    rating: 5,
    title: 'Absolutely Beautiful Quality!',
    body: 'I purchased this brass thali set for my mother\'s birthday and she absolutely loves it. The quality is superb — heavy, well-finished, and the engravings are exquisite. Fast delivery and excellent packaging too. Highly recommended!',
    date: '2026-10-15',
    verified: true,
    avatar: 'PS',
  },
  {
    id: 'rev-2',
    productId: 'prod-6',
    userName: 'Rajesh Kumar',
    location: 'Mumbai',
    rating: 5,
    title: 'Genuine A2 Ghee — Worth Every Rupee',
    body: 'I\'ve tried many ghee brands but this one is truly authentic. The aroma, color, and consistency are exactly like traditional bilona ghee. My puja feels more complete with this pure ghee. Will definitely order again.',
    date: '2026-11-01',
    verified: true,
    avatar: 'RK',
  },
  {
    id: 'rev-3',
    productId: 'prod-11',
    userName: 'Sunita Verma',
    location: 'Jaipur',
    rating: 5,
    title: 'Perfect Diwali Gift!',
    body: 'Gifted this Lakshmi-Ganesh idol set to my sister for Diwali. The craftsmanship is museum-quality. The idols are heavy, well-detailed, and have a beautiful antique finish. She was overjoyed. Pooja Bhandar has earned a loyal customer!',
    date: '2026-11-05',
    verified: true,
    avatar: 'SV',
  },
  {
    id: 'rev-4',
    userName: 'Amit Patel',
    location: 'Ahmedabad',
    rating: 5,
    title: 'Best Pooja Shopping Experience',
    body: 'Found everything I needed for Satyanarayan Pooja in one place. The Satyanarayan Kit was perfectly curated and the prices are very reasonable for the quality. Delivery was faster than expected. This will be my go-to store for all religious needs.',
    date: '2026-10-28',
    verified: true,
    avatar: 'AP',
  },
  {
    id: 'rev-5',
    productId: 'prod-7',
    userName: 'Meera Nair',
    location: 'Kochi',
    rating: 4,
    title: 'Divine Fragrance',
    body: 'The chandan dhoop sticks have a truly authentic sandalwood fragrance — not the synthetic kind. Burns smoothly without excessive smoke. The 25-minute burn time is accurate. Would have given 5 stars but the packaging could be more eco-friendly.',
    date: '2026-10-20',
    verified: true,
    avatar: 'MN',
  },
  {
    id: 'rev-6',
    userName: 'Dr. Vikas Gupta',
    location: 'Pune',
    rating: 5,
    title: 'Authentic Products, Excellent Service',
    body: 'As someone who takes ritual purity seriously, I appreciate that Pooja Bhandar sources authentic products. The copper kalash I ordered is 100% pure — it has the typical copper smell and turns water alkaline overnight. Very satisfied with this purchase.',
    date: '2026-11-08',
    verified: true,
    avatar: 'VG',
  },
  {
    id: 'rev-7',
    userName: 'Kavita Reddy',
    location: 'Hyderabad',
    rating: 5,
    title: 'Outstanding Kit Builder Feature!',
    body: 'The customizable pooja kit builder is a brilliant idea. I could select exactly the items I needed for Dussehra pooja and see the live price update. Saved me ₹300 compared to buying everything separately. The packaging was beautiful too!',
    date: '2026-11-10',
    verified: true,
    avatar: 'KR',
  },
  {
    id: 'rev-8',
    userName: 'Ravi Shankar Tiwari',
    location: 'Varanasi',
    rating: 5,
    title: 'Pandit Ji Was Wonderful',
    body: 'Booked Pt. Ramesh Sharma for our daughter\'s Namkaran ceremony. He was punctual, well-prepared, and performed the ceremony with great devotion. The online booking process was smooth. Truly a blessing to have such a platform!',
    date: '2026-11-02',
    verified: true,
    avatar: 'RT',
  },
  {
    id: 'rev-9',
    userName: 'Ananya Singh',
    location: 'Lucknow',
    rating: 4,
    title: 'Great Products, Keep It Up!',
    body: 'Ordered the Daily Pooja Kit and I\'m very happy with all the items. The thali is beautiful, ghee is pure, and the dhoop sticks smell amazing. Only minor feedback — could include a printed product guide. Overall, 4.5 stars!',
    date: '2026-10-25',
    verified: true,
    avatar: 'AS',
  },
  {
    id: 'rev-10',
    userName: 'Prakash Iyer',
    location: 'Chennai',
    rating: 5,
    title: 'Premium Quality at Reasonable Prices',
    body: 'Was skeptical about buying religious items online, but Pooja Bhandar has exceeded all expectations. The Rudrabhishek set arrived in pristine condition, with each item individually wrapped. The copper items have excellent weight and finish. 100% recommend!',
    date: '2026-11-07',
    verified: true,
    avatar: 'PI',
  },
];

// ─── FESTIVAL COLLECTIONS ────────────────────────────────────────────────────

export const festivalCollections: FestivalCollection[] = [
  {
    id: 'fest-1',
    name: 'Diwali',
    nameHi: 'दीपावली',
    slug: 'diwali',
    description: 'Celebrate the Festival of Lights with our curated Diwali collection',
    imageUrl: '/images/products/brass-pooja-thali-set.svg',
    productIds: ['prod-11', 'prod-10', 'prod-21', 'prod-3'],
    color: '#FF6B00',
  },
  {
    id: 'fest-2',
    name: 'Ganesh Chaturthi',
    nameHi: 'गणेश चतुर्थी',
    slug: 'ganesh-chaturthi',
    description: 'Honor Lord Ganesha with our premium Ganesh Chaturthi collection',
    imageUrl: '/images/products/pure-desi-cow-ghee-1-litre.svg',
    productIds: ['prod-12', 'prod-7', 'prod-8', 'prod-22'],
    color: '#FF8F00',
  },
  {
    id: 'fest-3',
    name: 'Navratri',
    nameHi: 'नवरात्रि',
    slug: 'navratri',
    description: 'Nine nights of divine worship with our Navratri essentials',
    imageUrl: '/images/products/premium-chandan-dhoop-sticks.svg',
    productIds: ['prod-23', 'prod-19', 'prod-15', 'prod-7'],
    color: '#C62828',
  },
  {
    id: 'fest-4',
    name: 'Satyanarayan Pooja',
    nameHi: 'सत्यनारायण पूजा',
    slug: 'satyanarayan',
    description: 'Complete samagri for the sacred Satyanarayan Vrat Katha',
    imageUrl: '/images/products/brass-lakshmi-ganesh-idol-set.svg',
    productIds: ['prod-2', 'prod-13', 'prod-6', 'prod-20'],
    color: '#1565C0',
  },
  {
    id: 'fest-5',
    name: 'Griha Pravesh',
    nameHi: 'गृह प्रवेश',
    slug: 'griha-pravesh',
    description: 'Make your housewarming ceremony auspicious and memorable',
    imageUrl: '/images/festivals/diwali.svg',
    productIds: ['prod-2', 'prod-14', 'prod-16', 'prod-11'],
    color: '#2E7D32',
  },
];

// ─── DEMO ORDERS ─────────────────────────────────────────────────────────────

export const demoOrders = [
  {
    id: 'PB-2026-00001',
    date: '2026-11-10',
    items: [
      { productId: 'prod-1', name: 'Brass Pooja Thali Set', qty: 1, price: 999 },
      { productId: 'prod-6', name: 'Pure Desi Cow Ghee', qty: 1, price: 749 },
    ],
    subtotal: 1748,
    shipping: 0,
    total: 1748,
    status: 'delivered',
    address: 'B-42, Sector 15, Noida, UP - 201301',
  },
  {
    id: 'PB-2026-00002',
    date: '2026-11-11',
    items: [
      { productId: 'prod-11', name: 'Brass Lakshmi Ganesh Idol Set', qty: 1, price: 1499 },
      { productId: 'prod-10', name: 'Terracotta Earthen Diya (12 pcs)', qty: 2, price: 238 },
    ],
    subtotal: 1737,
    shipping: 0,
    total: 1737,
    status: 'shipped',
    address: '12-A, Ashok Nagar, Delhi - 110093',
  },
  {
    id: 'PB-2026-00003',
    date: '2026-11-12',
    items: [
      { productId: 'kit-1', name: 'Daily Pooja Kit (Custom)', qty: 1, price: 2184 },
    ],
    subtotal: 2184,
    shipping: 0,
    total: 2184,
    status: 'confirmed',
    address: 'Flat 304, Lotus Tower, Pune - 411001',
  },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter(p => p.categoryId === categoryId);
}

export function getRecommendedProducts(product: Product, limit = 4): Product[] {
  const complementary = product.complementaryProductIds
    .map(id => getProductById(id))
    .filter((p): p is Product => p !== undefined);

  if (complementary.length >= limit) return complementary.slice(0, limit);

  // Fill with same-category products
  const sameCat = products.filter(
    p => p.categoryId === product.categoryId && p.id !== product.id
  );
  const combined = [...complementary, ...sameCat];
  const unique = Array.from(new Map(combined.map(p => [p.id, p])).values());
  return unique.slice(0, limit);
}

export function getKitById(id: string): PoojaKit | undefined {
  return poojaKits.find(k => k.id === id);
}

export function getRelatedKits(productId: string): PoojaKit[] {
  return poojaKits.filter(k => k.components.some(c => c.productId === productId));
}

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`;
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.isFeatured);
}

export function getBestsellers(): Product[] {
  return products.filter(p => p.isBestseller);
}

export function getTrendingProducts(): Product[] {
  return products.filter(p => p.isTrending);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter(
    p =>
      p.name.toLowerCase().includes(q) ||
      p.nameHi.includes(q) ||
      p.tags.some(t => t.includes(q)) ||
      p.categoryName.toLowerCase().includes(q)
  );
}

// ─── RE-EXPORT FLOWER DATA & TYPES ───────────────────────────────────────────
export * from './flowersData';
