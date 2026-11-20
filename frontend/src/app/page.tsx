import { HeroCarousel } from '@/components/home/HeroCarousel';
import { TrustBar } from '@/components/home/TrustBar';
import { CategorySection } from '@/components/home/CategorySection';
import { BrandShowcase } from '@/components/home/BrandShowcase';
import { EssentialsGrid } from '@/components/home/EssentialsGrid';
import { FlowerBand } from '@/components/home/FlowerBand';
import { FlowerSubscriptionPromo } from '@/components/home/FlowerSubscriptionPromo';
import { CuratedKitsGrid } from '@/components/home/CuratedKitsGrid';
import { EditorialBanner } from '@/components/home/EditorialBanner';
import { BrandNote } from '@/components/home/BrandNote';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-[#FAF7F0] overflow-hidden">
      {/* 1. Hero Carousel */}
      <HeroCarousel />

      {/* 2. Trust & Value Propositions Bar */}
      <TrustBar />

      {/* 3. Shop by Category (6 Circular Tiles) */}
      <CategorySection />

      {/* 4. Brand Showcase: Fragrances that feel like home */}
      <BrandShowcase />

      {/* 5. Essentials for your sacred space (4 Product Cards) */}
      <EssentialsGrid />

      {/* 6. Fresh Flowers Feature Banner (Sage Green) */}
      <FlowerBand />

      {/* 6B. Flower Subscription Promotion */}
      <FlowerSubscriptionPromo />

      {/* 7. Thoughtfully Curated Pooja Kits (4 Product Cards) */}
      <CuratedKitsGrid />

      {/* 8. Editorial Banner: Some moments deserve a sacred beginning (Panoramic Diyas) */}
      <EditorialBanner />

      {/* 9. Brand Devotion Story Note */}
      <BrandNote />
    </div>
  );
}
