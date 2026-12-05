'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { familiarBrands } from '@/lib/brandsData';
import { getPublicBrands } from '@/lib/api';

export function BrandLogoCarousel() {
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [brands, setBrands] = useState<any[]>(familiarBrands);

  useEffect(() => {
    getPublicBrands()
      .then((res) => {
        if (res?.data && res.data.length > 0) {
          setBrands(
            res.data.map((b: any) => ({
              id: b.slug || b._id,
              name: b.name,
              tagline: b.tagline,
              logoText: b.logoText || b.name.slice(0, 5).toUpperCase(),
              logoBg: b.logoBg || '#8F1D21',
              logoTextColor: b.logoTextColor || '#FFFFFF',
              destinationUrl: `/products?brand=${encodeURIComponent(b.slug || b.name)}`,
              productCount: b.productCount || 12,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const displayBrands = [...brands, ...brands, ...brands];

  return (
    <section
      className="w-full py-8 bg-[#F5EFE6] border-y border-[#E8DFD2] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Trusted Heritage Brands"
    >
      <style>{`
        @keyframes pb-brand-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.3333%); }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B78332]">
            <Sparkles size={12} />
            <span>Trusted Heritage Brands • Continuous Scroll</span>
          </div>
          <h3 className="font-serif font-bold text-xl sm:text-2xl text-stone-900 mt-0.5">
            Sacred Traditions You Recognize
          </h3>
        </div>

        <Link
          href="/products"
          className="text-xs font-bold text-[#8F1D21] hover:underline flex items-center gap-1"
        >
          <span>Explore All Brands</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Continuous Marquee Track */}
      <div className="w-full overflow-hidden">
        <div
          className="flex items-center gap-4 w-max"
          style={{
            animation: 'pb-brand-marquee 32s linear infinite',
            animationPlayState: isPaused ? 'paused' : 'running',
          }}
        >
          {displayBrands.map((brand, index) => (
            <Link
              key={`${brand.id}-${index}`}
              href={brand.destinationUrl || `/products?brand=${encodeURIComponent(brand.id)}`}
              className="shrink-0 group flex items-center gap-3.5 bg-white px-5 py-3.5 rounded-2xl border border-[#E8DFD2] hover:border-[#8F1D21] hover:shadow-md transition-all duration-300 min-w-[250px]"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center font-serif font-extrabold text-xs tracking-wider shrink-0 shadow-xs group-hover:scale-105 transition-transform"
                style={{
                  backgroundColor: brand.logoBg,
                  color: brand.logoTextColor,
                }}
              >
                {brand.logoText.slice(0, 5)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif font-bold text-sm text-stone-900 group-hover:text-[#8F1D21] truncate">
                    {brand.name}
                  </span>
                  <ArrowRight size={13} className="text-stone-400 group-hover:text-[#8F1D21] shrink-0" />
                </div>
                <p className="text-[11px] text-stone-500 truncate mt-0.5">{brand.tagline}</p>
                <span className="inline-block mt-1.5 text-[10px] font-bold text-[#8F1D21] bg-[#FAF0E0] px-2 py-0.5 rounded-md">
                  {brand.productCount || 12}+ items
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
