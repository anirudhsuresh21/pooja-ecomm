'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  MapPin,
  PauseCircle,
  PlayCircle,
  XCircle,
  Edit2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useSubscriptionStore } from '@/store/subscriptionStore';
import { FlowerSubscriptionRecord } from '@/lib/flowersData';

export function SubscriptionsManager() {
  const subscriptions = useSubscriptionStore((s) => s.subscriptions);
  const pauseSubscription = useSubscriptionStore((s) => s.pauseSubscription);
  const resumeSubscription = useSubscriptionStore((s) => s.resumeSubscription);
  const cancelSubscription = useSubscriptionStore((s) => s.cancelSubscription);
  const updateQuantity = useSubscriptionStore((s) => s.updateQuantity);
  const updateAddress = useSubscriptionStore((s) => s.updateAddress);

  const [editingSubId, setEditingSubId] = useState<string | null>(null);
  const [newQty, setNewQty] = useState<number>(50);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [addressLine, setAddressLine] = useState<string>('');

  const handleSaveQuantity = (id: string) => {
    if (newQty > 0) {
      updateQuantity(id, newQty);
      setEditingSubId(null);
    }
  };

  const handleSaveAddress = (sub: FlowerSubscriptionRecord) => {
    if (addressLine.trim()) {
      updateAddress(sub.id, {
        ...sub.deliveryAddress,
        addressLine,
      });
      setEditingAddressId(null);
    }
  };

  if (!subscriptions || subscriptions.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 sm:p-12 border border-[#E8DFD2] text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#FAF0E0] text-[#B78332] flex items-center justify-center mx-auto text-3xl">
          🌸
        </div>
        <h3 className="font-serif text-lg font-bold text-[#201B19]">
          No Active Flower Subscriptions
        </h3>
        <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto">
          You haven&apos;t started any daily fresh flower subscriptions yet. Choose from our 12 sacred categories to get dew-kissed blooms delivered every morning before your aarti.
        </p>
        <Link
          href="/flowers"
          className="inline-flex items-center gap-2 bg-[#8F1D21] hover:bg-[#721619] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full shadow-md transition-all"
        >
          <span>Explore Sacred Flowers</span>
          <ArrowRight size={15} />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Skip Dates Banner */}
      <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-stone-700">
          <Sparkles size={16} className="text-[#B78332] shrink-0" />
          <span>Traveling or fasting? Skip specific calendar dates or pause/resume in the dedicated portal.</span>
        </div>
        <Link
          href="/account/subscriptions"
          className="btn-primary py-1.5 px-4 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
        >
          <span>Manage Skip Dates</span>
          <ArrowRight size={13} />
        </Link>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E8DFD2]">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#201B19]">
            My Daily Pooja Subscriptions
          </h2>
          <p className="text-xs text-stone-500">
            Manage your daily sacred flower deliveries, pause dates, or update delivery addresses.
          </p>
        </div>
        <Link
          href="/flowers"
          className="text-xs font-bold text-[#8F1D21] hover:underline flex items-center gap-1 self-start sm:self-auto"
        >
          <span>+ Add New Subscription</span>
        </Link>
      </div>

      <div className="space-y-5">
        {subscriptions.map((sub) => {
          const progressPercent = Math.min(
            100,
            Math.round((sub.deliveriesCompleted / (sub.totalDeliveries || 30)) * 100)
          );

          return (
            <div
              key={sub.id}
              className={`bg-white rounded-2xl border p-5 sm:p-6 transition-all shadow-sm ${
                sub.status === 'active'
                  ? 'border-[#E8DFD2]'
                  : sub.status === 'paused'
                  ? 'border-amber-300 bg-amber-50/20'
                  : 'border-stone-200 opacity-60'
              }`}
            >
              {/* Top Banner Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden relative shrink-0 border border-stone-200 bg-[#FAF7F0]">
                    <Image
                      src={sub.productImage || '/assets/fresh-flowers-market.jpg'}
                      alt={sub.productName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-serif font-bold text-[#201B19]">
                        {sub.productName}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          sub.status === 'active'
                            ? 'bg-[#E8F5E9] text-[#16A34A]'
                            : sub.status === 'paused'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {sub.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500">
                      ID: <strong>#{sub.id}</strong> • Started {sub.startDate}
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-sm font-bold text-[#8F1D21]">
                    ₹{sub.pricing.finalTotal}
                  </span>
                  <span className="text-[11px] text-stone-500 block">
                    {sub.durationLabel}
                  </span>
                </div>
              </div>

              {/* Progress & Delivery Stats */}
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs border-b border-stone-100">
                {/* Delivery Time & Schedule */}
                <div className="space-y-1">
                  <span className="text-stone-400 font-medium block">Delivery Slot</span>
                  <div className="flex items-center gap-1.5 font-semibold text-[#201B19]">
                    <Clock size={14} className="text-[#B78332]" />
                    <span>{sub.timeSlot}</span>
                  </div>
                  <span className="text-[10px] text-stone-500">
                    Next: <strong>{sub.status === 'active' ? sub.nextDeliveryDate : 'Paused'}</strong>
                  </span>
                </div>

                {/* Daily Quantity */}
                <div className="space-y-1">
                  <span className="text-stone-400 font-medium block">Daily Quantity</span>
                  {editingSubId === sub.id ? (
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        value={newQty}
                        onChange={(e) => setNewQty(Number(e.target.value))}
                        className="w-16 p-1 border rounded text-xs"
                      />
                      <button
                        onClick={() => handleSaveQuantity(sub.id)}
                        className="bg-[#16A34A] text-white px-2 py-1 rounded text-[10px] font-bold"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingSubId(null)}
                        className="text-stone-400 hover:text-stone-600 text-[10px]"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#201B19]">
                        {sub.quantity} {sub.quantityUnit} / day
                      </span>
                      {sub.status === 'active' && (
                        <button
                          onClick={() => {
                            setEditingSubId(sub.id);
                            setNewQty(sub.quantity);
                          }}
                          className="text-[#8F1D21] hover:underline text-[10px] flex items-center gap-0.5"
                        >
                          <Edit2 size={10} /> Edit
                        </button>
                      )}
                    </div>
                  )}
                  <span className="text-[10px] text-stone-500 capitalize">
                    {sub.frequency} schedule
                  </span>
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-stone-500 text-[11px]">
                    <span>Deliveries Progress</span>
                    <span>
                      {sub.deliveriesCompleted} / {sub.totalDeliveries || 30} days
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                    <div
                      className="h-full bg-[#16A34A] rounded-full transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-stone-400 block">
                    {progressPercent}% completed
                  </span>
                </div>
              </div>

              {/* Delivery Address Row */}
              <div className="pt-3 pb-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-stone-600">
                <div className="flex items-start gap-1.5">
                  <MapPin size={14} className="text-[#8F1D21] shrink-0 mt-0.5" />
                  {editingAddressId === sub.id ? (
                    <div className="flex items-center gap-2 flex-1">
                      <input
                        type="text"
                        value={addressLine}
                        onChange={(e) => setAddressLine(e.target.value)}
                        placeholder="New delivery address..."
                        className="p-1 border rounded text-xs flex-1"
                      />
                      <button
                        onClick={() => handleSaveAddress(sub)}
                        className="bg-[#16A34A] text-white px-2 py-1 rounded text-[10px] font-bold"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingAddressId(null)}
                        className="text-stone-400 hover:text-stone-600 text-[10px]"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div>
                      <span>
                        Deliver to: <strong>{sub.deliveryAddress.fullName}</strong> —{' '}
                        {sub.deliveryAddress.addressLine}, {sub.deliveryAddress.city}{' '}
                        {sub.deliveryAddress.pincode}
                      </span>
                      {sub.status === 'active' && (
                        <button
                          onClick={() => {
                            setEditingAddressId(sub.id);
                            setAddressLine(sub.deliveryAddress.addressLine);
                          }}
                          className="ml-2 text-[#8F1D21] hover:underline text-[10px]"
                        >
                          Change
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Interactive Subscription Actions */}
              <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center gap-2.5">
                {sub.status === 'active' ? (
                  <button
                    onClick={() => pauseSubscription(sub.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 text-xs font-semibold transition-colors"
                  >
                    <PauseCircle size={14} />
                    <span>Pause Subscription</span>
                  </button>
                ) : sub.status === 'paused' ? (
                  <button
                    onClick={() => resumeSubscription(sub.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-green-300 bg-green-50 text-green-900 hover:bg-green-100 text-xs font-semibold transition-colors"
                  >
                    <PlayCircle size={14} />
                    <span>Resume Subscription</span>
                  </button>
                ) : null}

                {sub.status !== 'cancelled' && (
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to cancel this flower subscription?')) {
                        cancelSubscription(sub.id);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 text-stone-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 text-xs font-semibold transition-colors ml-auto"
                  >
                    <XCircle size={14} />
                    <span>Cancel Plan</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
