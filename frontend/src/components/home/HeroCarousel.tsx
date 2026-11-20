'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause, Sparkles } from 'lucide-react';

interface Slide {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  image: string;
}

const SLIDES: Slide[] = [
  {
    eyebrow: 'POOJA BHANDAR',
    title: 'Everything You Need for Every Sacred Moment.',
    subtitle:
      'From the first diya at dawn to prayers shared with family, bring home the little essentials that keep your traditions close.',
    ctaText: 'Explore Collections',
    ctaHref: '/products?category=pooja-samagri',
    secondaryCtaText: 'Shop Now',
    secondaryCtaHref: '/products',
    image: '/assets/hero-sacred-home.jpg',
  },
  {
    eyebrow: 'FRESH FLOWERS',
    title: 'Bring Freshness to Every Ritual.',
    subtitle:
      'A flower offered with love says what words cannot. Find fragrant garlands and fresh offerings for the moments that matter.',
    ctaText: 'Explore Flowers',
    ctaHref: '/products?category=fresh-flowers',
    secondaryCtaText: 'Discover Flower Collections',
    secondaryCtaHref: '/products?category=fresh-flowers',
    image: '/assets/fresh-flowers-market.jpg',
  },
  {
    eyebrow: 'POOJA KITS',
    title: 'Make Every Puja Easier to Prepare.',
    subtitle:
      'Spend less time gathering essentials and more time beside the people you love. Thoughtfully brought together for your family’s pooja.',
    ctaText: 'Explore Pooja Kits',
    ctaHref: '/kits',
    secondaryCtaText: 'Shop Essentials',
    secondaryCtaHref: '/products',
    image: '/assets/hero-sacred-home.jpg',
  },
  {
    eyebrow: 'FESTIVALS',
    title: 'Celebrate Traditions Beautifully.',
    subtitle:
      'The glow of diyas. The joy of coming together. Keep the traditions you grew up with alive for the next generation.',
    ctaText: 'Explore Festivals',
    ctaHref: '/products?category=festival-kits',
    secondaryCtaText: 'Shop Festival Essentials',
    secondaryCtaHref: '/products',
    image: '/assets/panoramic-diya-banner.jpg',
  },
  {
    eyebrow: 'PANDIT SERVICES',
    title: 'Trusted Guidance for Meaningful Moments.',
    subtitle:
      'A new home, a family milestone, a prayer of gratitude. Share your ceremony wishes; pandit availability is confirmed separately.',
    ctaText: 'Book a Pandit',
    ctaHref: '/pandits',
    secondaryCtaText: 'Explore Services',
    secondaryCtaHref: '/pandits',
    image: '/assets/hero-sacred-home.jpg',
  },
];

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(nextSlide, 6500);
    return () => clearInterval(interval);
  }, [isPlaying, nextSlide]);

  const slide = SLIDES[current];

  return (
    <section className="relative w-full overflow-hidden bg-[#2C0D12] text-white select-none">
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={slide.image}
          alt={slide.title}
          fill
          priority
          className="object-cover object-right md:object-center transition-all duration-700 ease-in-out"
        />
        {/* Deep rich gradient from left to right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2A0B10] via-[#2A0B10]/85 to-transparent z-10" />
        <div className="absolute inset-0 bg-black/25 z-10" />
      </div>

      {/* Slide Content */}
      <div className="relative z-20 pb-container py-16 md:py-24 lg:py-28 flex flex-col justify-between min-h-[440px] md:min-h-[500px]">
        {/* Text Container */}
        <div className="max-w-xl md:max-w-2xl text-left">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E5B56A] uppercase tracking-[0.18em] mb-4">
            <Sparkles size={14} className="text-[#E5B56A]" />
            <span>{slide.eyebrow}</span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-normal leading-[1.15] tracking-tight text-white mb-4">
            {slide.title}
          </h1>

          {/* Paragraph */}
          <p className="text-sm md:text-base text-white/85 font-normal leading-relaxed mb-8 max-w-lg">
            {slide.subtitle}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href={slide.ctaHref}
              className="inline-flex items-center gap-2 bg-white text-[#201B19] font-medium text-xs md:text-sm px-6 py-2.5 rounded-full hover:bg-[#FAF7F0] hover:shadow-lg transition-all"
            >
              <span>{slide.ctaText}</span>
              <ArrowRight size={15} />
            </Link>

            {slide.secondaryCtaText && slide.secondaryCtaHref && (
              <Link
                href={slide.secondaryCtaHref}
                className="inline-flex items-center text-xs md:text-sm text-white font-medium border border-white/60 px-6 py-2.5 rounded-full hover:bg-white/10 transition-colors"
              >
                <span>{slide.secondaryCtaText}</span>
              </Link>
            )}
          </div>
        </div>

        {/* Bottom Carousel Controls */}
        <div className="mt-8 pt-4 flex items-center justify-between">
          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  idx === current
                    ? 'w-6 h-1.5 bg-white'
                    : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          {/* Controls: Play/Pause and Prev/Next */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1.5 rounded-full text-white/70 hover:text-white transition-colors"
              aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <button
              onClick={prevSlide}
              className="p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white/80 hover:text-white transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={nextSlide}
              className="p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white/80 hover:text-white transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
