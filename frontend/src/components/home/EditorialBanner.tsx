'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';

export function EditorialBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-[#240B0F] py-16 md:py-24 text-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/panoramic-diya-banner.jpg"
          alt="Sacred Diyas and Rangoli"
          fill
          className="object-cover object-center"
        />
        {/* Dark Vignette & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2A0B10]/95 via-[#2A0B10]/80 to-transparent" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 pb-container">
        <div className="max-w-xl text-left space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E5B56A] uppercase tracking-[0.16em]">
            <Sparkles size={13} />
            <span>FOR LIFE’S BEAUTIFUL BEGINNINGS</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.18] text-white tracking-tight">
            Some moments deserve <br />
            a sacred beginning.
          </h2>

          <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-lg">
            A home filled with blessings. A family gathered in prayer. Make room for the moments you will remember together.
          </p>

          <div className="pt-2">
            <Link
              href="/pandits"
              className="inline-flex items-center gap-2 bg-white text-[#201B19] text-xs md:text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-[#FAF7F0] hover:shadow-lg transition-all"
            >
              <span>Book a Pandit</span>
              <span aria-hidden="true">🪔</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
