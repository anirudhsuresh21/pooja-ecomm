'use client';

import React from 'react';
import { ShieldCheck, Tag, Sparkles, CheckCircle2 } from 'lucide-react';
import { formatPrice } from '@/lib/mockData';

interface PriceBreakdownProps {
  subtotal: number;
  discount?: number;
  deliveryCharge: number;
  tax?: number;
  serviceCharge?: number;
  total: number;
  isSubscription?: boolean;
  subscriptionDeliveries?: number;
  pricePerDelivery?: number;
}

export function PriceBreakdown({
  subtotal,
  discount = 0,
  deliveryCharge,
  tax = 0,
  serviceCharge = 0,
  total,
  isSubscription = false,
  subscriptionDeliveries,
  pricePerDelivery,
}: PriceBreakdownProps) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2] shadow-2xs space-y-4">
      <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
        <Sparkles size={18} className="text-[#D4AF37]" />
        <h3 className="font-serif font-bold text-stone-900 text-sm sm:text-base">
          4. Payment & Price Breakdown
        </h3>
        <span className="ml-auto text-[10px] font-bold text-[#16A34A] bg-emerald-50 px-2 py-0.5 rounded-full">
          100% Transparent
        </span>
      </div>

      <div className="space-y-2 text-xs">
        <div className="flex items-center justify-between text-stone-600">
          <span>Item & Service Subtotal</span>
          <span className="font-semibold text-stone-800">{formatPrice(subtotal)}</span>
        </div>

        {discount > 0 && (
          <div className="flex items-center justify-between text-[#16A34A]">
            <span className="flex items-center gap-1">
              <Tag size={12} />
              <span>Devotional Discount / Offer</span>
            </span>
            <span className="font-bold">-{formatPrice(discount)}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-stone-600">
          <span>Sacred Morning Delivery</span>
          {deliveryCharge === 0 ? (
            <span className="font-bold text-[#16A34A]">FREE (Sacred Seva)</span>
          ) : (
            <span className="font-semibold text-stone-800">{formatPrice(deliveryCharge)}</span>
          )}
        </div>

        {serviceCharge > 0 && (
          <div className="flex items-center justify-between text-stone-600">
            <span>Vedic Ritual Dakshina</span>
            <span className="font-semibold text-stone-800">{formatPrice(serviceCharge)}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-stone-500 text-[11px]">
          <span>Applicable GST / Taxes</span>
          <span>{tax > 0 ? formatPrice(tax) : 'Included in items'}</span>
        </div>

        {/* Subscription breakdown badge */}
        {isSubscription && subscriptionDeliveries && pricePerDelivery && (
          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-800 space-y-1">
            <div className="flex items-center justify-between font-semibold">
              <span>Rate per morning drop:</span>
              <span>{formatPrice(pricePerDelivery)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Total commitment ({subscriptionDeliveries} drops):</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        )}

        {/* Total Highlight */}
        <div className="pt-3 border-t border-stone-200 flex items-baseline justify-between">
          <div>
            <span className="font-serif font-bold text-stone-900 text-base sm:text-lg block">
              Final Payable Total
            </span>
            <span className="text-[10px] text-stone-400">
              {deliveryCharge === 0 ? 'No hidden delivery fees' : 'Includes door delivery'}
            </span>
          </div>
          <div className="text-right">
            <span className="font-bold text-[#8F1D21] text-xl sm:text-2xl">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      {/* Trust & Guarantee */}
      <div className="bg-[#FAF7F0] p-3 rounded-xl border border-[#E8DFD2] flex items-center gap-2.5 text-[11px] text-stone-600">
        <ShieldCheck size={18} className="text-[#8F1D21] shrink-0" />
        <p className="leading-snug">
          <strong>Pooja Bhandar Sanctity Guarantee:</strong> 100% consecrated, authentic Vedic rituals & unblemished samagri.
        </p>
      </div>
    </div>
  );
}
