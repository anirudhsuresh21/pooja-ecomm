'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  Clock,
  MapPin,
  ArrowRight,
  Award,
  Flower2,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';

export default function AboutPage() {
  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#201B19]">
      <PageHeader
        breadcrumbs={[
          { label: 'About Us', href: '/about' },
        ]}
        badge="HAR POOJA KA AADHAR • हर पूजा का आधार"
        title="Rooted in Faith. Connected by Tradition."
        subtitle="From prayers learned in childhood to sacred milestones shared with loved ones, Pooja Bhandar preserves the purity and authenticity of Indian spiritual traditions."
      />

      {/* Main Narrative Section */}
      <div className="pb-container py-12 sm:py-16 space-y-16">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold text-[#B78332] uppercase tracking-widest block">
              OUR SACRED ORIGIN
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#201B19] leading-tight">
              A Mission to Make Devotion Pure, Unhurried, and Accessible
            </h2>
            <p className="text-sm text-[#706862] leading-relaxed">
              Every Hindu ritual—whether the lighting of a single morning diya or a grand Navchandi Yagya—deserves pure, consecrated samagri. Yet in today&apos;s fast-paced world, devotees often face adulterated ingredients, rushed flower markets, and difficulty finding authentic Vedic guidance.
            </p>
            <p className="text-sm text-[#706862] leading-relaxed">
              Pooja Bhandar was established to bridge this gap. We partner directly with organic flower growers, traditional brass artisans in Moradabad, and certified Vedic Pandits to bring genuine sanctity directly to your home mandir.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-3">
              <div className="p-4 rounded-2xl bg-white border border-[#E8DFD2] shadow-xs">
                <span className="font-serif text-2xl font-bold text-[#8F1D21] block">10,000+</span>
                <span className="text-xs text-stone-500 font-medium">Sacred Rituals Enriched</span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#E8DFD2] shadow-xs">
                <span className="font-serif text-2xl font-bold text-[#8F1D21] block">100%</span>
                <span className="text-xs text-stone-500 font-medium">Vedic Purity Guarantee</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#E8DFD2] shadow-xl">
              <Image
                src="/assets/panoramic-diya-banner.jpg"
                alt="Sacred ritual atmosphere"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-serif text-lg font-semibold leading-snug">
                  &ldquo;In devotion, intention and purity are everything.&rdquo;
                </p>
                <p className="text-xs text-[#E5B56A] mt-1">
                  — Ancient Vedic Principle
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8DFD2] shadow-sm">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold text-[#B78332] uppercase tracking-widest block mb-1">
              THE FOUR PILLARS OF POOJA BHANDAR
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#201B19]">
              What We Stand For
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#8F1D21] text-white flex items-center justify-center">
                <ShieldCheck size={20} />
              </div>
              <h4 className="font-serif font-bold text-base text-[#201B19]">
                Purity & Authenticity
              </h4>
              <p className="text-xs text-[#706862] leading-relaxed">
                Zero synthetic adulterants. Hand-selected raw camphor, pure sandalwood, and unblemished pooja leaves.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#8F1D21] text-white flex items-center justify-center">
                <Flower2 size={20} />
              </div>
              <h4 className="font-serif font-bold text-base text-[#201B19]">
                Dawn Harvest Freshness
              </h4>
              <p className="text-xs text-[#706862] leading-relaxed">
                Sacred blooms picked fresh at 4:00 AM from growers and delivered before your morning aarti.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#8F1D21] text-white flex items-center justify-center">
                <Award size={20} />
              </div>
              <h4 className="font-serif font-bold text-base text-[#201B19]">
                Verified Vedic Pandits
              </h4>
              <p className="text-xs text-[#706862] leading-relaxed">
                Authentic Gurukul-trained priests who perform every sacred ceremony with proper vidhi and pronunciation.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#8F1D21] text-white flex items-center justify-center">
                <HeartHandshake size={20} />
              </div>
              <h4 className="font-serif font-bold text-base text-[#201B19]">
                Artisan Dignity
              </h4>
              <p className="text-xs text-[#706862] leading-relaxed">
                Empowering hereditary brass-casters, diya potters, and garland weavers with fair compensation.
              </p>
            </div>
          </div>
        </div>

        {/* Shivoham Sacred Consciousness & Temple-to-Home Lineage */}
        <div className="bg-gradient-to-br from-[#2B0E0F] via-[#5E1115] to-[#8F1D21] text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-[#B78332]/40 space-y-10 overflow-hidden relative">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E5B56A] bg-white/10 px-4 py-1.5 rounded-full border border-[#E5B56A]/30">
              <Sparkles size={13} /> SHIVOHAM · SACRED CONSCIOUSNESS
            </span>
            <p className="font-serif text-xl sm:text-3xl font-bold text-[#FAF0E0] tracking-wide">
              ॥ चिदानन्दरूपः शिवोऽहम् शिवोऽहम् ॥
            </p>
            <p className="text-xs sm:text-sm text-[#FAF0E0]/85 leading-relaxed">
              Inspired by timeless Shaiva-Vedic wisdom — every dawn bloom, consecrated brass vessel, and Vedic mantra is offered not merely as a product, but as a living bridge between the inner sanctum and your home mandir.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: '01 · PRATAH HARVEST',
                title: '4:00 AM Temple Farms',
                desc: 'Fresh jasmine, marigold, bilva, and lotus hand-plucked at Brahma Muhurta for unblemished morning offerings.',
              },
              {
                step: '02 · SHUDDHA SANKALP',
                title: 'Zero-Adulteration Purity',
                desc: 'Bhimseni camphor, Gir cow ghee, and Mysore sandalwood tested for authentic Vedic sanctity.',
              },
              {
                step: '03 · SHILPA PARAMPARA',
                title: 'Consecrated Brassware',
                desc: 'Hand-cast panchadhatu and pure brass kalash, diyas, and bells crafted by hereditary artisans.',
              },
              {
                step: '04 · GURU VIDHI',
                title: 'Living Mantra Lineage',
                desc: 'Gurukul-trained Acharyas guiding your Griha Pravesh, Rudrabhishek, and Satyanarayan with authentic swaras.',
              },
            ].map((stage) => (
              <div
                key={stage.step}
                className="bg-white/10 backdrop-blur-xs rounded-2xl p-5 border border-white/15 space-y-2 hover:bg-white/15 transition-colors"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E5B56A] block">
                  {stage.step}
                </span>
                <h4 className="font-serif text-base font-bold text-white">
                  {stage.title}
                </h4>
                <p className="text-xs text-[#FAF0E0]/80 leading-relaxed">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Strip */}
        <div className="bg-[#FAF0E0] rounded-3xl p-8 sm:p-12 border border-[#E5B56A]/60 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#201B19]">
              Begin Your Sacred Journey With Us
            </h3>
            <p className="text-xs sm:text-sm text-[#706862]">
              Explore our curated pooja kits, fresh dawn flowers, and sacred temple brassware.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/flowers"
              className="bg-[#8F1D21] hover:bg-[#721619] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full shadow-md transition-all"
            >
              Explore Fresh Flowers
            </Link>
            <Link
              href="/products"
              className="bg-white hover:bg-stone-50 text-[#201B19] border border-[#E8DFD2] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full shadow-xs transition-all"
            >
              Browse All Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
