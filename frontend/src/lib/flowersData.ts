// ─── DEDICATED FLOWERS & SUBSCRIPTION DATA ───────────────────────────────────

export interface FlowerCategory {
  id: string;
  name: string;
  nameHi: string;
  slug: string;
  icon: string;
  image: string;
  description: string;
  descriptionHi: string;
  productCount: number;
}

export interface FlowerProduct {
  id: string;
  name: string;
  nameHi: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  price: number; // Base unit price (e.g. for standard quantity)
  discountedPrice: number;
  discountPercent: number;
  images: { url: string; alt: string; isPrimary: boolean }[];
  availableQuantities: number[];
  defaultQuantity: number;
  quantityUnit: string; // 'flowers' | 'stems' | 'garlands' | 'grams' | 'leaves' | 'metres'
  isSubscriptionAvailable: boolean;
  freshnessGuarantee: string;
  rating: number;
  reviewCount: number;
  stock: number;
  availability: 'in_stock' | 'limited' | 'out_of_stock';
  tags: string[];
  deityOffering: string[];
  complementaryProductIds: string[];
}

export interface SubscriptionDurationOption {
  id: string;
  days: number;
  label: string;
  labelHi: string;
  discountPercent: number;
  badge?: string;
}

export interface DeliveryScheduleOption {
  id: string;
  type: 'daily' | 'weekdays' | 'custom';
  label: string;
  labelHi: string;
  description: string;
}

export interface FlowerSubscriptionRecord {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  quantityUnit: string;
  durationDays: number;
  durationLabel: string;
  frequency: 'daily' | 'weekdays' | 'custom';
  timeSlot: string; // 'morning' | 'evening'
  startDate: string;
  deliveryAddress: {
    fullName: string;
    phone: string;
    addressLine: string;
    city: string;
    state: string;
    pincode: string;
  };
  pricing: {
    baseAmount: number;
    discountAmount: number;
    deliveryFee: number;
    finalTotal: number;
  };
  status: 'active' | 'paused' | 'cancelled';
  createdAt: string;
  nextDeliveryDate: string;
  deliveriesCompleted: number;
  totalDeliveries: number;
}

// ─── 12 FLOWER CATEGORIES (Mandatory) ────────────────────────────────────────

export const flowerCategories: FlowerCategory[] = [
  {
    id: 'loose-flower',
    name: 'Loose Flower',
    nameHi: 'खुले पूजा फूल',
    slug: 'loose-flower',
    icon: '🌼',
    image: '/assets/flowers/loose-flower.svg',
    description: 'Fresh unthreaded sacred loose flowers for daily temple devotion, aarti, and puja thali.',
    descriptionHi: 'दैनिक देव अर्चना, थाली सज्जा और प्रातः काल पूजा के लिए ताजे खुले पवित्र पुष्प (गेंदा, शेवंती, गुलाब, मोगरा, चमेली, रजनीगंधा)।',
    productCount: 12,
  },
  {
    id: 'loose-flower-petals',
    name: 'Loose Flower Petals',
    nameHi: 'खुले फूलों की पंखुड़ियां',
    slug: 'loose-flower-petals',
    icon: '🌸',
    image: '/assets/flowers/loose-flower-petals.svg',
    description: 'Delicate hand-separated fresh flower petals for deity abhishek, havan ahuti, pushpanjali, and sacred floral rangoli.',
    descriptionHi: 'देव अभिषेक, हवन आहुति, पुष्पांजलि और शुभ रंगोली के लिए ताजे खुले फूलों की स्वच्छ पंखुड़ियां।',
    productCount: 9,
  },
  {
    id: 'mix-flower',
    name: 'Mix Flower',
    nameHi: 'मिश्रित पूजा पुष्प',
    slug: 'mix-flower',
    icon: '🌸',
    image: '/assets/flowers/mix-flower.svg',
    description: 'Harmonious blend of seasonal sacred blooms for comprehensive daily deity archana.',
    descriptionHi: 'दैनिक पूजा और अर्चना के लिए मौसम के ताजे मिश्रित पवित्र फूलों का संग्रह।',
    productCount: 4,
  },
  {
    id: 'daily-flower',
    name: 'Daily Flower',
    nameHi: 'दैनिक पूजा फूल',
    slug: 'daily-flower',
    icon: '🌼',
    image: '/assets/flowers/daily-flower.svg',
    description: 'Fresh morning plucked flowers for daily home and office temple devotion.',
    descriptionHi: 'सुबह तोड़े गए ताजे गेंदा, गुड़हल और चमेली के फूल आपके दैनिक मंदिर के लिए।',
    productCount: 6,
  },
  {
    id: 'garland',
    name: 'Garland',
    nameHi: 'माला एवं हार',
    slug: 'garland',
    icon: '🏵️',
    image: '/assets/categories/garland.jpg',
    description: 'Hand-knotted fresh marigold, rose, and fragrant jasmine deity malas.',
    descriptionHi: 'भगवान के विग्रह और तस्वीरों के लिए हस्तनिर्मित सुगंधित फूलों की माला।',
    productCount: 5,
  },
  {
    id: 'green-leaf',
    name: 'Green Leaf',
    nameHi: 'पवित्र पत्ते (बेलपत्र, तुलसी, दूर्वा)',
    slug: 'green-leaf',
    icon: '🍃',
    image: '/assets/flowers/green-leaf.svg',
    description: 'Pure Bel Patra for Shiva, Holy Tulsi for Vishnu, Durva for Ganesha & Mango leaves for Kalash.',
    descriptionHi: 'शिवजी के लिए बेलपत्र, विष्णुजी के लिए तुलसी और गणेशजी के लिए पवित्र दूर्वा।',
    productCount: 4,
  },
  {
    id: 'day-today',
    name: 'Day Today',
    nameHi: 'आज के विशेष पर्व पुष्प',
    slug: 'day-today',
    icon: '✨',
    image: '/assets/flowers/day-today.svg',
    description: 'Day-specific sacred offerings (Tuesday Hanuman, Friday Lakshmi, Monday Shiva).',
    descriptionHi: 'वार और तिथि अनुसार विशेष देवी-देवताओं के लिए निर्धारित पुष्प अर्पित करें।',
    productCount: 3,
  },
  {
    id: 'toran',
    name: 'Toran',
    nameHi: 'तोरण एवं द्वार वंदनवार',
    slug: 'toran',
    icon: '🌿',
    image: '/assets/flowers/toran.svg',
    description: 'Auspicious fresh mango leaves and marigold door hangings for positive energy.',
    descriptionHi: 'घर के मुख्य द्वार पर लगाने हेतु आम के पत्तों और गेंदे के फूलों का शुभ तोरण।',
    productCount: 2,
  },
  {
    id: 'bouquet',
    name: 'Bouquet',
    nameHi: 'मंदिर पूजा गुलदस्ता',
    slug: 'bouquet',
    icon: '💐',
    image: '/assets/flowers/bouquet.svg',
    description: 'Artistically curated devotional floral bunches for temple presentations.',
    descriptionHi: 'मंदिर अर्पण और गुरु चरणों में भेंट के लिए सुंदर भक्तिमय गुलदस्ता।',
    productCount: 2,
  },
  {
    id: 'cut-flower',
    name: 'Cut Flower',
    nameHi: 'कट फ्लावर एवं पंखुड़ियां',
    slug: 'cut-flower',
    icon: '🌺',
    image: '/assets/flowers/cut-flower.svg',
    description: 'Sacred Pink Lotus, Desi Gulab rose petals for abhishekam, and Hibiscus stems.',
    descriptionHi: 'अभिषेक और अर्चना के लिए पवित्र गुलाबी कमल और शुद्ध देशी गुलाब की पंखुड़ियां।',
    productCount: 4,
  },
  {
    id: 'car-garland',
    name: 'Car Garland',
    nameHi: 'वाहन पूजा माला',
    slug: 'car-garland',
    icon: '🚗',
    image: '/assets/flowers/car-garland.svg',
    description: 'Specially knotted fresh marigold vehicle blessing garlands with nimbu-mirchi.',
    descriptionHi: 'नई गाड़ी या नियमित वाहन सुरक्षा और आशीर्वाद के लिए शुभ फूल माला।',
    productCount: 2,
  },
  {
    id: 'varmala',
    name: 'Varmala',
    nameHi: 'जयमाला / वरमाला',
    slug: 'varmala',
    icon: '📿',
    image: '/assets/flowers/varmala.svg',
    description: 'Exquisite ceremonial royal rose, orchid, and fragrant mogra varmalas.',
    descriptionHi: 'विवाह, वर्षगांठ और गृह प्रवेश के लिए हस्तनिर्मित शाही वरमाला।',
    productCount: 2,
  },
  {
    id: 'veni',
    name: 'Veni',
    nameHi: 'वेणी एवं गजरा',
    slug: 'veni',
    icon: '🌸',
    image: '/assets/flowers/veni.svg',
    description: 'Fresh South Indian Madurai Mogra gajra and Sevanti veni for deity shringar.',
    descriptionHi: 'देवी मां के श्रृंगार और उत्सवों के लिए मदुरै मोगरे का सुगंधित गजरा।',
    productCount: 2,
  },
  {
    id: 'decor',
    name: 'Decor',
    nameHi: 'मंडप एवं मंदिर सज्जा',
    slug: 'decor',
    icon: '🪔',
    image: '/assets/flowers/decor.svg',
    description: 'Floral backdrops, hanging floral strings, and brass urli flower petal sets.',
    descriptionHi: 'घर के मंदिर और पूजा कक्ष की सजावट के लिए गेंदे की लटकन और फ्लोटिंग पेटल सेट।',
    productCount: 3,
  },
];

