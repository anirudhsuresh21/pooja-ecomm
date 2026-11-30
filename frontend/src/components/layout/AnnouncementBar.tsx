'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLangStore } from '@/store/langStore';

const ANNOUNCEMENTS = [
  {
    en: '🪔 Shubh Muhurat Special: Use code POOJA10 for 10% off on all Pooja Kits',
    hi: '🪔 शुभ मुहूर्त विशेष: सभी पूजा किट पर 10% छूट के लिए POOJA10 कोड का उपयोग करें',
  },
  {
    en: '🌸 Fresh Flower Daily Subscriptions now active in Delhi NCR, Mumbai & Bengaluru',
    hi: '🌸 दैनिक ताजे पूजा फूलों की सदस्यता दिल्ली NCR, मुंबई व बेंगलुरु में सक्रिय',
  },
  {
    en: '🚚 Free delivery on all orders above ₹499 • Dawn morning delivery before 7:00 AM',
    hi: '🚚 ₹499 से अधिक के सभी आर्डरों पर निःशुल्क डिलीवरी • प्रातः 7 बजे से पूर्व डिलीवरी',
  },
  {
    en: '☎️ Vedic Pandit Helpline: 1800-POOJA-00 • Verified Pandits Booking Open',
    hi: '☎️ वैदिक पंडित हेल्पलाइन: 1800-POOJA-00 • सत्यापित वैदिक पंडित बुकिंग उपलब्ध',
  },
];

const CYCLE_INTERVAL_MS = 5000;

export function AnnouncementBar() {
  const pathname = usePathname();
  const { lang } = useLangStore();
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % ANNOUNCEMENTS.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, CYCLE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [next, paused]);

  if (!visible || pathname?.startsWith('/admin')) return null;

  return (
    <aside
      aria-label="Announcements"
      className="w-full bg-[#68171B] text-[#FAF7F0] border-b border-[#8F1D21] transition-all"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pb-container flex items-center justify-between gap-2 py-1.5 md:py-2 text-xs">
        {/* Left Arrow */}
        <button
          onClick={prev}
          aria-label="Previous announcement"
          className="shrink-0 p-1 rounded hover:bg-white/10 text-white/70 hover:text-white transition-colors"
        >
          <ChevronLeft size={14} />
        </button>

        {/* Scrolling Message */}
        <div className="flex-1 text-center font-medium tracking-wide select-none truncate px-2">
          <span className="inline-block text-[11px] sm:text-xs text-white/95 transition-opacity duration-300">
            {lang === 'hi' ? ANNOUNCEMENTS[current].hi : ANNOUNCEMENTS[current].en}
          </span>
        </div>

        {/* Right Arrow + Dots + Dismiss */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1">
            {ANNOUNCEMENTS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to announcement ${i + 1}`}
                className={`rounded-full transition-all ${
                  i === current ? 'w-3 h-1 bg-[#E5B56A]' : 'w-1 h-1 bg-white/40'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next announcement"
            className="p-1 rounded hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          >
            <ChevronRight size={14} />
          </button>

          <button
            onClick={() => setVisible(false)}
            aria-label="Dismiss announcement"
            className="p-1 rounded hover:bg-white/10 text-white/50 hover:text-white transition-colors ml-1"
          >
            <X size={13} />
          </button>
        </div>
      </div>
    </aside>
  );
}
