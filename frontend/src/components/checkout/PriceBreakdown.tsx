'use client';

import React, { useState } from 'react';
import { ShieldCheck, Tag, Sparkles, CheckCircle2, X, ArrowRight } from 'lucide-react';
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
  appliedCoupon?: { code: string; discountAmount: number; description: string } | null;
  onApplyCoupon?: (code: string) => Promise<void>;
  onRemoveCoupon?: () => void;
  couponError?: string | null;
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
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  couponError,
}: PriceBreakdownProps) {
  const [inputCode, setInputCode] = useState('');
  const [isApplying, setIsApplying] = useState(false);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim() || !onApplyCoupon) return;
    setIsApplying(true);
    try {
      await onApplyCoupon(inputCode.trim().toUpperCase());
      setInputCode('');
    } finally {
      setIsApplying(false);
    }
  };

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

      {/* Sacred Promo Code Input */}
      {onApplyCoupon && (
        <div className="space-y-2">
          {!appliedCoupon ? (
            <form onSubmit={handleApply} className="flex gap-2">
              <div className="relative flex-1">
                <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  placeholder="Promo Code (e.g. VEDIC10, FESTIVAL100)"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs border border-stone-200 rounded-xl uppercase tracking-wider focus:outline-none focus:border-[#8F1D21]"
                />
              </div>
              <button
                type="submit"
                disabled={isApplying || !inputCode.trim()}
                className="px-4 py-2 bg-[#8F1D21] text-white text-xs font-bold rounded-xl hover:bg-[#72171A] transition-all disabled:opacity-50 shrink-0"
              >
                {isApplying ? 'Applying...' : 'Apply'}
              </button>
            </form>
          ) : (
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold text-emerald-800 tracking-wider uppercase">{appliedCoupon.code}</span>
                  <p className="text-[10px] text-emerald-700">{appliedCoupon.description}</p>
                </div>
              </div>
              {onRemoveCoupon && (
                <button
                  type="button"
                  onClick={onRemoveCoupon}
                  className="p-1 hover:bg-emerald-100 rounded text-stone-500 hover:text-stone-800"
                  title="Remove coupon"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          )}

          {couponError && (
            <p className="text-[11px] text-red-600 font-medium pl-1">{couponError}</p>
          )}
        </div>
      )}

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
