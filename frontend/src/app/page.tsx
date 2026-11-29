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
      {/* 3. Main Hero Image Carousel */}
      <HeroCarousel />

      {/* 4. Initial Featured Product Section (Essentials for Sacred Devotion) */}
      <EssentialsGrid />

      {/* 5. Brand Logo Carousel (Familiar Trusted Brands) */}
      <BrandLogoCarousel />

      {/* 6. Brand Advertising Carousel (Large Promotional Campaigns - Immediately Below Brand Logo Carousel) */}
      <BrandAdCarousel />

      {/* 7. Remaining Product and Category Sections */}
      <CategorySection />
      <BrandShowcase />

      {/* 8. Flower Subscription Promotion */}
      <FlowerBand />
      <FlowerSubscriptionPromo />

      {/* 9. Pooja Kit Promotion */}
      <CuratedKitsGrid />

      {/* 10. Festival Collections */}
      <FestivalCollections />

      {/* 11. Pandit Booking Promotion */}
      <PanditPromo />

      {/* 12. Customer Reviews */}
      <ReviewsSection />

      {/* 13. Trust Sections */}
      <TrustBar />
      <EditorialBanner />
      <BrandNote />
    </div>
  );
}
