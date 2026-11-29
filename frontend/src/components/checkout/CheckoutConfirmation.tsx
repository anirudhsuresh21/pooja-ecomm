'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, ShieldCheck, Home, Calendar, Phone } from 'lucide-react';
import { formatPrice } from '@/lib/mockData';

interface CheckoutConfirmationProps {
  orderId: string;
  total: number;
  customerName: string;
  customerPhone: string;
  addressSummary: string;
  itemsCount: number;
  deliveryDate?: string;
  onReset: () => void;
}

export function CheckoutConfirmation({
  orderId,
  total,
  customerName,
  customerPhone,
  addressSummary,
  itemsCount,
  deliveryDate,
  onReset,
}: CheckoutConfirmationProps) {
  return (
    <div className="max-w-2xl mx-auto py-12 px-4 text-center">
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E8DFD2] shadow-sm space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#16A34A] flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 size={36} />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
            ॥ शुभं भवतु कल्याणम् ॥
          </span>
          <h1 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900 mt-1">
            Order & Booking Confirmed!
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-2 max-w-md mx-auto">
            Thank you, <strong>{customerName}</strong>. Your sacred order has been consecrated and placed into our ritual fulfillment schedule.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-[#FAF7F0] p-4 sm:p-5 rounded-2xl border border-[#E8DFD2] text-left text-xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-stone-200">
            <div>
              <span className="text-[10px] text-stone-500 block">Order Reference</span>
              <span className="font-mono font-bold text-stone-900 text-sm">{orderId}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-stone-500 block">Amount Payable</span>
              <span className="font-bold text-[#8F1D21] text-base">{formatPrice(total)}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="flex items-start gap-2">
              <Calendar size={14} className="text-[#8F1D21] shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] text-stone-500 block">Fulfillment / Muhurat Date</span>
                <span className="font-semibold text-stone-800">
                  {deliveryDate || 'Tomorrow at Dawn (06:00 AM)'}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Phone size={14} className="text-[#8F1D21] shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] text-stone-500 block">WhatsApp Updates Sent To</span>
                <span className="font-semibold text-stone-800">+91 {customerPhone}</span>
              </div>
            </div>

            <div className="flex items-start gap-2 sm:col-span-2">
              <Home size={14} className="text-[#8F1D21] shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] text-stone-500 block">Delivery / Altar Venue</span>
                <span className="font-medium text-stone-700">{addressSummary}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Notification */}
        <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-amber-800 text-[11px] flex items-center justify-center gap-2">
          <ShieldCheck size={14} />
          <span>This is a simulated demo order. No money has been deducted from your account.</span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/account/orders"
            className="w-full sm:w-auto btn-primary text-xs py-3 px-6 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <span>View Sacred Orders</span>
            <ArrowRight size={14} />
          </Link>

          <Link
            href="/"
            onClick={onReset}
            className="w-full sm:w-auto py-3 px-6 rounded-xl border border-[#E8DFD2] text-stone-700 hover:bg-[#FAF7F0] font-bold text-xs"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
