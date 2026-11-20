'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Sparkles, Clock, ShieldCheck, CalendarCheck } from 'lucide-react';

export function FlowerSubscriptionPromo() {
  return (
    <section className="py-14 md:py-20 bg-gradient-to-b from-[#FAF7F0] via-[#F3EBDD]/60 to-[#FAF7F0] border-t border-b border-[#E8DFD2]/70">
      <div className="pb-container">
        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-14 border border-[#E8DFD2] shadow-xl overflow-hidden relative">
          
          {/* Subtle Background Ornamentation */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#FAF0E0]/60 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-[#E8F0E6]/50 blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">
            
            {/* Left Column: Flower Visual Cards Showcase */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-[#E8DFD2] group">
                <Image
                  src="/assets/fresh-flowers-market.jpg"
                  alt="Fresh morning pooja flowers"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold text-[#E5B56A] uppercase tracking-wider bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-sm">
                    🌅 Plucked 4:00 AM Daily
                  </span>
                  <h4 className="font-serif text-lg font-semibold mt-1.5 leading-snug">
                    Pure sacred blossoms delivered to your doorstep
                  </h4>
                </div>
              </div>

              {/* Delivery Schedule Chip Box */}
              <div className="bg-[#FAF7F0] rounded-xl p-3.5 border border-[#E8DFD2] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5 text-[#201B19]">
                  <Clock size={16} className="text-[#B78332] shrink-0" />
                  <span className="font-medium">Dawn Delivery: <strong>6:00 AM – 7:30 AM</strong></span>
                </div>
                <span className="text-[11px] font-semibold text-[#8F1D21] bg-[#FCECE8] px-2 py-0.5 rounded-full">
                  Daily
                </span>
              </div>
            </div>

            {/* Right Column: Copy, Benefits & CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B78332] uppercase tracking-[0.16em] mb-2">
                <Sparkles size={14} className="text-[#B78332]" />
                <span>DAWN HARVEST SUBSCRIPTION</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal text-[#201B19] leading-[1.2] tracking-tight mb-3">
                Fresh Flowers, Delivered for Your Daily Pooja
              </h2>

              <p className="text-sm md:text-base text-[#706862] leading-relaxed mb-6">
                Never worry about rushing to the morning flower mandi. Subscribe once and receive consecrated, dew-kissed blooms, fragrant mogra, and intact bilva leaves before your morning aarti.
              </p>

              {/* 4 Core Subscription Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#201B19]">
                  <CheckCircle2 size={17} className="text-[#16A34A] shrink-0 mt-0.5" />
                  <span><strong>100% Fresh & Unblemished</strong> — Sorted specifically for deity archana</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#201B19]">
                  <CalendarCheck size={17} className="text-[#16A34A] shrink-0 mt-0.5" />
                  <span><strong>Flexible Durations</strong> — Choose 7 Days, 14 Days, or 1 Month</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#201B19]">
                  <ShieldCheck size={17} className="text-[#16A34A] shrink-0 mt-0.5" />
                  <span><strong>Pause or Cancel Anytime</strong> — Manage via your customer account</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#201B19]">
                  <Sparkles size={17} className="text-[#16A34A] shrink-0 mt-0.5" />
                  <span><strong>Save up to 20%</strong> — Plus zero delivery charges on monthly plans</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/flowers"
                  className="inline-flex items-center gap-2 bg-[#8F1D21] hover:bg-[#721619] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all hover:scale-105"
                >
                  <span>Subscribe Now</span>
                  <ArrowRight size={15} />
                </Link>

                <Link
                  href="/flowers"
                  className="inline-flex items-center gap-2 bg-transparent text-[#201B19] hover:text-[#8F1D21] border border-[#E8DFD2] hover:border-[#8F1D21] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-colors"
                >
                  <span>Explore Flowers Catalogue</span>
                </Link>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
