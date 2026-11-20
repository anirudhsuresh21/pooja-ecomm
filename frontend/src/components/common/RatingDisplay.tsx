'use client';

import React from 'react';
import { Star } from 'lucide-react';

interface RatingDisplayProps {
  rating: number;
  reviewCount?: number;
  size?: number;
  showText?: boolean;
}

export function RatingDisplay({
  rating,
  reviewCount,
  size = 13,
  showText = true,
}: RatingDisplayProps) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center text-[#B78332]">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={size}
            className={
              i <= Math.round(rating)
                ? 'fill-[#B78332] text-[#B78332]'
                : 'text-[#E8DFD2]'
            }
          />
        ))}
      </div>
      {showText && (
        <span className="text-[11px] font-semibold text-[#706862]">
          {rating.toFixed(1)}
          {reviewCount !== undefined && ` (${reviewCount})`}
        </span>
      )}
    </div>
  );
}
