# 🕉 Pooja Bhandar — Premium Religious Commerce & Pandit Services

> **Phase 0 — Interactive Demo MVP**  
> Built for stakeholder evaluation and presentation.

Pooja Bhandar is a premium Indian spiritual e-commerce and Vedic services platform designed to deliver an authentic, respectful, and aesthetically refined shopping experience for Hindu religious rituals.

---

## 🌟 Key Features (Phase 0 Demo)

1. **Aesthetic Brand Identity**: Traditional cream and ivory backgrounds, saffron CTAs, antique gold highlights, deep maroon accents, and Devanagari typography support.
2. **Dynamic Product Catalog**: 24 authentic products across 8 sacred categories (Pooja Samagri, Brass & Copper, Diyas, Incense, Murtis, Accessories, Kits, Books).
3. **Interactive Custom Pooja Kit Builder**:
   - Choose from 3 occasion bases (Daily Pooja, Diwali, Satyanarayan Vrat).
   - Adjust mandatory and optional ritual components with quantity validation.
   - Real-time live price calculation.
   - 1-click addition of complete custom kits into shopping cart.
   - Save custom kits to browser localStorage.
4. **Product Discovery & Recommendation Engine**:
   - Multi-criteria filtering (Categories, Material, Price brackets, In-stock).
   - Instant search suggestions and sorting.
   - Dynamic product-specific recommendations.
   - "Frequently Bought Together" bundle with 1-click bundle purchase.
   - Recently viewed product tracking.
5. **Simulated Cart & Checkout**:
   - Add individual products and complex custom kits.
   - Automatic pan-India shipping calculation (Free above ₹499).
   - Demo coupon support (`POOJA10`).
   - Customer details & Indian state address collection.
   - Instant demo order ID generation (`PB-2026-XXXXX`).
   - Order history persistence in localStorage.
6. **Verified Pandit Booking Directory**:
   - 6 detailed Pandit profiles with Vedic lineage, experience, and ratings.
   - Interactive booking workflow: service selection, date picker, time slots, venue address, and immediate booking confirmation.
7. **Bilingual Support (English / हिंदी)**:
   - Centralized i18n translation dictionary covering navigation, headers, labels, and notices.
   - Preserved across sessions via persistent store.
8. **Progressive Web App (PWA)**:
   - Web App Manifest (`manifest.webmanifest`), branded Om SVG icons (192px and 512px).
   - Standalone app display mode.
   - Service worker with static caching & dedicated offline fallback page (`/offline`).
9. **Admin Demonstration Dashboard**:
   - Catalog metrics, sample revenue, inventory indicators, low stock warnings.
   - Interactive stock status toggles (In Stock / Limited / Out of Stock).
   - Demo product addition modal.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + Custom Brand Design Tokens
- **Icons**: Lucide React
- **State Management & Persistence**: Zustand (with localStorage persistence)
- **Carousels**: Embla Carousel React + Autoplay
- **PWA**: Service Worker (`/sw.js`) + Web App Manifest
- **Backend Architecture (Prepared for Phase 1)**: Express.js + Mongoose + Docker Compose

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (tested on Node v22.17.1)
- npm 10+

### Installation & Setup

1. **Clone & navigate to frontend**:
   ```bash
   cd frontend
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Run Production Build**:
   ```bash
   npm run build
   npx next start -p 3000
   ```

4. **Run TypeScript Check**:
   ```bash
   npx tsc --noEmit
   ```

---

## 📁 Repository Structure

```
pooja-bhandar/
├── frontend/
│   ├── public/
│   │   ├── icons/            # PWA icons (192x192, 512x512 SVG)
│   │   ├── manifest.webmanifest
│   │   └── sw.js             # Service worker caching & offline fallback
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx    # Root layout with Header, Announcement, Footer, MobileNav
│   │   │   ├── page.tsx      # Premium Homepage
│   │   │   ├── products/
│   │   │   │   ├── page.tsx          # Catalog listing & discovery
│   │   │   │   └── [slug]/page.tsx   # Detailed product view with recommendations
│   │   │   ├── kits/page.tsx         # Custom Pooja Kit Builder
│   │   │   ├── cart/page.tsx         # Shopping cart
│   │   │   ├── checkout/page.tsx     # Simulated checkout flow
│   │   │   ├── order-confirmation/page.tsx # Order confirmation
│   │   │   ├── pandits/page.tsx      # Pandit directory & booking modal
│   │   │   ├── account/
│   │   │   │   ├── page.tsx          # Devotee account dashboard
│   │   │   │   ├── orders/page.tsx   # Order history
│   │   │   │   └── wishlist/page.tsx # Saved wishlist
│   │   │   ├── admin/page.tsx        # Admin control centre
│   │   │   └── offline/page.tsx      # PWA offline fallback
│   │   ├── components/
│   │   │   ├── layout/       # Header, AnnouncementBar, Footer, MobileNav
│   │   │   ├── home/         # HeroSlider, CategoryGrid, ProductSection, FestivalCollections, etc.
│   │   │   └── products/     # ProductCard
│   │   ├── lib/
│   │   │   ├── mockData.ts   # 24 products, 8 categories, 3 kits, 6 pandits, 10 reviews
│   │   │   ├── translations.ts # Centralized English/Hindi translation dictionary
│   │   │   └── utils.ts      # Formatting helpers
│   │   └── store/            # Zustand stores (cart, wishlist, recentlyViewed, lang)
├── backend/                  # Express + TypeScript API skeleton ready for Phase 1
├── shared/                   # Shared TypeScript models and interfaces
├── docker-compose.yml        # Multi-container dev configuration
└── README.md
```

---

## 📜 Documentation Links

- [Phase 0 Completion Report](./PHASE_0_COMPLETION_REPORT.md)
- [Stakeholder Demo Walkthrough Guide](./DEMO_GUIDE.md)
- [Pending Features & Phase 1+ Roadmap](./PENDING_FEATURES.md)
