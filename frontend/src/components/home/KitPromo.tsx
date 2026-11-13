'use client';

import Link from 'next/link';
import { Package, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

export function KitPromo() {
  const { lang } = useLangStore();

  return (
    <section className="py-12 md:py-16">
      <div className="pb-container">
        <div
          className="rounded-2xl p-6 sm:p-10 md:p-12 overflow-hidden relative shadow-lg text-white"
          style={{
            background: 'linear-gradient(135deg, #4A1A26 0%, #6B2737 50%, #7A4A2A 100%)',
          }}
        >
          {/* Subtle Background Mandala / Circle Motif */}
          <div
            className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border-4 border-amber-400/10 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full border-2 border-amber-400/20 pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/20 text-amber-200 border border-amber-400/30">
                <Package size={14} />
                <span>{lang === 'hi' ? 'विशेष सुविधा' : 'Signature Feature'}</span>
              </span>

              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-amber-50 leading-tight">
                {t('kit.builder', lang)}
              </h2>

              <p className="text-amber-100/90 text-sm sm:text-base max-w-xl">
                {lang === 'hi'
                  ? 'अपनी पूजा के अनुसार सामग्री चुनें, मात्रा तय करें और लाइव कीमत देखें। दिवाली, दैनिक या सत्यनारायण पूजा के लिए एकदम सही।'
                  : 'Design your own sacred pooja box. Pick mandatory staples, add optional artisanal brass items, adjust quantities, and watch live prices recalculate in real-time.'}
              </p>

              {/* Feature bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-amber-50">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>Choose from 3 Occasion Bases</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-amber-50">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>Adjust Quantities & Add-ons</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-amber-50">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>Live Dynamic Price Calculation</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-amber-50">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>1-Click Add Complete Kit to Cart</span>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  href="/kits"
                  className="btn-gold inline-flex items-center gap-2 text-sm sm:text-base font-bold shadow-md hover:scale-105 transition-transform"
                >
                  <span>{lang === 'hi' ? 'किट बनाएं' : 'Launch Kit Builder'}</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/products?category=pooja-kits"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/30 text-white font-medium text-sm hover:bg-white/10 transition-colors"
                >
                  {lang === 'hi' ? 'तैयार किट देखें' : 'View Predefined Kits'}
                </Link>
              </div>
            </div>

            {/* Right Visual Kit Preview */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-5 w-full max-w-sm shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-white/20 mb-4">
                  <span className="font-heading font-semibold text-sm text-amber-100">
                    Daily Pooja Kit (Sample)
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                    Verified Authentic
                  </span>
                </div>

                <div className="space-y-2.5 text-xs text-amber-50/90">
                  <div className="flex justify-between items-center py-1 border-b border-white/10">
                    <span>• Brass Pooja Thali Set</span>
                    <span className="font-semibold">₹999</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/10">
                    <span>• Pure Desi Cow Ghee (1L)</span>
                    <span className="font-semibold">₹749</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/10">
                    <span>• Chandan Dhoop Sticks</span>
                    <span className="font-semibold">₹229</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/10">
                    <span>• Roli Akshat Kalawa Set</span>
                    <span className="font-semibold">₹79</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between">
                  <span className="text-xs text-amber-200">Starting at bundle price:</span>
                  <span className="text-xl font-bold text-amber-300">₹1,299</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
