'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  MapPin,
  Star,
  Award,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  Package,
  Layers,
  Video,
  Play,
  FileText,
  UserCheck,
  Phone,
  Home,
  CheckCheck
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { pandits, formatPrice, Pandit } from '@/lib/mockData';
import { vedicCeremonies, getCeremonyById, VedicCeremony } from '@/lib/ceremoniesData';

function PanditBookingFlow() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const paramPanditId = searchParams.get('pandit');
  const paramCeremonyId = searchParams.get('ceremony');

  // Step state: 1 (Ceremony), 2 (Date/Time/Lang), 3 (Pandit), 4 (Profile & Samagri), 5 (Confirmed)
  const initialStep = paramPanditId ? 2 : paramCeremonyId ? 2 : 1;
  const [currentStep, setCurrentStep] = useState<number>(initialStep);

  // Form State
  const [selectedCeremony, setSelectedCeremony] = useState<VedicCeremony>(() => {
    return (paramCeremonyId && getCeremonyById(paramCeremonyId)) || vedicCeremonies[0];
  });

  const [selectedPandit, setSelectedPandit] = useState<Pandit>(() => {
    return (paramPanditId && pandits.find(p => p.id === paramPanditId)) || pandits[0];
  });

  const [bookingDate, setBookingDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split('T')[0];
  });

  const [timeSlot, setTimeSlot] = useState<string>('Morning Muhurat (07:00 AM – 09:30 AM)');
  const [language, setLanguage] = useState<string>('Hindi');
  const [customerName, setCustomerName] = useState<string>('Anirudh Sharma');
  const [customerPhone, setCustomerPhone] = useState<string>('9876543210');
  const [addressLine, setAddressLine] = useState<string>('B-42, Devotee Enclave, Sector 15');
  const [city, setCity] = useState<string>('Noida');
  const [pincode, setPincode] = useState<string>('201301');
  const [gotra, setGotra] = useState<string>('Kashyap');
  const [specialNeeds, setSpecialNeeds] = useState<string>('');

  // Samagri Option: 'with-samagri' | 'without-samagri'
  const [samagriChoice, setSamagriChoice] = useState<'with-samagri' | 'without-samagri'>('with-samagri');

  // Filter for Step 1 Ceremonies
  const [ceremonyCategory, setCeremonyCategory] = useState<string>('all');
  const [ceremonySearch, setCeremonySearch] = useState<string>('');

  // Confirmation Record
  const [bookingRefId, setBookingRefId] = useState<string | null>(null);

  // Price calculations
  const dakshinaPrice = selectedPandit.pricePerPooja || selectedCeremony.priceWithoutSamagri;
  const samagriCost = samagriChoice === 'with-samagri' ? (selectedCeremony.priceWithSamagri - selectedCeremony.priceWithoutSamagri) : 0;
  const grandTotal = dakshinaPrice + samagriCost;

  const filteredCeremonies = useMemo(() => {
    return vedicCeremonies.filter(c => {
      if (ceremonyCategory !== 'all' && c.category !== ceremonyCategory) return false;
      if (ceremonySearch.trim()) {
        const q = ceremonySearch.toLowerCase();
        return c.name.toLowerCase().includes(q) || c.nameHi.toLowerCase().includes(q);
      }
      return true;
    });
  }, [ceremonyCategory, ceremonySearch]);

  const handleFinalBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const newRefId = `PB-VEDIC-${Date.now().toString().slice(-6)}`;
    const record = {
      bookingId: newRefId,
      ceremonyId: selectedCeremony.id,
      ceremonyName: selectedCeremony.name,
      ceremonyNameHi: selectedCeremony.nameHi,
      panditId: selectedPandit.id,
      panditName: selectedPandit.name,
      panditLocation: selectedPandit.location,
      date: bookingDate,
      timeSlot,
      language,
      samagriOption: samagriChoice,
      dakshina: dakshinaPrice,
      samagriCost,
      totalAmount: grandTotal,
      customerName,
      customerPhone,
      venueAddress: `${addressLine}, ${city} - ${pincode}`,
      gotra,
      specialNeeds,
      status: 'confirmed',
      bookedAt: new Date().toISOString(),
    };

    const existing = JSON.parse(localStorage.getItem('pb-bookings') || '[]');
    localStorage.setItem('pb-bookings', JSON.stringify([record, ...existing]));

    setBookingRefId(newRefId);
    setCurrentStep(5);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#201B19]">
      {/* Dedicated Page Header */}
      <PageHeader
        eyebrow="VERIFIED VEDIC CEREMONIES • शास्त्रीय विधि विधान"
        title="Vedic Pandit & Ceremony Booking"
        subtitle="Book authentic certified Vedic Pandits with itemized Pooja Samagri kits. Transparent dakshina, muhurat scheduling, and zero popup interruptions."
        breadcrumbs={[
          { label: 'Pandits', href: '/pandits' },
          { label: 'Ceremony Booking' },
        ]}
        rightAction={
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-2xl border border-[#E8DFD2] shadow-sm text-xs">
            <ShieldCheck size={18} className="text-[#16A34A]" />
            <div>
              <p className="font-bold text-[#201B19]">100% Verified Acharyas</p>
              <p className="text-[10px] text-stone-500">Gurukul Trained Vedic Priests</p>
            </div>
          </div>
        }
      />

      {/* Main Container */}
      <div className="pb-container py-8 sm:py-12">

        {/* ══════════════════════════════════════════════════════════════
            STEPPER PROGRESS BAR (Major Ecommerce Style)
           ══════════════════════════════════════════════════════════════ */}
        {currentStep < 5 && (
          <div className="mb-10 max-w-4xl mx-auto">
            <div className="grid grid-cols-4 gap-2 sm:gap-4 relative">
              {[
                { step: 1, title: '1. Select Ceremony', subtitle: 'Pooja Type' },
                { step: 2, title: '2. Muhurat & Date', subtitle: 'Time & Language' },
                { step: 3, title: '3. Choose Pandit', subtitle: 'Verified Acharya' },
                { step: 4, title: '4. Samagri & Book', subtitle: 'With / Without' },
              ].map((item) => {
                const isActive = currentStep === item.step;
                const isPassed = currentStep > item.step;

                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => {
                      if (item.step < currentStep) setCurrentStep(item.step);
                    }}
                    className={`flex flex-col items-center text-center p-3 sm:p-4 rounded-2xl border transition-all ${
                      isActive
                        ? 'bg-white border-[#8F1D21] ring-2 ring-[#8F1D21]/20 shadow-sm'
                        : isPassed
                        ? 'bg-[#F4ECE1] border-[#B78332] cursor-pointer hover:bg-white'
                        : 'bg-white/50 border-stone-200 opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1.5 ${
                        isActive
                          ? 'bg-[#8F1D21] text-white'
                          : isPassed
                          ? 'bg-[#16A34A] text-white'
                          : 'bg-stone-200 text-stone-600'
                      }`}
                    >
                      {isPassed ? <Check size={14} /> : item.step}
                    </div>
                    <span className="font-bold text-xs sm:text-sm text-[#201B19] leading-tight">
                      {item.title}
                    </span>
                    <span className="text-[10px] text-stone-500 hidden sm:block mt-0.5">
                      {item.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            STEP 1: SELECT VEDIC CEREMONY (Wireframe Page 1)
           ══════════════════════════════════════════════════════════════ */}
        {currentStep === 1 && (
          <div className="space-y-6 max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 sm:p-6 rounded-3xl border border-[#E8DFD2] shadow-sm">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#B78332] block">
                  STEP 1 OF 4 • RITUAL SELECTION
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#8F1D21] mt-0.5">
                  Select Your Sacred Pooja or Ceremony
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 mt-1">
                  Choose from 52 authentic Vedic rituals, havans, and family sanskars.
                </p>
              </div>

              {/* Search & Category Filter */}
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  placeholder="Search Satyanarayan, Griha Pravesh..."
                  value={ceremonySearch}
                  onChange={(e) => setCeremonySearch(e.target.value)}
                  className="p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#8F1D21] w-full sm:w-64"
                />
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {[
                { id: 'all', label: 'All Ceremonies' },
                { id: 'festival', label: 'Festivals & Vrat' },
                { id: 'griha-pravesh', label: 'Griha Pravesh & Vastu' },
                { id: 'havan', label: 'Havan & Yagya' },
                { id: 'sanskar', label: 'Family Sanskar' },
                { id: 'dosh-nivaran', label: 'Dosh Nivaran' },
              ].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCeremonyCategory(c.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                    ceremonyCategory === c.id
                      ? 'bg-[#8F1D21] text-white shadow-sm'
                      : 'bg-white text-stone-700 border border-[#E8DFD2] hover:bg-stone-50'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {/* Grid of Ceremonies */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCeremonies.map((ceremony) => (
                <div
                  key={ceremony.id}
                  className="bg-white rounded-3xl border border-[#E8DFD2] overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Ceremony Thumbnail */}
                    <div className="relative aspect-[16/10] bg-stone-100 overflow-hidden">
                      <Image
                        src={ceremony.image}
                        alt={ceremony.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                        {ceremony.categoryLabel}
                      </div>
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-[#8F1D21] text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                        <Clock size={12} />
                        <span>{ceremony.duration}</span>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-5 space-y-3">
                      <div>
                        <h3 className="font-serif text-lg font-bold text-[#201B19] group-hover:text-[#8F1D21] transition-colors leading-snug">
                          {ceremony.name}
                        </h3>
                        <p className="text-xs text-[#B78332] font-semibold mt-0.5">
                          {ceremony.nameHi}
                        </p>
                      </div>

                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                        {ceremony.description}
                      </p>

                      {/* Deities & Samagri Preview */}
                      <div className="pt-2 border-t border-stone-100 flex flex-wrap gap-1.5">
                        {ceremony.deities.map((d) => (
                          <span
                            key={d}
                            className="text-[10px] font-medium bg-[#FAF7F0] text-stone-700 px-2 py-0.5 rounded-md border border-[#E8DFD2]"
                          >
                            🕉️ {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing & CTA */}
                  <div className="p-5 pt-0">
                    <div className="flex items-center justify-between pb-3 text-xs">
                      <div>
                        <span className="text-[10px] text-stone-500 block">Dakshina from</span>
                        <span className="text-base font-bold text-[#8F1D21]">
                          {formatPrice(ceremony.priceWithoutSamagri)}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-stone-500 block">With Samagri Kit</span>
                        <span className="text-xs font-semibold text-stone-700">
                          {formatPrice(ceremony.priceWithSamagri)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCeremony(ceremony);
                        setCurrentStep(2);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full btn-primary py-2.5 px-4 text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-sm"
                    >
                      <span>Book Ceremony (Step 2)</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            STEP 2: DATE, TIME & LANGUAGE (Wireframe Page 2)
           ══════════════════════════════════════════════════════════════ */}
        {currentStep === 2 && (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
            {/* Selected Ceremony Summary Card */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E8DFD2] shadow-sm flex flex-col sm:flex-row items-center gap-6">
              <div className="relative w-full sm:w-44 aspect-[4/3] rounded-2xl overflow-hidden shrink-0 border border-[#E8DFD2]">
                <Image
                  src={selectedCeremony.image}
                  alt={selectedCeremony.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 space-y-2 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#B78332] uppercase tracking-wider bg-[#F4ECE1] px-2.5 py-0.5 rounded-full">
                  <span>Selected Ritual</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#8F1D21]">
                  {selectedCeremony.name}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {selectedCeremony.description}
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-stone-500 pt-1">
                  <span className="flex items-center gap-1 font-semibold text-stone-800">
                    <Clock size={13} className="text-[#B78332]" />
                    {selectedCeremony.duration}
                  </span>
                  <span>•</span>
                  <span>Base Dakshina: <strong>{formatPrice(selectedCeremony.priceWithoutSamagri)}</strong></span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="text-xs text-[#8F1D21] font-bold hover:underline shrink-0"
              >
                Change Ritual
              </button>
            </div>

            {/* Date, Time, Language & Address Form */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD2] shadow-sm space-y-6">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#201B19]">
                  Schedule Muhurat & Ceremony Details
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Choose your preferred auspicious date, language of recitation, and venue address.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                {/* Date Picker */}
                <div>
                  <label className="block font-bold text-stone-800 mb-1.5">
                    Select Ceremony Date (dd/mm/yyyy) *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
                    />
                  </div>
                  <span className="text-[10px] text-[#16A34A] block mt-1">
                    ✓ Auspicious Shubha Muhurat verification included
                  </span>
                </div>

                {/* Time Slot Picker */}
                <div>
                  <label className="block font-bold text-stone-800 mb-1.5">
                    Select Time Slot (00:00 am/pm) *
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
                  >
                    <option value="Dawn Aarti (06:00 AM – 08:30 AM)">Dawn Aarti (06:00 AM – 08:30 AM)</option>
                    <option value="Morning Muhurat (07:00 AM – 09:30 AM)">Morning Muhurat (07:00 AM – 09:30 AM)</option>
                    <option value="Mid-Day Muhurat (10:30 AM – 01:00 PM)">Mid-Day Muhurat (10:30 AM – 01:00 PM)</option>
                    <option value="Afternoon Puja (02:30 PM – 05:00 PM)">Afternoon Puja (02:30 PM – 05:00 PM)</option>
                    <option value="Evening Sandhya (06:00 PM – 08:30 PM)">Evening Sandhya (06:00 PM – 08:30 PM)</option>
                  </select>
                </div>

                {/* Language Dropdown */}
                <div>
                  <label className="block font-bold text-stone-800 mb-1.5">
                    Ceremony Recitation Language *
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
                  >
                    <option value="Hindi">Hindi & Sanskrit (हिंदी व संस्कृत)</option>
                    <option value="Sanskrit">Vedic Sanskrit Only (वैदिक संस्कृत)</option>
                    <option value="Marathi">Marathi (मराठी)</option>
                    <option value="Gujarati">Gujarati (ગુજરાતી)</option>
                    <option value="Tamil">Tamil (தமிழ்)</option>
                    <option value="Telugu">Telugu (తెలుగు)</option>
                    <option value="Bengali">Bengali (বাংলা)</option>
                  </select>
                </div>

                {/* Gotra & Family Tradition */}
                <div>
                  <label className="block font-bold text-stone-800 mb-1.5">
                    Family Gotra (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Kashyap, Bharadwaj, Vashishta"
                    value={gotra}
                    onChange={(e) => setGotra(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
                  />
                </div>
              </div>

              {/* Yajman Contact & Address */}
              <div className="pt-4 border-t border-stone-100 space-y-4 text-xs">
                <h4 className="font-bold text-stone-900 text-sm">
                  Yajman (Devotee) Contact & Ceremony Venue
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Devotee Full Name *</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Mobile Number (WhatsApp Updates) *</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Venue Address (Flat, Society, Street) *</label>
                  <input
                    type="text"
                    required
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">City / Region *</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Pincode *</label>
                    <input
                      type="text"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Navigation Actions */}
              <div className="pt-4 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-stone-900"
                >
                  <ArrowLeft size={14} /> Back to Ceremonies
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCurrentStep(3);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="btn-primary py-3 px-8 text-xs sm:text-sm font-bold rounded-full flex items-center gap-2 shadow-md"
                >
                  <span>Next: Choose Verified Pandit (Step 3)</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            STEP 3: CHOOSE VERIFIED PANDIT (Wireframe Page 3)
           ══════════════════════════════════════════════════════════════ */}
        {currentStep === 3 && (
          <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-300">
            <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E8DFD2] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#B78332] block">
                  STEP 3 OF 4 • ACHARYA SELECTION
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#8F1D21] mt-0.5">
                  Choose Your Verified Vedic Pandit
                </h2>
                <p className="text-xs text-stone-600 mt-1">
                  Pandits available for <strong>{selectedCeremony.name}</strong> on <strong>{bookingDate}</strong> ({language}).
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#16A34A] bg-[#E8F5E9] px-3.5 py-1.5 rounded-full font-bold">
                <UserCheck size={16} />
                <span>Background & Sanskrit Verified</span>
              </div>
            </div>

            {/* Pandit Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pandits.map((pandit) => {
                const isSelected = selectedPandit.id === pandit.id;

                return (
                  <div
                    key={pandit.id}
                    className={`bg-white rounded-3xl border p-6 transition-all duration-300 flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#8F1D21] ring-2 ring-[#8F1D21]/20 shadow-lg'
                        : 'border-[#E8DFD2] hover:shadow-md'
                    }`}
                  >
                    <div>
                      {/* Top Header: Photo, Name, Exp */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-stone-100 border border-[#E8DFD2] shrink-0">
                          <Image
                            src={pandit.photo}
                            alt={pandit.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className="font-serif text-lg font-bold text-[#201B19] truncate">
                              {pandit.name}
                            </h3>
                            <span className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                              <Star size={12} className="fill-amber-500 text-amber-500" />
                              {pandit.rating}
                            </span>
                          </div>

                          <p className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                            <MapPin size={13} className="text-[#B78332]" />
                            {pandit.location}
                          </p>

                          <div className="flex items-center gap-3 text-xs text-stone-600 mt-2">
                            <span className="bg-[#FAF7F0] border border-[#E8DFD2] px-2 py-0.5 rounded-md font-semibold text-[#8F1D21]">
                              {pandit.experience}+ Yrs Exp
                            </span>
                            <span className="text-stone-400">•</span>
                            <span>{pandit.reviewCount} Ceremonies</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed mb-4">
                        {pandit.bio}
                      </p>

                      {/* Languages */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {pandit.languages.map((l) => (
                          <span
                            key={l}
                            className="text-[10px] font-medium bg-[#F4ECE1] text-[#201B19] px-2 py-0.5 rounded-full"
                          >
                            {l}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price & Action */}
                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-stone-500 block">Dakshina</span>
                        <span className="text-lg font-bold text-[#8F1D21]">
                          {formatPrice(pandit.pricePerPooja)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPandit(pandit);
                          setCurrentStep(4);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="btn-primary py-2.5 px-5 text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                      >
                        <span>View Profile & Options</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-stone-900"
              >
                <ArrowLeft size={14} /> Back to Schedule Details
              </button>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            STEP 4: PANDIT PROFILE & WITH/WITHOUT SAMAGRI (Wireframe Page 4)
           ══════════════════════════════════════════════════════════════ */}
        {currentStep === 4 && (
          <form onSubmit={handleFinalBooking} className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
            {/* Pandit Profile Card with Experience Photos & Videos */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD2] shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-[#E8DFD2]">
                <div className="flex items-center gap-5">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-stone-100 border border-[#E8DFD2] shrink-0">
                    <Image
                      src={selectedPandit.photo}
                      alt={selectedPandit.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#16A34A] uppercase tracking-wider bg-[#E8F5E9] px-2.5 py-0.5 rounded-full mb-1">
                      <ShieldCheck size={12} />
                      <span>Verified Vedic Acharya</span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#8F1D21]">
                      {selectedPandit.name}
                    </h2>
                    <p className="text-xs text-stone-600 mt-0.5">
                      {selectedPandit.location} • <strong>{selectedPandit.experience}+ Years Traditional Experience</strong>
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-xs text-stone-500 block">Dakshina</span>
                  <span className="text-2xl sm:text-3xl font-bold text-[#8F1D21]">
                    {formatPrice(dakshinaPrice)}
                  </span>
                </div>
              </div>

              {/* Photos & Videos of Ritual Experience (from Wireframe: [img] [vid] [vid] [vid]) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-stone-900 text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2">
                    <Video size={16} className="text-[#8F1D21]" />
                    <span>Ceremony Photos & Ritual Highlights</span>
                  </h4>
                  <span className="text-[11px] text-stone-500">4 Verified Ritual Recordings</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { type: 'photo', title: 'Havan Agni Pradakshina', time: 'Photo' },
                    { type: 'video', title: 'Sanskrit Mantrocharan', time: '1:45 min' },
                    { type: 'video', title: 'Abhishek Jal Dhara', time: '2:10 min' },
                    { type: 'video', title: 'Aarti & Pushpanjali', time: '1:15 min' },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-900 border border-[#E8DFD2] cursor-pointer shadow-xs hover:shadow-md transition-all"
                    >
                      <Image
                        src={selectedCeremony.image}
                        alt={item.title}
                        fill
                        className="object-cover opacity-70 group-hover:scale-105 group-hover:opacity-90 transition-all duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-2.5 text-white">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-bold truncate">{item.title}</span>
                          {item.type === 'video' && (
                            <span className="w-5 h-5 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center">
                              <Play size={10} className="fill-white" />
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews & 5-Star Breakdown (from Wireframe: 5, 4, 3, 2, 1 bars) */}
              <div className="pt-4 border-t border-stone-100 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-4 text-center sm:text-left bg-[#FAF7F0] p-4 rounded-2xl border border-[#E8DFD2]">
                  <span className="text-3xl font-bold text-[#8F1D21]">{selectedPandit.rating}</span>
                  <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-500 my-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={15} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-stone-600 font-semibold">
                    Based on {selectedPandit.reviewCount} Devotee Reviews
                  </p>
                  <p className="text-[10px] text-[#16A34A] mt-1 font-medium">
                    100% Recommended by Families
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-1.5 text-xs">
                  {[
                    { stars: 5, pct: '88%' },
                    { stars: 4, pct: '9%' },
                    { stars: 3, pct: '2%' },
                    { stars: 2, pct: '1%' },
                    { stars: 1, pct: '0%' },
                  ].map((bar) => (
                    <div key={bar.stars} className="flex items-center gap-3">
                      <span className="w-12 font-bold text-stone-700">{bar.stars} Star</span>
                      <div className="flex-1 h-2 rounded-full bg-stone-100 overflow-hidden">
                        <div
                          className="h-full bg-amber-400 rounded-full"
                          style={{ width: bar.pct }}
                        />
                      </div>
                      <span className="w-10 text-right text-stone-500 font-medium">{bar.pct}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ══════════════════════════════════════════════════════════════
                THE TWO PROMINENT CHOICE BUTTONS (Wireframe: With / Without Samagri)
               ══════════════════════════════════════════════════════════════ */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD2] shadow-sm space-y-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#B78332] block">
                  BOOK YOUR POOJA • CHOOSE SAMAGRI OPTION
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#201B19]">
                  Select How You Want to Arrange Samagri
                </h3>
                <p className="text-xs text-stone-600 mt-0.5">
                  Choose whether you want Pooja Bhandar to deliver the complete authentic samagri kit, or if you will arrange your own items.
                </p>
              </div>

              {/* The 2 Major Choice Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Option 1: With Samagri */}
                <button
                  type="button"
                  onClick={() => setSamagriChoice('with-samagri')}
                  className={`p-6 rounded-3xl border-2 text-left transition-all relative flex flex-col justify-between ${
                    samagriChoice === 'with-samagri'
                      ? 'border-[#8F1D21] bg-[#FCECE8] shadow-md ring-2 ring-[#8F1D21]/20'
                      : 'border-[#E8DFD2] bg-[#FAF7F0] hover:bg-white'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#8F1D21] bg-white px-2.5 py-0.5 rounded-full border border-[#8F1D21]/30">
                        <Sparkles size={12} />
                        <span>Most Popular Choice</span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        samagriChoice === 'with-samagri' ? 'border-[#8F1D21] bg-[#8F1D21]' : 'border-stone-400'
                      }`}>
                        {samagriChoice === 'with-samagri' && <Check size={12} className="text-white" />}
                      </div>
                    </div>

                    <h4 className="font-serif text-lg font-bold text-[#201B19]">
                      Book With Samagri Kit
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Complete 100% pure, unadulterated traditional kit delivered to your doorstep before the ceremony.
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-stone-200/60 flex items-center justify-between text-xs">
                    <span className="text-stone-500">Kit + Pandit Dakshina:</span>
                    <span className="text-lg font-bold text-[#8F1D21]">
                      {formatPrice(dakshinaPrice + (selectedCeremony.priceWithSamagri - selectedCeremony.priceWithoutSamagri))}
                    </span>
                  </div>
                </button>

                {/* Option 2: Without Samagri */}
                <button
                  type="button"
                  onClick={() => setSamagriChoice('without-samagri')}
                  className={`p-6 rounded-3xl border-2 text-left transition-all relative flex flex-col justify-between ${
                    samagriChoice === 'without-samagri'
                      ? 'border-[#8F1D21] bg-[#FCECE8] shadow-md ring-2 ring-[#8F1D21]/20'
                      : 'border-[#E8DFD2] bg-[#FAF7F0] hover:bg-white'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-stone-600 bg-white px-2.5 py-0.5 rounded-full border border-stone-300">
                        <FileText size={12} />
                        <span>Dakshina Only</span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        samagriChoice === 'without-samagri' ? 'border-[#8F1D21] bg-[#8F1D21]' : 'border-stone-400'
                      }`}>
                        {samagriChoice === 'without-samagri' && <Check size={12} className="text-white" />}
                      </div>
                    </div>

                    <h4 className="font-serif text-lg font-bold text-[#201B19]">
                      Book Without Samagri
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Vedic Pandit guidance only. Your family will arrange items as per our printable checklist.
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-stone-200/60 flex items-center justify-between text-xs">
                    <span className="text-stone-500">Pandit Dakshina Only:</span>
                    <span className="text-lg font-bold text-stone-900">
                      {formatPrice(dakshinaPrice)}
                    </span>
                  </div>
                </button>
              </div>

              {/* Itemized Samagri Checklist Display */}
              <div className="p-5 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#201B19] flex items-center gap-2">
                    <Package size={15} className="text-[#8F1D21]" />
                    <span>
                      {samagriChoice === 'with-samagri'
                        ? `Included In Your Bundle (${selectedCeremony.samagriList.length} Items)`
                        : `Checklist to Prepare at Home (${selectedCeremony.samagriList.length} Items)`}
                    </span>
                  </span>
                  <span className="text-[11px] text-[#B78332] font-semibold">
                    100% Authentic Vedic Samagri
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                  {selectedCeremony.samagriList.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-2.5 rounded-xl border border-stone-200 flex items-start gap-2 text-stone-700"
                    >
                      <CheckCheck size={14} className="text-[#16A34A] shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Final Order Price Breakdown & Submit CTA */}
              <div className="p-5 rounded-2xl bg-[#F4ECE1] border border-[#B78332]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left text-xs">
                  <p className="text-stone-600">
                    Booking: <strong>{selectedCeremony.name}</strong> with <strong>{selectedPandit.name}</strong>
                  </p>
                  <p className="text-stone-500">
                    Schedule: <strong>{bookingDate}</strong> • <strong>{timeSlot}</strong> ({language})
                  </p>
                </div>

                <div className="flex items-center gap-5">
                  <div className="text-right">
                    <span className="text-[10px] text-stone-500 block uppercase">Total Payable</span>
                    <span className="text-2xl font-bold text-[#8F1D21]">
                      {formatPrice(grandTotal)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary py-3.5 px-8 text-sm font-bold rounded-full shadow-lg hover:shadow-xl transition-all"
                  >
                    Confirm Demo Booking
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* ══════════════════════════════════════════════════════════════
            STEP 5: BOOKING CONFIRMED SCREEN (Clean Full Page Confirmation)
           ══════════════════════════════════════════════════════════════ */}
        {currentStep === 5 && bookingRefId && (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-[#E8DFD2] shadow-xl text-center space-y-6 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-full bg-[#E8F5E9] text-[#16A34A] flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 size={44} />
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#B78332] block mb-1">
                🕉 शुभ संकल्प • BOOKING CONFIRMED
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#8F1D21]">
                Vedic Ceremony Scheduled Successfully!
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-2">
                Your booking reference number is <strong>{bookingRefId}</strong>.
              </p>
            </div>

            {/* Recap Card */}
            <div className="bg-[#FAF7F0] p-6 rounded-2xl border border-[#E8DFD2] text-left text-xs sm:text-sm space-y-2.5">
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500">Sacred Ritual:</span>
                <span className="font-bold text-stone-900">{selectedCeremony.name}</span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500">Vedic Pandit:</span>
                <span className="font-bold text-[#8F1D21]">{selectedPandit.name} ({selectedPandit.location})</span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500">Date & Muhurat:</span>
                <span className="font-bold text-stone-900">{bookingDate} • {timeSlot}</span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500">Samagri Arrangement:</span>
                <span className={`font-bold ${samagriChoice === 'with-samagri' ? 'text-[#16A34A]' : 'text-stone-800'}`}>
                  {samagriChoice === 'with-samagri' ? 'Pooja Bhandar Samagri Kit Included' : 'Arranged by Family'}
                </span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500">Venue Address:</span>
                <span className="font-medium text-stone-800 text-right max-w-xs">{addressLine}, {city} - {pincode}</span>
              </div>
              <div className="flex justify-between pt-1 text-base">
                <span className="font-bold text-stone-800">Total Dakshina:</span>
                <span className="font-bold text-[#8F1D21]">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            {/* Demonstration Notice */}
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs text-left">
              <strong>🔔 Demonstration Note:</strong> In live production, your assigned Pandit contacts you 24 hours prior for sankalpa details. Dakshina is payable directly upon auspicious completion.
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/pandits"
                className="btn-primary w-full sm:w-auto py-3 px-6 text-xs font-bold rounded-full"
              >
                Back to Pandits Directory
              </Link>
              <Link
                href="/account/orders"
                className="w-full sm:w-auto py-3 px-6 text-xs font-bold rounded-full border border-stone-300 hover:bg-stone-50 text-stone-700"
              >
                View in My Bookings
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default function PanditBookingPage() {
  return (
    <Suspense fallback={<div className="pb-container py-16 text-center text-sm">Loading Pandit Booking flow...</div>}>
      <PanditBookingFlow />
    </Suspense>
  );
}
