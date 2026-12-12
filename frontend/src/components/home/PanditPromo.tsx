'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, MapPin, Award, ArrowRight } from 'lucide-react';
import { formatPrice, Pandit } from '@/lib/mockData';
import { getPublicPandits, mapApiPandit } from '@/lib/api';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

export function PanditPromo() {
  const { lang } = useLangStore();
  const [featuredPandits, setFeaturedPandits] = useState<Pandit[]>([]);

  useEffect(() => {
    getPublicPandits()
      .then((res) => {
        if (res?.pandits && Array.isArray(res.pandits)) {
          setFeaturedPandits(res.pandits.slice(0, 3).map(mapApiPandit));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section className="py-10 md:py-14" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="pb-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-3 border-b border-stone-200 gap-2">
          <div>
            <div className="pb-divider mb-1.5 justify-start">
              <span className="text-sm font-semibold" style={{ color: 'var(--gold)' }}>
                🙏 {lang === 'hi' ? 'वैदिक सेवा' : 'Vedic Services'}
              </span>
            </div>
            <h2 className="pb-section-title">
              {t('section.bookPandit', lang)}
            </h2>
            <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--muted)' }}>
              Verified, background-checked Pandits experienced in Vedic rituals and shlokas
            </p>
          </div>

          <Link
            href="/pandits"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold hover:underline"
            style={{ color: 'var(--saffron)' }}
          >
            <span>{lang === 'hi' ? 'सभी पंडित देखें' : 'View All 6 Pandits'}</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Pandit Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredPandits.map((pandit) => (
            <div
              key={pandit.id}
              className="pb-card p-5 flex flex-col justify-between bg-white border border-stone-200 rounded-xl hover:shadow-md transition-shadow"
            >
              <div>
                {/* Top Profile */}
                <div className="flex items-start gap-3.5 mb-3">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[var(--gold)] shadow-sm shrink-0 bg-amber-50">
                    <Image
                      src={pandit.photo}
                      alt={pandit.name}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading font-bold text-base text-stone-900 truncate" style={{ color: 'var(--maroon)' }}>
                        {pandit.name}
                      </h3>
                      {pandit.isAvailable ? (
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          {t('pandit.available', lang)}
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">
                          {t('pandit.unavailable', lang)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-xs text-stone-500 mt-0.5">
                      <MapPin size={12} className="text-stone-400" />
                      <span className="truncate">{pandit.location}</span>
                    </div>

                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center text-amber-500">
                        <Star size={13} className="fill-amber-400 text-amber-400" />
                        <span className="text-xs font-bold ml-1 text-stone-800">{pandit.rating}</span>
                      </div>
                      <span className="text-stone-300">•</span>
                      <span className="text-xs text-stone-500 flex items-center gap-1">
                        <Award size={12} className="text-stone-400" />
                        {pandit.experience}+ yrs exp
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bio snippet */}
                <p className="text-xs text-stone-600 line-clamp-2 mb-3">
                  {pandit.bio}
                </p>

                {/* Specializations */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {pandit.specializations.slice(0, 3).map((spec) => (
                    <span
                      key={spec}
                      className="text-[11px] px-2 py-0.5 rounded-md font-medium"
                      style={{ backgroundColor: 'var(--cream-dark)', color: 'var(--brown)' }}
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Price & Action */}
              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-stone-400 uppercase tracking-wide block">Starting at</span>
                  <span className="font-bold text-base" style={{ color: 'var(--saffron)' }}>
                    {formatPrice(pandit.pricePerPooja)}
                  </span>
                </div>

                <Link
                  href={`/pandits/book?pandit=${pandit.id}`}
                  className="btn-primary text-xs py-1.5 px-3.5 rounded-lg shadow-sm"
                >
                  {t('pandit.book', lang)}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