// ─── SUBSCRIPTION OPTIONS ───────────────────────────────────────────────────

export const subscriptionDurations: SubscriptionDurationOption[] = [
  {
    id: 'sub-7',
    days: 7,
    label: '7 Days',
    labelHi: '7 दिन',
    discountPercent: 5,
    badge: 'Popular for Vrat',
  },
  {
    id: 'sub-14',
    days: 14,
    label: '14 Days (Fortnight)',
    labelHi: '14 दिन (पाक्षिक)',
    discountPercent: 10,
    badge: 'Save 10%',
  },
  {
    id: 'sub-30',
    days: 30,
    label: '1 Month (30 Days)',
    labelHi: '1 महीना (30 दिन)',
    discountPercent: 20,
    badge: 'Best Value • Save 20%',
  },
];

export const deliverySchedules: DeliveryScheduleOption[] = [
  {
    id: 'daily',
    type: 'daily',
    label: 'Daily (All 7 Days)',
    labelHi: 'प्रतिदिन (सातों दिन)',
    description: 'Fresh flowers delivered every morning at dawn before 7:00 AM.',
  },
  {
    id: 'weekdays',
    type: 'weekdays',
    label: 'Weekdays Only (Mon – Fri)',
    labelHi: 'सोमवार से शुक्रवार',
    description: 'Ideal for office altars and weekday work routines.',
  },
  {
    id: 'custom',
    type: 'custom',
    label: 'Custom Occasion Days',
    labelHi: 'कस्टम चयनित दिन',
    description: 'Choose your specific pooja days (e.g. Tuesday, Friday, Sunday).',
  },
];

// ─── AUTHENTIC FLOWER PRODUCTS ──────────────────────────────────────────────

