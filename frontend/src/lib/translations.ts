// ─── Translations ─────────────────────────────────────────────────────────────
// Centralized i18n dictionary for Pooja Bhandar
// Keys are English identifiers, values are { en, hi }

export type Lang = 'en' | 'hi';

export interface TranslationDict {
  [key: string]: { en: string; hi: string };
}

export const translations: TranslationDict = {
  // ── Navigation ──
  'nav.home': { en: 'Home', hi: 'होम' },
  'nav.products': { en: 'Products', hi: 'उत्पाद' },
  'nav.kits': { en: 'Pooja Kits', hi: 'पूजा किट' },
  'nav.pandits': { en: 'Book a Pandit', hi: 'पंडित बुक करें' },
  'nav.festivals': { en: 'Festivals', hi: 'त्योहार' },
  'nav.account': { en: 'Account', hi: 'खाता' },
  'nav.cart': { en: 'Cart', hi: 'कार्ट' },
  'nav.wishlist': { en: 'Wishlist', hi: 'विशलिस्ट' },
  'nav.search': { en: 'Search products...', hi: 'उत्पाद खोजें...' },
  'nav.admin': { en: 'Admin', hi: 'एडमिन' },

  // ── Announcement Bar ──
  'announcement.1': { en: '🎉 Diwali Special: Up to 30% off on selected items!', hi: '🎉 दिवाली विशेष: चुनिंदा वस्तुओं पर 30% तक की छूट!' },
  'announcement.2': { en: '🚚 Free delivery on orders above ₹499', hi: '🚚 ₹499 से अधिक के ऑर्डर पर मुफ्त डिलीवरी' },
  'announcement.3': { en: '☎️ Customer Support: 1800-XXX-XXXX', hi: '☎️ ग्राहक सेवा: 1800-XXX-XXXX' },

  // ── Homepage ──
  'hero.slide1.title': { en: 'Daily Pooja Essentials', hi: 'दैनिक पूजा सामग्री' },
  'hero.slide1.subtitle': { en: 'Authentic products for your morning and evening devotion', hi: 'प्रतिदिन पूजा के लिए प्रामाणिक सामग्री' },
  'hero.slide2.title': { en: 'Festival Collections', hi: 'त्योहार संग्रह' },
  'hero.slide2.subtitle': { en: 'Curated collections for Diwali, Navratri and more', hi: 'दिवाली, नवरात्रि और अधिक के लिए संग्रह' },
  'hero.slide3.title': { en: 'Complete Pooja Kits', hi: 'संपूर्ण पूजा किट' },
  'hero.slide3.subtitle': { en: 'Everything you need in one perfectly curated kit', hi: 'एक संपूर्ण किट में सब कुछ' },
  'hero.cta.shop': { en: 'Shop Now', hi: 'अभी खरीदें' },
  'hero.cta.explore': { en: 'Explore', hi: 'अन्वेषण करें' },

  // ── Categories ──
  'section.categories': { en: 'Shop by Category', hi: 'श्रेणी के अनुसार खरीदें' },
  'section.bestsellers': { en: 'Bestsellers', hi: 'बेस्टसेलर' },
  'section.trending': { en: 'Trending Now', hi: 'अभी चलन में' },
  'section.featured': { en: 'Featured Products', hi: 'विशेष उत्पाद' },
  'section.recentlyViewed': { en: 'Recently Viewed', hi: 'हाल ही में देखे गए' },
  'section.recommended': { en: 'Recommended for You', hi: 'आपके लिए अनुशंसित' },
  'section.frequentlyBought': { en: 'Frequently Bought Together', hi: 'अक्सर एक साथ खरीदे जाते हैं' },
  'section.festivals': { en: 'Festival Collections', hi: 'त्योहार संग्रह' },
  'section.reviews': { en: 'What Our Customers Say', hi: 'हमारे ग्राहक क्या कहते हैं' },
  'section.whyUs': { en: 'Why Choose Pooja Bhandar', hi: 'पूजा भंडार क्यों चुनें' },
  'section.bookPandit': { en: 'Book a Pandit', hi: 'पंडित बुक करें' },

  // ── Products ──
  'product.addToCart': { en: 'Add to Cart', hi: 'कार्ट में जोड़ें' },
  'product.addToWishlist': { en: 'Add to Wishlist', hi: 'विशलिस्ट में जोड़ें' },
  'product.removeFromWishlist': { en: 'Remove from Wishlist', hi: 'विशलिस्ट से हटाएं' },
  'product.buyNow': { en: 'Buy Now', hi: 'अभी खरीदें' },
  'product.inStock': { en: 'In Stock', hi: 'स्टॉक में है' },
  'product.outOfStock': { en: 'Out of Stock', hi: 'स्टॉक में नहीं' },
  'product.limited': { en: 'Only a few left!', hi: 'सीमित स्टॉक!' },
  'product.reviews': { en: 'Reviews', hi: 'समीक्षाएं' },
  'product.specifications': { en: 'Specifications', hi: 'विशिष्टताएं' },
  'product.description': { en: 'Description', hi: 'विवरण' },
  'product.similarProducts': { en: 'Similar Products', hi: 'समान उत्पाद' },
  'product.relatedKits': { en: 'Related Pooja Kits', hi: 'संबंधित पूजा किट' },
  'product.checkDelivery': { en: 'Check Delivery', hi: 'डिलीवरी जांचें' },
  'product.enterPin': { en: 'Enter PIN code', hi: 'पिन कोड डालें' },
  'product.checkPin': { en: 'Check', hi: 'जांचें' },
  'product.off': { en: 'off', hi: 'की छूट' },
  'product.mrp': { en: 'M.R.P.:', hi: 'एम.आर.पी.:' },

  // ── Filter / Sort ──
  'filter.title': { en: 'Filters', hi: 'फ़िल्टर' },
  'filter.category': { en: 'Category', hi: 'श्रेणी' },
  'filter.price': { en: 'Price Range', hi: 'मूल्य सीमा' },
  'filter.material': { en: 'Material', hi: 'सामग्री' },
  'filter.availability': { en: 'Availability', hi: 'उपलब्धता' },
  'filter.clear': { en: 'Clear All', hi: 'सब साफ़ करें' },
  'sort.label': { en: 'Sort by', hi: 'क्रमबद्ध करें' },
  'sort.popular': { en: 'Most Popular', hi: 'सबसे लोकप्रिय' },
  'sort.priceLow': { en: 'Price: Low to High', hi: 'कम से अधिक कीमत' },
  'sort.priceHigh': { en: 'Price: High to Low', hi: 'अधिक से कम कीमत' },
  'sort.newest': { en: 'Newest First', hi: 'नवीनतम पहले' },
  'sort.rating': { en: 'Highest Rated', hi: 'सर्वोच्च रेटिंग' },

  // ── Cart ──
  'cart.title': { en: 'Shopping Cart', hi: 'खरीदारी कार्ट' },
  'cart.empty': { en: 'Your cart is empty', hi: 'आपका कार्ट खाली है' },
  'cart.emptyDesc': { en: 'Start adding products to your cart', hi: 'अपने कार्ट में उत्पाद जोड़ना शुरू करें' },
  'cart.subtotal': { en: 'Subtotal', hi: 'उप-योग' },
  'cart.shipping': { en: 'Shipping', hi: 'शिपिंग' },
  'cart.shippingFree': { en: 'FREE', hi: 'मुफ्त' },
  'cart.total': { en: 'Total', hi: 'कुल' },
  'cart.checkout': { en: 'Proceed to Checkout', hi: 'चेकआउट करें' },
  'cart.continueShopping': { en: 'Continue Shopping', hi: 'खरीदारी जारी रखें' },
  'cart.remove': { en: 'Remove', hi: 'हटाएं' },
  'cart.quantity': { en: 'Quantity', hi: 'मात्रा' },
  'cart.shippingNote': { en: 'Free delivery on orders above ₹499', hi: '₹499 से अधिक पर मुफ्त डिलीवरी' },

  // ── Checkout ──
  'checkout.title': { en: 'Checkout', hi: 'चेकआउट' },
  'checkout.customerDetails': { en: 'Customer Details', hi: 'ग्राहक विवरण' },
  'checkout.deliveryAddress': { en: 'Delivery Address', hi: 'डिलीवरी पता' },
  'checkout.orderSummary': { en: 'Order Summary', hi: 'ऑर्डर सारांश' },
  'checkout.placeOrder': { en: 'Place Demo Order', hi: 'डेमो ऑर्डर दें' },
  'checkout.name': { en: 'Full Name', hi: 'पूरा नाम' },
  'checkout.phone': { en: 'Mobile Number', hi: 'मोबाइल नंबर' },
  'checkout.email': { en: 'Email (optional)', hi: 'ईमेल (वैकल्पिक)' },
  'checkout.address': { en: 'Address', hi: 'पता' },
  'checkout.city': { en: 'City', hi: 'शहर' },
  'checkout.state': { en: 'State', hi: 'राज्य' },
  'checkout.pincode': { en: 'PIN Code', hi: 'पिन कोड' },
  'checkout.demoNote': { en: '⚠️ This is a demo order. No real payment or purchase is made.', hi: '⚠️ यह एक डेमो ऑर्डर है। कोई वास्तविक भुगतान नहीं किया जाएगा।' },

  // ── Order Confirmation ──
  'order.confirmed': { en: 'Demo Order Placed!', hi: 'डेमो ऑर्डर दे दिया गया!' },
  'order.id': { en: 'Order ID', hi: 'ऑर्डर आईडी' },
  'order.demoNote': { en: 'This is a demonstration order. In the live platform, your order will be tracked and processed.', hi: 'यह एक प्रदर्शन ऑर्डर है। लाइव प्लेटफॉर्म पर आपका ऑर्डर ट्रैक और प्रोसेस किया जाएगा।' },
  'order.viewOrder': { en: 'View Order Details', hi: 'ऑर्डर विवरण देखें' },
  'order.continueShopping': { en: 'Continue Shopping', hi: 'खरीदारी जारी रखें' },

  // ── Kit Builder ──
  'kit.builder': { en: 'Custom Pooja Kit Builder', hi: 'कस्टम पूजा किट बिल्डर' },
  'kit.selectOccasion': { en: 'Select Occasion', hi: 'अवसर चुनें' },
  'kit.mandatory': { en: 'Mandatory Items', hi: 'अनिवार्य सामग्री' },
  'kit.optional': { en: 'Optional Add-ons', hi: 'वैकल्पिक आइटम' },
  'kit.total': { en: 'Kit Total', hi: 'किट कुल' },
  'kit.addToCart': { en: 'Add Complete Kit to Cart', hi: 'पूरी किट कार्ट में जोड़ें' },
  'kit.saveKit': { en: 'Save Kit', hi: 'किट सेव करें' },
  'kit.livePrice': { en: 'Live Price:', hi: 'लाइव कीमत:' },

  // ── Pandit Booking ──
  'pandit.book': { en: 'Book Now', hi: 'अभी बुक करें' },
  'pandit.experience': { en: 'Years Experience', hi: 'साल का अनुभव' },
  'pandit.languages': { en: 'Languages', hi: 'भाषाएं' },
  'pandit.specializations': { en: 'Specializations', hi: 'विशेषज्ञता' },
  'pandit.available': { en: 'Available', hi: 'उपलब्ध' },
  'pandit.unavailable': { en: 'Unavailable', hi: 'अनुपलब्ध' },
  'pandit.selectService': { en: 'Select Pooja Service', hi: 'पूजा सेवा चुनें' },
  'pandit.selectDate': { en: 'Select Date', hi: 'तारीख चुनें' },
  'pandit.selectTime': { en: 'Select Time Slot', hi: 'समय चुनें' },
  'pandit.bookingConfirmed': { en: 'Demo Booking Confirmed!', hi: 'डेमो बुकिंग हो गई!' },
  'pandit.demoNote': { en: 'This is a demo booking. No actual Pandit has been contacted.', hi: 'यह एक डेमो बुकिंग है। वास्तविक पंडित से संपर्क नहीं किया गया।' },

  // ── Account ──
  'account.login': { en: 'Login', hi: 'लॉगिन' },
  'account.signup': { en: 'Sign Up', hi: 'साइन अप' },
  'account.logout': { en: 'Logout', hi: 'लॉगआउट' },
  'account.profile': { en: 'My Profile', hi: 'मेरी प्रोफ़ाइल' },
  'account.orders': { en: 'My Orders', hi: 'मेरे ऑर्डर' },
  'account.wishlist': { en: 'My Wishlist', hi: 'मेरी विशलिस्ट' },
  'account.addresses': { en: 'Saved Addresses', hi: 'सहेजे गए पते' },
  'account.bookings': { en: 'Booking History', hi: 'बुकिंग इतिहास' },
  'account.demoNote': { en: 'Demo account — no real authentication in Phase 0', hi: 'डेमो खाता — फेज 0 में वास्तविक प्रमाणीकरण नहीं' },

  // ── Common ──
  'common.viewAll': { en: 'View All', hi: 'सब देखें' },
  'common.loading': { en: 'Loading...', hi: 'लोड हो रहा है...' },
  'common.error': { en: 'Something went wrong', hi: 'कुछ गड़बड़ हो गई' },
  'common.retry': { en: 'Try Again', hi: 'पुनः प्रयास करें' },
  'common.noProducts': { en: 'No products found', hi: 'कोई उत्पाद नहीं मिला' },
  'common.verified': { en: 'Verified Purchase', hi: 'सत्यापित खरीद' },
  'common.rating': { en: 'Rating', hi: 'रेटिंग' },
  'common.shopNow': { en: 'Shop Now', hi: 'अभी खरीदें' },
  'common.explore': { en: 'Explore', hi: 'अन्वेषण करें' },
  'common.back': { en: 'Back', hi: 'वापस' },
  'common.close': { en: 'Close', hi: 'बंद करें' },
  'common.save': { en: 'Save', hi: 'सेव करें' },
  'common.cancel': { en: 'Cancel', hi: 'रद्द करें' },
  'common.confirm': { en: 'Confirm', hi: 'पुष्टि करें' },
  'common.or': { en: 'or', hi: 'या' },
  'common.and': { en: 'and', hi: 'और' },

  // ── Why Us ──
  'whyUs.1.title': { en: '100% Authentic Products', hi: '100% प्रामाणिक उत्पाद' },
  'whyUs.1.desc': { en: 'All products are sourced directly from certified artisans and trusted suppliers', hi: 'सभी उत्पाद प्रमाणित कारीगरों से सीधे मंगाए जाते हैं' },
  'whyUs.2.title': { en: 'Free Delivery Above ₹499', hi: '₹499 से अधिक पर मुफ्त डिलीवरी' },
  'whyUs.2.desc': { en: 'Pan-India delivery with careful packaging to protect religious items', hi: 'पूरे भारत में सावधानीपूर्वक पैकेजिंग के साथ डिलीवरी' },
  'whyUs.3.title': { en: 'Verified Pandits', hi: 'सत्यापित पंडित' },
  'whyUs.3.desc': { en: 'All Pandits are background-verified and experienced in Vedic traditions', hi: 'सभी पंडित बैकग्राउंड-वेरिफाइड और वैदिक परंपराओं में अनुभवी' },
  'whyUs.4.title': { en: 'Easy Returns', hi: 'आसान वापसी' },
  'whyUs.4.desc': { en: '7-day hassle-free returns for unopened products', hi: 'खुले न हों उत्पादों के लिए 7 दिन की परेशानी-मुक्त वापसी' },
};

export function t(key: string, lang: Lang): string {
  const entry = translations[key];
  if (!entry) return key;
  return entry[lang] ?? entry['en'] ?? key;
}
