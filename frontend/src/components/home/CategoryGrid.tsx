'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import type { Category } from '@/lib/mockData';
import { getPublicCategories } from '@/lib/api';
import { ArrowRight } from 'lucide-react';

export default function CategoryGrid() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getPublicCategories()
      .then((res) => {
        if (res?.data && Array.isArray(res.data)) {
          setCategories(
            res.data.slice(0, 8).map((c: any) => ({
              id: c._id || c.slug,
              name: c.name,
              nameHi: c.nameHi || c.name,
              slug: c.slug,
              description: c.description || '',
              icon: c.icon || '🪔',
              productCount: c.productCount || 12,
              color: c.color || '#FAF7F0',
            }))
          );
        }
      })
      .catch(() => {});
  }, []);
  return (
    <section className="py-10 md:py-16">
      {/* Section header */}
      <div className="mb-10 text-center">
        <div className="pb-divider mb-3 flex items-center justify-center gap-3">
          <span className="h-[1px] w-14 bg-amber-400/60" />
          <span className="text-2xl text-amber-600 font-serif">ॐ</span>
          <span className="h-[1px] w-14 bg-amber-400/60" />
        </div>
        <h2
          className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight"
          style={{ color: 'var(--maroon)' }}
        >
          Shop by Sacred Category
        </h2>
        <p
          className="font-devanagari mt-1.5 text-sm sm:text-base font-medium"
          style={{ color: 'var(--gold)' }}
        >
          पवित्र पूजा सामग्री एवं दिव्य वस्तुएं श्रेणी अनुसार चुनें
        </p>
      </div>

      {/* Balanced 4 columns x 2 rows grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/products?category=${category.slug}`}
            className="group relative flex flex-col items-center justify-between rounded-2xl p-5 md:p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer border min-h-[175px] md:min-h-[195px] overflow-hidden"
            style={{
              backgroundColor: category.color || '#FAF7F0',
              borderColor: 'var(--border)',
              boxShadow: 'var(--shadow-sm)',
            }}
            aria-label={`${category.name} — ${category.productCount} products`}
          >
            {/* Top decorative gradient sheen */}
            <div
              className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
              style={{ backgroundColor: 'var(--gold)' }}
            />

            {/* Emblem badge container */}
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/95 border border-amber-200/70 shadow-sm flex items-center justify-center text-3xl md:text-4xl group-hover:scale-110 group-hover:border-amber-400 transition-all duration-300">
              <span className="select-none leading-none filter drop-shadow-sm" aria-hidden="true">
                {category.icon}
              </span>
            </div>

            {/* Content info */}
            <div className="flex flex-col items-center mt-3 w-full text-center">
              <span
                className="font-heading text-sm md:text-base font-bold leading-tight group-hover:text-amber-700 transition-colors"
                style={{ color: 'var(--maroon)' }}
              >
                {category.name}
              </span>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="text-xs font-semibold text-amber-900/80 bg-amber-100/80 px-2.5 py-0.5 rounded-full border border-amber-200/50">
                  {category.productCount} items
                </span>
                <span className="text-xs text-amber-700 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight size={13} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
