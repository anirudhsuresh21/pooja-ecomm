'use client';

import React, { useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  badge: string;
  title: string;
  titleHi: string;
  subtitle: string;
  cta: string;
  ctaLink: string;
  gradient: string;
  emoji: string;
  emojiLabel: string;
}

const slides: HeroSlide[] = [
  {
    badge: 'Daily Essentials',
    title: 'Daily Pooja Essentials',
    titleHi: 'दैनिक पूजा सामग्री',
    subtitle: 'Authentic products for your morning and evening devotion — sourced from India\'s finest artisans',
    cta: 'Shop Samagri',
    ctaLink: '/products?category=pooja-samagri',
    gradient: 'from-[#4A2C17] to-[#6B2737]',
    emoji: '🪔',
    emojiLabel: 'Diya lamp for daily pooja',
  },
  {
    badge: 'Festival Special',
    title: 'Diwali Collections',
    titleHi: 'दीपावली संग्रह',
    subtitle: 'Celebrate the Festival of Lights with our curated Lakshmi-Ganesh sets, diyas & rangoli',
    cta: 'Shop Diwali',
    ctaLink: '/products?festival=diwali',
    gradient: 'from-[#6B2737] to-[#8B1A1A]',
    emoji: '🎁',
    emojiLabel: 'Diwali gift collection',
  },
  {
    badge: 'New',
    title: 'Customize Your Pooja Kit',
    titleHi: 'अपनी पूजा किट बनाएं',
    subtitle: 'Build your perfect pooja kit — choose your occasion, pick items & see live pricing',
    cta: 'Build Your Kit',
    ctaLink: '/kits',
    gradient: 'from-[#2C4A17] to-[#1A3A0A]',
    emoji: '📿',
    emojiLabel: 'Custom pooja kit builder',
  },
];

export default function HeroSlider() {
  const autoplay = Autoplay({ delay: 5000, stopOnInteraction: false });

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, duration: 30 },
    [autoplay]
  );

  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [scrollSnaps, setScrollSnaps] = React.useState<number[]>([]);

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
    return () => { emblaApi.off('select', onSelect); };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative w-full overflow-hidden" aria-label="Hero slider">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, index) => (
            <div
              key={index}
              className="relative flex-none w-full"
              style={{ minHeight: '300px' }}
            >
              {/* Background Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`}
                aria-hidden="true"
              />

              {/* Decorative pattern overlay */}
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `radial-gradient(circle at 20px 20px, rgba(201,168,76,0.8) 1px, transparent 0)`,
                  backgroundSize: '40px 40px',
                }}
                aria-hidden="true"
              />

              {/* Om decoration top-right */}
              <div
                className="absolute top-4 right-4 md:top-8 md:right-8 text-5xl md:text-7xl opacity-10 select-none"
                aria-hidden="true"
                style={{ color: 'var(--gold)', fontFamily: 'serif' }}
              >
                ॐ
              </div>

              {/* Content */}
              <div
                className="relative pb-container flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12"
                style={{ minHeight: '300px', paddingTop: '2.5rem', paddingBottom: '2.5rem' }}
              >
                {/* Left — text */}
                <div className="flex-1 text-center md:text-left">
                  {/* Badge */}
                  <span
                    className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase"
                    style={{ backgroundColor: 'rgba(201,168,76,0.25)', color: 'var(--gold)' }}
                  >
                    {slide.badge}
                  </span>

                  {/* Heading */}
                  <h1
                    className="font-heading mb-1 leading-tight"
                    style={{
                      fontSize: 'clamp(1.75rem, 5vw, 3.25rem)',
                      color: 'var(--cream)',
                    }}
                  >
                    {slide.title}
                  </h1>
                  <p
                    className="font-devanagari mb-3"
                    style={{ color: 'var(--gold)', fontSize: 'clamp(0.9rem, 2vw, 1.2rem)' }}
                  >
                    {slide.titleHi}
                  </p>

                  {/* Subtitle */}
                  <p
                    className="mb-6 max-w-md mx-auto md:mx-0"
                    style={{ color: 'rgba(253,248,240,0.8)', fontSize: 'clamp(0.85rem, 1.5vw, 1rem)', lineHeight: '1.65' }}
                  >
                    {slide.subtitle}
                  </p>

                  {/* CTA */}
                  <Link
                    href={slide.ctaLink}
                    className="btn-primary inline-flex items-center gap-2 text-sm md:text-base"
                    style={{ backgroundColor: 'var(--saffron)' }}
                  >
                    {slide.cta}
                    <ChevronRight size={16} />
                  </Link>
                </div>

                {/* Right — decorative illustration */}
                <div className="flex-shrink-0 flex items-center justify-center">
                  <div
                    className="relative flex items-center justify-center rounded-full"
                    style={{
                      width: 'clamp(140px, 20vw, 240px)',
                      height: 'clamp(140px, 20vw, 240px)',
                      background: 'rgba(255,255,255,0.08)',
                      backdropFilter: 'blur(8px)',
                      border: '2px solid rgba(201,168,76,0.3)',
                    }}
                  >
                    {/* Inner circle */}
                    <div
                      className="absolute inset-4 rounded-full flex items-center justify-center"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(201,168,76,0.2)',
                      }}
                    />
                    <span
                      className="relative z-10 select-none"
                      style={{ fontSize: 'clamp(4rem, 8vw, 7rem)', lineHeight: '1' }}
                      aria-label={slide.emojiLabel}
                    >
                      {slide.emoji}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom decorative border */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1"
                style={{ background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={scrollPrev}
        className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center rounded-full transition-all"
        style={{
          width: '2.5rem',
          height: '2.5rem',
          background: 'rgba(107,39,55,0.7)',
          border: '1px solid rgba(201,168,76,0.4)',
          color: 'var(--cream)',
        }}
        aria-label="Previous slide"
        onMouseEnter={e => (e.currentTarget.style.background = 'var(--saffron)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(107,39,55,0.7)')}
      >
        <ChevronLeft size={18} />
      </button>

      <button
        onClick={scrollNext}
        className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center rounded-full transition-all"
        style={{
          width: '2.5rem',
          height: '2.5rem',
          background: 'rgba(107,39,55,0.7)',
          border: '1px solid rgba(201,168,76,0.4)',
          color: 'var(--cream)',
        }}
        aria-label="Next slide"
        onMouseEnter={e => (e.currentTarget.style.background = 'var(--saffron)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(107,39,55,0.7)')}
      >
        <ChevronRight size={18} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            className="rounded-full transition-all duration-300"
            style={{
              width: index === selectedIndex ? '1.5rem' : '0.5rem',
              height: '0.5rem',
              backgroundColor: index === selectedIndex ? 'var(--gold)' : 'rgba(201,168,76,0.4)',
              border: 'none',
              cursor: 'pointer',
            }}
          />
        ))}
      </div>
    </section>
  );
}
