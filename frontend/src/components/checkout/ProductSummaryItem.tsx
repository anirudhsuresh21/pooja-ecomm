'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, Tag, Shirt } from 'lucide-react';
import { formatPrice } from '@/lib/mockData';
import type { CartItem } from '@/store/cartStore';

interface ProductSummaryItemProps {
  item: CartItem;
  onUpdateQuantity?: (id: string, qty: number) => void;
  onRemove?: (id: string) => void;
  readOnly?: boolean;
}

export function ProductSummaryItem({
  item,
  onUpdateQuantity,
  onRemove,
  readOnly = false,
}: ProductSummaryItemProps) {
  const isClothes = item.type === 'clothes' || !!item.clothesDetails;
  const unitPrice = item.price;
  const itemTotal = unitPrice * item.quantity;
  const originalTotal = (item.originalPrice || unitPrice + 100) * item.quantity;
  const savings = Math.max(0, originalTotal - itemTotal);

  return (
    <div className="flex gap-4 p-4 rounded-2xl bg-white border border-[#E8DFD2] shadow-2xs hover:border-[#D4AF37] transition-all">
      {/* Thumbnail */}
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#FAF7F0] shrink-0 border border-stone-200">
        <Image
          src={item.imageUrl || '/assets/products/kumkum.jpg'}
          alt={item.name}
          fill
          sizes="96px"
          className="object-cover"
        />
        {isClothes && (
          <span className="absolute top-1 left-1 bg-[#8F1D21] text-white p-1 rounded-md text-[9px] font-bold">
            <Shirt size={10} />
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-serif font-bold text-stone-900 text-sm sm:text-base leading-snug line-clamp-2">
              {item.name}
            </h4>
            {!readOnly && onRemove && (
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="text-stone-400 hover:text-[#8F1D21] p-1 transition-colors"
                title="Remove item"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>

          {/* Variant / Size info */}
          <div className="flex flex-wrap items-center gap-2 mt-1">
            {item.variant && (
              <span className="text-[11px] font-medium bg-[#FAF7F0] text-stone-600 px-2 py-0.5 rounded-md border border-[#E8DFD2]">
                Variant: {item.variant}
              </span>
            )}
            {item.clothesDetails?.size && (
              <span className="text-[11px] font-bold bg-[#FAF7F0] text-[#8F1D21] px-2 py-0.5 rounded-md border border-[#E8DFD2]">
                Size: {item.clothesDetails.size}
              </span>
            )}
            {item.category && (
              <span className="text-[11px] text-stone-500 capitalize">
                {item.category}
              </span>
            )}
          </div>
        </div>

        {/* Pricing & Quantity Controls */}
        <div className="flex items-center justify-between gap-2 mt-3 pt-2 border-t border-stone-100">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-[#8F1D21] text-sm sm:text-base">
                {formatPrice(itemTotal)}
              </span>
              {savings > 0 && (
                <span className="text-xs text-stone-400 line-through">
                  {formatPrice(originalTotal)}
                </span>
              )}
            </div>
            {item.quantity > 1 && (
              <span className="text-[10px] text-stone-500 block">
                {formatPrice(unitPrice)} each
              </span>
            )}
          </div>

          {!readOnly && onUpdateQuantity ? (
            <div className="flex items-center border border-[#E8DFD2] rounded-xl overflow-hidden bg-[#FAF7F0]">
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                className="p-1.5 hover:bg-white text-stone-700 transition-colors"
                title="Decrease quantity"
              >
                <Minus size={13} />
              </button>
              <span className="px-3 text-xs font-bold text-stone-800">
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                className="p-1.5 hover:bg-white text-stone-700 transition-colors"
                title="Increase quantity"
              >
                <Plus size={13} />
              </button>
            </div>
          ) : (
            <span className="text-xs font-semibold text-stone-600 bg-[#FAF7F0] px-2.5 py-1 rounded-lg border border-[#E8DFD2]">
              Qty: {item.quantity}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
