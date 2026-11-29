'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { familiarBrands } from '@/lib/brandsData';

export function BrandLogoCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const offset = direction === 'left' ? -300 : 300;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  // Continuous auto-scroll interval (every 2.8 seconds)
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
        // When reaching near the end, loop smoothly back to beginning
        if (scrollLeft + clientWidth >= scrollWidth - 30) {
          scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollContainerRef.current.scrollBy({ left: 280, behavior: 'smooth' });
        }
      }
    }, 2800);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Repeat brands to provide smooth continuous scrolling
  const displayBrands = [...familiarBrands, ...familiarBrands];

  return (
    <section
      className="w-full py-8 bg-[#F5EFE6] border-y border-[#E8DFD2]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Trusted Heritage Brands"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B78332]">
              <Sparkles size={12} />
              <span>Trusted Heritage Brands • Auto-Scrolling</span>
            </div>
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-stone-900 mt-0.5">
              Sacred Traditions You Recognize
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-9 h-9 rounded-full bg-white hover:bg-[#FAF7F0] border border-[#E8DFD2] flex items-center justify-center text-stone-700 hover:text-[#8F1D21] transition-all shadow-2xs"
              aria-label="Scroll brands left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-9 h-9 rounded-full bg-white hover:bg-[#FAF7F0] border border-[#E8DFD2] flex items-center justify-center text-stone-700 hover:text-[#8F1D21] transition-all shadow-2xs"
              aria-label="Scroll brands right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Horizontal Brand Strip */}
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-4 overflow-x-auto scrollbar-none scroll-smooth pb-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {displayBrands.map((brand, index) => (
            <Link
              key={`${brand.id}-${index}`}
              href={brand.destinationUrl}
              className="shrink-0 group flex items-center gap-3.5 bg-white px-5 py-3.5 rounded-2xl border border-[#E8DFD2] hover:border-[#8F1D21] hover:shadow-md transition-all duration-300 min-w-[240px]"
            >
              {/* Brand Emblem / Monogram */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center font-serif font-extrabold text-xs tracking-wider shrink-0 shadow-xs group-hover:scale-105 transition-transform"
                style={{
                  backgroundColor: brand.logoBg,
                  color: brand.logoTextColor,
                }}
              >
                {brand.logoText.slice(0, 4)}
              </div>

              {/* Brand Meta */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif font-bold text-stone-900 text-sm group-hover:text-[#8F1D21] transition-colors truncate">
                    {brand.name}
                  </h4>
                  <ArrowRight
                    size={12}
                    className="text-stone-300 group-hover:text-[#8F1D21] group-hover:translate-x-0.5 transition-all shrink-0 ml-1"
                  />
                </div>
                <p className="text-[11px] text-stone-500 truncate mt-0.5">
                  {brand.tagline}
                </p>
                <span className="text-[10px] font-semibold text-[#8F1D21] bg-[#FAF7F0] px-1.5 py-0.5 rounded border border-[#E8DFD2] inline-block mt-1">
                  {brand.productCount}+ items
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
