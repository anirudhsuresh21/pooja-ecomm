'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ArrowRight } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlistStore';

interface EssentialProduct {
  id: string;
  name: string;
  category: string;
  image: string;
  meta: string;
  price: string;
  availability: string;
  badge?: string;
  href: string;
}

const ESSENTIALS: EssentialProduct[] = [
  {
    id: 'kumkum-samagri',
    name: 'KumKum',
    category: 'SAMAGRI',
    image: '/assets/products/kumkum.jpg',
    meta: 'Quantity to be confirmed',
    price: 'Price to be confirmed',
    availability: 'Availability to be confirmed',
    href: '/products?category=pooja-samagri',
  },
  {
    id: 'marigold-garland',
    name: 'Marigold Garland',
    category: 'FRESH FLOWERS',
    image: '/assets/products/marigold-garland.jpg',
    meta: 'Quantity to be confirmed',
    price: 'Price to be confirmed',
    availability: 'Availability to be confirmed',
    href: '/products?category=fresh-flowers',
  },
  {
    id: 'ganesh-pooja-kit',
    name: 'Ganesh Pooja Kit',
    category: 'POOJA KITS',
    badge: '22 essentials',
    image: '/assets/products/ganesh-pooja-kit.jpg',
    meta: '1 kit',
    price: '₹699',
    availability: 'Availability to be confirmed',
    href: '/kits',
  },
  {
    id: 'plain-white-pandit-clothing',
    name: 'Plain White Pandit Clothing Set – Border Gamcha',
    category: 'PANDIT CLOTH',
    badge: 'Collection',
    image: '/assets/products/plain-white-pandit-clothing-set.jpg',
    meta: '1 set',
    price: '₹599',
    availability: 'Availability to be confirmed',
    href: '/products?category=pandit-cloth',
  },
];

export function EssentialsGrid() {
  const { toggle, isWishlisted } = useWishlistStore();

  return (
    <section className="py-12 md:py-16 bg-[#FAF7F0]">
      <div className="pb-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 md:mb-10 gap-2">
          <div>
            <span className="pb-eyebrow">CHOSEN WITH CARE</span>
            <h2 className="pb-section-title">Essentials for your sacred space</h2>
            <p className="pb-section-subtitle">
              Thoughtful pieces to make every prayer feel special.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#B78332] hover:text-[#8F1D21] transition-colors group self-start sm:self-auto"
          >
            <span>View all</span>
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {ESSENTIALS.map((prod) => {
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
                      <p className="text-[10px] text-[#706862]/80">
                        {prod.availability}
                      </p>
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
