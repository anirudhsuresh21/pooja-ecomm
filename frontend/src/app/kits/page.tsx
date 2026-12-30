'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { getPublicKits } from '@/lib/api';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';
import { PageHeader } from '@/components/common/PageHeader';
import { SacredLoader } from '@/components/common/SacredLoader';
import type { PoojaKit } from '@/lib/mockData';

export default function PoojaKitsDirectoryPage() {
  const { lang } = useLangStore();
  const [kitsList, setKitsList] = useState<PoojaKit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getPublicKits()
      .then((res) => {
        if (!active) return;
        if (res?.kits && Array.isArray(res.kits)) {
          const mapped: PoojaKit[] = res.kits.map((k: any) => ({
            id: k.slug || k._id,
            name: k.name || 'Sacred Pooja Kit',
            nameHi: k.nameHi || k.name || 'पूजा किट',
            slug: k.slug || k._id,
            occasion: k.occasion || 'Daily & Festival',
            description: k.description || '',
            imageUrl: k.imageUrl || k.image || '/assets/products/satyanarayan-pooja-kit.jpg',
            basePrice: Number(k.basePrice ?? k.price ?? 699),
            estimatedDuration: k.estimatedDuration || '60-90 mins',
            components: [],
          }));
          setKitsList(mapped);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#201B19]">
      <PageHeader
        eyebrow="HANDCRAFTED SACRED BUNDLES"
        title={t('kit.builder', lang)}
        subtitle="Select your sacred pooja kit to customize samagri, schedule delivery date & time, and book with flowers or a verified Vedic Pandit."
        breadcrumbs={[{ label: 'Pooja Kits', href: '/kits' }]}
      />

      <div className="pb-container py-8 sm:py-12">
        {loading ? (
          <SacredLoader />
        ) : kitsList.length === 0 ? (
          <p className="text-center text-sm text-stone-500 py-12">
            No Pooja Kits available right now.
          </p>
        ) : (
          /* Vertical Layout: Pooja Pic, Name & Book Now button */
          <div className="max-w-3xl mx-auto flex flex-col gap-5 pb-fade-up">
            {kitsList.map((kit) => (
              <div
                key={kit.id}
                className="bg-white rounded-2xl border border-[#E8DFD2] shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col sm:flex-row items-stretch"
              >
                {/* Pooja Pic */}
                <div className="relative w-full sm:w-56 h-52 sm:h-auto shrink-0 bg-[#FAF7F0]">
                  <Image
                    src={kit.imageUrl}
                    alt={kit.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Name & Book Now */}
                <div className="flex-1 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#8F1D21]">
                      {lang === 'hi' && kit.nameHi ? kit.nameHi : kit.name}
                    </h2>
                    {kit.nameHi && kit.nameHi !== kit.name && (
                      <p className="text-xs font-medium text-[#B78332] mt-0.5">
                        {lang === 'hi' ? kit.name : kit.nameHi}
                      </p>
                    )}
                  </div>

                  <Link
                    href={`/kits/book?kit=${encodeURIComponent(kit.slug || kit.id)}`}
                    className="btn-primary px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 shadow-sm hover:shadow-md transition-all"
                  >
                    <span>Book Now</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
