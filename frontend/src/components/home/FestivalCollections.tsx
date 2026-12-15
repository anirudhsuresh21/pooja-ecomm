'use client';

import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

const FESTIVAL_LINKS = [
  { id: 'fest-1', name: 'Diwali', nameHi: 'दीपावली', slug: 'diwali', description: 'Lakshmi-Ganesh idols, diyas, rangoli & puja thalis', color: '#B75A22' },
  { id: 'fest-2', name: 'Navratri', nameHi: 'नवरात्रि', slug: 'navratri', description: 'Durga puja essentials, jau, chunri & akhand jyoti', color: '#B75A22' },
  { id: 'fest-3', name: 'Ganesh Chaturthi', nameHi: 'गणेश चतुर्थी', slug: 'ganesh', description: 'Eco-friendly Ganesh idols, durva, modak thalis', color: '#C2591B' },
  { id: 'fest-4', name: 'Maha Shivratri', nameHi: 'महाशिवरात्रि', slug: 'shivratri', description: 'Bilva patra, rudrabhishek samagri & bhasma', color: '#3F4F44' },
  { id: 'fest-5', name: 'Griha Pravesh', nameHi: 'गृह प्रवेश', slug: 'griha-pravesh', description: 'Vastu shanti kalash, havan samagri & torans', color: '#7D3C12' },
];

export function FestivalCollections() {
  const { lang } = useLangStore();
  const festivalCollections = FESTIVAL_LINKS;

  return (
    <section className="py-10 md:py-14" style={{ backgroundColor: 'rgba(201, 168, 76, 0.06)' }}>
      <div className="pb-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="pb-divider mb-2">
            <span className="text-lg" style={{ color: 'var(--gold)' }}>✨ ॐ ✨</span>
          </div>
          <h2 className="pb-section-title">
            {t('section.festivals', lang)}
          </h2>
          <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--muted)' }}>
            Curated samagri, decorative diyas, and ceremonial sets blessed for Indian festivals
          </p>
        </div>

        {/* Festival Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {festivalCollections.map((fest) => {
            const name = lang === 'hi' ? fest.nameHi : fest.name;
            return (
              <Link
                key={fest.id}
                href={`/products?festival=${fest.slug}`}
                className="group relative rounded-xl p-4 sm:p-5 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid var(--border)',
                }}
              >
                {/* Decorative Accent Ribbon */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5"
                  style={{ backgroundColor: fest.color }}
                />

                <div>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3 text-lg" style={{ backgroundColor: `${fest.color}15`, color: fest.color }}>
                    <Sparkles size={20} />
                  </div>
                  <h3 className="font-heading font-bold text-base sm:text-lg mb-1" style={{ color: 'var(--maroon)' }}>
                    {name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-stone-500 line-clamp-2">
                    {fest.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold" style={{ color: fest.color }}>
                  <span>{t('common.shopNow', lang)}</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
