'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { t } from '@/lib/translations';
import { useLangStore } from '@/store/langStore';

const ANNOUNCEMENT_KEYS = ['announcement.1', 'announcement.2', 'announcement.3'] as const;
const CYCLE_INTERVAL_MS = 4000;

export function AnnouncementBar() {
  const { lang } = useLangStore();
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + ANNOUNCEMENT_KEYS.length) % ANNOUNCEMENT_KEYS.length);
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % ANNOUNCEMENT_KEYS.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, CYCLE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [next, paused]);

  if (!visible) return null;

  return (
    <div
      className="announcement-bar"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pb-container flex items-center justify-between gap-2 py-2">
        {/* Left arrow */}
        <button
          onClick={prev}
          aria-label="Previous announcement"
          className="shrink-0 p-1 rounded opacity-70 hover:opacity-100 transition-opacity"
        >
          <ChevronLeft size={14} />
        </button>

        {/* Message */}
        <div className="flex-1 text-center text-xs sm:text-sm font-medium tracking-wide select-none">
          <span key={current} className="inline-block animate-pulse-once">
            {t(ANNOUNCEMENT_KEYS[current], lang)}
          </span>
        </div>

        {/* Right arrow + dot indicators + close */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Dots */}
          <div className="hidden sm:flex items-center gap-1">
            {ANNOUNCEMENT_KEYS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to announcement ${i + 1}`}
                className="w-1.5 h-1.5 rounded-full transition-all duration-200"
                style={{
                  backgroundColor: i === current ? 'var(--gold)' : 'rgba(255,255,255,0.4)',
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next announcement"
            className="p-1 rounded opacity-70 hover:opacity-100 transition-opacity"
          >
            <ChevronRight size={14} />
          </button>

          <button
            onClick={() => setVisible(false)}
            aria-label="Close announcement"
            className="p-1 rounded opacity-50 hover:opacity-100 transition-opacity ml-1"
          >
            <X size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
