'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  Filter,
  X,
  Clock,
  ShieldCheck,
  CalendarHeart,
} from 'lucide-react';
import type { FlowerProduct } from '@/lib/flowersData';
import { getPublicFlowers } from '@/lib/api';
import { FlowerCard } from '@/components/flowers/FlowerCard';
import { PageHeader } from '@/components/common/PageHeader';
import { SacredLoader } from '@/components/common/SacredLoader';

const FLOWER_CATEGORIES = [
  { id: 'cat-flower-loose', name: 'Loose Pooja Flowers', nameHi: 'ताजे खुले फूल', icon: '🌼' },
  { id: 'cat-flower-garlands', name: 'Garlands & Malas', nameHi: 'हार एवं माला', icon: '🪷' },
  { id: 'cat-flower-leaves', name: 'Sacred Leaves (Patra)', nameHi: 'पवित्र पत्र एवं पत्ते', icon: '🌿' },
  { id: 'cat-flower-petals', name: 'Fresh Flower Petals', nameHi: 'ताजी पंखुड़ियाँ', icon: '🌹' },
  { id: 'cat-flower-combos', name: 'Daily Temple Combos', nameHi: 'दैनिक मंदिर कॉम्बो', icon: '💐' },
];

const DAY_DEITY_FLOWERS: Record<string, Array<{ deity: string; flowers: string[] }>> = {
  sunday: [
    {
      deity: 'Surya Dev',
      flowers: ['marigold', 'rose', 'hibiscus', 'lotus', 'tuberose', 'kaner', 'chrysanthemum', 'sunflower', 'champa', 'jasmine', 'mogra', 'aparajita'],
    },
  ],
  monday: [
    {
      deity: 'Chandra Dev',
      flowers: ['marigold', 'rose', 'white lotus', 'lotus', 'jasmine', 'mogra', 'parijat', 'tuberose'],
    },
    {
      deity: 'Lord Shiva',
      flowers: ['bel', 'bilva', 'dhatura', 'datura', 'akanda', 'arka', 'kaner', 'hibiscus', 'marigold', 'rose', 'jasmine', 'mogra', 'banana', 'aparajita', 'parijat', 'sevanthi'],
    },
  ],
  tuesday: [
    {
      deity: 'Mangal Dev',
      flowers: ['marigold', 'rose', 'hibiscus', 'arka', 'kaner', 'jasmine', 'chrysanthemum', 'parijat', 'aparajita'],
    },
    {
      deity: 'Hanuman',
      flowers: ['marigold', 'rose', 'jasmine', 'mogra', 'hibiscus', 'aparajita', 'arka'],
    },
    {
      deity: 'Lord Kartikeya / Murugan',
      flowers: ['red rose', 'rose', 'jasmine', 'arka', 'kaner'],
    },
    {
      deity: 'Narasimha',
      flowers: ['red lotus', 'lotus', 'jasmine', 'marigold'],
    },
  ],
  wednesday: [
    {
      deity: 'Budh Dev',
      flowers: ['lotus', 'jasmine', 'marigold', 'rose', 'tuberose'],
    },
    {
      deity: 'Lord Ganesha',
      flowers: ['durva', 'hibiscus', 'marigold', 'lotus', 'rose', 'jasmine', 'mogra', 'aparajita', 'parijat', 'chrysanthemum', 'tuberose', 'banana'],
    },
    {
      deity: 'Lord Vishnu',
      flowers: ['tulsi', 'lotus', 'rose', 'marigold', 'jasmine', 'mogra', 'parijat', 'tuberose', 'aparajita', 'juhi', 'kevda', 'kewda', 'chrysanthemum', 'banana'],
    },
    {
      deity: 'Lord Krishna',
      flowers: ['tulsi', 'lotus', 'marigold', 'parijat', 'kadamba', 'jasmine', 'mogra'],
    },
    {
      deity: 'Lord Balaji (Venkateswara)',
      flowers: ['tulsi', 'lotus', 'jasmine', 'mogra', 'marigold'],
    },
  ],
  thursday: [
    {
      deity: 'Brihaspati Dev',
      flowers: ['marigold', 'lotus', 'rose', 'jasmine', 'mogra', 'tuberose', 'parijat', 'aparajita', 'juhi', 'chrysanthemum', 'banana', 'kaner', 'kevda', 'kewda'],
    },
    {
      deity: 'Lord Vishnu',
      flowers: ['tulsi', 'lotus', 'marigold', 'rose', 'jasmine', 'mogra', 'parijat', 'juhi', 'aparajita', 'kevda', 'kewda', 'tuberose', 'chrysanthemum'],
    },
    {
      deity: 'Saraswati Mata',
      flowers: ['white lotus', 'lotus', 'white rose', 'rose', 'jasmine', 'white chrysanthemum', 'chrysanthemum'],
    },
    {
      deity: 'Lord Dattatreya',
      flowers: ['lotus', 'juhi', 'jasmine', 'champa'],
    },
    {
      deity: 'Lord Jagannath',
      flowers: ['champa', 'lotus', 'marigold', 'jasmine'],
    },
    {
      deity: 'Sai Baba',
      flowers: ['lotus', 'jasmine', 'rose'],
    },
  ],
  friday: [
    {
      deity: 'Shukra Dev',
      flowers: ['lotus', 'marigold', 'rose', 'jasmine'],
    },
    {
      deity: 'Lakshmi Mata',
      flowers: ['lotus', 'marigold', 'rose', 'jasmine', 'mogra', 'tuberose', 'parijat', 'kaner', 'juhi', 'chrysanthemum', 'banana'],
    },
    {
      deity: 'Santoshi Mata',
      flowers: ['marigold', 'rose', 'jasmine', 'tuberose', 'juhi', 'chrysanthemum', 'parijat'],
    },
    {
      deity: 'Durga Mata',
      flowers: ['hibiscus', 'lotus', 'marigold', 'rose', 'jasmine', 'mogra', 'tuberose', 'parijat', 'kaner', 'aparajita', 'juhi', 'chrysanthemum', 'banana'],
    },
    {
      deity: 'Kali Mata',
      flowers: ['red hibiscus', 'hibiscus', 'red rose', 'rose', 'lotus', 'parijat', 'jasmine', 'marigold', 'kaner', 'chrysanthemum', 'tuberose', 'juhi', 'banana'],
    },
    {
      deity: 'Gayatri Mata',
      flowers: ['lotus', 'jasmine', 'marigold', 'rose'],
    },
  ],
  saturday: [
    {
      deity: 'Shani Dev',
      flowers: ['blue aparajita', 'aparajita', 'yellow marigold', 'marigold', 'white chrysanthemum', 'chrysanthemum', 'sevanthi', 'kaner', 'arka'],
    },
    {
      deity: 'Hanuman',
      flowers: ['marigold', 'jasmine', 'rose', 'hibiscus', 'aparajita'],
    },
    {
      deity: 'Lord Rama',
      flowers: ['lotus', 'marigold', 'rose', 'jasmine', 'mogra', 'tuberose', 'parijat', 'banana'],
    },
    {
      deity: 'Sita Mata',
      flowers: ['lotus', 'jasmine', 'rose'],
    },
    {
      deity: 'Lakshman',
      flowers: ['lotus', 'jasmine', 'marigold'],
    },
    {
      deity: 'Lord Vishwakarma',
      flowers: ['lotus', 'jasmine', 'marigold', 'rose'],
    },
  ],
  daily: [
    { deity: 'Tulsi Mata', flowers: ['tulsi', 'lotus', 'marigold'] },
    { deity: 'Ganga Mata', flowers: ['white lotus', 'lotus', 'jasmine', 'white rose', 'rose'] },
    { deity: 'Lord Rishabhdev', flowers: ['lotus', 'jasmine', 'champa'] },
    { deity: 'Lord Ayyappa', flowers: ['lotus', 'jasmine', 'marigold', 'tulsi'] },
    { deity: 'Lord Bhairav', flowers: ['red hibiscus', 'hibiscus', 'red rose', 'rose', 'marigold'] },
  ],
};

