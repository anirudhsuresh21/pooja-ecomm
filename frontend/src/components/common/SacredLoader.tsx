'use client';

import React from 'react';

interface SacredLoaderProps {
  label?: string;
  compact?: boolean;
}

export function SacredLoader({ label, compact = false }: SacredLoaderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center ${
        compact ? 'py-10' : 'py-20 min-h-[320px]'
      } px-4 select-none pb-fade-up`}
      role="status"
      aria-live="polite"
      aria-label={label || 'Loading'}
    >
      <div className="relative w-16 h-16 flex items-center justify-center">
        {/* Outer rotating golden chakra ring */}
        <div className="absolute inset-0 rounded-full border-2 border-[#E6CAA0] border-t-[#B75A22] border-r-[#B75A22] animate-spin" />
        {/* Middle counter-glow ring */}
        <div className="absolute inset-2 rounded-full border border-[#B75A22]/40 animate-pulse" />
        {/* Inner sacred Om emblem */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFF9EF] to-[#FFF9EF] border border-[#F6C542]/60 flex items-center justify-center shadow-xs">
          <span className="font-serif text-lg font-bold text-[#B75A22] animate-pulse">
            ॐ
          </span>
        </div>
      </div>

      {label && (
        <p className="mt-4 text-xs font-semibold tracking-wider uppercase text-[#B75A22] animate-pulse">
          {label}
        </p>
      )}
    </div>
  );
}
