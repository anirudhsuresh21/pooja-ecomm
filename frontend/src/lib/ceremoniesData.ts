export interface VedicCeremony {
  id: string;
  name: string;
  nameHi: string;
  category: 'festival' | 'griha-pravesh' | 'havan' | 'sanskar' | 'dosh-nivaran' | 'daily';
  categoryLabel: string;
  duration: string;
  priceWithoutSamagri: number;
  priceWithSamagri: number;
  description: string;
  image: string;
  samagriList: string[];
  deities: string[];
}

export const vedicCeremonies: VedicCeremony[] = [
  {
    id: 'satyanarayan-puja',
    name: 'Satyanarayan Vrat Katha',
    nameHi: 'श्री सत्यनारायण व्रत कथा एवं पूजन',
    category: 'festival',
    categoryLabel: 'Festival & Vrat',
    duration: '2 – 3 Hours',
    priceWithoutSamagri: 2100,
    priceWithSamagri: 3299,
    description: 'Sacred narrative ritual of Lord Satyanarayan (Vishnu) for family harmony, truth, wealth, and removing obstacles.',
    image: '/assets/products/satyanarayan-pooja-kit.jpg',
    deities: ['Lord Vishnu', 'Lord Ganesha', 'Goddess Lakshmi'],
    samagriList: [
      'Pure Brass Kalash & Nariyal (Coconut)',
      'Desi Cow Ghee (500g)',
      'Ganga Jal (250ml)',
      'Panchamrit Ingredients (Milk, Curd, Honey, Sugar, Ghee)',
      'Roli, Kumkum, Chandan & Ashtagandha',
      'Akshat (Unbroken Sacred Rice 500g)',
      'Pure Camphor (Bhimseni Kapoor 100g)',
      'Dhoop Cones & Fragrant Agarbatti',
      'Cotton Phool Batti (100 pcs)',
      'Supari (Betel Nuts - 11 pcs)',
      'Paan Patta (11 fresh betel leaves)',
      'Janeu Sacred Thread & Red Mauli Kalawa',
      'Satyanarayan Vrat Katha Book',
      'Havan Samagri & Mango Samidha Wood Sticks',
      'Panchmeva & Dry Fruits offering'
    ]
  },
  {
    id: 'griha-pravesh',
    name: 'Griha Pravesh & Vastu Shanti',
    nameHi: 'गृह प्रवेश एवं वास्तु शांति महापूजन',
    category: 'griha-pravesh',
    categoryLabel: 'Griha Pravesh & Vastu',
    duration: '3 – 4 Hours',
    priceWithoutSamagri: 3100,
    priceWithSamagri: 4999,
    description: 'Comprehensive housewarming ritual with Vastu Purush invocation, Navagraha homam, and auspicious milk boiling.',
    image: '/assets/categories/griha-pravesh.jpg',
    deities: ['Vastu Purush', 'Lord Ganesha', 'Navagraha', 'Kuldevta'],
    samagriList: [
      'Copper Kalash with Nariyal & Red Cloth',
      'Vastu Purush Yantra & Navagraha Yantra',
      'First Foundation Shila / Mangal Kalash Items',
      'Navadhanya (Nine Sacred Grains set)',
      'Desi Cow Ghee (1 Litre)',
      'Pure Gangajal & Gomutra',
      'Mango Leaf Toran (Door hanging)',
      'Havan Kund & 100% Dry Mango Wood Samidha',
      'Guggal, Camphor & Premium Havan Mix (1kg)',
      'Black & White Sesame Seeds (Kala-Safed Til)',
      'Barley (Jau) & Whole Wheat grains',
      'Roli, Haldi Gath, Supari & Clove-Cardamom set',
      'Red & Yellow Altar Clothes'
    ]
  },
  {
    id: 'rudrabhishek',
    name: 'Maha Rudrabhishek & Shiva Puja',
    nameHi: 'महा रुद्राभिषेक एवं शिव अर्चना',
    category: 'havan',
    categoryLabel: 'Abhishek & Havan',
    duration: '2.5 – 3.5 Hours',
    priceWithoutSamagri: 2500,
    priceWithSamagri: 3899,
    description: 'Potent Vedic chanting of Sri Rudram with continuous 11-ingredient abhishek over the sacred Shiva Lingam.',
    image: '/assets/products/marble-finish-ganesha-idol.jpg',
    deities: ['Lord Shiva', 'Goddess Parvati', 'Nandi Dev'],
    samagriList: [
      'Fresh Bilva Patra (Bel Patra - 108 leaves)',
      'Datura Fruit & Datura Flowers',
      'Aak / Madar Sacred Flowers',
      'Sacred Bhasma (Vibhuti)',
      'Pure White Chandan Paste',
      'Gangajal Holy Water (500ml)',
      'Raw Cow Milk, Curd, Honey & Desi Ghee',
      'Sugarcane Juice & Tender Coconut Water',
      'Rose Water (Gulab Jal)',
      'Janeu Sacred Thread & Red Kalawa',
      'Shiva Abhishek Stand & Copper Lota',
      'Camphor & Ghee Lamps'
    ]
  },
  {
    id: 'ganesh-chaturthi',
    name: 'Ganesh Sthapana & Chaturthi Puja',
    nameHi: 'गणेश चतुर्थी स्थापना एवं महापूजन',
    category: 'festival',
    categoryLabel: 'Festival Rituals',
    duration: '2 Hours',
    priceWithoutSamagri: 2100,
    priceWithSamagri: 3199,
    description: 'Prana pratishtha of Lord Ganapati with 21 blades of Durva grass, 21 modaks, and Shodashopachara pujan.',
    image: '/assets/products/ganesh-pooja-kit.jpg',
    deities: ['Lord Ganesha', 'Riddhi-Siddhi'],
    samagriList: [
      'Fresh Green Durva Grass (21 knots)',
      'Red Hibiscus Flowers (Gudhal Pushp)',
      'Sindoor & Red Sandalwood paste',
      'Pure Desi Cow Ghee (500g)',
      'Modak & Laddoo Offering Box',
      'Janeu & Red Vastra',
      'Gangajal & Panchamrit set',
      'Supari, Clove, Cardamom & Betel Leaves',
      'Ganapati Atharvashirsha Path Book',
      'Aarti Brass Thali & Bell'
    ]
  },
  {
    id: 'diwali-lakshmi-pujan',
    name: 'Diwali Maha Lakshmi & Kuber Pujan',
    nameHi: 'दीपावली महालक्ष्मी एवं कुबेर पूजन',
    category: 'festival',
    categoryLabel: 'Festival Rituals',
    duration: '2.5 Hours',
    priceWithoutSamagri: 2500,
    priceWithSamagri: 3999,
    description: 'Auspicious Deepavali night adoration of Sri Mahalakshmi, Ganesha, and Lord Kuber for annual wealth & luck.',
    image: '/assets/products/diwali-pooja-kit.jpg',
    deities: ['Maa Lakshmi', 'Lord Ganesha', 'Lord Kuber'],
    samagriList: [
      'Fresh Pink Lotus Flowers (Pair)',
      'Kamal Gatta (Lotus Seeds - 108 pcs)',
      'Shri Yantra & Kuber Yantra Plate',
      'Gomti Chakra (11 pcs) & Peeli Kaudi (11 pcs)',
      'Kheel & Batasha offering',
      'Pure Silver Lakshmi-Ganesh Coin (Demo symbolic)',
      'Attar (Rose Perfume) & Saffron (Kesar)',
      'Terracotta Earthen Diyas (Set of 12)',
      'Cow Ghee & Cotton Wicks (100 pcs)',
      'Bahi-Khata / Ledger sanctification items'
    ]
  },
  {
    id: 'durga-chandi-havan',
    name: 'Durga Saptashati & Chandi Havan',
    nameHi: 'दुर्गा सप्तशती पाठ एवं नवचंडी महाहवन',
    category: 'havan',
    categoryLabel: 'Havan & Yagya',
    duration: '4 – 5 Hours',
    priceWithoutSamagri: 4100,
    priceWithSamagri: 6499,
    description: 'Chanting of 700 verses of Devi Mahatmyam followed by sacred havan with 108 ahutis for divine protection.',
    image: '/assets/products/navratri-pooja-thali-set.jpg',
    deities: ['Maa Durga', 'Maa Kali', 'Maa Saraswati'],
    samagriList: [
      'Red Chunari & Shringar Kit (Bangles, Bindi, Alta, Sindoor)',
      'Chandi Havan Samagri (Guggal, Camphor, Samidha)',
      'Pure Cow Ghee (1 Litre)',
      'Red Hibiscus & Rose Garlands',
      'Barley, Sesame & Navadhanya Seeds',
      'Clove (Laung), Cardamom & Lotus Seeds',
      'Durga Saptashati Path Book',
      'Clay Kalash & Mango Twigs'
    ]
  },
  {
    id: 'kaal-sarp-dosh',
    name: 'Kaal Sarp & Rahu-Ketu Shanti',
    nameHi: 'कालसर्प दोष निवारण एवं राहु-केतु शांति',
    category: 'dosh-nivaran',
    categoryLabel: 'Dosh Nivaran',
    duration: '3 Hours',
    priceWithoutSamagri: 3100,
    priceWithSamagri: 4699,
    description: 'Vedic planetary remedy to appease serpent energies and alleviate obstacles in career, marriage, and health.',
    image: '/assets/products/copper-havan-kund-small.jpg',
    deities: ['Nag Devta', 'Lord Shiva', 'Rahu', 'Ketu'],
    samagriList: [
      'Nag-Nagin Pair (Clay or Copper sacred symbol)',
      'Black Sesame (Kala Til) & Black Urad Dal',
      'Mustard Oil & Deepaks',
      'Blue Aparajita & White Flowers',
      'Bilva Leaves & Shiva Jalabhishek ingredients',
      'Kaal Sarp Yantra Plate',
      'Navagraha Havan Samagri with Samidha'
    ]
  },
  {
    id: 'vivah-ceremony',
    name: 'Vedic Vivah (Wedding) Puja',
    nameHi: 'वैदिक विवाह संस्कार एवं सप्तपदी',
    category: 'sanskar',
    categoryLabel: 'Sanskar Rituals',
    duration: '6 – 8 Hours',
    priceWithoutSamagri: 11000,
    priceWithSamagri: 15999,
    description: 'Complete classical Vedic Hindu marriage rites including Kanyadaan, Panigrahana, Saptapadi, and Laja Havan.',
    image: '/assets/categories/garland.jpg',
    deities: ['Agni Dev', 'Lord Ganesha', 'Vishnu-Lakshmi'],
    samagriList: [
      'Traditional Havan Kund & Sacred Fire Samidha',
      'Puffed Rice (Laja/Kheel for Agni Pradakshina)',
      'Jaimala Sacred Wedding Garlands',
      'Mangalsutra, Sindoor & Bichiya sanctification',
      'Pure Cow Ghee (2 Litres) & Camphor',
      'Turmeric Roots (Haldi Gath) & Roli Thali',
      'Kush Grass Mats & Sacred Kalawa'
    ]
  },
  {
    id: 'namkaran-mundan',
    name: 'Namkaran & Mundan Sanskar',
    nameHi: 'नामकरण एवं मुंडन संस्कार',
    category: 'sanskar',
    categoryLabel: 'Sanskar Rituals',
    duration: '2 – 3 Hours',
    priceWithoutSamagri: 2500,
    priceWithSamagri: 3799,
    description: 'Sacred baby naming ceremony with astrological nakshatra calculation, followed by ceremonial first hair offering.',
    image: '/assets/products/brass-bell-ghanti.jpg',
    deities: ['Lord Ganesha', 'Goddess Saraswati', 'Kuldevta'],
    samagriList: [
      'Silver/Brass Plate for Rice Name Inscription',
      'Yellow Cloth for Baby & New Clothes blessing',
      'Turmeric Paste & Chandan',
      'Flower Garlands & Rose Petals',
      'Panchamrit & Honey offering',
      'Havan Samagri & Ghee'
    ]
  },
  {
    id: 'office-shop-opening',
    name: 'Shop & Office Opening Pujan',
    nameHi: 'दुकान एवं व्यापारिक प्रतिष्ठान उद्घाटन पूजा',
    category: 'griha-pravesh',
    categoryLabel: 'Commercial & Vastu',
    duration: '2 – 3 Hours',
    priceWithoutSamagri: 2700,
    priceWithSamagri: 4199,
    description: 'Invoking Ganesha and Lakshmi for business abundance, customer growth, and warding off evil eye (nazar).',
    image: '/assets/categories/accessories.jpg',
    deities: ['Lord Ganesha', 'Maa Lakshmi', 'Lord Kuber'],
    samagriList: [
      'New Cash Box & Account Book (Bahi Khata) blessing',
      'Shri Yantra & Kuber Yantra Plate',
      'Mango Leaf Toran for Entrance',
      'Nimbu-Mirchi & Breaking Coconut',
      'Gomti Chakra (11 pcs) & Peeli Kaudi',
      'Havan Samagri & Ghee'
    ]
  }
];

export function getCeremonyById(id: string): VedicCeremony | undefined {
  return vedicCeremonies.find(c => c.id === id);
}
