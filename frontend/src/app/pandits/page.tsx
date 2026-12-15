'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Search,
  Clock,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Check,
} from 'lucide-react';
import type { VedicCeremony } from '@/lib/ceremoniesData';
import { formatPrice } from '@/lib/mockData';
import { getPublicCeremonies } from '@/lib/api';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';
import { PageHeader } from '@/components/common/PageHeader';
import { SacredLoader } from '@/components/common/SacredLoader';

const CEREMONY_CATEGORIES = [
  { id: 'all', label: 'All Ceremonies' },
  { id: 'festival', label: 'Festival & Vrat' },
  { id: 'griha-pravesh', label: 'Griha Pravesh & Vastu' },
  { id: 'havan', label: 'Havan & Homam' },
  { id: 'sanskar', label: 'Sanskar' },
  { id: 'dosh-nivaran', label: 'Dosh Nivaran' },
  { id: 'daily', label: 'Daily & Special' },
];

function PoojaFirstDirectoryContent() {
  const { lang } = useLangStore();
  const [vedicCeremonies, setVedicCeremonies] = useState<VedicCeremony[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    getPublicCeremonies()
      .then((res) => {
        if (res?.ceremonies && Array.isArray(res.ceremonies)) {
          setVedicCeremonies(res.ceremonies);
        }
      })
      .catch(() => {});
  }, []);

  const filteredCeremonies = useMemo(() => {
    return vedicCeremonies.filter((c) => {
      if (selectedCategory !== 'all' && c.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          c.name.toLowerCase().includes(q) ||
          c.nameHi.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.deities.some((d) => d.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });
  }, [vedicCeremonies, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#FFF9EF] text-[#201B19]">
      <PageHeader
        breadcrumbs={[{ label: 'Book a Pandit', href: '/pandits' }]}
        eyebrow="STEP 1: CHOOSE YOUR SACRED POOJA • शास्त्रीय विधि विधान"
        title={t('section.bookPandit', lang)}
        subtitle="Select the pooja or ceremony you wish to perform, then choose an auspicious Muhurat date, time, and a verified Vedic Pandit of your preferred language."
        rightAction={
          <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-[#EED6B3] px-3.5 py-1.5 rounded-full text-xs text-[#B75A22] font-medium shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B75A22]" />
            <span>100% Background Verified Acharyas</span>
          </div>
        }
      />

      <div className="pb-container py-8 sm:py-12 space-y-6">
        {/* Step Progress Indicator */}
        <div className="bg-white rounded-2xl p-4 border border-[#EED6B3] shadow-2xs flex flex-wrap items-center justify-center sm:justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 font-bold text-[#B75A22]">
            <span className="w-6 h-6 rounded-full bg-[#B75A22] text-white flex items-center justify-center text-[11px]">1</span>
            <span>Select Pooja Ceremony</span>
          </div>
          <span className="text-stone-300 hidden sm:inline">→</span>
          <div className="flex items-center gap-2 text-stone-500 font-medium">
            <span className="w-6 h-6 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center text-[11px] font-bold">2</span>
            <span>Pick Auspicious Date, Time & Language</span>
          </div>
          <span className="text-stone-300 hidden sm:inline">→</span>
          <div className="flex items-center gap-2 text-stone-500 font-medium">
            <span className="w-6 h-6 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center text-[11px] font-bold">3</span>
            <span>Choose Matching Pandit & Book</span>
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#EED6B3] shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Satyanarayan, Griha Pravesh, Rudrabhishek..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#EED6B3] bg-[#FFF9EF] text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#B75A22]"
              />
            </div>
            <span className="text-xs text-stone-500 font-medium">
              Showing {filteredCeremonies.length} Vedic Ceremonies
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CEREMONY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 border transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#B75A22] text-white border-[#B75A22]'
                    : 'bg-[#FFF9EF] text-stone-700 border-[#EED6B3] hover:border-[#B75A22]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pooja Ceremonies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCeremonies.map((c) => (
            <Link
              key={c.id}
              href={`/pandits/book?ceremony=${encodeURIComponent(c.id)}`}
              className="group bg-white rounded-2xl border border-[#EED6B3] overflow-hidden shadow-sm hover:shadow-xl hover:border-[#B75A22]/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#FFF9EF] overflow-hidden">
                  <Image
                    src={c.image || '/assets/hero-sacred-home.jpg'}
                    alt={c.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#B75A22] text-white text-[10px] font-bold shadow-sm">
                    {c.categoryLabel}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-white/95 text-[#201B19] text-[10px] font-bold flex items-center gap-1 shadow-xs">
                    <Clock size={11} className="text-[#B75A22]" />
                    {c.duration}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <div>
                    <h3 className="font-serif font-bold text-lg text-[#201B19] group-hover:text-[#B75A22] transition-colors">
                      {c.name}
                    </h3>
                    <p className="text-xs text-[#B75A22] font-medium">{c.nameHi}</p>
                  </div>

                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {c.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {c.deities.slice(0, 3).map((d) => (
                      <span
                        key={d}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#FFF9EF] border border-[#EED6B3] text-stone-600"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-[#FFF9EF]/70 border-t border-[#EED6B3] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-stone-500 block">Dakshina starts at</span>
                  <span className="font-bold text-base text-[#B75A22]">
                    {formatPrice(c.priceWithoutSamagri)}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B75A22] text-white text-xs font-bold group-hover:bg-[#934317] transition-colors">
                  <span>Select Date & Book</span>
                  <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PanditsDirectoryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFF9EF]"><SacredLoader /></div>}>
      <PoojaFirstDirectoryContent />
    </Suspense>
  );
}
