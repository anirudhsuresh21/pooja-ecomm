'use client';

import React from 'react';
import Link from 'next/link';
import { Flower2, ArrowRight } from 'lucide-react';

export function BrandNote() {
  return (
    <section id="story" className="py-16 md:py-24 bg-[#FAF7F0] border-t border-[#E8DFD2]/60">
      <div className="pb-container max-w-3xl text-center flex flex-col items-center">
        {/* Sacred Lotus Icon */}
        <div className="w-12 h-12 rounded-full bg-[#FAF0E0] border border-[#E8DFD2] flex items-center justify-center text-[#B78332] mb-4">
          <Flower2 size={24} className="stroke-[1.6]" />
        </div>

        {/* Eyebrow */}
        <span className="pb-eyebrow">OUR HEART IS IN YOUR TRADITIONS</span>

        {/* Headline */}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-normal leading-[1.22] text-[#201B19] tracking-tight mb-4">
          Everything you need. <br />
          For every sacred moment.
        </h2>

        {/* Paragraph */}
        <p className="text-sm sm:text-base text-[#706862] leading-relaxed max-w-2xl mb-6">
          At Pooja Bhandar, we believe devotion lives in the little things: A fragrant flower, the glow of a diya, a ritual shared with family. We’re here to bring those moments closer.
        </p>

        {/* Action Link */}
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#B78332] hover:text-[#8F1D21] transition-colors group"
        >
          <span>Discover our story</span>
          <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
