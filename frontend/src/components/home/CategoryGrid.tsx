'use client';

import React from 'react';
import Link from 'next/link';
import { categories } from '@/lib/mockData';

export default function CategoryGrid() {
  return (
    <section className="py-10 md:py-14">
      {/* Section header */}
      <div className="mb-6 md:mb-8 text-center">
        <div className="pb-divider mb-3">
          <span className="om-decoration">ॐ</span>
        </div>
        <h2 className="pb-section-title">Shop by Category</h2>
        <p className="font-devanagari mt-1 text-sm" style={{ color: 'var(--gold)' }}>
          श्रेणी के अनुसार खरीदें
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-3 md:gap-4">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/products?category=${category.slug}`}
            className="group flex flex-col items-center rounded-xl p-3 md:p-5 transition-all duration-200 hover:scale-105 cursor-pointer"
            style={{
              backgroundColor: category.color,
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-sm)',
            }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = 'var(--shadow-md)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = 'var(--shadow-sm)')}
            aria-label={`${category.name} — ${category.productCount} products`}
          >
            {/* Icon */}
            <span
              className="mb-2 md:mb-3 select-none leading-none"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)' }}
              aria-hidden="true"
            >
              {category.icon}
            </span>

            {/* Name */}
            <span
              className="font-heading text-center leading-tight"
              style={{
                fontSize: 'clamp(0.6rem, 1.5vw, 0.8rem)',
                color: 'var(--maroon)',
                fontWeight: 700,
              }}
            >
              {category.name}
            </span>

            {/* Count */}
            <span
              className="mt-1 hidden sm:block"
              style={{ fontSize: '0.65rem', color: 'var(--muted)' }}
            >
              {category.productCount} products
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
