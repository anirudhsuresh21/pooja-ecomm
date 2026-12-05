import { HeroCarousel } from '@/components/home/HeroCarousel';
import { EssentialsGrid } from '@/components/home/EssentialsGrid';
import { BrandLogoCarousel } from '@/components/home/BrandLogoCarousel';
import { BrandAdCarousel } from '@/components/home/BrandAdCarousel';
import { CategorySection } from '@/components/home/CategorySection';
import { BrandShowcase } from '@/components/home/BrandShowcase';
import { FlowerBand } from '@/components/home/FlowerBand';
import { FlowerSubscriptionPromo } from '@/components/home/FlowerSubscriptionPromo';
import { CuratedKitsGrid } from '@/components/home/CuratedKitsGrid';
import { FestivalCollections } from '@/components/home/FestivalCollections';
import { PanditPromo } from '@/components/home/PanditPromo';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { TrustBar } from '@/components/home/TrustBar';
import { EditorialBanner } from '@/components/home/EditorialBanner';
import { BrandNote } from '@/components/home/BrandNote';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-[#FAF7F0] overflow-hidden">
      {/* 1. Main Hero Image Carousel */}
      <HeroCarousel />

      {/* 2. Continuous Auto-Scrolling Heritage Brands Strip (Moved one place up) */}
      <BrandLogoCarousel />

      {/* 3. Fresh Flowers Band (Immediately below Brand Scroll) */}
      <FlowerBand />

      {/* 4. Featured Product Section (Essentials for Sacred Devotion) */}
      <EssentialsGrid />

      {/* 5. Brand Advertising Carousel */}
      <BrandAdCarousel />

      {/* 6. Remaining Product and Category Sections */}
      <CategorySection />
      <BrandShowcase />

      {/* 7. Flower Subscription Promotion */}
      <FlowerSubscriptionPromo />

      {/* 8. Pooja Kit Promotion */}
      <CuratedKitsGrid />

      {/* 9. Festival Collections */}
      <FestivalCollections />

      {/* 10. Pandit Booking Promotion */}
      <PanditPromo />

      {/* 11. Customer Reviews */}
      <ReviewsSection />

      {/* 12. Trust Sections */}
      <TrustBar />
      <EditorialBanner />
      <BrandNote />
    </div>
  );
}
