'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Flame, BookOpen } from 'lucide-react';

interface CategoryItem {
  name: string;
  subtitle: string;
  href: string;
  image?: string;
  isCustomIcon?: boolean;
}

const CATEGORIES: CategoryItem[] = [
  {
    name: 'Samagri',
    subtitle: 'Daily devotion',
    href: '/products?category=pooja-samagri',
    image: '/assets/categories/samagri.jpg',
  },
  {
    name: 'Pooja Kits',
    subtitle: 'Thoughtfully curated',
    href: '/kits',
    image: '/assets/categories/pooja-kit.jpg',
  },
  {
    name: 'Fresh Flowers',
    subtitle: "Nature's offerings",
    href: '/products?category=fresh-flowers',
    image: '/assets/categories/garland.jpg',
  },
  {
    name: 'Pandit Cloth',
    subtitle: 'Woven in tradition',
    href: '/products?category=pandit-cloth',
    image: '/assets/categories/priest-cloth.jpg',
  },
  {
    name: 'Festival Kits',
    subtitle: 'Celebrate together',
    href: '/products?category=festival-kits',
    image: '/assets/categories/diwali-kit.jpg',
  },
  {
    name: 'Pandit Booking',
    subtitle: "For your family's sacred moments",
    href: '/pandits',
    isCustomIcon: true,
  },
];

export function CategorySection() {
  return (
    <section className="py-12 md:py-16 bg-[#FAF7F0]">
      <div className="pb-container">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 md:mb-10 gap-2">
          <div>
            <span className="pb-eyebrow">A PLACE FOR EVERY TRADITION</span>
            <h2 className="pb-section-title">Shop by category</h2>
            <p className="pb-section-subtitle">
              Little essentials. Meaningful rituals. Find your everyday devotion.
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

        {/* 6 Circular Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 md:gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group flex flex-col items-center text-center cursor-pointer"
            >
              {/* Circular Thumbnail Container */}
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:scale-105 border border-[#E8DFD2] bg-white flex items-center justify-center">
                {cat.image ? (
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-[#FCECE8] flex flex-col items-center justify-center text-[#B78332]">
                    <div className="relative">
                      <Flame size={28} className="text-[#8F1D21] mb-1 fill-[#8F1D21]/20" />
                      <BookOpen size={24} className="text-[#B78332]" />
                    </div>
                  </div>
                )}
              </div>

              {/* Title & Subtitle */}
              <div className="mt-3.5 flex flex-col items-center">
                <span className="text-sm font-semibold text-[#201B19] group-hover:text-[#8F1D21] transition-colors leading-tight">
                  {cat.name}
                </span>
                <span className="text-xs text-[#706862] mt-0.5 leading-snug">
                  {cat.subtitle}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
