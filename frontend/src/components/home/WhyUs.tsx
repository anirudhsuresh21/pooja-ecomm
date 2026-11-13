'use client';

import { ShieldCheck, Truck, UserCheck, RotateCcw } from 'lucide-react';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

export function WhyUs() {
  const { lang } = useLangStore();

  const features = [
    {
      icon: ShieldCheck,
      title: t('whyUs.1.title', lang),
      desc: t('whyUs.1.desc', lang),
    },
    {
      icon: Truck,
      title: t('whyUs.2.title', lang),
      desc: t('whyUs.2.desc', lang),
    },
    {
      icon: UserCheck,
      title: t('whyUs.3.title', lang),
      desc: t('whyUs.3.desc', lang),
    },
    {
      icon: RotateCcw,
      title: t('whyUs.4.title', lang),
      desc: t('whyUs.4.desc', lang),
    },
  ];

  return (
    <section className="py-12 md:py-16 border-t border-b" style={{ backgroundColor: 'var(--cream-dark)', borderColor: 'var(--border)' }}>
      <div className="pb-container">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="pb-divider mb-2">
            <span className="om-decoration">ॐ</span>
          </div>
          <h2 className="pb-section-title">
            {t('section.whyUs', lang)}
          </h2>
          <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--muted)' }}>
            Preserving Indian Vedic traditions through uncompromising authenticity and devotion
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-xl bg-white border flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow"
                style={{ borderColor: 'var(--border)' }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-4 text-white shadow-sm"
                  style={{ backgroundColor: 'var(--saffron)' }}
                >
                  <Icon size={24} />
                </div>
                <h3 className="font-heading font-bold text-base mb-2" style={{ color: 'var(--maroon)' }}>
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