export const flowerProducts: FlowerProduct[] = [
  {
  "id": "flw-loose-yellow-marigold",
  "name": "Yellow Marigold (Peela Genda)",
  "nameHi": "पीला गेंदा खुला फूल",
  "slug": "yellow-marigold-loose-flower",
  "categoryId": "loose-flower",
  "categoryName": "Loose Flower",
  "shortDescription": "Fresh radiant yellow marigold blooms consecrated for Lord Vishnu, Ganesha, and Brihaspati.",
  "description": "Freshly plucked vibrant yellow marigold flowers selected for intact symmetry and vibrant hue. Marigold represents purity, surrender, and auspiciousness. Essential for daily puja, thali decoration, and archana.",
  "price": 40,
  "discountedPrice": 32,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/fresh-flowers-market.jpg",
      "alt": "Yellow Marigold Loose Flower",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Yellow Marigold",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    25,
    50,
    100,
    200
  ],
  "defaultQuantity": 50,
  "quantityUnit": "flowers",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Plucked 4:00 AM • Delivered by 7:00 AM",
  "rating": 4.9,
  "reviewCount": 184,
  "stock": 150,
  "availability": "in_stock",
  "tags": [
    "loose-flower",
    "yellow-marigold",
    "genda",
    "daily",
    "vishnu",
    "ganesha"
  ],
  "deityOffering": [
    "Vishnu",
    "Ganesha",
    "Brihaspati",
    "Surya"
  ],
  "complementaryProductIds": [
    "flw-petal-yellow-marigold",
    "flw-leaf-tulsi",
    "prod-1"
  ]
},

  {
  "id": "flw-loose-orange-marigold",
  "name": "Orange Marigold (Narangi Genda)",
  "nameHi": "नारंगी गेंदा खुला फूल",
  "slug": "orange-marigold-loose-flower",
  "categoryId": "loose-flower",
  "categoryName": "Loose Flower",
  "shortDescription": "Deep saffron-orange marigold flowers sacred to Lord Hanuman, Ganesha, and Surya Dev.",
  "description": "Auspicious fiery orange marigold blooms harvested at sunrise. Deep saffron hue invokes devotion, courage, and divine radiance during daily aarti and festival pujas.",
  "price": 40,
  "discountedPrice": 32,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/fresh-flowers-market.jpg",
      "alt": "Orange Marigold Loose Flower",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Orange Marigold",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    25,
    50,
    100,
    200
  ],
  "defaultQuantity": 50,
  "quantityUnit": "flowers",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Plucked 4:00 AM • Delivered by 7:00 AM",
  "rating": 4.8,
  "reviewCount": 156,
  "stock": 140,
  "availability": "in_stock",
  "tags": [
    "loose-flower",
    "orange-marigold",
    "genda",
    "hanuman",
    "ganesha"
  ],
  "deityOffering": [
    "Hanuman",
    "Ganesha",
    "Surya",
    "Durga"
  ],
  "complementaryProductIds": [
    "flw-petal-orange-marigold",
    "flw-leaf-durva",
    "prod-2"
  ]
},

  {
  "id": "flw-loose-red-marigold",
  "name": "Red Marigold (Lal Genda)",
  "nameHi": "लाल गेंदा खुला फूल",
  "slug": "red-marigold-loose-flower",
  "categoryId": "loose-flower",
  "categoryName": "Loose Flower",
  "shortDescription": "Rare crimson-red marigold blooms for Shakti, Durga Mata, and Surya Dev worship.",
  "description": "Rare and sacred crimson red marigold flowers known for their rich velvet texture and intense auspicious color. Especially powerful for Durga Saptashati path, Chandi Havan, and Tuesday Hanuman puja.",
  "price": 45,
  "discountedPrice": 36,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/fresh-flowers-market.jpg",
      "alt": "Red Marigold Loose Flower",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Red Marigold",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    25,
    50,
    100,
    200
  ],
  "defaultQuantity": 50,
  "quantityUnit": "flowers",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Plucked 4:00 AM • Delivered by 7:00 AM",
  "rating": 4.9,
  "reviewCount": 92,
  "stock": 85,
  "availability": "in_stock",
  "tags": [
    "loose-flower",
    "red-marigold",
    "durga",
    "shakti",
    "surya"
  ],
  "deityOffering": [
    "Durga",
    "Surya",
    "Kali",
    "Hanuman"
  ],
  "complementaryProductIds": [
    "flw-petal-red-marigold",
    "flw-loose-red-rose",
    "prod-7"
  ]
},

  {
  "id": "flw-loose-white-shevanti",
  "name": "White Shevanti (Safed Guldaudi)",
  "nameHi": "सफेद शेवंती खुला फूल (गुलदाउदी)",
  "slug": "white-shevanti-loose-flower",
  "categoryId": "loose-flower",
  "categoryName": "Loose Flower",
  "shortDescription": "Spotless white chrysanthemum blooms sacred to Lord Shiva, Saraswati, and Chandra Dev.",
  "description": "Pristine white Shevanti (Chrysanthemum) flowers picked in morning dew. The pure white petals symbolize sattva guna, divine peace, and intellect. Deeply favored for Monday Shiva puja, Saraswati Vandana, and Shani Shanti rituals.",
  "price": 50,
  "discountedPrice": 40,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "White Shevanti Loose Flower",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "White Shevanti",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    25,
    50,
    100,
    200
  ],
  "defaultQuantity": 50,
  "quantityUnit": "flowers",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Plucked 4:00 AM • Delivered by 7:00 AM",
  "rating": 4.8,
  "reviewCount": 110,
  "stock": 95,
  "availability": "in_stock",
  "tags": [
    "loose-flower",
    "white-shevanti",
    "shevanti",
    "shiva",
    "saraswati"
  ],
  "deityOffering": [
    "Shiva",
    "Saraswati",
    "Chandra",
    "Shani"
  ],
  "complementaryProductIds": [
    "flw-petal-white-shevanti",
    "flw-leaf-belpatra"
  ]
},

  {
  "id": "flw-loose-pink-shevanti",
  "name": "Pink Shevanti (Gulabi Sevanti)",
  "nameHi": "गुलाबी शेवंती खुला फूल",
  "slug": "pink-shevanti-loose-flower",
  "categoryId": "loose-flower",
  "categoryName": "Loose Flower",
  "shortDescription": "Delicate rosy-pink Shevanti blooms beloved by Goddess Lakshmi and Maa Durga.",
  "description": "Fresh pink Shevanti flowers representing beauty, devotion, and feminine shakti. Perfect for Friday Lakshmi puja, Navratri garland making, and decorative pooja thalis.",
  "price": 50,
  "discountedPrice": 40,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Pink Shevanti Loose Flower",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Pink Shevanti",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    25,
    50,
    100,
    200
  ],
  "defaultQuantity": 50,
  "quantityUnit": "flowers",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Plucked 4:00 AM • Delivered by 7:00 AM",
  "rating": 4.7,
  "reviewCount": 78,
  "stock": 90,
  "availability": "in_stock",
  "tags": [
    "loose-flower",
    "pink-shevanti",
    "shevanti",
    "lakshmi",
    "durga"
  ],
  "deityOffering": [
    "Lakshmi",
    "Durga",
    "Goddess"
  ],
  "complementaryProductIds": [
    "flw-petal-pink-shevanti",
    "flw-loose-red-rose"
  ]
},

  {
  "id": "flw-loose-purple-shevanti",
  "name": "Purple Shevanti (Baingani Sevanti)",
  "nameHi": "बैंगनी शेवंती खुला फूल",
  "slug": "purple-shevanti-loose-flower",
  "categoryId": "loose-flower",
  "categoryName": "Loose Flower",
  "shortDescription": "Auspicious purple Shevanti flowers specially offered to Lord Shani Dev and Lord Shiva.",
  "description": "Unique royal purple Shevanti blooms harvested with utmost care. Purple flowers resonate with Saturn (Shani Dev) and spiritual transcendence in Shaivite traditions.",
  "price": 55,
  "discountedPrice": 44,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Purple Shevanti Loose Flower",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Purple Shevanti",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    25,
    50,
    100,
    200
  ],
  "defaultQuantity": 50,
  "quantityUnit": "flowers",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Plucked 4:00 AM • Delivered by 7:00 AM",
  "rating": 4.8,
  "reviewCount": 64,
  "stock": 70,
  "availability": "in_stock",
  "tags": [
    "loose-flower",
    "purple-shevanti",
    "shani",
    "shiva"
  ],
  "deityOffering": [
    "Shani",
    "Shiva",
    "Bhairav"
  ],
  "complementaryProductIds": [
    "flw-petal-purple-shevanti",
    "flw-daily-aparajita"
  ]
},

  {
  "id": "flw-loose-red-shevanti",
  "name": "Red Shevanti (Lal Sevanti)",
  "nameHi": "लाल शेवंती खुला फूल",
  "slug": "red-shevanti-loose-flower",
  "categoryId": "loose-flower",
  "categoryName": "Loose Flower",
  "shortDescription": "Deep fiery-red Shevanti flowers ideal for Navratri, Chandi Havan, and Mangal Dev archana.",
  "description": "Stunning bright red Shevanti blooms grown in chemical-free farms. Their intense red hue signifies spiritual energy, making them ideal for Devi worship and yagya offerings.",
  "price": 50,
  "discountedPrice": 40,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Red Shevanti Loose Flower",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Red Shevanti",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    25,
    50,
    100,
    200
  ],
  "defaultQuantity": 50,
  "quantityUnit": "flowers",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Plucked 4:00 AM • Delivered by 7:00 AM",
  "rating": 4.9,
  "reviewCount": 88,
  "stock": 80,
  "availability": "in_stock",
  "tags": [
    "loose-flower",
    "red-shevanti",
    "durga",
    "kali",
    "mangal"
  ],
  "deityOffering": [
    "Durga",
    "Kali",
    "Mangal"
  ],
  "complementaryProductIds": [
    "flw-petal-red-shevanti",
    "flw-loose-red-rose"
  ]
},

  {
  "id": "flw-loose-yellow-shevanti",
  "name": "Yellow Shevanti (Peeli Sevanti)",
  "nameHi": "पीली शेवंती खुला फूल",
  "slug": "yellow-shevanti-loose-flower",
  "categoryId": "loose-flower",
  "categoryName": "Loose Flower",
  "shortDescription": "Bright golden-yellow Shevanti blossoms sacred to Lord Brihaspati and Lord Vishnu.",
  "description": "Crisp, sunny yellow Shevanti blooms representing knowledge, prosperity, and divine joy. Widely used for Thursday Guru Brihaspati puja and Satyanarayan archana.",
  "price": 50,
  "discountedPrice": 40,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Yellow Shevanti Loose Flower",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Yellow Shevanti",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    25,
    50,
    100,
    200
  ],
  "defaultQuantity": 50,
  "quantityUnit": "flowers",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Plucked 4:00 AM • Delivered by 7:00 AM",
  "rating": 4.8,
  "reviewCount": 96,
  "stock": 110,
  "availability": "in_stock",
  "tags": [
    "loose-flower",
    "yellow-shevanti",
    "brihaspati",
    "vishnu"
  ],
  "deityOffering": [
    "Brihaspati",
    "Vishnu",
    "Surya"
  ],
  "complementaryProductIds": [
    "flw-petal-yellow-shevanti",
    "flw-loose-yellow-marigold"
  ]
},

  {
  "id": "flw-loose-red-rose",
  "name": "Desi Red Rose (Lal Desi Gulab)",
  "nameHi": "देशी लाल गुलाब खुला फूल",
  "slug": "red-rose-loose-flower",
  "categoryId": "loose-flower",
  "categoryName": "Loose Flower",
  "shortDescription": "Fragrant native Indian red roses picked at dawn with natural essential oils for Lakshmi and Hanumanji.",
  "description": "Unblemished, organic Desi Red Roses filled with sweet, soothing fragrance. Desi roses possess therapeutic and spiritual vibrations that sanctify any altar. Essential for Lakshmi, Hanuman, and Durga offerings.",
  "price": 60,
  "discountedPrice": 48,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/fresh-flowers-market.jpg",
      "alt": "Desi Red Rose Loose Flower",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Red Rose",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    25,
    50,
    100,
    200
  ],
  "defaultQuantity": 25,
  "quantityUnit": "flowers",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Plucked 4:00 AM • Delivered by 7:00 AM",
  "rating": 4.9,
  "reviewCount": 240,
  "stock": 120,
  "availability": "in_stock",
  "tags": [
    "loose-flower",
    "red-rose",
    "gulab",
    "lakshmi",
    "hanuman"
  ],
  "deityOffering": [
    "Lakshmi",
    "Hanuman",
    "Durga",
    "Krishna",
    "Vishnu"
  ],
  "complementaryProductIds": [
    "flw-petal-red-rose",
    "flw-loose-mogra"
  ]
},

  {
  "id": "flw-loose-mogra",
  "name": "Madurai Mogra Buds (Mogra Pushp)",
  "nameHi": "सुगंधित मदुरै मोगरा फूल",
  "slug": "mogra-loose-flower",
  "categoryId": "loose-flower",
  "categoryName": "Loose Flower",
  "shortDescription": "Heavily scented pristine white Mogra blossoms loved by Lord Shiva and Goddess Lakshmi.",
  "description": "Pure white Madurai Mogra buds that slowly open and release an enchanting divine fragrance through the morning prayer hours. Highly cherished for Shiva abhishekam, Sri Yantra pooja, and summer sandhya aarti.",
  "price": 70,
  "discountedPrice": 56,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Madurai Mogra Loose Flower",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Mogra Buds",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    100,
    250,
    500
  ],
  "defaultQuantity": 100,
  "quantityUnit": "grams",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Plucked 4:00 AM • Delivered by 7:00 AM",
  "rating": 5,
  "reviewCount": 295,
  "stock": 80,
  "availability": "in_stock",
  "tags": [
    "loose-flower",
    "mogra",
    "jasmine",
    "shiva",
    "lakshmi"
  ],
  "deityOffering": [
    "Shiva",
    "Lakshmi",
    "Vishnu",
    "Saraswati"
  ],
  "complementaryProductIds": [
    "flw-loose-jasmin",
    "flw-leaf-belpatra"
  ]
},

  {
  "id": "flw-loose-jasmin",
  "name": "Fragrant Jasmine (Chameli / Jasmin)",
  "nameHi": "पवित्र चमेली पुष्प खुला फूल",
  "slug": "jasmin-loose-flower",
  "categoryId": "loose-flower",
  "categoryName": "Loose Flower",
  "shortDescription": "Divine, sweet-scented Jasmine flowers consecrated for Lord Hanuman, Shiva, and evening sandhya.",
  "description": "Handpicked fresh fragrant Jasmine (Chameli) blooms. Jasmine oil and fresh flowers are among the most revered offerings for Lord Hanuman on Tuesdays and Saturdays.",
  "price": 65,
  "discountedPrice": 52,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Fragrant Jasmine Loose Flower",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Jasmine Flower",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    100,
    250,
    500
  ],
  "defaultQuantity": 100,
  "quantityUnit": "grams",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Plucked 4:00 AM • Delivered by 7:00 AM",
  "rating": 4.9,
  "reviewCount": 168,
  "stock": 90,
  "availability": "in_stock",
  "tags": [
    "loose-flower",
    "jasmin",
    "chameli",
    "hanuman",
    "shiva"
  ],
  "deityOffering": [
    "Hanuman",
    "Shiva",
    "Saraswati",
    "Ganga"
  ],
  "complementaryProductIds": [
    "flw-loose-mogra",
    "flw-loose-orange-marigold"
  ]
},

  {
  "id": "flw-loose-tuberose",
  "name": "Sacred Tuberose (Rajnigandha)",
  "nameHi": "पवित्र रजनीगंधा पुष्प (ट्यूबरोज़)",
  "slug": "tuberose-rajnigandha-loose-flower",
  "categoryId": "loose-flower",
  "categoryName": "Loose Flower",
  "shortDescription": "Celestial tuberose florets with intoxicating spiritual fragrance for Sri Krishna and Lord Vishnu.",
  "description": "Fresh individual Rajnigandha (Tuberose) pearl-white florets. Its long-lasting sweet heavenly aroma purifies temple air and invites divine serenity. A sacred staple for Lord Krishna, Lord Vishnu, and evening bhajan offerings.",
  "price": 75,
  "discountedPrice": 60,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Sacred Tuberose Loose Flower",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower.svg",
      "alt": "Tuberose Rajnigandha",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    100,
    250,
    500
  ],
  "defaultQuantity": 100,
  "quantityUnit": "grams",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Plucked 4:00 AM • Delivered by 7:00 AM",
  "rating": 4.9,
  "reviewCount": 142,
  "stock": 75,
  "availability": "in_stock",
  "tags": [
    "loose-flower",
    "tuberose",
    "rajnigandha",
    "krishna",
    "vishnu"
  ],
  "deityOffering": [
    "Krishna",
    "Vishnu",
    "Shiva",
    "Lakshmi"
  ],
  "complementaryProductIds": [
    "flw-loose-mogra",
    "flw-leaf-tulsi"
  ]
},

  {
  "id": "flw-petal-yellow-marigold",
  "name": "Yellow Marigold Petals (Genda Pankhudi)",
  "nameHi": "पीले गेंदे की खुली पंखुड़ियां",
  "slug": "yellow-marigold-loose-petals",
  "categoryId": "loose-flower-petals",
  "categoryName": "Loose Flower Petals",
  "shortDescription": "Freshly separated bright yellow marigold petals for pushpanjali, paduka archana, and rangoli.",
  "description": "Clean, gently hand-separated yellow marigold petals free of dust and stems. Perfect for showering deities during pushpanjali, preparing mandir rangoli, or floating in sacred brass urlis.",
  "price": 45,
  "discountedPrice": 36,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/fresh-flowers-market.jpg",
      "alt": "Yellow Marigold Loose Petals",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "Yellow Petals",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    100,
    250,
    500,
    1000
  ],
  "defaultQuantity": 250,
  "quantityUnit": "grams",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Cleaned and separated 4:30 AM",
  "rating": 4.9,
  "reviewCount": 134,
  "stock": 160,
  "availability": "in_stock",
  "tags": [
    "loose-flower-petals",
    "yellow-marigold",
    "petals",
    "rangoli",
    "archana"
  ],
  "deityOffering": [
    "Vishnu",
    "Ganesha",
    "Brihaspati"
  ],
  "complementaryProductIds": [
    "flw-petal-orange-marigold",
    "flw-petal-red-rose"
  ]
},

  {
  "id": "flw-petal-orange-marigold",
  "name": "Orange Marigold Petals (Narangi Pankhudi)",
  "nameHi": "नारंगी गेंदे की खुली पंखुड़ियां",
  "slug": "orange-marigold-loose-petals",
  "categoryId": "loose-flower-petals",
  "categoryName": "Loose Flower Petals",
  "shortDescription": "Consecrated saffron-orange marigold petals for Hanuman aarti and festive floral designs.",
  "description": "Vibrant orange marigold petals with deep saffron intensity. Specially prepared for decorating ceremonial alters, wedding mandaps, and evening aartis.",
  "price": 45,
  "discountedPrice": 36,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/fresh-flowers-market.jpg",
      "alt": "Orange Marigold Loose Petals",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "Orange Petals",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    100,
    250,
    500,
    1000
  ],
  "defaultQuantity": 250,
  "quantityUnit": "grams",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Cleaned and separated 4:30 AM",
  "rating": 4.8,
  "reviewCount": 112,
  "stock": 140,
  "availability": "in_stock",
  "tags": [
    "loose-flower-petals",
    "orange-marigold",
    "petals",
    "hanuman"
  ],
  "deityOffering": [
    "Hanuman",
    "Ganesha",
    "Surya"
  ],
  "complementaryProductIds": [
    "flw-petal-yellow-marigold",
    "flw-petal-red-marigold"
  ]
},

  {
  "id": "flw-petal-red-marigold",
  "name": "Red Marigold Petals (Lal Genda Pankhudi)",
  "nameHi": "लाल गेंदे की खुली पंखुड़ियां",
  "slug": "red-marigold-loose-petals",
  "categoryId": "loose-flower-petals",
  "categoryName": "Loose Flower Petals",
  "shortDescription": "Crimson-red marigold petals for Durga puja, yagya ahuti, and Devi sthapana.",
  "description": "Rare velvet crimson marigold petals meticulously separated for sacred rites. The rich color enhances havan ahuti, Durga puja archana, and auspicious doorway swastik art.",
  "price": 49,
  "discountedPrice": 39,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/fresh-flowers-market.jpg",
      "alt": "Red Marigold Loose Petals",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "Red Marigold Petals",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    100,
    250,
    500
  ],
  "defaultQuantity": 250,
  "quantityUnit": "grams",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Cleaned and separated 4:30 AM",
  "rating": 4.9,
  "reviewCount": 76,
  "stock": 90,
  "availability": "in_stock",
  "tags": [
    "loose-flower-petals",
    "red-marigold",
    "petals",
    "durga",
    "havan"
  ],
  "deityOffering": [
    "Durga",
    "Surya",
    "Kali"
  ],
  "complementaryProductIds": [
    "flw-petal-red-rose",
    "flw-loose-red-shevanti"
  ]
},

  {
  "id": "flw-petal-white-shevanti",
  "name": "White Shevanti Petals (Sevanti Pankhudi)",
  "nameHi": "सफेद शेवंती की खुली पंखुड़ियां",
  "slug": "white-shevanti-loose-petals",
  "categoryId": "loose-flower-petals",
  "categoryName": "Loose Flower Petals",
  "shortDescription": "Soft, pure white Shevanti petals for Shiva Jalabhishek and Saraswati puja offerings.",
  "description": "Pure unblemished white chrysanthemum petals that float gracefully in water vessels and urli bowls. Highly reverenced for Shiva Jalabhishek and Saraswati archana.",
  "price": 55,
  "discountedPrice": 44,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "White Shevanti Loose Petals",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "White Petals",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    100,
    250,
    500
  ],
  "defaultQuantity": 250,
  "quantityUnit": "grams",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Cleaned and separated 4:30 AM",
  "rating": 4.8,
  "reviewCount": 88,
  "stock": 100,
  "availability": "in_stock",
  "tags": [
    "loose-flower-petals",
    "white-shevanti",
    "petals",
    "shiva"
  ],
  "deityOffering": [
    "Shiva",
    "Saraswati",
    "Chandra"
  ],
  "complementaryProductIds": [
    "flw-petal-pink-shevanti",
    "flw-leaf-belpatra"
  ]
},

  {
  "id": "flw-petal-pink-shevanti",
  "name": "Pink Shevanti Petals (Gulabi Pankhudi)",
  "nameHi": "गुलाबी शेवंती की खुली पंखुड़ियां",
  "slug": "pink-shevanti-loose-petals",
  "categoryId": "loose-flower-petals",
  "categoryName": "Loose Flower Petals",
  "shortDescription": "Rosy pink petals for Lakshmi puja, Sri Yantra archana, and festive thali ornamentation.",
  "description": "Delicate pastel pink Shevanti petals providing a graceful divine aesthetic for Sri Suktam path, Lakshmi Abhishek, and temple floral carpets.",
  "price": 55,
  "discountedPrice": 44,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "Pink Shevanti Loose Petals",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "Pink Petals",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    100,
    250,
    500
  ],
  "defaultQuantity": 250,
  "quantityUnit": "grams",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Cleaned and separated 4:30 AM",
  "rating": 4.8,
  "reviewCount": 72,
  "stock": 95,
  "availability": "in_stock",
  "tags": [
    "loose-flower-petals",
    "pink-shevanti",
    "petals",
    "lakshmi"
  ],
  "deityOffering": [
    "Lakshmi",
    "Durga",
    "Goddess"
  ],
  "complementaryProductIds": [
    "flw-petal-red-rose",
    "flw-petal-white-shevanti"
  ]
},

  {
  "id": "flw-petal-purple-shevanti",
  "name": "Purple Shevanti Petals (Baingani Pankhudi)",
  "nameHi": "बैंगनी शेवंती की खुली पंखुड़ियां",
  "slug": "purple-shevanti-loose-petals",
  "categoryId": "loose-flower-petals",
  "categoryName": "Loose Flower Petals",
  "shortDescription": "Deep purple petals specifically used for Shani Graha shanti and Bhairav archana.",
  "description": "Lustrous purple Shevanti petals picked for specialized Saturn shanti rituals and Shiva temple deepotsav ceremonies.",
  "price": 59,
  "discountedPrice": 47,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "Purple Shevanti Loose Petals",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "Purple Petals",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    100,
    250,
    500
  ],
  "defaultQuantity": 250,
  "quantityUnit": "grams",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Cleaned and separated 4:30 AM",
  "rating": 4.7,
  "reviewCount": 54,
  "stock": 80,
  "availability": "in_stock",
  "tags": [
    "loose-flower-petals",
    "purple-shevanti",
    "petals",
    "shani"
  ],
  "deityOffering": [
    "Shani",
    "Shiva",
    "Bhairav"
  ],
  "complementaryProductIds": [
    "flw-petal-white-shevanti",
    "flw-daily-aparajita"
  ]
},

  {
  "id": "flw-petal-red-shevanti",
  "name": "Red Shevanti Petals (Lal Sevanti Pankhudi)",
  "nameHi": "लाल शेवंती की खुली पंखुड़ियां",
  "slug": "red-shevanti-loose-petals",
  "categoryId": "loose-flower-petals",
  "categoryName": "Loose Flower Petals",
  "shortDescription": "Bright scarlet Shevanti petals for Chandi Havan ahuti, Kali puja, and Mangal stotra recitation.",
  "description": "Vivid red Shevanti petals full of life and color. Ideal for offering 108 names of Maa Durga and decorating Devi peetham.",
  "price": 55,
  "discountedPrice": 44,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "Red Shevanti Loose Petals",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "Red Shevanti Petals",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    100,
    250,
    500
  ],
  "defaultQuantity": 250,
  "quantityUnit": "grams",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Cleaned and separated 4:30 AM",
  "rating": 4.8,
  "reviewCount": 68,
  "stock": 85,
  "availability": "in_stock",
  "tags": [
    "loose-flower-petals",
    "red-shevanti",
    "petals",
    "durga"
  ],
  "deityOffering": [
    "Durga",
    "Kali",
    "Mangal"
  ],
  "complementaryProductIds": [
    "flw-petal-red-rose",
    "flw-petal-red-marigold"
  ]
},

  {
  "id": "flw-petal-yellow-shevanti",
  "name": "Yellow Shevanti Petals (Peeli Pankhudi)",
  "nameHi": "पीली शेवंती की खुली पंखुड़ियां",
  "slug": "yellow-shevanti-loose-petals",
  "categoryId": "loose-flower-petals",
  "categoryName": "Loose Flower Petals",
  "shortDescription": "Lustrous yellow chrysanthemum petals for Guru Brihaspati and Satyanarayan floral offering.",
  "description": "Radiant golden yellow chrysanthemum petals chosen for Satyanarayan Katha, Brihaspati Vrat, and temple entrance flower carpets.",
  "price": 55,
  "discountedPrice": 44,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "Yellow Shevanti Loose Petals",
      "isPrimary": true
    },
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "Yellow Shevanti Petals",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    100,
    250,
    500
  ],
  "defaultQuantity": 250,
  "quantityUnit": "grams",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Cleaned and separated 4:30 AM",
  "rating": 4.9,
  "reviewCount": 94,
  "stock": 110,
  "availability": "in_stock",
  "tags": [
    "loose-flower-petals",
    "yellow-shevanti",
    "petals",
    "brihaspati"
  ],
  "deityOffering": [
    "Brihaspati",
    "Vishnu",
    "Surya"
  ],
  "complementaryProductIds": [
    "flw-petal-yellow-marigold",
    "flw-petal-white-shevanti"
  ]
},

  {
  "id": "flw-petal-red-rose",
  "name": "Desi Red Rose Petals (Gulab Pankhudi)",
  "nameHi": "ताजे देशी लाल गुलाब की पंखुड़ियां",
  "slug": "fresh-red-rose-loose-petals",
  "categoryId": "loose-flower-petals",
  "categoryName": "Loose Flower Petals",
  "shortDescription": "Unadulterated fresh desi rose petals with divine natural fragrance for Mahalakshmi abhishekam.",
  "description": "Fragrant and pure Indian desi rose petals packed with natural rose attar scent. Essential for bathing deity murtis during abhishekam, preparing panchamrit bhog, showering the deities during aarti, and creating fragrant room diffusers.",
  "price": 59,
  "discountedPrice": 47,
  "discountPercent": 20,
  "images": [
    {
      "url": "/assets/flowers/loose-flower-petals.svg",
      "alt": "Desi Red Rose Loose Petals",
      "isPrimary": true
    },
    {
      "url": "/assets/fresh-flowers-market.jpg",
      "alt": "Red Rose Petals",
      "isPrimary": false
    }
  ],
  "availableQuantities": [
    100,
    250,
    500,
    1000
  ],
  "defaultQuantity": 250,
  "quantityUnit": "grams",
  "isSubscriptionAvailable": true,
  "freshnessGuarantee": "Plucked 4:00 AM • Natural Rose Scent",
  "rating": 4.9,
  "reviewCount": 310,
  "stock": 150,
  "availability": "in_stock",
  "tags": [
    "loose-flower-petals",
    "red-rose",
    "petals",
    "gulab",
    "lakshmi"
  ],
  "deityOffering": [
    "Lakshmi",
    "Vishnu",
    "Durga",
    "Krishna",
    "Hanuman"
  ],
  "complementaryProductIds": [
    "flw-petal-yellow-marigold",
    "flw-loose-mogra"
  ]
},

  // 1. Mix Flower
  {
    id: 'flw-mix-daily',
    name: 'Daily Devotion Mix Blooms (Pooja Pushp)',
    nameHi: 'दैनिक पूजा मिश्रित पुष्प (गेंदा, गुड़हल, मोगरा, गुलाब)',
    slug: 'daily-devotion-mix-blooms',
    categoryId: 'mix-flower',
    categoryName: 'Mix Flower',
    shortDescription: 'Fresh morning mix of orange marigold, red hibiscus, mogra buds, and fragrant desi rose petals.',
    description: 'Harvested fresh every morning at 4:00 AM from verified farms. This sacred mix contains the 4 prime flowers loved by deities: Red Hibiscus (for Ganesha & Durga), Orange Marigold (for Vishnu), Mogra (for Shiva), and Desi Rose petals (for all auspicious archana). Cleaned and packed in eco-friendly banana leaf wrappers to preserve morning prana.',
    price: 49,
    discountedPrice: 39,
    discountPercent: 20,
    images: [
      { url: '/assets/fresh-flowers-market.jpg', alt: 'Daily Devotion Mix Blooms', isPrimary: true },
      { url: '/assets/flowers/mix-flower.svg', alt: 'Pooja Pushp Basket', isPrimary: false },
    ],
    availableQuantities: [25, 50, 100, 200],
    defaultQuantity: 50,
    quantityUnit: 'flowers',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Plucked 4:00 AM • Delivered by 7:00 AM',
    rating: 4.9,
    reviewCount: 312,
    stock: 120,
    availability: 'in_stock',
    tags: ['mix', 'daily', 'essential', 'subscription-favorite'],
    deityOffering: ['Ganesha', 'Durga', 'Shiva', 'Vishnu'],
    complementaryProductIds: ['flw-leaf-tulsi', 'flw-leaf-belpatra', 'prod-1'],
  },
  {
    id: 'flw-mix-navagraha',
    name: 'Navagraha 9-Color Sacred Floral Mix',
    nameHi: 'नवग्रह 9-रंग पवित्र पुष्प संग्रह',
    slug: 'navagraha-9-color-sacred-floral-mix',
    categoryId: 'mix-flower',
    categoryName: 'Mix Flower',
    shortDescription: 'Nine distinct sacred colored blooms matching the 9 planetary deities for shanti rituals.',
    description: 'Specially hand-sorted 9 sacred blooms corresponding to the Navagraha: Red Arka for Surya, White Mogra for Chandra, Red Hibiscus for Mangal, Green Leaf for Budha, Yellow Marigold for Guru, White Jasmine for Shukra, Blue Aparajita for Shani, Ash-colored petals for Rahu, and Multi-hued flowers for Ketu.',
    price: 99,
    discountedPrice: 79,
    discountPercent: 20,
    images: [
      { url: '/assets/products/ganesh-flower-collection.jpg', alt: 'Navagraha Floral Mix', isPrimary: true },
      { url: '/assets/flowers/mix-flower.svg', alt: 'Navagraha Flowers', isPrimary: false },
    ],
    availableQuantities: [50, 100, 200],
    defaultQuantity: 100,
    quantityUnit: 'flowers',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Pure organic farm harvested daily',
    rating: 4.8,
    reviewCount: 94,
    stock: 45,
    availability: 'in_stock',
    tags: ['navagraha', 'graha-shanti', 'special'],
    deityOffering: ['Navagraha', 'Surya', 'Shani'],
    complementaryProductIds: ['prod-1', 'flw-leaf-durva'],
  },

  // 2. Daily Flower
  {
    id: 'flw-daily-hibiscus',
    name: 'Fresh Red Hibiscus (Gudhal Pushp)',
    nameHi: 'ताजा लाल गुड़हल पुष्प (गणेश व दुर्गा प्रिय)',
    slug: 'fresh-red-hibiscus-gudhal',
    categoryId: 'daily-flower',
    categoryName: 'Daily Flower',
    shortDescription: 'Unblemished, large red hibiscus flowers sacred to Lord Ganesha and Goddess Kali / Durga.',
    description: 'Each hibiscus is carefully inspected for intact petals and sacred 5-fold symmetry. Offering red hibiscus to Lord Ganesha removes obstacles and bestows intellect, while offering to Maa Durga invokes divine shakti and protection.',
    price: 40,
    discountedPrice: 32,
    discountPercent: 20,
    images: [
      { url: '/assets/flowers/cut-flower.svg', alt: 'Red Hibiscus Flowers', isPrimary: true },
      { url: '/assets/flowers/daily-flower.svg', alt: 'Hibiscus Daily', isPrimary: false },
    ],
    availableQuantities: [25, 50, 100, 200],
    defaultQuantity: 25,
    quantityUnit: 'flowers',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Same-morning plucked with dew',
    rating: 4.9,
    reviewCount: 218,
    stock: 90,
    availability: 'in_stock',
    tags: ['hibiscus', 'ganesha', 'durga', 'daily'],
    deityOffering: ['Ganesha', 'Durga', 'Kali'],
    complementaryProductIds: ['flw-leaf-durva', 'prod-7'],
  },
  {
    id: 'flw-daily-marigold',
    name: 'Sacred Golden Marigold Blooms (Genda)',
    nameHi: 'पवित्र सुनहरे गेंदा पुष्प (नारंगी व पीला)',
    slug: 'sacred-golden-marigold-blooms',
    categoryId: 'daily-flower',
    categoryName: 'Daily Flower',
    shortDescription: 'Plump, radiant yellow and orange marigolds symbolising divine knowledge and auspicious beginnings.',
    description: 'Freshly harvested large African marigold flower heads. The radiant saffron-golden hues invoke the blessings of Lord Vishnu, Brihaspati, and Goddess Lakshmi. Cleaned of dust and packaged in aerated baskets.',
    price: 35,
    discountedPrice: 28,
    discountPercent: 20,
    images: [
      { url: '/assets/fresh-flowers-market.jpg', alt: 'Marigold Blooms', isPrimary: true },
      { url: '/assets/flowers/daily-flower.svg', alt: 'Genda Flowers', isPrimary: false },
    ],
    availableQuantities: [25, 50, 100, 200],
    defaultQuantity: 50,
    quantityUnit: 'flowers',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Farm fresh morning delivery',
    rating: 4.9,
    reviewCount: 420,
    stock: 250,
    availability: 'in_stock',
    tags: ['marigold', 'genda', 'vishnu', 'lakshmi'],
    deityOffering: ['Vishnu', 'Lakshmi', 'Ganesha'],
    complementaryProductIds: ['flw-garland-marigold-4ft', 'flw-leaf-tulsi'],
  },
  {
    id: 'flw-daily-mogra',
    name: 'Fragrant Madurai Mogra Buds (Jasmine)',
    nameHi: 'सुगंधित मदुरै मोगरा कलियां (ताजा चमेली)',
    slug: 'fragrant-madurai-mogra-buds',
    categoryId: 'daily-flower',
    categoryName: 'Daily Flower',
    shortDescription: 'Sweet-scented tight white jasmine buds that slowly bloom during your morning puja.',
    description: 'Sourced from the historic flower belts of Madurai. Picked as closed buds in the early morning hours, they gently open during morning prayers, filling your mandir and home with natural, heavenly fragrance.',
    price: 60,
    discountedPrice: 48,
    discountPercent: 20,
    images: [
      { url: '/assets/flowers/veni.svg', alt: 'Mogra Jasmine Buds', isPrimary: true },
      { url: '/assets/flowers/daily-flower.svg', alt: 'Mogra Buds Daily', isPrimary: false },
    ],
    availableQuantities: [25, 50, 100, 200],
    defaultQuantity: 50,
    quantityUnit: 'flowers',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Unopened fragrant buds',
    rating: 5.0,
    reviewCount: 380,
    stock: 80,
    availability: 'in_stock',
    tags: ['mogra', 'jasmine', 'fragrant', 'shiva'],
    deityOffering: ['Shiva', 'Saraswati', 'Lakshmi'],
    complementaryProductIds: ['flw-leaf-belpatra', 'prod-2'],
  },
  {
    id: 'flw-daily-aparajita',
    name: 'Sacred Blue Aparajita (Gokarna)',
    nameHi: 'पवित्र नीली अपराजिता (शिव व शनि प्रिय)',
    slug: 'sacred-blue-aparajita-gokarna',
    categoryId: 'daily-flower',
    categoryName: 'Daily Flower',
    shortDescription: 'Vibrant indigo blue butterfly pea flowers beloved by Lord Shiva and Lord Shani Dev.',
    description: 'The rare blue Aparajita flower represents victory over ignorance and negativity. Highly recommended for Monday Shiva archana and Saturday Shani Graha shanti.',
    price: 45,
    discountedPrice: 38,
    discountPercent: 15,
    images: [
      { url: '/assets/flowers/daily-flower.svg', alt: 'Blue Aparajita Flowers', isPrimary: true },
    ],
    availableQuantities: [25, 50, 100],
    defaultQuantity: 25,
    quantityUnit: 'flowers',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Daily fresh pluck',
    rating: 4.8,
    reviewCount: 110,
    stock: 50,
    availability: 'in_stock',
    tags: ['aparajita', 'blue-flower', 'shiva', 'shani'],
    deityOffering: ['Shiva', 'Shani Dev', 'Vishnu'],
    complementaryProductIds: ['flw-leaf-belpatra', 'prod-10'],
  },

  // 3. Garland
  {
    id: 'flw-garland-marigold-4ft',
    name: 'Traditional Hand-Knotted Marigold Garland (4 ft)',
    nameHi: 'पारंपरिक हस्तनिर्मित गेंदे की माला (4 फीट)',
    slug: 'traditional-hand-knotted-marigold-garland-4ft',
    categoryId: 'garland',
    categoryName: 'Garland',
    shortDescription: 'Dense, tightly strung orange and yellow marigold mala with sacred durva knots at the ends.',
    description: 'Handcrafted by hereditary floral artisans. Woven using thick, non-abrasive cotton thread that will not tear or wilt easily. Perfectly sized for temple vigrahas, photo frames, and festival deity decor.',
    price: 99,
    discountedPrice: 79,
    discountPercent: 20,
    images: [
      { url: '/assets/categories/garland.jpg', alt: 'Marigold Garland 4ft', isPrimary: true },
      { url: '/assets/fresh-flowers-market.jpg', alt: 'Traditional Mala', isPrimary: false },
    ],
    availableQuantities: [1, 2, 5, 10],
    defaultQuantity: 1,
    quantityUnit: 'garlands',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Hand-knotted 3 hours before delivery',
    rating: 4.9,
    reviewCount: 520,
    stock: 140,
    availability: 'in_stock',
    tags: ['garland', 'mala', 'marigold', 'subscription-favorite'],
    deityOffering: ['All Deities', 'Ganesha', 'Hanuman'],
    complementaryProductIds: ['flw-toran-mango-marigold', 'prod-1'],
  },
  {
    id: 'flw-garland-rose-jasmine',
    name: 'Fragrant Desi Rose & Mogra Deity Garland (2.5 ft)',
    nameHi: 'सुगंधित देशी गुलाब व मोगरा देव माला (2.5 फीट)',
    slug: 'fragrant-desi-rose-mogra-deity-garland',
    categoryId: 'garland',
    categoryName: 'Garland',
    shortDescription: 'Alternating dense layers of deep red rose petals and fragrant white jasmine flowers.',
    description: 'A regal devotional garland suitable for Friday Lakshmi Puja, Laddu Gopal shringar, and temple altars. Features natural rose fragrance without artificial oils.',
    price: 149,
    discountedPrice: 129,
    discountPercent: 13,
    images: [
      { url: '/assets/flowers/garland.svg', alt: 'Rose and Jasmine Deity Garland', isPrimary: true },
    ],
    availableQuantities: [1, 2, 4],
    defaultQuantity: 1,
    quantityUnit: 'garlands',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Fragrant natural blooms',
    rating: 5.0,
    reviewCount: 165,
    stock: 60,
    availability: 'in_stock',
    tags: ['rose-garland', 'mogra', 'shringar', 'lakshmi'],
    deityOffering: ['Lakshmi', 'Radha Krishna', 'Laddu Gopal'],
    complementaryProductIds: ['flw-cut-lotus-pair', 'prod-14'],
  },

  // 4. Green Leaf
  {
    id: 'flw-leaf-belpatra',
    name: 'Fresh Bilva Patra (Bel Patra - Set of 21 Tri-Leaf)',
    nameHi: 'ताजा त्रिदल बेलपत्र (21 पत्तों का पावन सेट)',
    slug: 'fresh-bilva-patra-bel-leaves-21',
    categoryId: 'green-leaf',
    categoryName: 'Green Leaf',
    shortDescription: 'Complete, unbroken 3-leaf Bel Patras handpicked for Lord Shiva Somwar and Pradosh Puja.',
    description: 'In accordance with Shiva Purana, each Bel Patra is carefully selected to have 3 intact leaflets without torn tips, dark spots, or insect marks. Plucked on auspicious tithis, washed in sacred water, and ready for Jalabhishek.',
    price: 35,
    discountedPrice: 29,
    discountPercent: 17,
    images: [
      { url: '/assets/flowers/green-leaf.svg', alt: 'Fresh Bel Patra', isPrimary: true },
    ],
    availableQuantities: [21, 51, 108],
    defaultQuantity: 21,
    quantityUnit: 'leaves',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Intact unblemished 3-leaf clusters',
    rating: 5.0,
    reviewCount: 450,
    stock: 200,
    availability: 'in_stock',
    tags: ['belpatra', 'shiva', 'leaves', 'daily'],
    deityOffering: ['Lord Shiva'],
    complementaryProductIds: ['prod-8', 'prod-1'],
  },
  {
    id: 'flw-leaf-tulsi',
    name: 'Fresh Krishna Tulsi Leaves & Manjari (100g)',
    nameHi: 'ताजा कृष्ण तुलसी दल व मंजरी (100 ग्राम)',
    slug: 'fresh-krishna-tulsi-leaves-manjari',
    categoryId: 'green-leaf',
    categoryName: 'Green Leaf',
    shortDescription: 'Pure dark purple Krishna Tulsi sprigs with aromatic flower spikes (manjari) for Vishnu Bhog.',
    description: 'No puja to Lord Vishnu, Shri Krishna, or Shaligram is complete without Tulsi. Hand-harvested with mantra chanting on permitted tithis. Imparts sacred spiritual vibrations and antimicrobial purity.',
    price: 30,
    discountedPrice: 25,
    discountPercent: 16,
    images: [
      { url: '/assets/flowers/green-leaf.svg', alt: 'Fresh Krishna Tulsi', isPrimary: true },
    ],
    availableQuantities: [100, 250, 500],
    defaultQuantity: 100,
    quantityUnit: 'grams',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Plucked with Vedic protocols',
    rating: 4.9,
    reviewCount: 380,
    stock: 180,
    availability: 'in_stock',
    tags: ['tulsi', 'vishnu', 'krishna', 'daily'],
    deityOffering: ['Vishnu', 'Krishna', 'Rama'],
    complementaryProductIds: ['prod-6', 'prod-1'],
  },
  {
    id: 'flw-leaf-durva',
    name: 'Sacred Durva Grass (21 Knots)',
    nameHi: 'पवित्र दूर्वा घास (21 गांठ का जोड़ा)',
    slug: 'sacred-durva-grass-21-knots',
    categoryId: 'green-leaf',
    categoryName: 'Green Leaf',
    shortDescription: 'Fresh green 3-pronged Durva blades tied into auspicious bunches for Lord Ganesha worship.',
    description: 'Cleaned, tender green Bermuda grass tied in traditional 21-knot bundles. Offered to Lord Ganesha to calm the inner fire and attract prosperity, peace, and auspicious energy.',
    price: 25,
    discountedPrice: 20,
    discountPercent: 20,
    images: [
      { url: '/assets/flowers/green-leaf.svg', alt: 'Sacred Durva Grass', isPrimary: true },
    ],
    availableQuantities: [21, 51, 108],
    defaultQuantity: 21,
    quantityUnit: 'stems',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Tender fresh washed grass',
    rating: 4.9,
    reviewCount: 290,
    stock: 160,
    availability: 'in_stock',
    tags: ['durva', 'ganesha', 'green-leaf'],
    deityOffering: ['Lord Ganesha'],
    complementaryProductIds: ['flw-daily-hibiscus', 'prod-7'],
  },

  // 5. Day Today
  {
    id: 'flw-day-hanuman-tuesday',
    name: 'Tuesday Hanuman Special Sindoor Marigold Pack',
    nameHi: 'मंगलवार हनुमान विशेष सिंदूरी गेंदा पैक',
    slug: 'tuesday-hanuman-special-sindoor-marigold-pack',
    categoryId: 'day-today',
    categoryName: 'Day Today',
    shortDescription: 'Deep fiery orange marigolds paired with sacred betel leaves (paan patta) and red flowers.',
    description: 'Designed for Tuesday and Saturday Hanuman worship. Includes 21 deep orange marigolds, 5 fresh betel leaves, and red akshat for Bajrang Bali archana and Sundarkand paath.',
    price: 65,
    discountedPrice: 55,
    discountPercent: 15,
    images: [
      { url: '/assets/flowers/day-today.svg', alt: 'Tuesday Hanuman Special', isPrimary: true },
    ],
    availableQuantities: [25, 50, 100],
    defaultQuantity: 50,
    quantityUnit: 'flowers',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Special dawn harvest',
    rating: 4.9,
    reviewCount: 140,
    stock: 75,
    availability: 'in_stock',
    tags: ['tuesday', 'hanuman', 'day-today'],
    deityOffering: ['Lord Hanuman'],
    complementaryProductIds: ['prod-9', 'prod-4'],
  },
  {
    id: 'flw-day-lakshmi-friday',
    name: 'Friday Lakshmi Rose & Lotus Divine Bundle',
    nameHi: 'शुक्रवार महालक्ष्मी कमल व गुलाब दिव्य बंडल',
    slug: 'friday-lakshmi-rose-lotus-divine-bundle',
    categoryId: 'day-today',
    categoryName: 'Day Today',
    shortDescription: '1 Fresh Pink Lotus, 21 Desi Rose blooms, and fragrant Mogra buds for Shukrawar puja.',
    description: 'Invites wealth, harmony, and peace into your household. Delivers fresh early Friday morning so your Vaibhav Lakshmi or Mahalakshmi worship is performed with the goddess’s most beloved offerings.',
    price: 120,
    discountedPrice: 99,
    discountPercent: 18,
    images: [
      { url: '/assets/flowers/day-today.svg', alt: 'Friday Lakshmi Bundle', isPrimary: true },
    ],
    availableQuantities: [1, 2, 4],
    defaultQuantity: 1,
    quantityUnit: 'pieces',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Fresh morning lotus guarantee',
    rating: 5.0,
    reviewCount: 215,
    stock: 50,
    availability: 'in_stock',
    tags: ['friday', 'lakshmi', 'lotus', 'day-today'],
    deityOffering: ['Maa Lakshmi', 'Kuber'],
    complementaryProductIds: ['prod-14', 'prod-2'],
  },

  // 6. Toran
  {
    id: 'flw-toran-mango-marigold',
    name: 'Auspicious Mango Leaf & Marigold Door Toran (3.5 ft)',
    nameHi: 'शुभ आम पत्ता व गेंदा प्रवेश द्वार तोरण (3.5 फीट)',
    slug: 'auspicious-mango-leaf-marigold-door-toran-3.5ft',
    categoryId: 'toran',
    categoryName: 'Toran',
    shortDescription: 'Traditional doorway toran made with 11 glossy mango leaves and bright yellow marigolds.',
    description: 'Hanging fresh mango leaves at the entrance filters negative energy and invites Lakshmi into the home. Tied firmly with red mauli string and fits standard Indian apartment and house doorways.',
    price: 125,
    discountedPrice: 99,
    discountPercent: 21,
    images: [
      { url: '/assets/flowers/toran.svg', alt: 'Mango Leaf Toran', isPrimary: true },
    ],
    availableQuantities: [1, 2, 4],
    defaultQuantity: 1,
    quantityUnit: 'pieces',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Freshly knotted with green leaves',
    rating: 4.8,
    reviewCount: 180,
    stock: 70,
    availability: 'in_stock',
    tags: ['toran', 'door-hanging', 'auspicious'],
    deityOffering: ['Main Entrance', 'Mandir Entrance'],
    complementaryProductIds: ['flw-garland-marigold-4ft', 'prod-12'],
  },

  // 7. Cut Flower
  {
    id: 'flw-cut-lotus-pair',
    name: 'Sacred Fresh Pink Lotus (Kamal Pushp - Pair of 2)',
    nameHi: 'पवित्र ताजा गुलाबी कमल पुष्प (जोड़ा - 2 नग)',
    slug: 'sacred-fresh-pink-lotus-pair-of-2',
    categoryId: 'cut-flower',
    categoryName: 'Cut Flower',
    shortDescription: 'Two fresh aquatic lotus blossoms with long stems, perfect for Lakshmi and Vishnu worship.',
    description: 'Harvested from sacred freshwater ponds in Tamil Nadu and Bengal. Kept in water tubes during transit to arrive with crisp, unfolding petals.',
    price: 75,
    discountedPrice: 60,
    discountPercent: 20,
    images: [
      { url: '/assets/flowers/cut-flower.svg', alt: 'Fresh Pink Lotus Pair', isPrimary: true },
    ],
    availableQuantities: [2, 4, 8],
    defaultQuantity: 2,
    quantityUnit: 'stems',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Aquatic transit protection',
    rating: 4.9,
    reviewCount: 310,
    stock: 45,
    availability: 'in_stock',
    tags: ['lotus', 'kamal', 'lakshmi', 'cut-flower'],
    deityOffering: ['Goddess Lakshmi', 'Lord Vishnu'],
    complementaryProductIds: ['flw-day-lakshmi-friday', 'prod-14'],
  },
  {
    id: 'flw-cut-rose-petals',
    name: 'Desi Gulab Loose Rose Petals (250g)',
    nameHi: 'शुद्ध देशी गुलाब की पंखुड़ियां (250 ग्राम)',
    slug: 'desi-gulab-loose-rose-petals-250g',
    categoryId: 'cut-flower',
    categoryName: 'Cut Flower',
    shortDescription: 'Fragrant Chaitri pink and crimson rose petals for deity abhishekam and rangoli decor.',
    description: 'Unblemished, organic rose petals without any chemicals. Ideal for Pushpa Abhishekam, Aarti thali decoration, and floating in brass urlis.',
    price: 55,
    discountedPrice: 45,
    discountPercent: 18,
    images: [
      { url: '/assets/products/kumkum.jpg', alt: 'Desi Rose Petals', isPrimary: true },
      { url: '/assets/flowers/cut-flower.svg', alt: 'Rose Petals Pack', isPrimary: false },
    ],
    availableQuantities: [250, 500, 1000],
    defaultQuantity: 250,
    quantityUnit: 'grams',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Hand-plucked morning petals',
    rating: 4.9,
    reviewCount: 280,
    stock: 110,
    availability: 'in_stock',
    tags: ['rose-petals', 'gulab', 'abhishekam', 'cut-flower'],
    deityOffering: ['All Deities', 'Radha Krishna'],
    complementaryProductIds: ['prod-1', 'flw-decor-urli-kit'],
  },

  // 8. Car Garland
  {
    id: 'flw-car-blessing-garland',
    name: 'Auspicious Car & Bike Blessing Garland (2 ft)',
    nameHi: 'वाहन सुरक्षा व आशीर्वाद माला (2 फीट नींबू-मिर्ची युक्त)',
    slug: 'auspicious-car-bike-blessing-garland',
    categoryId: 'car-garland',
    categoryName: 'Car Garland',
    shortDescription: 'Compact dense marigold garland with natural protective lemon and green chilli talisman.',
    description: 'Specially created for Vahan Puja and daily vehicle blessing. Features durable tying wire and a non-scratch protective loop that easily ties to car grills, rearview mirrors, or two-wheeler handles.',
    price: 49,
    discountedPrice: 39,
    discountPercent: 20,
    images: [
      { url: '/assets/flowers/car-garland.svg', alt: 'Car Blessing Garland', isPrimary: true },
    ],
    availableQuantities: [1, 2, 5],
    defaultQuantity: 1,
    quantityUnit: 'garlands',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Daily fresh knotting',
    rating: 4.7,
    reviewCount: 155,
    stock: 80,
    availability: 'in_stock',
    tags: ['car-garland', 'vahan-puja', 'protection'],
    deityOffering: ['Lord Ganesha', 'Lord Hanuman'],
    complementaryProductIds: ['prod-9', 'prod-7'],
  },

  // 9. Varmala
  {
    id: 'flw-varmala-royal-pair',
    name: 'Ceremonial Royal Rose & Jasmine Varmala Pair (2 Nos)',
    nameHi: 'शाही वरमाला जोड़ा (गुलाब व मोगरा - 2 नग)',
    slug: 'ceremonial-royal-rose-jasmine-varmala-pair',
    categoryId: 'varmala',
    categoryName: 'Varmala',
    shortDescription: 'Grand hand-woven ceremonial garland pair for weddings, anniversaries, and sacred milestone rituals.',
    description: 'Each varmala takes 4 hours of dedicated artisan craftsmanship. Made with premium Dutch red roses, fragrant double-mogra jasmine, and gold tissue thread borders.',
    price: 1499,
    discountedPrice: 1299,
    discountPercent: 13,
    images: [
      { url: '/assets/flowers/varmala.svg', alt: 'Royal Varmala Pair', isPrimary: true },
    ],
    availableQuantities: [1, 2],
    defaultQuantity: 1,
    quantityUnit: 'pieces',
    isSubscriptionAvailable: false,
    freshnessGuarantee: 'Custom crafted on order date',
    rating: 5.0,
    reviewCount: 92,
    stock: 20,
    availability: 'in_stock',
    tags: ['varmala', 'wedding', 'ceremonial'],
    deityOffering: ['Wedding Rituals', 'Satyanarayan Vrat'],
    complementaryProductIds: ['prod-3', 'prod-1'],
  },

  // 10. Veni
  {
    id: 'flw-veni-madurai-gajra',
    name: 'Madurai Fragrant Mogra Veni (Gajra - Set of 2)',
    nameHi: 'मदुरै सुगंधित मोगरा वेणी / गजरा (2 पीस सेट)',
    slug: 'madurai-fragrant-mogra-veni-gajra-set-of-2',
    categoryId: 'veni',
    categoryName: 'Veni',
    shortDescription: 'Classic South Indian woven jasmine gajra for deity hair adornment and festive wear.',
    description: 'Tightly strung Madurai jasmine with red rose petal highlights. Keeps its divine fragrance for over 24 hours. Comes in moisture-sealed sacred packaging.',
    price: 69,
    discountedPrice: 59,
    discountPercent: 14,
    images: [
      { url: '/assets/flowers/veni.svg', alt: 'Mogra Veni Gajra', isPrimary: true },
    ],
    availableQuantities: [2, 4, 10],
    defaultQuantity: 2,
    quantityUnit: 'pieces',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Freshly woven morning gajra',
    rating: 4.9,
    reviewCount: 340,
    stock: 95,
    availability: 'in_stock',
    tags: ['veni', 'gajra', 'mogra', 'fragrant'],
    deityOffering: ['Goddess Lakshmi', 'Maa Durga'],
    complementaryProductIds: ['flw-daily-mogra', 'prod-2'],
  },

  // 11. Decor
  {
    id: 'flw-decor-hanging-strings',
    name: 'Mandir Marigold Hanging Floral Strings (Set of 6)',
    nameHi: 'मंदिर सज्जा गेंदा लटकन माला (6 लड़ियों का सेट)',
    slug: 'mandir-marigold-hanging-floral-strings-set-of-6',
    categoryId: 'decor',
    categoryName: 'Decor',
    shortDescription: 'Six 5-foot long hanging marigold strings with golden bell finish for backdrop and mandap decoration.',
    description: 'Transform your home temple into a festive sanctuary. Includes 6 dense floral strings that easily hang from hooks, curtain rods, or wooden frames.',
    price: 249,
    discountedPrice: 199,
    discountPercent: 20,
    images: [
      { url: '/assets/flowers/decor.svg', alt: 'Mandir Floral Strings', isPrimary: true },
    ],
    availableQuantities: [1, 2, 4],
    defaultQuantity: 1,
    quantityUnit: 'pieces',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Full length fresh strings',
    rating: 4.9,
    reviewCount: 160,
    stock: 40,
    availability: 'in_stock',
    tags: ['decor', 'hanging-strings', 'mandir-decoration'],
    deityOffering: ['Mandir Decor', 'Festival Backdrop'],
    complementaryProductIds: ['flw-toran-mango-marigold', 'prod-12'],
  },
  {
    id: 'flw-decor-urli-kit',
    name: 'Brass Urli Floating Flower Petals & Diya Set',
    nameHi: 'पीतल उरली फ्लोटिंग पुष्प पंखुड़ी व दिया सेट',
    slug: 'brass-urli-floating-flower-petals-diya-set',
    categoryId: 'decor',
    categoryName: 'Decor',
    shortDescription: 'Assortment of fresh rose petals, marigold heads, and 4 floating terracotta wax diyas.',
    description: 'Curated specifically for floating flower urlis at the entrance or inside the prayer room. Adds tranquility, serenity, and aromatic grace to your sacred home.',
    price: 159,
    discountedPrice: 129,
    discountPercent: 19,
    images: [
      { url: '/assets/panoramic-diya-banner.jpg', alt: 'Urli Flower Set', isPrimary: true },
      { url: '/assets/flowers/decor.svg', alt: 'Decor Flowers', isPrimary: false },
    ],
    availableQuantities: [1, 2, 4],
    defaultQuantity: 1,
    quantityUnit: 'pieces',
    isSubscriptionAvailable: true,
    freshnessGuarantee: 'Float-tested fresh blooms',
    rating: 4.8,
    reviewCount: 195,
    stock: 55,
    availability: 'in_stock',
    tags: ['urli', 'floating-flowers', 'decor'],
    deityOffering: ['Entrance', 'Living Room Mandir'],
    complementaryProductIds: ['prod-12', 'flw-cut-rose-petals'],
  },
];

