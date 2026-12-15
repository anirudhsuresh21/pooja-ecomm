'use client';

import React from 'react';
import Image from 'next/image';
import { Calendar, Clock, RefreshCw, Sparkles, Trash2, ShieldCheck } from 'lucide-react';
import { formatPrice } from '@/lib/mockData';
import type { CartItem } from '@/store/cartStore';

interface SubscriptionSummaryProps {
  item: CartItem;
  onRemove?: (id: string) => void;
  readOnly?: boolean;
}

export function SubscriptionSummary({
  item,
  onRemove,
  readOnly = false,
}: SubscriptionSummaryProps) {
  const sub = item.subscriptionDetails || {
    durationDays: 30,
    durationLabel: '1 Month (30 Days)',
    frequency: 'daily',
    quantity: 50,
    quantityUnit: 'flowers',
    startDate: new Date().toISOString().split('T')[0],
    deliveriesCount: 30,
    pricePerDelivery: 39,
    totalCommitment: item.price,
    subscriptionDiscount: 20,
  };

  return (
    <div className="p-4 rounded-2xl bg-white border border-[#E8DFD2] shadow-2xs hover:border-[#16A34A] transition-all space-y-3">
      {/* Header */}
      <div className="flex gap-4">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#FAF7F0] shrink-0 border border-[#16A34A]">
          <Image
            src={item.imageUrl || '/assets/fresh-flowers-market.jpg'}
            alt={item.name}
            fill
            sizes="96px"
            className="object-cover"
          />
          <span className="absolute bottom-1 right-1 bg-[#16A34A] text-white p-1 rounded-md text-[9px] font-bold">
            <RefreshCw size={10} />
          </span>
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-[#16A34A] px-2 py-0.5 rounded-full border border-[#16A34A]/20">
                  Daily Sacred Subscription
                </span>
                <span className="text-[10px] font-semibold text-stone-500">
                  • 4:00 AM Dawn Harvest
                </span>
              </div>
              <h4 className="font-serif font-bold text-stone-900 text-sm sm:text-base leading-snug mt-1">
                {item.name}
              </h4>
            </div>

            {!readOnly && onRemove && (
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="text-stone-400 hover:text-[#8F1D21] p-1 transition-colors"
                title="Remove subscription"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-100">
            <div>
              <span className="text-xs font-medium text-stone-600">
                {sub.quantity} {sub.quantityUnit} / delivery
              </span>
            </div>
            <div className="text-right">
              <span className="font-bold text-[#8F1D21] text-base sm:text-lg">
                {formatPrice(sub.totalCommitment || item.price)}
              </span>
              <span className="text-[10px] text-stone-500 block">
                Total for {sub.durationLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Breakdown Grid */}
      <div className="pt-2 border-t border-stone-100 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div className="bg-[#FAF7F0] p-2 rounded-xl border border-[#E8DFD2]/60">
          <span className="text-[10px] text-stone-500 block">Frequency</span>
          <span className="font-bold text-stone-800 capitalize flex items-center gap-1 mt-0.5">
            <Clock size={11} className="text-[#8F1D21]" />
            {sub.frequency} (6:00 AM)
          </span>
        </div>

        <div className="bg-[#FAF7F0] p-2 rounded-xl border border-[#E8DFD2]/60">
          <span className="text-[10px] text-stone-500 block">Duration</span>
          <span className="font-bold text-stone-800 flex items-center gap-1 mt-0.5">
            <Calendar size={11} className="text-[#8F1D21]" />
            {sub.durationLabel}
          </span>
        </div>

        <div className="bg-[#FAF7F0] p-2 rounded-xl border border-[#E8DFD2]/60">
          <span className="text-[10px] text-stone-500 block">Deliveries</span>
          <span className="font-bold text-stone-800 block mt-0.5">
            {sub.deliveriesCount} Total Drops
          </span>
        </div>

        <div className="bg-[#FAF7F0] p-2 rounded-xl border border-[#E8DFD2]/60">
          <span className="text-[10px] text-stone-500 block">Rate / Drop</span>
          <span className="font-bold text-[#16A34A] block mt-0.5">
            {formatPrice(sub.pricePerDelivery)}
          </span>
        </div>
      </div>

      {/* Subscription Guarantee */}
      <div className="bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-200/60 flex items-center gap-2 text-[11px] text-emerald-800">
        <ShieldCheck size={14} className="text-[#16A34A] shrink-0" />
        <span>
          Includes <strong>Free Morning Doorstep Delivery</strong> & unblemished deity-worthy floral guarantee.
        </span>
      </div>
    </div>
  );
}
