'use client';

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface HeroSlide {
  badge: string;
  title: string;
  titleHi: string;
  subtitle: string;
  cta: string;
  ctaLink: string;
  bgGradient: string;
  image: string;
  accentColor: string;
}

const slides: HeroSlide[] = [
  {
    badge: 'Daily Devotion',
    title: 'Daily Pooja Essentials',
    titleHi: 'दैनिक पूजा सामग्री',
    subtitle: 'Pure bilona cow ghee, organic cotton wicks, artisan brass diyas & natural dhoop sticks for your sacred rituals.',
    cta: 'Shop Samagri',
    ctaLink: '/products?category=pooja-samagri',
    bgGradient: 'linear-gradient(135deg, #38120B 0%, #5B1E28 50%, #7A2433 100%)',
    image: '/images/products/brass-deepak-diya-set-5.svg',
    accentColor: '#E8640A',
  },
  {
    badge: 'Festival Celebration',
    title: 'Diwali & Festival Sets',
    titleHi: 'दीपावली एवं पर्व संग्रह',
    subtitle: 'Handcrafted Lakshmi-Ganesh idols, ornate brass thalis, decorative terracotta diyas & ceremonial hawan samagri.',
    cta: 'Explore Festivals',
    ctaLink: '/products?category=pooja-kits',
    bgGradient: 'linear-gradient(135deg, #4A1220 0%, #6E1828 50%, #9E2F1A 100%)',
    image: '/images/products/diwali-pooja-kit.svg',
    accentColor: '#C9A84C',
  },
  {
    badge: 'Tailored For You',
    title: 'Customize Your Pooja Kit',
    titleHi: 'अपनी पूजा किट बनाएं',
    subtitle: 'Pick your ceremony, choose authentic ingredients with zero filler, and get live transparent price recalculation.',
    cta: 'Build Custom Kit',
    ctaLink: '/kits',
    bgGradient: 'linear-gradient(135deg, #241E14 0%, #42301B 50%, #6B491D 100%)',
    image: '/images/products/daily-pooja-kit.svg',
    accentColor: '#E2C776',
  },
];

export default function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, duration: 25 },
    [Autoplay({ delay: 5500, stopOnInteraction: false })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on('select', onSelect);
    onSelect();
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative w-full overflow-hidden shadow-md" aria-label="Hero slider">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, index) => (
            <div
              key={index}
              className="relative flex-none w-full select-none"
              style={{
                background: slide.bgGradient,
                minHeight: '380px',
              }}
            >
              {/* Subtle background sacred pattern */}
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage: `radial-gradient(circle at 20px 20px, rgba(201,168,76,0.6) 1.5px, transparent 0)`,
                  backgroundSize: '36px 36px',
                }}
                aria-hidden="true"
              />

              {/* Watermark sacred Om symbol */}
              <div
                className="absolute right-6 top-4 md:right-16 md:top-8 text-7xl md:text-9xl opacity-10 font-serif select-none pointer-events-none"
                style={{ color: 'var(--gold)' }}
                aria-hidden="true"
              >
                ॐ
              </div>

              {/* Main Slide Content */}
              <div className="pb-container relative z-10 py-10 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 min-h-[380px]">
                {/* Left Column: Text & CTA */}
                <div className="flex-1 text-center md:text-left max-w-2xl">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 mb-3.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase border"
                    style={{
                      background: 'rgba(255, 255, 255, 0.12)',
                      borderColor: 'rgba(201, 168, 76, 0.4)',
                      color: '#F9D584',
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                    {slide.badge}
                  </div>

                  {/* English Title */}
                  <h1
                    className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white mb-1.5"
                    style={{ textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}
                  >
                    {slide.title}
                  </h1>

                  {/* Hindi Subheading */}
                  <p
                    className="font-devanagari text-lg sm:text-xl font-medium mb-3.5"
                    style={{ color: '#F7CB6A' }}
                  >
                    {slide.titleHi}
                  </p>

                  {/* Subtitle description */}
                  <p
                    className="text-sm sm:text-base text-amber-100/90 max-w-xl mx-auto md:mx-0 mb-6 leading-relaxed"
                  >
                    {slide.subtitle}
                  </p>

                  {/* Action buttons */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5">
                    <Link
                      href={slide.ctaLink}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm md:text-base font-bold text-white transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
                      style={{
                        background: 'linear-gradient(135deg, #E8640A 0%, #C94C05 100%)',
                        border: '1px solid rgba(255,255,255,0.2)',
                      }}
                    >
                      <span>{slide.cta}</span>
                      <ArrowRight size={18} />
                    </Link>

                    <Link
                      href="/kits"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm md:text-base font-semibold text-white/90 bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200 backdrop-blur-sm"
                    >
                      Custom Kit Builder
                    </Link>
                  </div>
                </div>

                {/* Right Column: Hero Visual Artwork */}
                <div className="shrink-0 flex items-center justify-center relative">
                  {/* Decorative glowing backdrops */}
                  <div
                    className="absolute w-56 h-56 md:w-72 md:h-72 rounded-full blur-2xl opacity-30 pointer-events-none"
                    style={{ background: slide.accentColor }}
                    aria-hidden="true"
                  />
                  
                  <div
                    className="relative w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72 rounded-2xl flex items-center justify-center p-4 transition-transform duration-500 hover:rotate-1 hover:scale-105"
                    style={{
                      background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 100%)',
                      border: '1.5px solid rgba(201, 168, 76, 0.4)',
                      boxShadow: '0 12px 32px rgba(0, 0, 0, 0.35)',
                      backdropFilter: 'blur(6px)',
                    }}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      width={220}
                      height={220}
                      unoptimized
                      priority={index === 0}
                      className="w-full h-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)]"
                    />
                  </div>
                </div>
              </div>

              {/* Bottom decorative gold border line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1"
                style={{ background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={scrollPrev}
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all duration-200 text-white shadow-lg hover:scale-110 active:scale-95"
        style={{
          background: 'rgba(30, 15, 10, 0.65)',
          border: '1px solid rgba(201, 168, 76, 0.5)',
          backdropFilter: 'blur(4px)',
        }}
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={scrollNext}
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all duration-200 text-white shadow-lg hover:scale-110 active:scale-95"
        style={{
          background: 'rgba(30, 15, 10, 0.65)',
          border: '1px solid rgba(201, 168, 76, 0.5)',
          backdropFilter: 'blur(4px)',
        }}
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Navigation Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-sm border border-white/10">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            className="rounded-full transition-all duration-300"
            style={{
              width: index === selectedIndex ? '1.5rem' : '0.45rem',
              height: '0.45rem',
              backgroundColor: index === selectedIndex ? '#F7CB6A' : 'rgba(255, 255, 255, 0.4)',
            }}
          />
        ))}
      </div>
    </section>
  );
}
