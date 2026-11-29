'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Star,
  MapPin,
  Calendar,
  Clock,
  Award,
  BookOpen,
  ShieldCheck,
  Check,
  ArrowRight,
  Sparkles,
  Layers,
} from 'lucide-react';
import { pandits, formatPrice } from '@/lib/mockData';
import type { Pandit } from '@/lib/mockData';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';
import { PageHeader } from '@/components/common/PageHeader';

function PanditBookingContent() {
  const { lang } = useLangStore();

  // Filter State for directory
  const [languageFilter, setLanguageFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  const filteredPandits = useMemo(() => {
    return pandits.filter((p) => {
      if (languageFilter !== 'all' && !p.languages.includes(languageFilter)) return false;
      if (locationFilter !== 'all' && !p.location.toLowerCase().includes(locationFilter.toLowerCase())) return false;
      return true;
    });
  }, [languageFilter, locationFilter]);

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#201B19]">
      <PageHeader
        breadcrumbs={[
          { label: 'Book a Pandit', href: '/pandits' },
        ]}
        eyebrow="VERIFIED VEDIC ACHARYAS • शास्त्रीय विधि विधान"
        title={t('section.bookPandit', lang)}
        subtitle="Connect with experienced, background-verified Vedic Pandits for Griha Pravesh, Satyanarayan Vrat, Vivah ceremonies, Rudrabhishek, and festival rituals."
        rightAction={
          <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-[#E8DFD2] px-3.5 py-1.5 rounded-full text-xs text-[#8F1D21] font-medium shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B78332]" />
            <span>100% Background Verified</span>
          </div>
        }
      />

      <div className="pb-container py-8 sm:py-12">
        {/* Vedic Ceremony Booking Banner */}
        <div className="mb-10 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#F4ECE1] via-white to-[#FCECE8] border border-[#E8DFD2] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#B78332] uppercase tracking-[0.16em] bg-white px-2.5 py-1 rounded-full border border-[#E8DFD2]">
              <Sparkles size={12} />
              <span>VEDIC CEREMONY & PANDIT BOOKING</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#8F1D21]">
              Plan Your Vedic Ceremony with Complete Samagri
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed">
              Explore 52 sacred Vedic ceremonies (Satyanarayan, Griha Pravesh, Rudrabhishek, Chandi Havan). Schedule auspicious date & time, choose certified Gurukul Acharyas, and book with or without our certified 100% pure samagri kit.
            </p>
          </div>

          <Link
            href="/pandits/book"
            className="btn-primary py-3.5 px-8 text-xs sm:text-sm font-bold rounded-full shadow-lg hover:shadow-xl transition-all shrink-0 flex items-center gap-2"
          >
            <span>Browse Ceremonies & Book</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Directory Filter Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border mb-8 flex flex-wrap items-center justify-between gap-4 text-xs shadow-xs" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-bold text-stone-700">Filter By:</span>

            {/* Language filter */}
            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
              className="p-2 rounded-xl border border-[#E8DFD2] bg-stone-50 font-medium cursor-pointer"
            >
              <option value="all">All Languages</option>
              <option value="Hindi">Hindi</option>
              <option value="Sanskrit">Sanskrit</option>
              <option value="Tamil">Tamil</option>
              <option value="Telugu">Telugu</option>
              <option value="Gujarati">Gujarati</option>
              <option value="Marathi">Marathi</option>
            </select>

            {/* Location filter */}
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="p-2 rounded-xl border border-[#E8DFD2] bg-stone-50 font-medium cursor-pointer"
            >
              <option value="all">All Locations</option>
              <option value="Varanasi">Varanasi</option>
              <option value="Ayodhya">Ayodhya</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Ahmedabad">Ahmedabad</option>
              <option value="Pune">Pune</option>
              <option value="Ujjain">Ujjain</option>
            </select>
          </div>

          <span className="text-stone-500 font-medium">
            Showing {filteredPandits.length} of {pandits.length} Verified Acharyas
          </span>
        </div>

        {/* Pandit Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPandits.map((pandit) => (
            <div
              key={pandit.id}
              className="bg-white rounded-3xl border overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="p-5 sm:p-6 space-y-4">
                {/* Pandit Header */}
                <div className="flex items-start gap-4">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-stone-100 shrink-0 border border-stone-200">
                    <Image
                      src={pandit.photo}
                      alt={pandit.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 truncate">
                        {pandit.name}
                      </h3>
                      <div className="flex items-center text-amber-500 shrink-0 text-xs">
                        <Star size={13} className="fill-amber-400 text-amber-400" />
                        <span className="font-bold ml-1 text-stone-800">{pandit.rating}</span>
                      </div>
                    </div>

                    <p className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                      <MapPin size={12} className="text-[#B78332]" />
                      <span className="truncate">{pandit.location}</span>
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[11px] font-semibold text-[#8F1D21] bg-[#FCECE8] px-2 py-0.5 rounded-md">
                        {pandit.experience}+ yrs exp
                      </span>
                      <span className="text-[10px] text-stone-400">
                        {pandit.reviewCount} Reviews
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                  {pandit.bio}
                </p>

                {/* Languages */}
                <div>
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1">
                    Languages
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {pandit.languages.map((langItem) => (
                      <span
                        key={langItem}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 font-medium"
                      >
                        {langItem}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Available Services */}
                <div>
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1.5">
                    Available Ceremonies
                  </span>
                  <div className="space-y-1">
                    {pandit.availableServices.slice(0, 3).map((srv) => (
                      <div
                        key={srv.name}
                        className="flex items-center justify-between text-xs py-1 border-b border-stone-50 text-stone-700"
                      >
                        <span className="truncate pr-2">{srv.name}</span>
                        <span className="font-semibold text-stone-900 shrink-0">
                          {formatPrice(srv.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer: Price & Direct Page Booking CTA (No popup window!) */}
              <div className="p-4 sm:p-5 bg-stone-50/70 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-stone-500 block leading-tight">Dakshina from</span>
                  <span className="text-base font-bold text-[#8F1D21]">
                    {formatPrice(pandit.pricePerPooja)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/pandits/${pandit.id}`}
                    className="py-2 px-3 text-xs font-semibold text-stone-700 hover:text-stone-900 border border-stone-200 rounded-xl hover:bg-white transition-all flex items-center gap-1 shadow-2xs"
                  >
                    <span>View more</span>
                    <ArrowRight size={13} />
                  </Link>

                  <Link
                    href={`/pandits/${pandit.id}`}
                    className="btn-primary text-xs py-2 px-3.5 font-bold shadow-sm flex items-center gap-1.5 rounded-xl"
                  >
                    <Calendar size={13} />
                    <span>{t('pandit.book', lang)}</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PanditsPage() {
  return (
    <Suspense fallback={<div className="pb-container py-16 text-center text-sm">Loading Pandits directory...</div>}>
      <PanditBookingContent />
    </Suspense>
  );
}
