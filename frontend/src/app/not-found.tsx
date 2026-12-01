import React from 'react';
import Link from 'next/link';
import { Home, ShoppingBag, Sparkles, Flower2, Calendar } from 'lucide-react';
import { NotFoundSearch } from '@/components/common/NotFoundSearch';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-[#FAF7F0] px-4 py-12 sm:py-16 text-[#201B19]">
      <div className="max-w-2xl w-full text-center space-y-6">
        {/* Sacred Devotional Emblem */}
        <div className="relative inline-flex items-center justify-center">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#FCECE8] border border-[#8F1D21]/20 shadow-sm flex items-center justify-center text-4xl sm:text-5xl animate-pulse">
            🪔
          </div>
          <span className="absolute -top-1 -right-1 px-3 py-1 rounded-full bg-[#8F1D21] text-white text-xs font-bold shadow-md">
            404
          </span>
        </div>

        {/* Shloka & Title */}
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B78332] block">
            ॥ ॐ तत्सत् • मार्गदर्शक ॥
          </span>
          <h1 className="font-serif font-bold text-2xl sm:text-4xl text-[#8F1D21]">
            This Sacred Page Could Not Be Found
          </h1>
          <p className="font-serif text-base sm:text-lg text-stone-700">
            क्षमा करें, जिस पृष्ठ की आप खोज कर रहे हैं वह उपलब्ध नहीं है।
          </p>
          <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto">
            The ritual item, flower plan, or page link may have moved or been updated. Let us help you find what you need for your worship.
          </p>
        </div>

        {/* Instant Sacred Search Form */}
        <NotFoundSearch />

        {/* Popular Category Shortcuts */}
        <div className="pt-4 border-t border-[#E8DFD2]/60">
          <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">
            Popular Sacred Destinations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E8DFD2] text-xs font-bold text-stone-700 hover:text-[#8F1D21] hover:border-[#8F1D21] transition-colors shadow-2xs"
            >
              <Home size={14} className="text-[#8F1D21]" />
              <span>Home (होम)</span>
            </Link>

            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E8DFD2] text-xs font-bold text-stone-700 hover:text-[#8F1D21] hover:border-[#8F1D21] transition-colors shadow-2xs"
            >
              <ShoppingBag size={14} className="text-[#8F1D21]" />
              <span>All Products (सभी सामग्री)</span>
            </Link>

            <Link
              href="/flowers"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E8DFD2] text-xs font-bold text-stone-700 hover:text-[#8F1D21] hover:border-[#8F1D21] transition-colors shadow-2xs"
            >
              <Flower2 size={14} className="text-[#E5B56A]" />
              <span>Fresh Flowers (पुष्प सेवा)</span>
            </Link>

            <Link
              href="/kits"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E8DFD2] text-xs font-bold text-stone-700 hover:text-[#8F1D21] hover:border-[#8F1D21] transition-colors shadow-2xs"
            >
              <Sparkles size={14} className="text-[#8F1D21]" />
              <span>Pooja Kits (पूजा किट)</span>
            </Link>

            <Link
              href="/pandits"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E8DFD2] text-xs font-bold text-stone-700 hover:text-[#8F1D21] hover:border-[#8F1D21] transition-colors shadow-2xs"
            >
              <Calendar size={14} className="text-[#8F1D21]" />
              <span>Book Pandit (पंडित बुकिंग)</span>
            </Link>
          </div>
        </div>

        {/* Support helper */}
        <p className="text-[11px] text-stone-400 pt-2">
          Need immediate assistance? Contact Pooja Bhandar Seva Kendra at <span className="font-semibold text-stone-600">+91 98765 43210</span>
        </p>
      </div>
    </div>
  );
}
