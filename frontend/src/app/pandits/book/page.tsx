'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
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
  ShoppingCart,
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
  CheckCheck,
  Zap,
  Info,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { formatPrice, Pandit } from '@/lib/mockData';
import type { VedicCeremony } from '@/lib/ceremoniesData';
import { useCartStore } from '@/store/cartStore';
import { useUserStore } from '@/store/userStore';
import { getAuspiciousDates, getPublicCeremonies, getPublicPandits, mapApiPandit } from '@/lib/api';

function PanditProductDetail() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  const paramPanditId = searchParams.get('pandit');
  const paramCeremonyId = searchParams.get('ceremony');

  const [pandits, setPandits] = useState<Pandit[]>([]);
  const [vedicCeremonies, setVedicCeremonies] = useState<VedicCeremony[]>([]);
  const [loadingBookingData, setLoadingBookingData] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      getPublicCeremonies().catch(() => ({ ceremonies: [] })),
      getPublicPandits().catch(() => ({ pandits: [] })),
    ])
      .then(([cerRes, panRes]) => {
        if (!active) return;
        if (cerRes?.ceremonies && Array.isArray(cerRes.ceremonies)) {
          setVedicCeremonies(cerRes.ceremonies);
        }
        if (panRes?.pandits && Array.isArray(panRes.pandits)) {
          setPandits(panRes.pandits.map(mapApiPandit));
        }
      })
      .finally(() => {
        if (active) setLoadingBookingData(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Selected Ceremony & Pandit
  const [selectedCeremonyId, setSelectedCeremonyId] = useState<string>(
    paramCeremonyId || 'satyanarayan-puja'
  );
  const [selectedPanditId, setSelectedPanditId] = useState<string>(
    paramPanditId || 'pandit-1'
  );

  const ceremony = useMemo<VedicCeremony>(() => {
    return (
      vedicCeremonies.find((c) => c.id === selectedCeremonyId) ||
      vedicCeremonies[0] || {
        id: 'satyanarayan-puja',
        name: 'Vedic Pooja Ceremony',
        nameHi: 'वैदिक पूजा विधि',
        category: 'festival',
        categoryLabel: 'Festival & Vrat',
        duration: '2 – 3 Hours',
        priceWithoutSamagri: 2100,
        priceWithSamagri: 3299,
        description: '',
        image: '/assets/products/satyanarayan-pooja-kit.jpg',
        samagriList: [],
        deities: [],
      }
    );
  }, [vedicCeremonies, selectedCeremonyId]);

  const currentPandit = useMemo<Pandit>(() => {
    return (
      pandits.find((p) => p.id === selectedPanditId) ||
      pandits[0] || {
        id: 'pandit-1',
        name: 'Verified Vedic Acharya',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        bio: '',
        languages: ['Hindi', 'Sanskrit'],
        experience: 15,
        specializations: [],
        location: 'Varanasi, UP',
        rating: 4.9,
        reviewCount: 100,
        pricePerPooja: 2100,
        availableServices: [],
        isAvailable: true,
      }
    );
  }, [pandits, selectedPanditId]);

  // Connect to central userStore
  const { user, addresses } = useUserStore();
  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  // Options State (Clean dynamic defaults, no hardcoded devotee details)
  const [samagriOption, setSamagriOption] = useState<'with-samagri' | 'without-samagri'>('with-samagri');
  const [bookingDate, setBookingDate] = useState<string>('');
  const [timeSlot, setTimeSlot] = useState<string>('Morning Muhurat (07:00 AM – 09:30 AM)');
  const [language, setLanguage] = useState<string>('Hindi');
  const [customerName, setCustomerName] = useState<string>(user?.name || '');
  const [customerPhone, setCustomerPhone] = useState<string>(user?.phone ? user.phone.replace('+91', '').trim() : '');
  const [addressLine, setAddressLine] = useState<string>(defaultAddr?.line1 || '');
  const [city, setCity] = useState<string>(defaultAddr?.city || '');
  const [pincode, setPincode] = useState<string>(defaultAddr?.pincode || '');
  const [isAddedNotice, setIsAddedNotice] = useState<boolean>(false);
  const [selectedMediaIndex, setSelectedMediaIndex] = useState<number>(0);

  // Auspicious Dates Calendar & Pandit Popup Modal State
  const [auspiciousDates, setAuspiciousDates] = useState<string[]>([
    '2026-12-06',
    '2026-12-11',
    '2026-12-14',
    '2026-12-18',
    '2026-12-21',
    '2026-12-25',
    '2026-12-28',
  ]);
  const [auspiciousOnlyMode, setAuspiciousOnlyMode] = useState<boolean>(false);
  const [calendarMonth, setCalendarMonth] = useState<Date>(() => new Date(2026, 11, 1));
  const [panditModalOpen, setPanditModalOpen] = useState<boolean>(false);
  const [customTime, setCustomTime] = useState<string>('');
  const [videoPreviewPandit, setVideoPreviewPandit] = useState<Pandit | null>(null);
  const [selectedSamagriItems, setSelectedSamagriItems] = useState<string[]>(ceremony.samagriList);

  React.useEffect(() => {
    setSelectedSamagriItems(ceremony.samagriList);
  }, [ceremony.id]);

  React.useEffect(() => {
    getAuspiciousDates()
      .then((res) => {
        if (res?.auspiciousDates && Array.isArray(res.auspiciousDates) && res.auspiciousDates.length > 0) {
          setAuspiciousDates(res.auspiciousDates);
        }
      })
      .catch(() => {});
  }, []);

  // Matching Pandits strictly filtered by selected language (and ceremony specialization)
  const matchingPandits = useMemo(() => {
    const langLow = language.toLowerCase();
    const langMatches = pandits.filter((p) =>
      p.languages.some((l) => l.toLowerCase().includes(langLow))
    );
    const cKeywords = ceremony.name.toLowerCase().split(/\s+/).filter((w) => w.length > 3);
    const exact = langMatches.filter((p) => {
      const list: Array<string | { name?: string }> = (p as any).ceremonies || p.specializations || [];
      return (
        list.length === 0 ||
        list.some((pc) => {
          const nameLow = (typeof pc === 'string' ? pc : pc.name || '').toLowerCase();
          return cKeywords.some((kw) => nameLow.includes(kw));
        }) ||
        cKeywords.some((kw) => (p.bio || '').toLowerCase().includes(kw))
      );
    });
    if (exact.length > 0) return { list: exact, exactMatch: true };
    if (langMatches.length > 0) return { list: langMatches, exactMatch: false };
    return { list: [], exactMatch: false };
  }, [ceremony, language]);

  // Auto-select first matching Pandit whenever language or ceremony changes
  React.useEffect(() => {
    if (matchingPandits.list.length > 0) {
      const stillValid = matchingPandits.list.some((p) => p.id === selectedPanditId);
      if (!stillValid) {
        setSelectedPanditId(matchingPandits.list[0].id);
      }
    }
  }, [matchingPandits.list, selectedPanditId]);

  // Sync with user details
  React.useEffect(() => {
    if (user) {
      if (user.name) setCustomerName(user.name);
      if (user.phone) setCustomerPhone(user.phone.replace('+91', '').trim());
    }
    if (defaultAddr) {
      if (defaultAddr.line1) setAddressLine(defaultAddr.line1);
      if (defaultAddr.city) setCity(defaultAddr.city);
      if (defaultAddr.pincode) setPincode(defaultAddr.pincode);
    }
  }, [user, defaultAddr]);

  // Set default booking date safely on client mount to avoid hydration mismatch
  React.useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    setBookingDate(d.toISOString().split('T')[0]);
  }, []);

  // Pricing (scales samagri cost based on customer-chosen checklist items)
  const isWithSamagri = samagriOption === 'with-samagri';
  const dakshinaPrice = currentPandit.pricePerPooja || ceremony.priceWithoutSamagri;
  const fullSamagriCost = ceremony.priceWithSamagri - ceremony.priceWithoutSamagri;
  const samagriRatio = ceremony.samagriList.length > 0 ? selectedSamagriItems.length / ceremony.samagriList.length : 1;
  const samagriCost = isWithSamagri ? Math.round(fullSamagriCost * samagriRatio) : 0;
  const finalPrice = dakshinaPrice + samagriCost;
  const originalPrice = finalPrice + 500;

  // Media gallery items (Ceremony altar photos — Pandit chanting videos live inside Pandit section)
  const mediaGallery = [
    { type: 'image', url: ceremony.image, label: 'Altar Setup' },
    { type: 'image', url: currentPandit.photo, label: `${currentPandit.name}` },
  ];

  const handleAddToCart = () => {
    addItem({
      id: `ceremony-${ceremony.id}-${selectedPanditId}-${samagriOption}`,
      type: 'pandit',
      name: `${ceremony.name} (${currentPandit.name} • ${isWithSamagri ? 'With Samagri' : 'Dakshina Only'})`,
      price: finalPrice,
      imageUrl: ceremony.image,
      quantity: 1,
      panditDetails: {
        panditId: currentPandit.id,
        panditName: currentPandit.name,
        panditPhoto: currentPandit.photo,
        experience: currentPandit.experience,
        rating: currentPandit.rating,
        verification: 'Verified Gurukul Acharya',
        languages: currentPandit.languages || ['Hindi', 'Sanskrit'],
        ceremonyId: ceremony.id,
        ceremonyName: ceremony.name,
        serviceDate: bookingDate || new Date().toISOString().split('T')[0],
        timeSlot,
        venueAddress: `${addressLine}, ${city}`,
        pincode,
        language,
        isWithSamagri,
        samagriList: selectedSamagriItems,
        dakshinaPrice,
        samagriCost,
        description: ceremony.description,
      },
    });
    setIsAddedNotice(true);
    setTimeout(() => setIsAddedNotice(false), 2500);
  };

  const handleBuyNow = () => {
    addItem({
      id: `ceremony-${ceremony.id}-${selectedPanditId}-${samagriOption}`,
      type: 'pandit',
      name: `${ceremony.name} (${currentPandit.name} • ${isWithSamagri ? 'With Samagri' : 'Dakshina Only'})`,
      price: finalPrice,
      imageUrl: ceremony.image,
      quantity: 1,
      panditDetails: {
        panditId: currentPandit.id,
        panditName: currentPandit.name,
        panditPhoto: currentPandit.photo,
        experience: currentPandit.experience,
        rating: currentPandit.rating,
        verification: 'Verified Gurukul Acharya',
        languages: currentPandit.languages || ['Hindi', 'Sanskrit'],
        ceremonyId: ceremony.id,
        ceremonyName: ceremony.name,
        serviceDate: bookingDate || new Date().toISOString().split('T')[0],
        timeSlot,
        venueAddress: `${addressLine}, ${city}`,
        pincode,
        language,
        isWithSamagri,
        samagriList: selectedSamagriItems,
        dakshinaPrice,
        samagriCost,
        description: ceremony.description,
      },
    });

    // Save ceremony booking record
    const record = {
      bookingId: `PB-VEDIC-${Date.now().toString().slice(-6)}`,
      ceremonyId: ceremony.id,
      ceremonyName: ceremony.name,
      panditName: currentPandit.name,
      date: bookingDate,
      timeSlot,
      language,
      samagriOption,
      totalAmount: finalPrice,
      customerName,
      customerPhone,
      venueAddress: `${addressLine}, ${city} - ${pincode}`,
      bookedAt: new Date().toISOString(),
    };
    const existing = JSON.parse(localStorage.getItem('pb-bookings') || '[]');
    localStorage.setItem('pb-bookings', JSON.stringify([record, ...existing]));

    router.push('/checkout?type=pandit');
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#201B19]">
      {/* Breadcrumb Header */}
      <PageHeader
        breadcrumbs={[
          { label: 'Pandits & Ceremonies', href: '/pandits' },
          { label: ceremony.name },
        ]}
        eyebrow="VEDIC CEREMONY & PANDIT SERVICE • 100% AUTHENTIC"
        title={`${ceremony.name} (${ceremony.nameHi})`}
        subtitle="Book certified Vedic Acharyas with optional doorstep delivery of 100% pure, unadulterated pooja samagri kits."
      />

      <div className="pb-container py-8 sm:py-12">
        {/* Added to Cart Toast Notification */}
        {isAddedNotice && (
          <div className="fixed top-20 right-4 z-50 bg-[#16A34A] text-white py-3 px-5 rounded-2xl shadow-xl flex items-center gap-2 animate-in slide-in-from-top-4">
            <CheckCircle2 size={18} />
            <span className="text-xs font-bold">Ceremony added to Cart successfully!</span>
            <Link href="/cart" className="underline ml-2 text-xs font-semibold">View Cart</Link>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            MAJOR ECOMMERCE PDP 2-COLUMN LAYOUT (Amazon / Flipkart Style)
           ══════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* ──────────────────────────────────────────────────────────
              LEFT COLUMN (col 6): GALLERY, VIDEOS, TRUST, SAMAGRI LIST
             ────────────────────────────────────────────────────────── */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Primary Main Visual Display */}
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-white border border-[#E8DFD2] shadow-md group">
              <Image
                src={mediaGallery[selectedMediaIndex]?.url || ceremony.image}
                alt={ceremony.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-xs text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {ceremony.categoryLabel}
              </div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-xs text-[#8F1D21] text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                <Clock size={13} />
                <span>{ceremony.duration}</span>
              </div>
            </div>

            {/* Thumbnail Strip (Photos & Ritual Video Highlights) */}
            <div className="grid grid-cols-4 gap-2.5">
              {mediaGallery.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedMediaIndex(idx)}
                  className={`relative aspect-[4/3] rounded-2xl overflow-hidden border transition-all ${
                    selectedMediaIndex === idx
                      ? 'border-[#8F1D21] ring-2 ring-[#8F1D21]/30 shadow-sm'
                      : 'border-[#E8DFD2] opacity-70 hover:opacity-100 bg-white'
                  }`}
                >
                  <Image src={item.url} alt={item.label} fill className="object-cover" />
                  {item.type === 'video' && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-white/90 flex items-center justify-center shadow-sm">
                        <Play size={10} className="fill-[#8F1D21] text-[#8F1D21] ml-0.5" />
                      </div>
                    </div>
                  )}
                  <span className="absolute bottom-1 inset-x-1 text-[9px] font-bold text-white bg-black/60 rounded px-1 truncate text-center">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Authenticity Guarantee Box (Amazon Trust Standards) */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E8DFD2] shadow-sm space-y-4">
              <h4 className="font-serif text-base font-bold text-[#201B19] flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#16A34A]" />
                <span>The Pooja Bhandar Vedic Promise</span>
              </h4>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] space-y-1">
                  <span className="font-bold text-[#8F1D21] block">100% Verified Acharyas</span>
                  <p className="text-[11px] text-stone-600">Gurukul certified priests with rigorous Sanskrit background verification.</p>
                </div>
                <div className="p-3 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] space-y-1">
                  <span className="font-bold text-[#8F1D21] block">Punctual Muhurat Arrival</span>
                  <p className="text-[11px] text-stone-600">Acharya arrives 30 minutes prior to setup altar and verify auspicious lagna.</p>
                </div>
                <div className="p-3 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] space-y-1">
                  <span className="font-bold text-[#8F1D21] block">100% Pure Samagri</span>
                  <p className="text-[11px] text-stone-600">Desi Cow Ghee, organic herbs, unadulterated camphor, and fresh flora.</p>
                </div>
                <div className="p-3 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] space-y-1">
                  <span className="font-bold text-[#8F1D21] block">Transparent Dakshina</span>
                  <p className="text-[11px] text-stone-600">Fixed ceremony pricing with no hidden charges or unexpected demands.</p>
                </div>
              </div>
            </div>

            {/* Itemized Samagri Checklist (Customer Customizable) */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E8DFD2] shadow-sm space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h4 className="font-serif text-base font-bold text-[#201B19] flex items-center gap-2">
                  <Package size={18} className="text-[#8F1D21]" />
                  <span>Itemized Samagri Checklist ({selectedSamagriItems.length}/{ceremony.samagriList.length} Selected)</span>
                </h4>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSamagriItems(
                        selectedSamagriItems.length === ceremony.samagriList.length ? [] : ceremony.samagriList
                      )
                    }
                    className="text-[11px] font-bold text-[#8F1D21] hover:underline cursor-pointer"
                  >
                    {selectedSamagriItems.length === ceremony.samagriList.length ? 'Uncheck All' : 'Select All'}
                  </button>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                    isWithSamagri ? 'bg-[#E8F5E9] text-[#16A34A]' : 'bg-stone-100 text-stone-600'
                  }`}>
                    {isWithSamagri ? 'Included in Kit' : 'Self Arrangement'}
                  </span>
                </div>
              </div>

              <p className="text-xs text-stone-500">
                Choose the samagri items you need. Uncheck items you already have at home — pricing updates automatically when With Samagri Kit is chosen.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {ceremony.samagriList.map((item, idx) => {
                  const isChecked = selectedSamagriItems.includes(item);
                  return (
                    <label
                      key={idx}
                      className={`p-2.5 rounded-xl border flex items-start gap-2.5 cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-[#FAF7F0] border-[#8F1D21]/30 text-stone-800'
                          : 'bg-stone-50 border-stone-200 text-stone-400 line-through opacity-70'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() =>
                          setSelectedSamagriItems((prev) =>
                            prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
                          )
                        }
                        className="w-4 h-4 accent-[#8F1D21] rounded mt-0.5 shrink-0"
                      />
                      <span className="leading-snug">{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>

          </div>

          {/* ──────────────────────────────────────────────────────────
              RIGHT COLUMN (col 6): SERVICE OPTIONS, BUY BOX (AMAZON STYLE)
             ────────────────────────────────────────────────────────── */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Title & Rating Box */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD2] shadow-sm space-y-5">
              
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[11px] font-bold text-[#B78332] uppercase tracking-[0.16em]">
                    VEDIC POOJA SERVICE
                  </span>
                  <span className="text-stone-300">•</span>
                  <span className="text-[11px] font-bold text-[#16A34A] bg-[#E8F5E9] px-2 py-0.5 rounded-full">
                    Amazon / Flipkart Standard
                  </span>
                </div>

                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#201B19] leading-tight">
                  {ceremony.name}
                </h1>
                <p className="text-sm font-semibold text-[#8F1D21] mt-0.5">
                  {ceremony.nameHi}
                </p>

                {/* Ratings & Reviews */}
                <div className="flex items-center gap-3 mt-3 text-xs">
                  <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full text-amber-800 font-bold">
                    <Star size={13} className="fill-amber-400 text-amber-400" />
                    <span>4.9</span>
                  </div>
                  <span className="text-stone-600 font-medium">456 Devotee Ratings</span>
                  <span className="text-stone-300">•</span>
                  <span className="text-[#16A34A] font-semibold">100% Punctual</span>
                </div>
              </div>

              {/* Price Banner */}
              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] flex items-baseline justify-between">
                <div>
                  <span className="text-3xl font-bold text-[#8F1D21]">
                    {formatPrice(finalPrice)}
                  </span>
                  <span className="text-sm text-stone-400 line-through ml-2">
                    {formatPrice(originalPrice)}
                  </span>
                  <span className="text-xs text-stone-500 block mt-0.5">
                    Inclusive of all Dakshina {isWithSamagri ? '& Consecrated Samagri Kit' : '(Dakshina Only)'}
                  </span>
                </div>

                <span className="text-xs font-bold text-[#16A34A] bg-white border border-emerald-200 px-3 py-1.5 rounded-xl shadow-xs">
                  Save {formatPrice(500)}
                </span>
              </div>

              {/* ──────────────────────────────────────────────────────────
                  1. VARIANT: WITH SAMAGRI VS WITHOUT SAMAGRI (KEY REQUEST)
                 ────────────────────────────────────────────────────────── */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                  Select Samagri Kit Preference *
                </label>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Option 1: With Samagri */}
                  <button
                    type="button"
                    onClick={() => setSamagriOption('with-samagri')}
                    className={`p-4 rounded-2xl border-2 text-left transition-all relative ${
                      isWithSamagri
                        ? 'border-[#8F1D21] bg-[#FCECE8] shadow-sm'
                        : 'border-[#E8DFD2] bg-white hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold text-[#16A34A] uppercase tracking-wider">
                        Doorstep Delivery
                      </span>
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        isWithSamagri ? 'border-[#8F1D21] bg-[#8F1D21]' : 'border-stone-300'
                      }`}>
                        {isWithSamagri && <Check size={10} className="text-white" />}
                      </div>
                    </div>
                    <span className="font-bold text-xs text-[#201B19] block">
                      With Samagri Kit
                    </span>
                    <span className="text-xs font-bold text-[#8F1D21] block mt-0.5">
                      {formatPrice(ceremony.priceWithSamagri)}
                    </span>
                    <span className="text-[10px] text-stone-500 block mt-1">
                      Full {ceremony.samagriList.length}-item traditional kit delivered
                    </span>
                  </button>

                  {/* Option 2: Without Samagri */}
                  <button
                    type="button"
                    onClick={() => setSamagriOption('without-samagri')}
                    className={`p-4 rounded-2xl border-2 text-left transition-all relative ${
                      !isWithSamagri
                        ? 'border-[#8F1D21] bg-[#FCECE8] shadow-sm'
                        : 'border-[#E8DFD2] bg-white hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">
                        Dakshina Only
                      </span>
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        !isWithSamagri ? 'border-[#8F1D21] bg-[#8F1D21]' : 'border-stone-300'
                      }`}>
                        {!isWithSamagri && <Check size={10} className="text-white" />}
                      </div>
                    </div>
                    <span className="font-bold text-xs text-[#201B19] block">
                      Without Samagri
                    </span>
                    <span className="text-xs font-bold text-stone-900 block mt-0.5">
                      {formatPrice(ceremony.priceWithoutSamagri)}
                    </span>
                    <span className="text-[10px] text-stone-500 block mt-1">
                      Family arranges items as per checklist
                    </span>
                  </button>
                </div>
              </div>

              {/* ──────────────────────────────────────────────────────────
                  2. CEREMONY DATE (WITH AUSPICIOUS CALENDAR), TIME & LANGUAGE
                 ────────────────────────────────────────────────────────── */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Select Date & Auspicious Muhurat *
                  </label>
                  <button
                    type="button"
                    onClick={() => setAuspiciousOnlyMode((v) => !v)}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                      auspiciousOnlyMode
                        ? 'bg-[#B78332] text-white border-[#B78332]'
                        : 'bg-[#FAF0E0] text-[#8F1D21] border-[#E5B56A]'
                    }`}
                  >
                    <Sparkles size={11} />
                    <span>{auspiciousOnlyMode ? 'Showing Auspicious Dates Only' : 'Select Auspicious Date'}</span>
                  </button>
                </div>

                {/* Interactive Calendar View */}
                <div className="rounded-2xl border border-[#E8DFD2] bg-[#FAF7F0] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        setCalendarMonth(
                          new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1)
                        )
                      }
                      className="p-1.5 rounded-lg bg-white border border-[#E8DFD2] hover:border-[#8F1D21] cursor-pointer"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <span className="font-serif font-bold text-sm text-[#201B19]">
                      {calendarMonth.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setCalendarMonth(
                          new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1)
                        )
                      }
                      className="p-1.5 rounded-lg bg-white border border-[#E8DFD2] hover:border-[#8F1D21] cursor-pointer"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-stone-400">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                      <div key={d} className="py-1">{d}</div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-xs">
                    {(() => {
                      const year = calendarMonth.getFullYear();
                      const month = calendarMonth.getMonth();
                      const firstDay = new Date(year, month, 1).getDay();
                      const daysInMonth = new Date(year, month + 1, 0).getDate();
                      const cells = [];
                      for (let i = 0; i < firstDay; i++) {
                        cells.push(<div key={`empty-${i}`} />);
                      }
                      for (let day = 1; day <= daysInMonth; day++) {
                        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                        const isAuspicious = auspiciousDates.includes(dateStr);
                        const isSelected = bookingDate === dateStr;
                        const disabled = auspiciousOnlyMode && !isAuspicious;
                        cells.push(
                          <button
                            key={dateStr}
                            type="button"
                            disabled={disabled}
                            onClick={() => setBookingDate(dateStr)}
                            className={`relative py-1.5 rounded-lg font-semibold transition-all text-[11px] ${
                              isSelected
                                ? 'bg-[#8F1D21] text-white shadow-sm ring-2 ring-[#8F1D21]/30'
                                : isAuspicious
                                ? 'bg-[#FAF0E0] text-[#8F1D21] border border-[#B78332] font-bold hover:bg-[#F3E2C3] cursor-pointer'
                                : disabled
                                ? 'text-stone-300 cursor-not-allowed'
                                : 'bg-white text-stone-700 hover:bg-stone-100 cursor-pointer'
                            }`}
                            title={isAuspicious ? 'Auspicious Muhurat Date (Admin Recommended)' : dateStr}
                          >
                            {day}
                            {isAuspicious && (
                              <span className={`block text-[8px] leading-none ${isSelected ? 'text-[#E5B56A]' : 'text-[#B78332]'}`}>
                                ✦
                              </span>
                            )}
                          </button>
                        );
                      }
                      return cells;
                    })()}
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-stone-500 pt-1 border-t border-[#E8DFD2]">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-[#FAF0E0] border border-[#B78332] inline-block" />
                      <span>Highlighted = Admin Auspicious Muhurat (✦)</span>
                    </span>
                    <span className="font-bold text-[#8F1D21]">Selected: {bookingDate || 'None'}</span>
                  </div>
                </div>

                {/* Custom Date & Time Inputs (Customer Self-Entry) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs p-3.5 rounded-2xl border border-[#E8DFD2] bg-white">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">
                      Or Enter Custom Date
                    </label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">
                      Or Enter Custom Time
                    </label>
                    <input
                      type="time"
                      value={customTime}
                      onChange={(e) => {
                        setCustomTime(e.target.value);
                        if (e.target.value) setTimeSlot(`Custom Time (${e.target.value})`);
                      }}
                      className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
                    />
                  </div>
                </div>

                {/* Time Slot & Language/Origin */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">
                      Time Slot *
                    </label>
                    <select
                      value={timeSlot}
                      onChange={(e) => {
                        setCustomTime('');
                        setTimeSlot(e.target.value);
                      }}
                      className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
                    >
                      <option value="Dawn Aarti (06:00 AM – 08:30 AM)">Dawn Aarti (06:00 AM – 08:30 AM)</option>
                      <option value="Morning Muhurat (07:00 AM – 09:30 AM)">Morning Muhurat (07:00 AM – 09:30 AM)</option>
                      <option value="Mid-Day Muhurat (10:30 AM – 01:00 PM)">Mid-Day Muhurat (10:30 AM – 01:00 PM)</option>
                      <option value="Afternoon Puja (02:30 PM – 05:00 PM)">Afternoon Puja (02:30 PM – 05:00 PM)</option>
                      <option value="Evening Sandhya (06:00 PM – 08:30 PM)">Evening Sandhya (06:00 PM – 08:30 PM)</option>
                      {customTime && (
                        <option value={`Custom Time (${customTime})`}>Custom Time ({customTime})</option>
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 mb-1">
                      Pandit Language / Origin *
                    </label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
                    >
                      <option value="Hindi">Hindi / North Indian (हिंदी)</option>
                      <option value="Sanskrit">Vedic Sanskrit (संस्कृत)</option>
                      <option value="Tamil">Tamil / South Indian (தமிழ்)</option>
                      <option value="Telugu">Telugu / Andhra-Telangana (తెలుగు)</option>
                      <option value="Marathi">Marathi / Konkani (मराठी)</option>
                      <option value="Gujarati">Gujarati (ગુજરાતી)</option>
                      <option value="Awadhi">Awadhi / Ayodhya Tradition</option>
                      <option value="English">English & Sanskrit</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* ──────────────────────────────────────────────────────────
                  3. AVAILABLE PANDITS FOR SELECTED POOJA & LANGUAGE (WITH VIDEO)
                 ────────────────────────────────────────────────────────── */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Available Pandits in {language} ({matchingPandits.list.length}) *
                  </label>
                  <button
                    type="button"
                    onClick={() => setPanditModalOpen(true)}
                    className="text-[11px] font-bold text-[#8F1D21] hover:underline cursor-pointer"
                  >
                    View Full Profiles →
                  </button>
                </div>

                {matchingPandits.list.length === 0 ? (
                  <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50 text-xs text-amber-900">
                    No Acharyas currently listed for <strong>{language}</strong>. Please select another language above (e.g. Hindi, Sanskrit, Tamil, Marathi, Gujarati).
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                    {matchingPandits.list.map((p) => {
                      const isSelected = selectedPanditId === p.id;
                      return (
                        <div
                          key={p.id}
                          onClick={() => setSelectedPanditId(p.id)}
                          className={`w-full p-3.5 rounded-2xl border text-left transition-all flex flex-col gap-2.5 cursor-pointer ${
                            isSelected
                              ? 'border-[#8F1D21] bg-[#FCECE8]/60 ring-1 ring-[#8F1D21]'
                              : 'border-[#E8DFD2] bg-[#FAF7F0] hover:border-[#8F1D21]/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-serif font-bold text-sm text-[#201B19] truncate">{p.name}</span>
                                <span className="text-[11px] font-bold text-amber-600 flex items-center gap-0.5 shrink-0">
                                  <Star size={11} className="fill-amber-500 text-amber-500" /> {p.rating}
                                </span>
                              </div>
                              <p className="text-[11px] text-stone-500 truncate">
                                {p.location} · {p.experience}+ yrs · {p.languages.join(', ')}
                              </p>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="font-bold text-xs text-[#8F1D21] block">
                                {formatPrice(p.pricePerPooja || ceremony.priceWithoutSamagri)}
                              </span>
                              <span className={`text-[10px] font-bold ${isSelected ? 'text-[#8F1D21]' : 'text-stone-400'}`}>
                                {isSelected ? '✓ Selected' : 'Select'}
                              </span>
                            </div>
                          </div>

                          {/* Pandit Video Highlight Bar inside Pandit Section */}
                          <div className="flex items-center justify-between pt-2 border-t border-[#E8DFD2]/70">
                            <span className="text-[10px] text-stone-500 font-medium">
                              Sample Vedic Chanting & Aarti Video
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setVideoPreviewPandit(p);
                              }}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD2] hover:border-[#8F1D21] text-[11px] font-bold text-[#8F1D21] cursor-pointer"
                            >
                              <Play size={11} className="fill-[#8F1D21]" />
                              <span>Watch Chanting Video</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 text-xs">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">
                    Venue Pincode *
                  </label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="e.g. 201301"
                    className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
                  />
                </div>
              </div>

              {/* Devotee Contact Details & Venue Address */}
              <div className="pt-3 border-t border-stone-100 space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Yajman Name *</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Mobile (WhatsApp Muhurat) *</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Ceremony Venue Address *</label>
                  <input
                    type="text"
                    required
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    placeholder="House/Flat No., Building, Street Name, Area"
                    className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium"
                  />
                </div>
              </div>

              {/* ──────────────────────────────────────────────────────────
                  4. STANDARD MAJOR E-COMMERCE ACTION BUTTONS
                 ────────────────────────────────────────────────────────── */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-full py-3.5 px-6 rounded-2xl border-2 border-[#8F1D21] text-[#8F1D21] hover:bg-[#FCECE8] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-xs"
                >
                  <ShoppingCart size={16} />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full btn-primary py-3.5 px-6 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
                >
                  <Zap size={16} />
                  <span>Book Now</span>
                </button>
              </div>

              <p className="text-[11px] text-center text-stone-500">
                🔒 Safe & Verified Booking • No advance payment collected online • Dakshina payable upon ritual completion
              </p>
            </div>

          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            BOTTOM SECTIONS: OVERVIEW, ACHARYA BIO, REVIEWS (AMAZON STYLE)
           ══════════════════════════════════════════════════════════════ */}
        <div className="mt-12 space-y-10">
          
          {/* Section 1: Detailed Ceremony Description */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD2] shadow-sm space-y-4">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#8F1D21]">
              About {ceremony.name}
            </h3>
            <p className="text-sm text-stone-700 leading-relaxed max-w-4xl">
              {ceremony.description}
            </p>

            <div className="pt-4 border-t border-stone-100 flex flex-wrap gap-2">
              <span className="text-xs font-bold text-stone-600 mr-2 self-center">Auspicious Deities:</span>
              {ceremony.deities.map((d) => (
                <span
                  key={d}
                  className="bg-[#FAF7F0] border border-[#E8DFD2] text-[#8F1D21] px-3 py-1 rounded-full text-xs font-semibold"
                >
                  🕉️ {d}
                </span>
              ))}
            </div>
          </div>

          {/* Section 2: Acharya Bio & Gurukul Credentials */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD2] shadow-sm flex flex-col md:flex-row items-start gap-6">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-stone-100 border border-[#E8DFD2] shrink-0">
              <Image
                src={currentPandit.photo}
                alt={currentPandit.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-serif text-xl font-bold text-[#201B19]">
                  {currentPandit.name}
                </h3>
                <span className="text-xs text-[#16A34A] bg-[#E8F5E9] px-2.5 py-0.5 rounded-full font-bold">
                  Verified Gurukul Acharya
                </span>
              </div>

              <p className="text-xs text-stone-500">
                {currentPandit.location} • <strong>{currentPandit.experience}+ Years Vedic Experience</strong>
              </p>

              <p className="text-xs text-stone-700 leading-relaxed">
                {currentPandit.bio}
              </p>

              <div className="pt-2 flex flex-wrap gap-1.5">
                {currentPandit.languages.map((l) => (
                  <span key={l} className="text-[10px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md font-medium">
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Section 3: Customer Reviews & Ratings Breakdown (Amazon 5-Star Breakdown) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD2] shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-bold text-[#201B19]">
              Customer Ratings & Devotee Reviews
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 text-center md:text-left bg-[#FAF7F0] p-6 rounded-2xl border border-[#E8DFD2]">
                <span className="text-4xl font-bold text-[#8F1D21]">{currentPandit.rating}</span>
                <span className="text-stone-400 text-sm"> / 5</span>
                <div className="flex items-center justify-center md:justify-start gap-1 text-amber-500 my-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={18} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-stone-600 font-semibold">
                  {currentPandit.reviewCount} Verified Ceremony Reviews
                </p>
                <p className="text-[11px] text-[#16A34A] mt-1 font-bold">
                  100% Recommended by Families
                </p>
              </div>

              <div className="md:col-span-8 space-y-2 text-xs">
                {[
                  { stars: 5, pct: '88%' },
                  { stars: 4, pct: '9%' },
                  { stars: 3, pct: '2%' },
                  { stars: 2, pct: '1%' },
                  { stars: 1, pct: '0%' },
                ].map((bar) => (
                  <div key={bar.stars} className="flex items-center gap-3">
                    <span className="w-12 font-bold text-stone-700">{bar.stars} Star</span>
                    <div className="flex-1 h-2.5 rounded-full bg-stone-100 overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full"
                        style={{ width: bar.pct }}
                      />
                    </div>
                    <span className="w-12 text-right text-stone-500 font-medium">{bar.pct}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 4: Other Vedic Ceremonies You May Need (Flipkart/Amazon Carousel) */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#201B19]">
              Frequently Booked Vedic Ceremonies
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {vedicCeremonies
                .filter((c) => c.id !== ceremony.id)
                .slice(0, 4)
                .map((otherCeremony) => (
                  <Link
                    key={otherCeremony.id}
                    href={`/pandits/book?ceremony=${otherCeremony.id}`}
                    className="bg-white rounded-2xl border border-[#E8DFD2] overflow-hidden hover:shadow-lg transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-stone-100 overflow-hidden">
                        <Image
                          src={otherCeremony.image}
                          alt={otherCeremony.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="p-4 space-y-1">
                        <span className="text-[10px] font-bold text-[#B78332] uppercase">
                          {otherCeremony.duration}
                        </span>
                        <h4 className="font-serif text-sm font-bold text-[#201B19] group-hover:text-[#8F1D21] transition-colors leading-snug">
                          {otherCeremony.name}
                        </h4>
                      </div>
                    </div>

                    <div className="p-4 pt-0 flex items-center justify-between text-xs border-t border-stone-50">
                      <span className="font-bold text-[#8F1D21]">
                        {formatPrice(otherCeremony.priceWithoutSamagri)}
                      </span>
                      <span className="text-[11px] text-[#8F1D21] font-semibold flex items-center gap-1 group-hover:underline">
                        View Details →
                      </span>
                    </div>
                  </Link>
                ))}
            </div>
          </div>

        </div>

      </div>

      {/* Matching Pandit Selection Popup Modal */}
      {panditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl border border-[#E8DFD2] overflow-hidden max-h-[85vh] flex flex-col">
            <div className="px-6 py-4 bg-[#FAF7F0] border-b border-[#E8DFD2] flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#B78332] block">
                  {ceremony.name} · {language}
                </span>
                <h3 className="font-serif font-bold text-lg text-[#8F1D21]">
                  Select a Verified Vedic Acharya
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPanditModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-200/80 hover:bg-stone-300 flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-3">
              {!matchingPandits.exactMatch && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  Showing verified Acharyas matching your selected language/tradition who can conduct {ceremony.name}.
                </div>
              )}

              {matchingPandits.list.map((p) => {
                const isSelected = selectedPanditId === p.id;
                return (
                  <div
                    key={p.id}
                    className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isSelected
                        ? 'border-[#8F1D21] bg-[#FCECE8]/40'
                        : 'border-[#E8DFD2] bg-white hover:border-[#8F1D21]/40'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif font-bold text-base text-[#201B19]">{p.name}</h4>
                        <span className="text-xs font-bold text-amber-600 flex items-center gap-0.5">
                          <Star size={12} className="fill-amber-500 text-amber-500" /> {p.rating}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500">
                        {p.location} · {p.experience}+ yrs experience · Speaks: <span className="font-semibold text-stone-700">{p.languages.join(', ')}</span>
                      </p>
                      <p className="text-[11px] text-stone-600 line-clamp-2">{p.bio}</p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <span className="font-bold text-sm text-[#8F1D21]">
                        {formatPrice(p.pricePerPooja || ceremony.priceWithoutSamagri)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPanditId(p.id);
                          setPanditModalOpen(false);
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#8F1D21] hover:bg-[#761519] text-white'
                        }`}
                      >
                        {isSelected ? '✓ Selected' : 'Select Pandit'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Pandit Chanting Video Preview Modal */}
      {videoPreviewPandit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl border border-[#E8DFD2] overflow-hidden">
            <div className="px-6 py-4 bg-[#FAF7F0] border-b border-[#E8DFD2] flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#B78332] block">
                  Vedic Chanting & Vidhi Preview
                </span>
                <h3 className="font-serif font-bold text-lg text-[#8F1D21]">
                  {videoPreviewPandit.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVideoPreviewPandit(null)}
                className="w-8 h-8 rounded-full bg-stone-200/80 hover:bg-stone-300 flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-stone-900 border border-[#E8DFD2]">
                <Image
                  src={videoPreviewPandit.photo}
                  alt={videoPreviewPandit.name}
                  fill
                  className="object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30 flex flex-col items-center justify-center text-center p-6 text-white space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#8F1D21] border-2 border-[#E5B56A] flex items-center justify-center shadow-lg">
                    <Play size={22} className="fill-white text-white ml-0.5" />
                  </div>
                  <div>
                    <p className="font-serif text-base font-bold text-[#FAF0E0]">
                      ॥ ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यम् ॥
                    </p>
                    <p className="text-xs text-stone-200 mt-1">
                      Authentic {videoPreviewPandit.languages.join(' / ')} Vedic Mantra Uccharan & Sankalp Preview ({videoPreviewPandit.experience}+ yrs Gurukul lineage)
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF7F0] p-3.5 rounded-xl border border-[#E8DFD2] text-xs">
                <div className="text-stone-600">
                  <span className="font-bold text-[#201B19]">Origin:</span> {videoPreviewPandit.location} ·{' '}
                  <span className="font-bold text-[#201B19]">Languages:</span> {videoPreviewPandit.languages.join(', ')}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPanditId(videoPreviewPandit.id);
                    setVideoPreviewPandit(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#8F1D21] hover:bg-[#761519] text-white font-bold cursor-pointer transition-colors"
                >
                  Select {videoPreviewPandit.name.split(' ').slice(0, 2).join(' ')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PanditBookingPage() {
  return (
    <Suspense fallback={<div className="pb-container py-16 text-center text-sm">Loading Ceremony details...</div>}>
      <PanditProductDetail />
    </Suspense>
  );
}
