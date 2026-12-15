'use client';

import { useEffect, useRef } from 'react';
import { useLangStore } from '@/store/langStore';

const EXACT_TRANSLATIONS: Record<string, string> = {
  // Header & Nav
  'Deliver to': 'डिलीवरी स्थान',
  'Select location': 'स्थान चुनें',
  'Search flowers, pooja essentials, kits…': 'फूल, पूजा सामग्री, किट खोजें…',
  'Fresh Daily': 'प्रतिदिन ताज़ा',
  'Sign in': 'साइन इन',
  'Your Account': 'आपका खाता',
  'My Profile': 'मेरी प्रोफ़ाइल',
  'Orders': 'मेरे ऑर्डर',
  'Daily Subscriptions': 'दैनिक सदस्यता',
  'Saved Addresses': 'सहेजे गए पते',
  'Wishlist': 'पसंदीदा सूची',
  'Notifications': 'सूचनाएं',
  'Logout': 'लॉग आउट',
  'Verified': 'सत्यापित',
  'Namaste Devotee 🙏': 'नमस्ते भक्तजन 🙏',
  'Sign in to access your sacred orders, addresses & flower subscriptions.': 'अपने ऑर्डर, पते और पुष्प सदस्यता देखने के लिए साइन इन करें।',
  'Sign In with Mobile': 'मोबाइल से साइन इन करें',
  'Suggested Sacred Items': 'सुझाई गई पूजा वस्तुएं',

  // Home Sections
  'Trusted Heritage Brands • Continuous Scroll': 'विश्वसनीय विरासत ब्रांड • निरंतर स्क्रॉल',
  'Sacred Traditions You Recognize': 'पवित्र परंपराएं जिन्हें आप पहचानते हैं',
  'Explore All Brands': 'सभी ब्रांड देखें',
  "Nature's Most Beautiful Offering": 'प्रकृति की सबसे सुंदर भेंट',
  'Fresh flowers.': 'ताज़े फूल।',
  'A feeling of devotion.': 'भक्ति की एक अनुभूति।',
  'Fragrant jasmine, vibrant marigolds, delicate lotus. Discover flowers and garlands for your deity, your tradition, and your sacred occasion.': 'सुगंधित चमेली, जीवंत गेंदा, कोमल कमल। अपने आराध्य, परंपरा और पवित्र अवसर के लिए ताज़े फूल और मालाएं चुनें।',
  'Explore Flowers': 'फूल देखें',
  'Explore Flowers →': 'फूल देखें →',
  'Find your flowers 🌹': 'अपने फूल चुनें 🌹',
  'Essentials for Sacred Devotion': 'पवित्र भक्ति के लिए आवश्यक वस्तुएं',
  'Shop by Sacred Category': 'पवित्र श्रेणी के अनुसार खरीदें',
  'Everything you need for every sacred moment.': 'हर पवित्र अवसर के लिए सब कुछ जो आपको चाहिए।',
  'Shop Now': 'अभी खरीदें',
  'Explore Collection': 'संग्रह देखें',
  'View All': 'सभी देखें',
  'View All →': 'सभी देखें →',
  'View Details →': 'विवरण देखें →',
  'View Details': 'विवरण देखें',
  'Add to Cart': 'कार्ट में जोड़ें',
  'Added to Cart': 'कार्ट में जोड़ा गया',
  'Book Now': 'अभी बुक करें',
  'Select Date & Book': 'तिथि चुनें व बुक करें',

  // Flowers Page & Filters
  'Home': 'होम',
  'Sacred Flowers & Floral Offerings': 'पवित्र पुष्प एवं फूल सेवा',
  'FRESH SACRED BLOOMS FOR EVERY WORSHIP': 'प्रत्येक पूजा के लिए ताज़े पवित्र पुष्प',
  'Sacred Fresh Flowers for Daily Pooja': 'दैनिक पूजा के लिए पवित्र ताज़े फूल',
  'Consecrated marigold strings, fragrant mogra, pure lotus, and Bilva patra across sacred floral categories.': 'पवित्र पुष्प श्रेणियों में ताज़े गेंदे के हार, सुगंधित मोगरा, शुद्ध कमल और बेलपत्र।',
  'Day Specific': 'वार अनुसार',
  'Deity Specific': 'आराध्य देव अनुसार',
  'Pooja Specific': 'पूजा प्रकार अनुसार',
  'All Days': 'सभी दिन',
  'Monday (Somvar)': 'सोमवार',
  'Tuesday (Mangalvar)': 'मंगलवार',
  'Wednesday (Budhvar)': 'बुधवार',
  'Thursday (Guruvar)': 'गुरुवार',
  'Friday (Shukravar)': 'शुक्रवार',
  'Saturday (Shanivar)': 'शनिवार',
  'Sunday (Ravivar)': 'रविवार',
  'All Deities': 'सभी देवी-देवता',
  'All Poojas': 'सभी पूजाएं',
  'Temple': 'मंदिर पूजा',
  'Regular': 'दैनिक पूजा',
  'Hawan': 'हवन',
  'Flower Categories': 'पुष्प श्रेणियां',
  'All Sacred Offerings': 'सभी पवित्र पुष्प',
  'Search marigold, mogra, lotus, bilva patra, deity...': 'गेंदा, मोगरा, कमल, बेलपत्र, देवता खोजें...',
  'Price:': 'मूल्य:',
  'All Prices': 'सभी मूल्य',
  'Under ₹100': '₹100 से कम',
  '₹100 – ₹300': '₹100 – ₹300',
  'Above ₹300': '₹300 से अधिक',
  'Featured / Best': 'प्रमुख / सर्वश्रेष्ठ',
  'Price: Low to High': 'मूल्य: कम से अधिक',
  'Price: High to Low': 'मूल्य: अधिक से कम',
  'Highest Rated': 'सर्वोच्च रेटिंग',
  'Clear All Filters': 'सभी फ़िल्टर हटाएं',
  'Reset All': 'रीसेट करें',
  'Reset All Filters': 'सभी फ़िल्टर रीसेट करें',
  'No floral offerings found': 'कोई पुष्प उपलब्ध नहीं मिला',
  'Subscribe Daily': 'दैनिक सदस्यता लें',

  // Products / All Brands / Samagri Page
  'All Brands': 'सभी ब्रांड',
  'Samagri': 'पूजा सामग्री',
  'SACRED POOJA ESSENTIALS': 'पवित्र पूजा सामग्री',
  'A PLACE FOR EVERY TRADITION': 'हर परंपरा का एक पवित्र स्थान',
  'All Sacred Brands': 'सभी पवित्र ब्रांड',
  'All Sacred Items': 'सभी पूजा वस्तुएं',
  'Brands': 'ब्रांड्स',
  'Categories': 'श्रेणियां',
  'Filter by Sacred Brand': 'पवित्र ब्रांड के अनुसार चुनें',
  'Clear Brand': 'ब्रांड हटाएं',
  'Price Range': 'मूल्य सीमा',
  'Sacred Material': 'पवित्र सामग्री',
  'In Stock items only': 'केवल स्टॉक में उपलब्ध',
  'Most Popular': 'सबसे लोकप्रिय',
  'Newest Arrivals': 'नवीनतम आगमन',
  'Sort:': 'क्रम:',
  'Search thali, kalash, ghee, camphor, dhoop...': 'थाली, कलश, घी, कपूर, धूप खोजें...',
  'No products found': 'कोई उत्पाद नहीं मिला',
  'In Stock': 'स्टॉक में',
  'Out of Stock': 'स्टॉक समाप्त',
  'Limited Stock': 'सीमित स्टॉक',

  // Kits Page
  'Pooja Kits': 'पूजा किट',
  'HANDCRAFTED SACRED BUNDLES': 'हस्तनिर्मित पवित्र पूजा किट',
  'Select an auspicious occasion, customize each mandatory and optional component, watch live prices update, and order in 1 click.': 'शुभ अवसर चुनें, आवश्यक व वैकल्पिक सामग्री अनुकूलित करें, लाइव मूल्य देखें और 1 क्लिक में ऑर्डर करें।',
  'Step 1: Choose Occasion & Base Kit': 'चरण 1: अवसर और मुख्य किट चुनें',
  'Uncheck any item you already have at home': 'घर पर पहले से मौजूद किसी भी वस्तु को अनचेक करें',
  'Toggle to personalize': 'पसंद अनुसार चुनें',
  'Kit Summary': 'किट सारांश',
  'Components Subtotal': 'सामग्री उप-योग',
  'Bundle Packaging & Puja Blessing': 'बंडल पैकेजिंग व पूजा आशीर्वाद',
  'FREE': 'निःशुल्क',
  'Delivery Charge': 'डिलीवरी शुल्क',
  'Customize & Checkout Now': 'कस्टमाइज़ करें व चेकआउट करें',
  'Add Any Product as Optional': 'कोई भी उत्पाद वैकल्पिक रूप से जोड़ें',

  // Pandits & Booking Page
  'Book a Pandit': 'पंडित बुक करें',
  'STEP 1: CHOOSE YOUR SACRED POOJA • शास्त्रीय विधि विधान': 'चरण 1: अपनी पवित्र पूजा चुनें • शास्त्रीय विधि विधान',
  'Select the pooja or ceremony you wish to perform, then choose an auspicious Muhurat date, time, and a verified Vedic Pandit of your preferred language.': 'जो पूजा या अनुष्ठान आप कराना चाहते हैं उसे चुनें, फिर शुभ मुहूर्त तिथि, समय और अपनी पसंदीदा भाषा के सत्यापित वैदिक पंडित चुनें।',
  '100% Background Verified Acharyas': '100% सत्यापित वैदिक आचार्य',
  'Select Pooja Ceremony': 'पूजा अनुष्ठान चुनें',
  'Pick Auspicious Date, Time & Language': 'शुभ तिथि, समय और भाषा चुनें',
  'Choose Matching Pandit & Book': 'उपयुक्त पंडित चुनें और बुक करें',
  'All Ceremonies': 'सभी अनुष्ठान',
  'Festival & Vrat': 'त्योहार व व्रत',
  'Griha Pravesh & Vastu': 'गृह प्रवेश व वास्तु',
  'Havan & Homam': 'हवन व होम',
  'Sanskar': 'संस्कार',
  'Dosh Nivaran': 'दोष निवारण',
  'Daily & Special': 'दैनिक व विशेष',
  'Search Satyanarayan, Griha Pravesh, Rudrabhishek...': 'सत्यनारायण, गृह प्रवेश, रुद्राभिषेक खोजें...',
  'Dakshina starts at': 'दक्षिणा प्रारंभ',
  'Watch Chanting Video': 'मंत्रोच्चार वीडियो देखें',

  // About Page
  'About Us': 'हमारे बारे में',
  'OUR SACRED ORIGIN': 'हमारी पवित्र शुरुआत',
  '10,000+': '10,000+',
  'Sacred Rituals Enriched': 'पवित्र अनुष्ठान संपन्न',
  '100%': '100%',
  'Vedic Purity Guarantee': 'वैदिक शुद्धता की गारंटी',
  'THE FOUR PILLARS OF POOJA BHANDAR': 'पूजा भंडार के चार स्तंभ',
  'What We Stand For': 'हमारे मूल सिद्धांत',
  'Purity & Authenticity': 'शुद्धता और प्रामाणिकता',
  'Dawn Harvest Freshness': 'प्रातःकालीन ताज़गी',
  'Verified Vedic Pandits': 'सत्यापित वैदिक पंडित',
  'Artisan Dignity': 'कारीगरों का सम्मान',
  'Begin Your Sacred Journey With Us': 'हमारे साथ अपनी पवित्र यात्रा शुरू करें',
  'Explore Fresh Flowers': 'ताज़े फूल देखें',
  'Browse All Products': 'सभी उत्पाद देखें',

  // Footer
  'Har Pooja Ka Aadhar, Pooja Bhandar': 'हर पूजा का आधार, पूजा भंडार',
  'Quick Links': 'त्वरित लिंक',
  'Customer Care': 'ग्राहक सेवा',
  'Privacy Policy': 'गोपनीयता नीति',
  'Terms & Conditions': 'नियम एवं शर्तें',
  'Sacred Offerings': 'पवित्र सेवाएं',
  'All Rights Reserved': 'सर्वाधिकार सुरक्षित',
};

