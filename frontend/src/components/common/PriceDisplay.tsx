'use client';

import React from 'react';

interface PriceDisplayProps {
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function PriceDisplay({
  price,
  originalPrice,
  discountPercent,
  size = 'md',
  className = '',
}: PriceDisplayProps) {
  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm font-semibold',
    lg: 'text-xl sm:text-2xl font-bold font-serif',
  };

  return (
    <div className={`flex items-baseline flex-wrap gap-1.5 ${className}`}>
      <span className={`text-[#201B19] ${sizeClasses[size]}`}>
        ₹{price.toLocaleString('en-IN')}
      </span>
      {originalPrice && originalPrice > price && (
        <span className="text-xs text-[#706862] line-through">
          ₹{originalPrice.toLocaleString('en-IN')}
        </span>
      )}
      {discountPercent && discountPercent > 0 && (
        <span className="text-[11px] font-bold text-[#8F1D21] bg-[#FCECE8] px-1.5 py-0.2 rounded">
          {discountPercent}% OFF
        </span>
      )}
    </div>
  );
}