// ─── SUBSCRIPTION PRICING CALCULATION LOGIC ─────────────────────────────────

export function calculateSubscriptionPrice({
  product,
  quantity,
  durationDays,
  frequency = 'daily',
}: {
  product: FlowerProduct;
  quantity: number;
  durationDays: number;
  frequency?: 'daily' | 'weekdays' | 'custom';
}) {
  // Days of delivery based on frequency
  let activeDeliveryDays = durationDays;
  if (frequency === 'weekdays') {
    // Roughly 5/7 of the days
    activeDeliveryDays = Math.round(durationDays * (5 / 7));
  } else if (frequency === 'custom') {
    // E.g. 3 days a week
    activeDeliveryDays = Math.round(durationDays * (3 / 7));
  }

  // Base price per delivery based on selected quantity
  const standardQuantity = product.defaultQuantity || 50;
  const quantityRatio = quantity / standardQuantity;
  const costPerDelivery = product.discountedPrice * quantityRatio;

  // Total raw amount before duration discount
  const baseAmount = Math.round(costPerDelivery * activeDeliveryDays);

  // Duration discount percentage
  const durationOption = subscriptionDurations.find(d => d.days === durationDays);
  const discountPercent = durationOption ? durationOption.discountPercent : 0;
  const discountAmount = Math.round((baseAmount * discountPercent) / 100);

  // Delivery fee: Free if subscription total > ₹499, else nominal ₹49
  const deliveryFee = baseAmount - discountAmount > 499 ? 0 : 49;

  const finalTotal = baseAmount - discountAmount + deliveryFee;

  return {
    activeDeliveryDays,
    costPerDelivery: Math.round(costPerDelivery),
    baseAmount,
    discountPercent,
    discountAmount,
    deliveryFee,
    finalTotal,
    savingsTotal: discountAmount + (deliveryFee === 0 ? 49 : 0),
  };
}

// ─── HELPERS ────────────────────────────────────────────────────────────────

export function getFlowerBySlug(slug: string): FlowerProduct | undefined {
  return flowerProducts.find(f => f.slug === slug);
}

export function getFlowersByCategory(categoryId: string): FlowerProduct[] {
  if (categoryId === 'all') return flowerProducts;
  return flowerProducts.filter(f => f.categoryId === categoryId);
}

export function getRelatedFlowers(flower: FlowerProduct, limit = 4): FlowerProduct[] {
  const sameCat = flowerProducts.filter(f => f.categoryId === flower.categoryId && f.id !== flower.id);
  if (sameCat.length >= limit) return sameCat.slice(0, limit);
  const otherCat = flowerProducts.filter(f => f.id !== flower.id && !sameCat.includes(f));
  return [...sameCat, ...otherCat].slice(0, limit);
}
