'use client';

import { useState, useEffect } from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';
import { getPublicReviews } from '@/lib/api';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

export function ReviewsSection() {
  const { lang } = useLangStore();
  const [sampleReviews, setSampleReviews] = useState<any[]>([]);

  useEffect(() => {
    getPublicReviews()
      .then((res) => {
        if (res?.reviews && Array.isArray(res.reviews)) {
          setSampleReviews(
            res.reviews.slice(0, 4).map((r: any) => ({
              id: r._id || r.id,
              rating: r.rating || 5,
              title: r.title || 'Sacred Offering Review',
              body: r.comment || r.body || '',
              userName: r.userName || 'Verified Devotee',
              location: r.location || '',
              avatar: (r.userName || 'D')[0].toUpperCase(),
              date: r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-IN') : 'Recent',
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section className="py-12 md:py-16" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="pb-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="pb-divider mb-2">
            <span className="text-sm font-semibold" style={{ color: 'var(--gold)' }}>
              ⭐ 5-STAR DEVOTEE EXPERIENCE ⭐
            </span>
          </div>
          <h2 className="pb-section-title">
            {t('section.reviews', lang)}
          </h2>
          <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--muted)' }}>
            Thousands of families across India trust Pooja Bhandar for their sacred ceremonies
          </p>
        </div>

        {/* Reviews 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sampleReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-5 sm:p-6 rounded-xl bg-white border shadow-sm relative flex flex-col justify-between"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                {/* Rating + Quote Icon */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        className={i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}
                      />
                    ))}
                  </div>
                  <Quote size={20} className="text-stone-300" />
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-base mb-1.5" style={{ color: 'var(--maroon)' }}>
                  {rev.title}
                </h3>

                {/* Body */}
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-4">
                  "{rev.body}"
                </p>
              </div>

              {/* Author row */}
              <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white"
                    style={{ backgroundColor: 'var(--maroon)' }}
                  >
                    {rev.avatar}
                  </div>
                  <div>
                    <span className="font-bold text-stone-900 block">{rev.userName}</span>
                    <span className="text-stone-400 text-[11px]">{rev.location}</span>
                  </div>
                </div>

                {rev.verified && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                    <CheckCircle size={12} />
                    <span>{t('common.verified', lang)}</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
