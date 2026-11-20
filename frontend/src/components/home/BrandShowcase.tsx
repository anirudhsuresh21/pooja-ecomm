'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Pause, Play, Sparkles } from 'lucide-react';

interface BrandItem {
  name: string;
  category: string;
  href: string;
}

const BRANDS: BrandItem[] = [
  { name: 'Mangaldeep', category: 'Incense sticks', href: '/products?q=mangaldeep' },
  { name: 'Zed Black', category: 'Dhoop & agarbatti', href: '/products?q=black' },
  { name: 'HEM', category: 'Fragrant incense', href: '/products?q=hem' },
  { name: 'Mangalam', category: 'Camphor & pooja essentials', href: '/products?q=mangalam' },
  { name: 'Cycle', category: 'Incense & dhoop', href: '/products?q=cycle' },
];

export function BrandShowcase() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="py-10 md:py-14 bg-[#FAF7F0] border-t border-b border-[#E8DFD2]/60">
      <div className="pb-container">
        {/* Header with Pause/Play */}
        <div className="flex items-start justify-between mb-8 gap-4">
          <div>
            <span className="pb-eyebrow">FAMILIAR NAMES. EVERYDAY DEVOTION.</span>
            <h2 className="pb-section-title">Fragrances that feel like home.</h2>
            <p className="pb-section-subtitle">
              Little rituals. A familiar fragrance. A moment together.
            </p>
          </div>

          <button
            onClick={() => setIsPaused(!isPaused)}
            className="p-2 rounded-lg border border-[#E8DFD2] bg-white hover:bg-[#FAF7F0] text-[#706862] hover:text-[#201B19] transition-colors shrink-0"
            aria-label={isPaused ? 'Resume scroll' : 'Pause scroll'}
          >
            {isPaused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>

        {/* Brand Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {BRANDS.map((brand) => (
            <Link
              key={brand.name}
              href={brand.href}
              className="group p-4 sm:p-5 rounded-xl border border-[#E8DFD2] bg-white hover:border-[#8F1D21]/30 hover:shadow-md transition-all duration-200 flex flex-col justify-between min-h-[105px]"
            >
              <div className="flex items-center gap-1.5 text-[#B78332]">
                <Sparkles size={14} />
                <span className="font-serif text-lg md:text-xl font-bold text-[#8F1D21] group-hover:text-[#70161A] transition-colors tracking-tight">
                  {brand.name}
                </span>
              </div>
              <div className="mt-2 text-xs text-[#706862]">
                <span className="font-medium text-[#201B19]">{brand.category}</span>
                <p className="text-[10px] text-[#706862]/80 mt-0.5 line-clamp-1">
                  Authentic certified brand products
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Footnote */}
        <p className="text-[11px] text-[#706862]/75 mt-4">
          Only products identified by the store as a brand match appear in its collection.
        </p>
      </div>
    </section>
  );
}