const WORD_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\bLoose Pooja Flowers\b/gi, 'खुले पूजा फूल'],
  [/\bLoose Flower\b/gi, 'खुले फूल'],
  [/\bGarlands & Malas\b/gi, 'हार व माला'],
  [/\bSacred Leaves \(Patra\)\b/gi, 'पवित्र पत्र (पत्ते)'],
  [/\bFresh Flower Petals\b/gi, 'ताज़ी फूलों की पंखुड़ियां'],
  [/\bDaily Temple Combos\b/gi, 'दैनिक मंदिर कॉम्बो'],
  [/\bYellow Marigold\b/gi, 'पीला गेंदा'],
  [/\bOrange Marigold\b/gi, 'नारंगी गेंदा'],
  [/\bRed Marigold\b/gi, 'लाल गेंदा'],
  [/\bMarigold\b/gi, 'गेंदा'],
  [/\bJasmine\b/gi, 'चमेली'],
  [/\bMogra\b/gi, 'मोगरा'],
  [/\bLotus\b/gi, 'कमल'],
  [/\bRose\b/gi, 'गुलाब'],
  [/\bHibiscus\b/gi, 'गुड़हल'],
  [/\bBilva Patra\b/gi, 'बेलपत्र'],
  [/\bTulsi\b/gi, 'तुलसी'],
  [/\bPooja Samagri\b/gi, 'पूजा सामग्री'],
  [/\bBrass & Copper Items\b/gi, 'पीतल व तांबे की वस्तुएं'],
  [/\bDiyas & Lighting\b/gi, 'दीये और प्रकाश'],
  [/\bIncense & Fragrances\b/gi, 'धूप व सुगंध'],
  [/\bIdols & Murtis\b/gi, 'मूर्तियां व प्रतिमाएं'],
  [/\bPooja Accessories\b/gi, 'पूजा सहायक सामग्री'],
  [/\bPooja Kits\b/gi, 'पूजा किट'],
  [/\bBooks & Spiritual\b/gi, 'धार्मिक पुस्तकें'],
  [/\bShiva\b/gi, 'शिव'],
  [/\bGanesha\b/gi, 'गणेश'],
  [/\bVishnu\b/gi, 'विष्णु'],
  [/\bLakshmi\b/gi, 'लक्ष्मी'],
  [/\bHanuman\b/gi, 'हनुमान'],
  [/\bDurga\b/gi, 'दुर्गा'],
  [/\bKrishna\b/gi, 'कृष्ण'],
  [/\bSurya\b/gi, 'सूर्य'],
  [/\bHours\b/gi, 'घंटे'],
  [/\bHour\b/gi, 'घंटा'],
  [/\bItems\b/gi, 'वस्तुएं'],
  [/\bItem\b/gi, 'वस्तु'],
];

