import HeroSlider from '@/components/home/HeroSlider';
import CategoryGrid from '@/components/home/CategoryGrid';
import { ProductSection } from '@/components/home/ProductSection';
import { FestivalCollections } from '@/components/home/FestivalCollections';
import { KitPromo } from '@/components/home/KitPromo';
import { PanditPromo } from '@/components/home/PanditPromo';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { WhyUs } from '@/components/home/WhyUs';
import { getBestsellers, getTrendingProducts, getFeaturedProducts } from '@/lib/mockData';

export default function HomePage() {
  const bestsellers = getBestsellers();
  const trending = getTrendingProducts();
  const featured = getFeaturedProducts();

  return (
    <div className="flex flex-col">
      {/* 1. Hero Carousel */}
      <HeroSlider />

      {/* 2. Shop By Category Grid */}
      <div className="pb-container">
        <CategoryGrid />
      </div>

      {/* 3. Bestsellers Section */}
      <ProductSection
        title="Bestsellers"
        titleHi="बेस्टसेलर उत्पाद"
        subtitle="Most loved and frequently ordered pooja staples by devotees"
        badge="🔥 Top Rated"
        products={bestsellers}
        viewAllLink="/products?filter=bestseller"
      />

      {/* 4. Festival Collections */}
      <FestivalCollections />

      {/* 5. Trending Section */}
      <ProductSection
        title="Trending Now"
        titleHi="अभी चलन में"
        subtitle="Seasonal pooja items and auspicious copper essentials"
        badge="⚡ Fast Moving"
        products={trending}
        viewAllLink="/products?filter=trending"
      />

      {/* 6. Signature Feature: Custom Kit Builder Promo */}
      <KitPromo />

      {/* 7. Featured Products Section */}
      <ProductSection
        title="Featured Divine Items"
        titleHi="विशेष दिव्य सामग्री"
        subtitle="Artisan-crafted brass thalis, pure A2 ghee, and sacred idols"
        badge="✨ Handpicked"
        products={featured}
        viewAllLink="/products?filter=featured"
      />

      {/* 8. Verified Pandit Booking Section */}
      <PanditPromo />

      {/* 9. Devotee Reviews Section */}
      <ReviewsSection />

      {/* 10. Why Choose Us Trust Section */}
      <WhyUs />
    </div>
  );
}
