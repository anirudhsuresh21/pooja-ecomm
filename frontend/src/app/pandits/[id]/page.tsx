'use client';

import React, { useState, useEffect, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Star,
  ShieldCheck,
  MapPin,
  Calendar,
  Clock,
  Play,
  Video,
  Award,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  PackageCheck,
  CheckCircle2,
  FileCheck2,
  UserCheck,
} from 'lucide-react';
import { getApiPanditProfile, checkPanditMuhuratSlot } from '@/lib/api';
import { pandits, formatPrice } from '@/lib/mockData';
import { useCartStore } from '@/store/cartStore';
import { PageHeader } from '@/components/common/PageHeader';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function PanditDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  const [pandit, setPandit] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeVideoModal, setActiveVideoModal] = useState<string | null>(null);

  // Selected Ceremony & Date
  const [selectedCeremony, setSelectedCeremony] = useState('Satyanarayan Vrat Katha');
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('Morning Muhurat (07:00 AM – 09:30 AM)');

  // Load Pandit from backend or fallback to mockData
  useEffect(() => {
    let mounted = true;
    getApiPanditProfile(resolvedParams.id)
      .then((res) => {
        if (mounted && res?.pandit) {
          setPandit(res.pandit);
        }
      })
      .catch(() => {
        // Fallback to local mock data
        if (mounted) {
          const fallback = pandits.find((p) => p.id === resolvedParams.id) || pandits[0];
          setPandit({
            ...fallback,
            priceWithoutSamagri: fallback.pricePerPooja || 2100,
            priceWithSamagri: (fallback.pricePerPooja || 2100) + 1400,
            yearsOfExperience: fallback.experience,
            videos: [
              {
                title: 'Maha Rudrabhishek Vidhi at Kashi Temple',
                url: 'https://ik.imagekit.io/poojabandhar/sample-video.mp4',
                duration: '12:45 min',
                thumbnail: 'https://images.unsplash.com/photo-1545232979-fbf678888b64?w=600&q=80',
              },
              {
                title: 'Griha Pravesh Vastu Pooja Mantras',
                url: 'https://ik.imagekit.io/poojabandhar/sample-video.mp4',
                duration: '08:20 min',
                thumbnail: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=600&q=80',
              },
              {
                title: 'Shri Satyanarayan Katha Recitation Sample',
                url: 'https://ik.imagekit.io/poojabandhar/sample-video.mp4',
                duration: '15:10 min',
                thumbnail: 'https://images.unsplash.com/photo-1514517521153-1be72277b32f?w=600&q=80',
              },
            ],
            reviewsList: [
              {
                author: 'Anil Agarwal, Delhi NCR',
                rating: 5,
                date: '2026-11-20',
                text: 'Pandit ji conducted our Griha Pravesh with profound sanctity. He explained the significance of each mantra to my children.',
                ritual: 'Griha Pravesh Pooja',
              },
              {
                author: 'Sunita Mehra, Noida',
                rating: 5,
                date: '2026-11-12',
                text: 'The Satyanarayan pooja was conducted strictly on time. The samagri provided by Pooja Bhandar was 100% pure.',
                ritual: 'Satyanarayan Vrat',
              },
            ],
          });
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [resolvedParams.id]);

  if (loading || !pandit) {
    return (
      <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center">
        <div className="text-center space-y-2">
          <Sparkles className="animate-spin mx-auto text-[#B78332]" size={28} />
          <p className="text-xs text-stone-600 font-medium">Loading Vedic Acharya Profile...</p>
        </div>
      </div>
    );
  }

  // Handle direct booking with or without samagri
  const handleBook = (withSamagri: boolean) => {
    const dakshina = withSamagri
      ? (pandit.priceWithSamagri || 3500)
      : (pandit.priceWithoutSamagri || 2100);

    const cartItem = {
      id: `ceremony-${pandit.id}-${Date.now().toString().slice(-4)}`,
      name: `${selectedCeremony} with ${pandit.name}`,
      price: dakshina,
      quantity: 1,
      imageUrl: pandit.image || pandit.photo || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      type: 'pandit' as const,
      panditDetails: {
        panditId: pandit.id,
        panditName: pandit.name,
        ceremonyName: selectedCeremony,
        withSamagri,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        location: pandit.location,
      },
    };

    addItem(cartItem);
    router.push('/checkout');
  };

  const videos = pandit.videos || [];
  const reviews = pandit.reviews || pandit.reviewsList || [];

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#201B19]">
      <PageHeader
        breadcrumbs={[
          { label: 'Book a Pandit', href: '/pandits' },
          { label: pandit.name, href: `/pandits/${pandit.id}` },
        ]}
        eyebrow="VEDIC ACHARYA PROFILE • शास्त्रीय विधि विधान"
        title={pandit.name}
        subtitle={`${pandit.experience || `${pandit.yearsOfExperience}+ Years Experience`} • ${pandit.location}`}
      />

      <div className="pb-container py-8 sm:py-12 max-w-6xl mx-auto space-y-12">
        {/* ── TOP SECTION: Acharya Identity & Credentials (Page 4 Sketch Top) ── */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8DFD2] shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Photo */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden shadow-md border-4 border-[#FAF7F0]">
              <Image
                src={pandit.image || pandit.photo || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80'}
                alt={pandit.name}
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>

          {/* Details */}
          <div className="md:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#8F1D21] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {pandit.title || 'Senior Vedic Acharya'}
              </span>
              <span className="bg-emerald-50 text-emerald-800 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                <ShieldCheck size={13} /> 100% Background Verified
              </span>
            </div>

            <h1 className="font-serif font-black text-2xl sm:text-3xl text-stone-900">
              {pandit.name}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600">
              <span className="flex items-center gap-1 font-semibold text-[#8F1D21]">
                <Award size={15} />
                <span>{pandit.experience || `${pandit.yearsOfExperience}+ Years Experience`}</span>
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={15} className="text-[#B78332]" />
                <span>{pandit.location}</span>
              </span>
              <span className="flex items-center gap-1 text-[#D4AF37] font-bold">
                <Star size={15} className="fill-[#D4AF37]" />
                <span className="text-stone-900">{pandit.rating || 4.95}</span>
                <span className="text-stone-400 font-normal">({pandit.reviewCount || 140} Reviews)</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {pandit.bio || 'Acharya specializes in pure Gurukul Vedic rituals with clear shloka recitation and complete Vastu/Grah Shanti purification.'}
            </p>

            {/* Languages & Specialties */}
            <div className="pt-2 flex flex-wrap gap-1.5">
              {(pandit.languages || ['Hindi', 'Sanskrit']).map((l: string) => (
                <span key={l} className="bg-stone-100 text-stone-700 px-2.5 py-1 rounded-lg text-xs font-medium">
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── MIDDLE SECTION: Portfolio Gallery (Page 4 Sketch: img, vid, vid, vid) ── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B78332]">
                <Sparkles size={12} />
                <span>EXPERIENCE REELS & CEREMONY HIGHLIGHTS</span>
              </div>
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-stone-900">
                Witness Consecrated Rituals Performed
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {videos.map((vid: any, idx: number) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden bg-stone-900 border border-[#E8DFD2] shadow-sm aspect-video flex items-end cursor-pointer"
                onClick={() => setActiveVideoModal(vid.url || 'https://ik.imagekit.io/poojabandhar/sample-video.mp4')}
              >
                <Image
                  src={vid.thumbnail || 'https://images.unsplash.com/photo-1545232979-fbf678888b64?w=600&q=80'}
                  alt={vid.title}
                  fill
                  className="object-cover filter brightness-75 group-hover:scale-105 transition-all duration-500"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#8F1D21]/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play size={20} className="fill-white ml-0.5" />
                  </div>
                </div>

                <div className="relative z-10 p-3.5 bg-gradient-to-t from-black/90 via-black/50 to-transparent w-full text-white">
                  <p className="font-bold text-xs line-clamp-1">{vid.title}</p>
                  <span className="text-[10px] text-stone-300 font-medium">Duration: {vid.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── BOTTOM SECTION: Reviews & 1-5 Ratings Breakdown (Page 4 Sketch) ── */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8DFD2] shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-100">
            <div>
              <span className="text-[11px] font-bold text-[#B78332] uppercase tracking-wider block mb-1">
                DEVOTEES REVIEWS & RATINGS
              </span>
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-stone-900">
                Praise & Blessings from Devotee Families
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-serif font-black text-[#8F1D21]">{pandit.rating || 4.95}</span>
              <div>
                <div className="flex text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[#D4AF37]" />
                  ))}
                </div>
                <span className="text-[11px] text-stone-400">Based on {reviews.length || 140} ceremonies</span>
              </div>
            </div>
          </div>

          {/* Ratings 5, 4, 3, 2, 1 Lines (as explicitly sketched on Page 4) */}
          <div className="max-w-md space-y-2">
            {[
              { star: 5, pct: 92 },
              { star: 4, pct: 6 },
              { star: 3, pct: 2 },
              { star: 2, pct: 0 },
              { star: 1, pct: 0 },
            ].map((r) => (
              <div key={r.star} className="flex items-center gap-3 text-xs">
                <span className="w-8 font-bold text-stone-700 flex items-center gap-1">
                  {r.star} <Star size={11} className="fill-[#D4AF37] text-[#D4AF37]" />
                </span>
                <div className="flex-1 h-2 rounded-full bg-stone-100 overflow-hidden">
                  <div className="h-full bg-[#D4AF37] rounded-full" style={{ width: `${r.pct}%` }} />
                </div>
                <span className="w-10 text-right text-stone-400 font-medium text-[11px]">{r.pct}%</span>
              </div>
            ))}
          </div>

          {/* Reviews List */}
          <div className="space-y-4 pt-4">
            {reviews.map((rev: any, idx: number) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-stone-900">{rev.author}</span>
                  <div className="flex text-[#D4AF37]">
                    {[...Array(rev.rating || 5)].map((_, i) => (
                      <Star key={i} size={11} className="fill-[#D4AF37]" />
                    ))}
                  </div>
                </div>
                <span className="text-[10px] text-[#8F1D21] font-semibold block">{rev.ritual}</span>
                <p className="text-xs text-stone-600 leading-relaxed">{rev.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── ACTION SECTION: Book Your Pooja ([with samagri] / [without samagri]) ── */}
        <div className="bg-gradient-to-r from-[#FCECE8] via-white to-[#FAF7F0] p-6 sm:p-10 rounded-3xl border-2 border-[#8F1D21]/30 shadow-lg space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <span className="text-[11px] font-bold text-[#8F1D21] uppercase tracking-widest">
              SCHEDULE AUSPICIOUS MUHURAT
            </span>
            <h3 className="font-serif font-black text-2xl sm:text-3xl text-stone-900">
              Book Your Pooja with {pandit.name}
            </h3>
            <p className="text-xs text-stone-500">
              Select ceremony and choose whether to include full Vedic samagri kit from Pooja Bhandar
            </p>
          </div>

          {/* Ceremony, Date, Time Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Select Ritual</label>
              <select
                value={selectedCeremony}
                onChange={(e) => setSelectedCeremony(e.target.value)}
                className="w-full p-2.5 text-xs bg-white border border-[#E8DFD2] rounded-xl font-medium focus:outline-none"
              >
                <option value="Satyanarayan Vrat Katha">Shri Satyanarayan Vrat Katha</option>
                <option value="Griha Pravesh Pooja">Griha Pravesh & Vastu Shanti</option>
                <option value="Maha Rudrabhishek">Maha Rudrabhishek Pooja</option>
                <option value="Navchandi Yagya">Navchandi Havan & Yagya</option>
                <option value="Vivah Sanskar">Vedic Vivah Sanskar</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Muhurat Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full p-2.5 text-xs bg-white border border-[#E8DFD2] rounded-xl font-medium focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Muhurat Time Slot</label>
              <select
                value={selectedTimeSlot}
                onChange={(e) => setSelectedTimeSlot(e.target.value)}
                className="w-full p-2.5 text-xs bg-white border border-[#E8DFD2] rounded-xl font-medium focus:outline-none"
              >
                <option value="Morning Muhurat (07:00 AM – 09:30 AM)">Morning (07:00 AM – 09:30 AM)</option>
                <option value="Midday Muhurat (10:30 AM – 01:00 PM)">Midday (10:30 AM – 01:00 PM)</option>
                <option value="Evening Sandhya (05:00 PM – 07:30 PM)">Evening (05:00 PM – 07:30 PM)</option>
              </select>
            </div>
          </div>

          {/* TWO SKETCHED ACTION BUTTONS (Page 4 Bottom) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto pt-4">
            {/* 1. With Samagri */}
            <button
              onClick={() => handleBook(true)}
              className="p-5 rounded-2xl bg-white border-2 border-[#8F1D21] hover:bg-[#8F1D21] text-[#8F1D21] hover:text-white transition-all shadow-md group text-left space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider group-hover:text-white/80">
                  Option A
                </span>
                <span className="text-base font-bold text-[#8F1D21] group-hover:text-white">
                  {formatPrice(pandit.priceWithSamagri || 3500)}
                </span>
              </div>
              <h4 className="font-serif font-black text-lg">Book with Samagri</h4>
              <p className="text-[11px] text-stone-600 group-hover:text-white/90 leading-relaxed">
                Includes certified Vedic samagri kit (42 pure items) delivered to your home + Acharya Dakshina.
              </p>
            </button>

            {/* 2. Without Samagri */}
            <button
              onClick={() => handleBook(false)}
              className="p-5 rounded-2xl bg-white border-2 border-stone-300 hover:border-[#8F1D21] hover:bg-[#FAF7F0] text-stone-900 transition-all shadow-md text-left space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Option B
                </span>
                <span className="text-base font-bold text-stone-900">
                  {formatPrice(pandit.priceWithoutSamagri || 2100)}
                </span>
              </div>
              <h4 className="font-serif font-black text-lg">Book without Samagri</h4>
              <p className="text-[11px] text-stone-500 leading-relaxed">
                Acharya Dakshina only. You arrange ritual samagri according to our provided Vedic checklist.
              </p>
            </button>
          </div>
        </div>
      </div>

      {/* Video Modal Preview */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 rounded-3xl overflow-hidden max-w-2xl w-full border border-stone-700 shadow-2xl">
            <div className="p-4 border-b border-stone-800 flex items-center justify-between text-white">
              <span className="font-serif font-bold text-sm">Ceremony Experience Preview</span>
              <button
                onClick={() => setActiveVideoModal(null)}
                className="text-stone-400 hover:text-white text-xs px-2 py-1"
              >
                Close ✕
              </button>
            </div>
            <div className="p-4">
              <video
                src={activeVideoModal}
                controls
                autoPlay
                className="w-full rounded-2xl aspect-video bg-black"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
