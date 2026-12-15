'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export function FlowerBand() {
  return (
    <section className="py-10 md:py-14 bg-[#FAF7F0]">
      <div className="pb-container">
        <div className="bg-[#E8F0E6] rounded-2xl p-6 sm:p-8 md:p-12 overflow-hidden border border-[#D5E3D2]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Flower Market Photo */}
            <div className="lg:col-span-5 relative aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden shadow-md">
              <Image
                src="/assets/fresh-flowers-market.jpg"
                alt="Fresh sacred flowers"
                fill
                className="object-cover"
              />
            </div>

            {/* Right: Editorial Content */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-4">
              <span className="text-[11px] font-bold text-[#4B6E47] tracking-[0.16em] uppercase">
                NATURE’S MOST BEAUTIFUL OFFERING
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-medium text-[#1A2E19] leading-[1.2] tracking-tight">
                Fresh flowers. <br />
                A feeling of devotion.
              </h2>

              <p className="text-sm md:text-base text-[#465E44] max-w-xl leading-relaxed">
                Fragrant jasmine, vibrant marigolds, delicate lotus. Discover flowers and garlands for your deity, your tradition, and your sacred occasion.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/products?category=fresh-flowers"
                  className="inline-flex items-center gap-2 bg-[#2D452B] hover:bg-[#223521] text-white text-xs md:text-sm font-semibold px-6 py-2.5 rounded-full shadow-sm hover:shadow transition-all"
                >
                  <span>Explore Flowers</span>
                  <ArrowRight size={15} />
                </Link>

                <Link
                  href="/products?category=fresh-flowers"
                  className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium text-[#2D452B] hover:underline"
                >
                  <span>Find your flowers</span>
                  <span aria-hidden="true">🌹</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
