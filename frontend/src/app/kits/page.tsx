'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search,
  Clock,
  ShieldCheck,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import { getPublicKits } from '@/lib/api';
import { formatPrice } from '@/lib/mockData';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';
import { PageHeader } from '@/components/common/PageHeader';
import { SacredLoader } from '@/components/common/SacredLoader';

interface CalendarKitItem {
  id: string;
  slug: string;
  name: string;
  nameHi: string;
  category: string;
  duration: string;
  description: string;
  imageUrl: string;
  basePrice: number;
  deities: string[];
  activeMonths: number[];
}

const KIT_CATEGORIES = [
  { id: 'all', label: 'All Kits' },
  { id: 'Festival Kits', label: 'Festival Kits' },
  { id: 'Vrat & Upvas', label: 'Vrat & Upvas' },
  { id: 'Havan & Homam', label: 'Havan & Homam' },
  { id: 'Daily & Vrat', label: 'Daily & Vrat' },
  { id: 'Griha Pravesh', label: 'Griha Pravesh' },
];

function PoojaKitsDirectoryContent() {
  const { lang } = useLangStore();
  const [kitsList, setKitsList] = useState<CalendarKitItem[]>([]);
  const [currentMonthName, setCurrentMonthName] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let active = true;
    getPublicKits()
      .then((res) => {
        if (!active) return;
        if (res?.currentMonthName) setCurrentMonthName(res.currentMonthName);
        if (res?.kits && Array.isArray(res.kits)) {
          const mapped: CalendarKitItem[] = res.kits.map((k: any) => {
            const comps = Array.isArray(k.components) ? k.components : [];
            const computedBase = comps.reduce(
              (sum: number, c: any) => sum + Number(c.price || 0) * Number(c.defaultQty || c.quantity || 1),
              0
            );
            return {
              id: k.slug || k._id,
              slug: k.slug || k._id,
              name: k.name || 'Sacred Pooja Kit',
              nameHi: k.nameHi || k.name || 'पूजा किट',
              category: k.category || 'Daily & Vrat',
              duration: k.duration || k.estimatedDuration || '2 – 3 Hours',
              description: k.description || '',
              imageUrl: k.imageUrl || k.image || '/assets/products/satyanarayan-pooja-kit.jpg',
              basePrice: Number(k.basePrice ?? k.price ?? (computedBase || 699)),
              deities: Array.isArray(k.deities) && k.deities.length > 0 ? k.deities : [k.occasion || 'Sacred Pooja'],
              activeMonths: Array.isArray(k.activeMonths) ? k.activeMonths : [],
            };
          });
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

  const filteredKits = useMemo(() => {
    return kitsList.filter((k) => {
      if (selectedCategory !== 'all' && k.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          k.name.toLowerCase().includes(q) ||
          k.nameHi.toLowerCase().includes(q) ||
          k.description.toLowerCase().includes(q) ||
          k.deities.some((d) => d.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });
  }, [kitsList, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#201B19]">
      <PageHeader
        breadcrumbs={[{ label: 'Pooja Kits', href: '/kits' }]}
        eyebrow={
          currentMonthName
            ? `SACRED CALENDAR · ${currentMonthName.toUpperCase()} KITS`
            : 'HANDCRAFTED SACRED BUNDLES'
        }
        title={t('kit.builder', lang)}
        subtitle="Curated all-inclusive pooja kits tailored to this month's sacred calendar. Customize samagri, schedule delivery, and add flowers or a verified Pandit."
        rightAction={
          <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-[#E8DFD2] px-3.5 py-1.5 rounded-full text-xs text-[#8F1D21] font-medium shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B78332]" />
            <span>100% Pure Vedic Samagri</span>
          </div>
        }
      />

      <div className="pb-container py-8 sm:py-12 space-y-6">
        {/* Search & Category Filter (Matching /pandits layout) */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E8DFD2] shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Satyanarayan, Griha Pravesh, Sankranti..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
              />
            </div>
            <span className="text-xs text-stone-500 font-medium flex items-center gap-1.5">
              <Calendar size={13} className="text-[#8F1D21]" />
              <span>
                Showing {filteredKits.length} Pooja {filteredKits.length === 1 ? 'Kit' : 'Kits'}
                {currentMonthName ? ` for ${currentMonthName}` : ''}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {KIT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 border transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#8F1D21] text-white border-[#8F1D21]'
                    : 'bg-[#FAF7F0] text-stone-700 border-[#E8DFD2] hover:border-[#8F1D21]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pooja Kits 3-Column Card Grid */}
        {loading ? (
          <SacredLoader />
        ) : filteredKits.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E8DFD2] p-12 text-center text-sm text-stone-500">
            No Pooja Kits found matching your filters for this month.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-fade-up">
            {filteredKits.map((k) => (
              <Link
                key={k.id}
                href={`/kits/book?kit=${encodeURIComponent(k.slug || k.id)}`}
                className="group bg-white rounded-2xl border border-[#E8DFD2] overflow-hidden shadow-sm hover:shadow-xl hover:border-[#8F1D21]/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[#FAF7F0] overflow-hidden">
                    <Image
                      src={k.imageUrl}
                      alt={k.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#8F1D21] text-white text-[10px] font-bold shadow-sm">
                      {k.category}
                    </span>
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-white/95 text-[#201B19] text-[10px] font-bold flex items-center gap-1 shadow-xs">
                      <Clock size={11} className="text-[#8F1D21]" />
                      {k.duration}
                    </span>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div>
                      <h3 className="font-serif font-bold text-lg text-[#201B19] group-hover:text-[#8F1D21] transition-colors">
                        {k.name}
                      </h3>
                      <p className="text-xs text-[#8F1D21] font-medium">{k.nameHi}</p>
                    </div>

                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {k.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {k.deities.slice(0, 3).map((d) => (
                        <span
                          key={d}
                          className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#FAF7F0] border border-[#E8DFD2] text-stone-600"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-[#FAF7F0]/70 border-t border-[#E8DFD2] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-stone-500 block">Kit starts at</span>
                    <span className="font-bold text-base text-[#8F1D21]">
                      {formatPrice(k.basePrice)}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8F1D21] text-white text-xs font-bold group-hover:bg-[#761519] transition-colors">
                    <span>Book Now</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PoojaKitsDirectoryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF7F0]"><SacredLoader /></div>}>
      <PoojaKitsDirectoryContent />
    </Suspense>
  );
}