function translateTextToHindi(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return raw;
  // Already contains Devanagari or is purely numeric/currency/symbols
  if (/[\u0900-\u097F]/.test(trimmed)) return raw;
  if (/^[₹\d\s.,:%+\-–—/()•★☆✓]+$/.test(trimmed)) return raw;

  // Exact match
  const exact = EXACT_TRANSLATIONS[trimmed];
  if (exact) {
    return raw.replace(trimmed, exact);
  }

  // Dynamic patterns
  let m = trimmed.match(/^Showing\s+(\d+)\s+fresh flower\s+items?$/i);
  if (m) return raw.replace(trimmed, `${m[1]} ताज़े पुष्प उत्पाद दिखाए जा रहे हैं`);

  m = trimmed.match(/^Showing\s+(\d+)\s+authentic spiritual\s+items?$/i);
  if (m) return raw.replace(trimmed, `${m[1]} प्रामाणिक आध्यात्मिक उत्पाद दिखाए जा रहे हैं`);

  m = trimmed.match(/^Showing\s+(\d+)\s+Vedic Ceremonies$/i);
  if (m) return raw.replace(trimmed, `${m[1]} वैदिक अनुष्ठान दिखाए जा रहे हैं`);

  m = trimmed.match(/^Showing\s+(\d+)\s+of\s+(\d+)\s+Verified Acharyas$/i);
  if (m) return raw.replace(trimmed, `${m[2]} में से ${m[1]} सत्यापित आचार्य`);

  m = trimmed.match(/^Save\s+(₹[\d,]+)$/i);
  if (m) return raw.replace(trimmed, `${m[1]} बचाएं`);

  m = trimmed.match(/^(\d+)%\s*OFF$/i);
  if (m) return raw.replace(trimmed, `${m[1]}% छूट`);

  // Word/phrase replacements for product/flower names & labels
  let out = trimmed;
  let changed = false;
  for (const [re, rep] of WORD_REPLACEMENTS) {
    if (re.test(out)) {
      out = out.replace(re, rep);
      changed = true;
    }
  }
  return changed ? raw.replace(trimmed, out) : raw;
}

