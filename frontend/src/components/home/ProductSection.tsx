'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { Product } from '@/lib/mockData';
import { ProductCard } from '@/components/products/ProductCard';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

interface ProductSectionProps {
  title: string;
  titleHi?: string;
  products: Product[];
  viewAllLink?: string;
  badge?: string;
  subtitle?: string;
}

export function ProductSection({
  title,
  titleHi,
  products,
  viewAllLink = '/products',
  badge,
  subtitle,
}: ProductSectionProps) {
  const { lang } = useLangStore();
  const displayTitle = lang === 'hi' && titleHi ? titleHi : title;

  if (!products || products.length === 0) return null;

  return (
    <section className="py-8 md:py-12">
      <div className="pb-container">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-stone-200 gap-2">
          <div>
            {badge && (
              <span className="pb-badge pb-badge-saffron mb-1.5 inline-block">
                {badge}
              </span>
            )}
            <h2 className="pb-section-title text-xl sm:text-2xl md:text-3xl">
              {displayTitle}
            </h2>
            {subtitle && (
              <p className="text-xs sm:text-sm text-stone-600 mt-0.5" style={{ color: 'var(--muted)' }}>
                {subtitle}
              </p>
            )}
          </div>

          <Link
            href={viewAllLink}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold hover:underline group"
            style={{ color: 'var(--saffron)' }}
          >
            <span>{t('common.viewAll', lang)}</span>
            <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
