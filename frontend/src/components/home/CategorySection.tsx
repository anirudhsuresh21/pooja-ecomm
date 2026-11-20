'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface CategoryItem {
  name: string;
  nameHi: string;
  subtitle: string;
  href: string;
  image: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    name: 'Flowers',
    nameHi: 'पुष्प सेवा',
    subtitle: 'Daily morning harvest',
    href: '/flowers',
    image: '/assets/categories/garland.jpg',
  },
  {
    name: 'Samagri',
    nameHi: 'पूजा सामग्री',
    subtitle: 'Daily devotion staples',
    href: '/products?category=pooja-samagri',
    image: '/assets/categories/samagri.jpg',
  },
  {
    name: 'Pooja Kits',
    nameHi: 'पूजा किट',
    subtitle: 'Complete ritual boxes',
    href: '/kits',
    image: '/assets/categories/pooja-kit.jpg',
  },
  {
    name: 'Pandit Clothes',
    nameHi: 'पंडित वस्त्र',
    subtitle: 'Pure cotton dhotis & gamchas',
    href: '/products?category=pandit-cloth',
    image: '/assets/categories/priest-cloth.jpg',
  },
  {
    name: 'Brass & Copper',
    nameHi: 'पीतल व तांबा बर्तन',
    subtitle: 'Handcrafted sacred utensils',
    href: '/products?category=brass-copper',
    image: '/assets/products/plain-white-pandit-clothing-set.jpg',
  },
  {
    name: 'Diyas & Lighting',
    nameHi: 'दीपक व आरती',
    subtitle: 'Akhand deepaks & oil lamps',
    href: '/products?category=diyas-lighting',
    image: '/assets/categories/diwali-kit.jpg',
  },
  {
    name: 'Idols & Murtis',
    nameHi: 'मूर्तियां व विग्रह',
    subtitle: 'Consecrated sacred idols',
    href: '/products?category=idols-murtis',
    image: '/assets/products/ganesh-pooja-kit.jpg',
  },
  {
    name: 'Pooja Accessories',
    nameHi: 'पूजा सहायक सामग्री',
    subtitle: 'Thalis, bells, aasans & urlis',
    href: '/products?category=accessories',
    image: '/assets/products/aasan-cloth.jpg',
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

        {/* 8 Circular Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 md:gap-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group flex flex-col items-center text-center cursor-pointer"
            >
              {/* Circular Thumbnail Container */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:scale-105 border border-[#E8DFD2] bg-white flex items-center justify-center p-1">
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Title & Subtitle */}
              <div className="mt-3 flex flex-col items-center">
                <span className="text-xs sm:text-[13px] font-semibold text-[#201B19] group-hover:text-[#8F1D21] transition-colors leading-tight">
                  {cat.name}
                </span>
                <span className="text-[10px] text-[#706862] mt-0.5 leading-tight line-clamp-1">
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