export function HindiTranslator() {
  const { lang } = useLangStore();
  const originalTextMap = useRef<WeakMap<Text, string>>(new WeakMap());
  const originalAttrMap = useRef<WeakMap<Element, Record<string, string>>>(new WeakMap());
  const lastAppliedText = useRef<WeakMap<Text, string>>(new WeakMap());
  const isApplying = useRef(false);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const applyToTextNode = (node: Text, toHindi: boolean) => {
      const parentTag = node.parentElement?.tagName;
      if (parentTag === 'SCRIPT' || parentTag === 'STYLE' || parentTag === 'NOSCRIPT' || parentTag === 'CODE') {
        return;
      }

      const current = node.nodeValue || '';
      if (toHindi) {
        if (!originalTextMap.current.has(node)) {
          originalTextMap.current.set(node, current);
        } else if (lastAppliedText.current.get(node) !== current) {
          // React updated this text node to new English text
          originalTextMap.current.set(node, current);
        }
        const orig = originalTextMap.current.get(node) ?? current;
        const hi = translateTextToHindi(orig);
        if (hi !== current) {
          lastAppliedText.current.set(node, hi);
          node.nodeValue = hi;
        }
      } else {
        const orig = originalTextMap.current.get(node);
        if (orig !== undefined && orig !== current) {
          node.nodeValue = orig;
        }
      }
    };

    const applyToAttributes = (el: Element, toHindi: boolean) => {
      const attrs = ['placeholder', 'aria-label', 'title'];
      for (const attr of attrs) {
        const val = el.getAttribute(attr);
        if (!val) continue;
        let saved = originalAttrMap.current.get(el);
        if (toHindi) {
          if (!saved) {
            saved = {};
            originalAttrMap.current.set(el, saved);
          }
          if (saved[attr] === undefined) saved[attr] = val;
          const hi = translateTextToHindi(saved[attr]);
          if (hi !== val) el.setAttribute(attr, hi);
        } else if (saved && saved[attr] !== undefined && saved[attr] !== val) {
          el.setAttribute(attr, saved[attr]);
        }
      }
    };

    const walk = (root: Node, toHindi: boolean) => {
      isApplying.current = true;
      try {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
        let n: Node | null = walker.currentNode;
        while (n) {
          if (n.nodeType === Node.TEXT_NODE) {
            applyToTextNode(n as Text, toHindi);
          } else if (n.nodeType === Node.ELEMENT_NODE) {
            applyToAttributes(n as Element, toHindi);
          }
          n = walker.nextNode();
        }
      } finally {
        isApplying.current = false;
      }
    };

    const toHindi = lang === 'hi';
    document.documentElement.lang = toHindi ? 'hi' : 'en';
    walk(document.body, toHindi);

    if (!toHindi) return;

    const observer = new MutationObserver((mutations) => {
      if (isApplying.current) return;
      isApplying.current = true;
      try {
        for (const m of mutations) {
          if (m.type === 'characterData' && m.target.nodeType === Node.TEXT_NODE) {
            applyToTextNode(m.target as Text, true);
          } else if (m.type === 'childList') {
            m.addedNodes.forEach((added) => walk(added, true));
          }
        }
      } finally {
        isApplying.current = false;
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => observer.disconnect();
  }, [lang]);

  return null;
}
