'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Tag,
  Clock,
  Play,
  Pause,
} from 'lucide-react';
import { BrandCampaign, getActiveCampaigns } from '@/lib/brandsData';
import { getPublicCampaigns } from '@/lib/api';

export function BrandAdCarousel() {
  const [campaigns, setCampaigns] = useState<BrandCampaign[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  useEffect(() => {
    const fallback = getActiveCampaigns();
    setCampaigns(fallback);

    getPublicCampaigns()
      .then((res) => {
        if (res?.campaigns && Array.isArray(res.campaigns) && res.campaigns.length > 0) {
          const apiMapped: BrandCampaign[] = res.campaigns.map((c: any) => ({
            id: c._id || c.id,
            brandId: c.brandId || 'pooja-bhandar',
            brandName: c.brandName || 'Pooja Bhandar',
            brandLogoText: c.brandLogoText || 'PB',
            headline: c.headline,
            headlineHi: c.headlineHi,
            description: c.description || c.headline,
            offerTag: c.offerTag || 'SACRED OFFER',
            bannerDesktop: c.bannerDesktop || '/assets/fresh-flowers-market.jpg',
            bannerMobile: c.bannerMobile || c.bannerDesktop || '/assets/fresh-flowers-market.jpg',
            ctaText: c.ctaText || 'Explore Collection',
            ctaUrl: c.ctaUrl || '/products',
            startDate: c.startDate || '2026-01-01',
            endDate: c.endDate || '2027-12-31',
            isActive: c.isActive !== false,
            order: c.order || 1,
            badge: c.badge || 'FEATURED CAMPAIGN',
            accentColor: c.accentColor || '#8F1D21',
          }));
          setCampaigns(apiMapped);
        }
      })
      .catch(() => {});
  }, []);

  const total = campaigns.length;

  const nextSlide = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto sliding every 3.5 seconds, pauses on hover
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide, total]);

  // Touch gesture handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      nextSlide();
    } else if (distance < -50) {
      prevSlide();
    }
  };

  if (campaigns.length === 0) {
    return null;
  }

  const current = campaigns[currentIndex];

  return (
    <section
      className="w-full py-6 sm:py-8 bg-[#FAF7F0]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Brand Advertising and Promotional Campaigns"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner Card Container */}
        <div className="relative rounded-3xl overflow-hidden border border-[#E8DFD2] bg-stone-900 shadow-xl min-h-[380px] sm:min-h-[440px] flex items-center">
          {/* Animated Auto-Scroll Progress Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-white/10 z-30 overflow-hidden">
            <div
              key={`progress-${currentIndex}-${isPaused}`}
              className={`h-full bg-gradient-to-r from-[#D4AF37] to-[#FFDF78] ${
                !isPaused ? 'animate-progress-fast' : 'w-full opacity-60'
              }`}
              style={{
                animationDuration: '3.5s',
                animationTimingFunction: 'linear',
                animationFillMode: 'forwards',
              }}
            />
          </div>

          {/* Background Banner Image with Smooth Crossfade */}
          <div key={`bg-${current.id}`} className="absolute inset-0 z-0 animate-in fade-in duration-500">
            <Image
              src={current.bannerDesktop || '/assets/panoramic-diya-banner.jpg'}
              alt={current.headline}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1280px"
              className="object-cover filter brightness-[0.45] sm:brightness-[0.4]"
            />
            {/* Rich devotional gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent z-1" />
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/30 to-black/80 z-1" />
          </div>

          {/* Banner Content (Foreground) */}
          <div
            key={`content-${current.id}`}
            className="relative z-10 max-w-2xl p-6 sm:p-10 lg:p-14 text-white space-y-4 animate-in fade-in slide-in-from-left-2 duration-500"
          >
            {/* Brand Logo & Campaign Badge */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-[#8F1D21] text-white px-3 py-1 rounded-lg font-serif font-black text-xs tracking-widest border border-white/20 shadow-md">
                {current.brandLogoText}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider bg-[#B78332] text-white px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                <Sparkles size={11} />
                <span>{current.badge}</span>
              </span>
              <span className="text-[11px] text-stone-300 font-medium flex items-center gap-1">
                • {current.brandName} Official Campaign
                {isPaused && (
                  <span className="bg-white/20 text-[10px] px-1.5 py-0.5 rounded text-white ml-1">
                    (Paused on hover)
                  </span>
                )}
              </span>
            </div>

            {/* Offer Callout Banner */}
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/25 text-[#FFDF78] text-xs font-bold shadow-xs">
              <Tag size={13} className="text-[#FFDF78]" />
              <span>{current.offerTag}</span>
            </div>

            {/* Headline */}
            <div>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight">
                {current.headline}
              </h2>
              {current.headlineHi && (
                <p className="font-serif text-sm sm:text-base text-amber-200/90 mt-1">
                  {current.headlineHi}
                </p>
              )}
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-stone-200 line-clamp-3 leading-relaxed max-w-xl">
              {current.description}
            </p>

            {/* Campaign Validity & CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href={current.ctaUrl}
                className="btn-primary text-xs sm:text-sm py-3 px-6 rounded-2xl font-bold flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all bg-[#8F1D21] hover:bg-[#721619] border border-amber-300/30"
              >
                <span>{current.ctaText}</span>
                <ArrowRight size={15} />
              </Link>

              <div className="flex items-center gap-1.5 text-[11px] text-stone-300 bg-black/40 px-3 py-2 rounded-xl backdrop-blur-xs border border-white/10">
                <Clock size={12} className="text-amber-400" />
                <span>Limited Period Offer Valid Until Dec 31, 2026</span>
              </div>
            </div>
          </div>

          {/* Manual Navigation Arrows (Desktop) */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                aria-label="Previous Brand Slide"
              >
                <ChevronLeft size={22} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                aria-label="Next Brand Slide"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          {/* Pagination Indicators with Auto-Scroll status */}
          {total > 1 && (
            <div className="absolute bottom-5 right-6 z-20 flex items-center gap-2 bg-black/50 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/20">
              {campaigns.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === idx
                      ? 'w-6 bg-[#FFDF78]'
                      : 'w-2 bg-white/40 hover:bg-white/80'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