const DAY_FILTERS: Array<{ label: string; value: string }> = [
  { label: 'All Days', value: 'all' },
  { label: 'Sunday (Ravivar)', value: 'sunday' },
  { label: 'Monday (Somvar)', value: 'monday' },
  { label: 'Tuesday (Mangalvar)', value: 'tuesday' },
  { label: 'Wednesday (Budhvar)', value: 'wednesday' },
  { label: 'Thursday (Guruvar)', value: 'thursday' },
  { label: 'Friday (Shukravar)', value: 'friday' },
  { label: 'Saturday (Shanivar)', value: 'saturday' },
  { label: 'Daily (Universal Worship)', value: 'daily' },
];

const POOJA_FILTERS = ['all', 'Temple', 'Regular', 'Hawan'];

export default function FlowersPage() {
  const [flowerProducts, setFlowerProducts] = useState<FlowerProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDay, setSelectedDay] = useState<string>('all');
  const [selectedDeity, setSelectedDeity] = useState<string>('all');
  const [selectedPooja, setSelectedPooja] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [priceRange, setPriceRange] = useState<'all' | 'under100' | '100to300' | 'above300'>('all');

  useEffect(() => {
    let active = true;
    getPublicFlowers()
      .then((res) => {
        if (active && res?.data && Array.isArray(res.data)) {
          setFlowerProducts(res.data);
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

  const flowerCategories = useMemo(() => {
    const counts = new Map<string, number>();
    const firstImg = new Map<string, string>();
    flowerProducts.forEach((f) => {
      counts.set(f.categoryId, (counts.get(f.categoryId) || 0) + 1);
      if (!firstImg.has(f.categoryId) && f.images?.[0]?.url) {
        firstImg.set(f.categoryId, f.images[0].url);
      }
    });
    return FLOWER_CATEGORIES.map((c) => ({
      ...c,
      image: firstImg.get(c.id) || '/assets/fresh-flowers-market.jpg',
      productCount: counts.get(c.id) || 0,
    }));
  }, [flowerProducts]);

  // Dynamic Deities list based on selectedDay
  const availableDeities = useMemo(() => {
    if (selectedDay === 'all') {
      const seen = new Set<string>();
      const all: string[] = [];
      Object.values(DAY_DEITY_FLOWERS).forEach((entries) => {
        entries.forEach((e) => {
          if (!seen.has(e.deity)) {
            seen.add(e.deity);
            all.push(e.deity);
          }
        });
      });
      return ['all', ...all];
    }
    const dayEntries = DAY_DEITY_FLOWERS[selectedDay] || [];
    return ['all', ...dayEntries.map((e) => e.deity)];
  }, [selectedDay]);

  const handleDayChange = (day: string) => {
    setSelectedDay(day);
    if (day !== 'all') {
      const valid = (DAY_DEITY_FLOWERS[day] || []).some((e) => e.deity === selectedDeity);
      if (!valid) setSelectedDeity('all');
    }
  };

  // Filter & Sort Logic
  const filteredFlowers = useMemo(() => {
    const dayEntries = selectedDay !== 'all' ? DAY_DEITY_FLOWERS[selectedDay] || [] : [];
    const dayFlowerKeywords = dayEntries.flatMap((e) => e.flowers);

    const deityEntry =
      selectedDeity !== 'all'
        ? (selectedDay !== 'all'
            ? dayEntries.find((e) => e.deity === selectedDeity)
            : Object.values(DAY_DEITY_FLOWERS)
                .flat()
                .find((e) => e.deity === selectedDeity))
        : undefined;

    return flowerProducts
      .filter((flower) => {
        // Category Filter
        if (selectedCategory !== 'all' && flower.categoryId !== selectedCategory) {
          return false;
        }

        const hay = `${flower.name} ${flower.description} ${(flower.deityOffering || []).join(' ')} ${(flower.tags || []).join(' ')}`.toLowerCase();

        // Day Specific Filter
        if (selectedDay !== 'all' && dayFlowerKeywords.length > 0) {
          const matchesDayFlower = dayFlowerKeywords.some((kw) => hay.includes(kw));
          const matchesDayDeity = dayEntries.some((e) =>
            hay.includes(e.deity.replace(/^(Lord|Mata)\s+/i, '').toLowerCase())
          );
          if (!matchesDayFlower && !matchesDayDeity) {
            return false;
          }
        }

        // Deity Specific Filter
        if (selectedDeity !== 'all') {
          const cleanDeity = selectedDeity
            .replace(/^(Lord|Mata)\s+/i, '')
            .replace(/\s+Dev$|\s+Mata$/i, '')
            .split('/')[0]
            .split('(')[0]
            .trim()
            .toLowerCase();
          const matchDeityText =
            flower.deityOffering?.some((d) => d.toLowerCase().includes(cleanDeity)) ||
            hay.includes(cleanDeity);
          const matchDeityFlowers = deityEntry
            ? deityEntry.flowers.some((kw) => hay.includes(kw))
            : false;
          if (!matchDeityText && !matchDeityFlowers) return false;
        }

        // Pooja Specific Filter (Temple, Regular, Hawan)
        if (selectedPooja !== 'all') {
          const pLower = selectedPooja.toLowerCase();
          const hay = `${flower.name} ${flower.description} ${flower.categoryName} ${(flower.tags || []).join(' ')}`.toLowerCase();
          const poojaKeywords: Record<string, string[]> = {
            temple: ['garland', 'mala', 'lotus', 'kamal', 'temple', 'abhishek', 'jasmine', 'mogra'],
            regular: ['loose', 'daily', 'marigold', 'rose', 'petals', 'morning'],
            hawan: ['bilva', 'tulsi', 'mango', 'durva', 'patra', 'leaf', 'leaves', 'havan', 'shami', 'datura'],
          };
          const kws = poojaKeywords[pLower] || [pLower];
          if (!kws.some((kw) => hay.includes(kw))) return false;
        }

        // Search Query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = flower.name.toLowerCase().includes(q);
          const matchNameHi = flower.nameHi.toLowerCase().includes(q);
          const matchCat = flower.categoryName.toLowerCase().includes(q);
          const matchDeity = flower.deityOffering?.some((d) => d.toLowerCase().includes(q));
          if (!matchName && !matchNameHi && !matchCat && !matchDeity) {
            return false;
          }
        }

        // Price Filter
        if (priceRange === 'under100' && flower.discountedPrice >= 100) return false;
        if (priceRange === '100to300' && (flower.discountedPrice < 100 || flower.discountedPrice > 300)) return false;
        if (priceRange === 'above300' && flower.discountedPrice <= 300) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.discountedPrice - b.discountedPrice;
        if (sortBy === 'price-desc') return b.discountedPrice - a.discountedPrice;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0; // featured default
      });
  }, [flowerProducts, selectedCategory, selectedDay, selectedDeity, selectedPooja, searchQuery, sortBy, priceRange]);

  const activeCategoryObj = flowerCategories.find((c) => c.id === selectedCategory);

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#201B19]">
      {/* Unified Page Header */}
      <PageHeader
        eyebrow="FRESH SACRED BLOOMS FOR EVERY WORSHIP"
        title={activeCategoryObj ? `${activeCategoryObj.name} (${activeCategoryObj.nameHi})` : "Sacred Fresh Flowers for Daily Pooja"}
        subtitle="Consecrated marigold strings, fragrant mogra, pure lotus, and Bilva patra across sacred floral categories."
        breadcrumbs={[
          { label: 'Sacred Flowers & Floral Offerings', href: '/flowers' },
          ...(activeCategoryObj
            ? [{ label: activeCategoryObj.name, href: `/flowers?category=${activeCategoryObj.id}` }]
            : []),
        ]}
      />

      {/* Main Content Area: Top Filter Bar + 2 Columns */}
      <div className="pb-container py-8 sm:py-12 space-y-6">
        {/* Top Filter Bar: Day Specific, Deity Specific, Pooja Specific */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DFD2] shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8C7E74] mb-1">
                  Day Specific
                </label>
                <select
                  value={selectedDay}
                  onChange={(e) => handleDayChange(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] text-xs font-semibold text-[#201B19] focus:outline-none focus:ring-1 focus:ring-[#8F1D21] cursor-pointer"
                >
                  {DAY_FILTERS.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8C7E74] mb-1">
                  Deity Specific
                </label>
                <select
                  value={selectedDeity}
                  onChange={(e) => setSelectedDeity(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] text-xs font-semibold text-[#201B19] focus:outline-none focus:ring-1 focus:ring-[#8F1D21] cursor-pointer"
                >
                  {availableDeities.map((deity) => (
                    <option key={deity} value={deity}>
                      {deity === 'all' ? 'All Deities' : deity}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8C7E74] mb-1">
                  Pooja Specific
                </label>
                <select
                  value={selectedPooja}
                  onChange={(e) => setSelectedPooja(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] text-xs font-semibold text-[#201B19] focus:outline-none focus:ring-1 focus:ring-[#8F1D21] cursor-pointer"
                >
                  {POOJA_FILTERS.map((pooja) => (
                    <option key={pooja} value={pooja}>
                      {pooja === 'all' ? 'All Poojas' : pooja}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {(selectedDay !== 'all' || selectedDeity !== 'all' || selectedPooja !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedDay('all');
                  setSelectedDeity('all');
                  setSelectedPooja('all');
                }}
                className="text-xs font-bold text-[#8F1D21] hover:underline self-start md:self-end pb-1.5 cursor-pointer shrink-0"
              >
                Clear Top Filters
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ══════════════════════════════════════════════════════════════════
              LEFT SIDEBAR: 12 FLOWER CATEGORIES
             ══════════════════════════════════════════════════════════════════ */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DFD2] shadow-sm">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E8DFD2]">
                <h3 className="font-serif text-base font-bold text-[#201B19] flex items-center gap-2">
                  <Filter size={16} className="text-[#8F1D21]" />
                  <span>Flower Categories</span>
                </h3>
                {selectedCategory !== 'all' && (
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className="text-[11px] text-[#8F1D21] hover:underline font-semibold"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* All Flowers Button */}
              <button
                onClick={() => setSelectedCategory('all')}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-semibold transition-all mb-1.5 ${
                  selectedCategory === 'all'
                    ? 'bg-[#8F1D21] text-white shadow-sm'
                    : 'text-stone-700 hover:bg-[#FAF7F0]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-base">🌸</span>
                  <span>All Sacred Offerings</span>
                </span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full ${
                    selectedCategory === 'all' ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500'
                  }`}
                >
                  {flowerProducts.length}
                </span>
              </button>

              {/* 12 Category List */}
              <div className="space-y-1">
                {flowerCategories.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition-all text-left group ${
                        isSelected
                          ? 'bg-[#FAF7F0] text-[#8F1D21] font-bold border border-[#8F1D21]/30 shadow-xs'
                          : 'text-stone-700 hover:bg-[#FAF7F0] hover:text-[#201B19]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {/* Circular Thumbnail Icon */}
                        <div
                          className={`w-8 h-8 rounded-full overflow-hidden shrink-0 flex items-center justify-center p-1 border transition-all ${
                            isSelected
                              ? 'border-[#8F1D21] bg-white'
                              : 'border-stone-200 bg-stone-50 group-hover:border-stone-300'
                          }`}
                        >
                          <Image
                            src={cat.image}
                            alt={cat.name}
                            width={24}
                            height={24}
                            className="object-contain"
                          />
                        </div>
                        <div className="truncate">
                          <p className="truncate leading-tight">{cat.name}</p>
                          <p className="text-[10px] text-stone-400 group-hover:text-stone-500 truncate">
                            {cat.nameHi}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full shrink-0 ml-1.5 ${
                          isSelected
                            ? 'bg-[#8F1D21] text-white'
                            : 'bg-stone-100 text-stone-500'
                        }`}
                      >
                        {cat.productCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subscription Upsell Card in Sidebar */}
            <div className="bg-[#FAF7F0] rounded-2xl p-5 border border-[#E5B56A]/60 shadow-sm text-center relative overflow-hidden">
              <div className="w-10 h-10 rounded-full bg-[#8F1D21] text-white flex items-center justify-center mx-auto mb-3 shadow-md">
                <CalendarHeart size={20} />
              </div>
              <h4 className="font-serif text-sm font-bold text-[#201B19] mb-1">
                Daily Mandir Subscription
              </h4>
              <p className="text-xs text-[#706862] leading-relaxed mb-4">
                Fresh flower basket delivered every dawn to your door with up to 20% savings.
              </p>
              <button
                onClick={() => setSelectedCategory('daily-flower')}
                className="w-full bg-[#8F1D21] hover:bg-[#68171B] text-white text-xs font-semibold py-2.5 px-4 rounded-xl shadow-sm transition-all"
              >
                Explore Daily Flowers
              </button>
            </div>
          </aside>

          {/* ══════════════════════════════════════════════════════════════════
              RIGHT COLUMN: SEARCH, FILTERS & PRODUCT GRID
             ══════════════════════════════════════════════════════════════════ */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Filter & Search Bar */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DFD2] shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              
              {/* Search Box */}
              <div className="relative flex-1">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search marigold, mogra, lotus, bilva patra, deity..."
                  className="w-full pl-9 pr-8 py-2.5 text-xs sm:text-sm rounded-xl border border-stone-200 bg-[#FAF7F0] focus:outline-none focus:ring-1 focus:ring-[#8F1D21] focus:border-[#8F1D21] transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Controls Group */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {/* Price Filter Dropdown / Selector */}
                <div className="flex items-center gap-1.5 text-xs bg-[#FAF7F0] border border-stone-200 rounded-xl px-2.5 py-1.5">
                  <span className="text-stone-500 font-medium">Price:</span>
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value as any)}
                    className="bg-transparent text-xs font-bold text-[#201B19] focus:outline-none cursor-pointer"
                  >
                    <option value="all">All Prices</option>
                    <option value="under100">Under ₹100</option>
                    <option value="100to300">₹100 – ₹300</option>
                    <option value="above300">Above ₹300</option>
                  </select>
                </div>

                {/* Sort Selector */}
                <div className="flex items-center gap-1.5 text-xs bg-[#FAF7F0] border border-stone-200 rounded-xl px-2.5 py-1.5">
                  <ArrowUpDown size={13} className="text-stone-500" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-transparent text-xs font-bold text-[#201B19] focus:outline-none cursor-pointer"
                  >
                    <option value="featured">Featured / Best</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Results Header Status */}
            <div className="flex items-center justify-between text-xs text-stone-500 px-1">
              <span>
                Showing <strong>{filteredFlowers.length}</strong> fresh flower{' '}
                {filteredFlowers.length === 1 ? 'item' : 'items'}
                {activeCategoryObj && ` in ${activeCategoryObj.name}`}
              </span>

              {(selectedCategory !== 'all' || searchQuery || priceRange !== 'all') && (
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                    setPriceRange('all');
                  }}
                  className="text-[#8F1D21] font-semibold hover:underline flex items-center gap-1"
                >
                  <X size={12} />
                  <span>Clear All Filters</span>
                </button>
              )}
            </div>

            {/* Flower Products Grid */}
            {loading ? (
              <SacredLoader />
            ) : filteredFlowers.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-fade-up">
                {filteredFlowers.map((flower) => (
                  <FlowerCard key={flower.id} flower={flower} />
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="bg-white rounded-3xl p-10 text-center border border-[#E8DFD2] space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#FAF7F0] text-[#8F1D21] flex items-center justify-center mx-auto text-2xl">
                  🌸
                </div>
                <h3 className="font-serif text-lg font-bold text-[#201B19]">
                  No floral offerings found
                </h3>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">
                  We couldn&apos;t find any flowers matching your current filter criteria. Try resetting filters or searching for different blooms.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                    setPriceRange('all');
                  }}
                  className="bg-[#8F1D21] text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-sm hover:bg-[#68171B] transition-colors"
                >
                  View All Flowers
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
