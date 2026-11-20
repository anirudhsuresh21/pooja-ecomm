'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ArrowRight } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlistStore';

interface CuratedKit {
  id: string;
  name: string;
  category: string;
  image: string;
  meta: string;
  price: string;
  badge?: string;
  href: string;
}

const KITS: CuratedKit[] = [
  {
    id: 'aasan-cloth',
    name: 'Aasan Cloth',
    category: 'PANDIT CLOTH',
    image: '/assets/products/aasan-cloth.jpg',
    meta: '1 metre',
    price: '₹100',
    href: '/products?category=pandit-cloth',
  },
  {
    id: 'ganesh-flower-collection',
    name: 'Ganesh Flower Collection',
    category: 'FRESH FLOWERS',
    badge: 'Collection',
    image: '/assets/products/ganesh-flower-collection.jpg',
    meta: 'Fresh seasonal assortment',
    price: '₹149',
    href: '/products?category=fresh-flowers',
  },
  {
    id: 'ganesh-pooja-kit-curated',
    name: 'Ganesh Pooja Kit',
    category: 'POOJA KITS',
    badge: '22 essentials',
    image: '/assets/products/ganesh-kit-curated.jpg',
    meta: '1 kit',
    price: '₹699',
    href: '/kits',
  },
  {
    id: 'satyanarayan-pooja-kit-curated',
    name: 'Satyanarayan Pooja Kit',
    category: 'POOJA KITS',
    badge: '27 essentials',
    image: '/assets/products/satyanarayan-pooja-kit.jpg',
    meta: '1 kit',
    price: '₹699',
    href: '/kits',
  },
];

export function CuratedKitsGrid() {
  const { toggle, isWishlisted } = useWishlistStore();

  return (
    <section className="py-12 md:py-16 bg-[#FAF7F0]">
      <div className="pb-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 md:mb-10 gap-2">
          <div>
            <span className="pb-eyebrow">MORE MEANING. LESS PREPARATION.</span>
            <h2 className="pb-section-title">Thoughtfully curated pooja kits</h2>
            <p className="pb-section-subtitle">
              The essentials brought together, so you can be present in the moment.
            </p>
          </div>

          <Link
            href="/kits"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#B78332] hover:text-[#8F1D21] transition-colors group self-start sm:self-auto"
          >
            <span>Explore collection</span>
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {KITS.map((prod) => {
            const wishlisted = isWishlisted(prod.id);
            return (
              <div
                key={prod.id}
                className="group relative flex flex-col justify-between rounded-xl border border-[#E8DFD2] bg-white overflow-hidden p-4 hover:shadow-lg transition-all duration-300"
              >
                {/* Wishlist Button */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    toggle(prod.id);
                  }}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm border border-[#E8DFD2] flex items-center justify-center text-[#706862] hover:text-[#8F1D21] transition-colors shadow-sm"
                >
                  <Heart size={16} className={wishlisted ? 'fill-[#8F1D21] text-[#8F1D21]' : ''} />
                </button>

                {/* Optional Badge */}
                {prod.badge && (
                  <span className="absolute top-3 left-3 z-10 text-[10px] font-semibold text-[#8F1D21] bg-[#FCECE8] border border-[#8F1D21]/20 px-2.5 py-0.5 rounded-full">
                    {prod.badge}
                  </span>
                )}

                {/* Product Image */}
                <Link
                  href={prod.href}
                  className="relative block aspect-square w-full rounded-lg overflow-hidden bg-[#FAF7F0] mb-3 flex items-center justify-center"
                >
                  <Image
                    src={prod.image}
                    alt={prod.name}
                    fill
                    className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                {/* Card Info */}
                <div className="flex flex-col flex-1 justify-between pt-1">
                  <div>
                    <span className="text-[10px] font-bold text-[#B78332] tracking-wider uppercase">
                      {prod.category}
                    </span>
                    <h3 className="text-sm font-semibold text-[#201B19] mt-0.5 leading-snug group-hover:text-[#8F1D21] transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-[11px] text-[#706862] mt-1">
                      {prod.meta}
                    </p>
                  </div>

                  {/* Price & Link Row */}
                  <div className="mt-3 pt-2.5 border-t border-[#E8DFD2]/60 flex items-center justify-between">
                    <div>
                      <span className="text-sm font-bold text-[#201B19]">
                        {prod.price}
                      </span>
                    </div>
                    <Link
                      href={prod.href}
                      className="w-7 h-7 rounded-full bg-[#FAF7F0] group-hover:bg-[#8F1D21] text-[#706862] group-hover:text-white flex items-center justify-center transition-colors"
                      aria-label={`View ${prod.name}`}
                    >
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
