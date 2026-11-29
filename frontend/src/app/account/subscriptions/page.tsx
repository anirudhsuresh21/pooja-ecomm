'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Flower2,
  Calendar,
  Clock,
  Pause,
  Play,
  XCircle,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Sparkles,
  MapPin,
  ShieldCheck,
  Plus,
} from 'lucide-react';
import { useUserStore } from '@/store/userStore';
import { getDevoteeSubscriptions, toggleSubscriptionSkipDate, updateSubscriptionState } from '@/lib/api';
import { PageHeader } from '@/components/common/PageHeader';
import { formatPrice } from '@/lib/mockData';

interface SubscriptionRecord {
  _id?: string;
  id?: string;
  subscriptionNumber: string;
  flowerName: string;
  frequency: string;
  dailyGrams: number;
  startDate: string;
  status: 'active' | 'paused' | 'cancelled';
  pausedDates: string[];
  pricePerDelivery: number;
  completedDeliveries: number;
  totalDeliveries: number;
  shippingAddress: { line1: string; city: string; state: string; pincode: string };
  deliveries?: Array<{ date: string; status: string; deliveredAt?: string }>;
}

export default function MyFlowerSubscriptionsPage() {
  const { user } = useUserStore();
  const [subscriptions, setSubscriptions] = useState<SubscriptionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSkipDate, setSelectedSkipDate] = useState('');
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const phone = user?.phone || '9876543210';

  useEffect(() => {
    let mounted = true;
    getDevoteeSubscriptions(phone)
      .then((res) => {
        if (mounted && res?.subscriptions && res.subscriptions.length > 0) {
          setSubscriptions(res.subscriptions);
        } else if (mounted) {
          // Sample mock subscription for demo
          setSubscriptions([
            {
              _id: 'sub-demo-1',
              subscriptionNumber: 'SUB-849201-108',
              flowerName: 'Fresh Orange Marigold Loose Flowers (Daily Altar Drop)',
              frequency: 'daily',
              dailyGrams: 250,
              startDate: '2026-11-20',
              status: 'active',
              pausedDates: ['2026-12-05'],
              pricePerDelivery: 39,
              completedDeliveries: 9,
              totalDeliveries: 30,
              shippingAddress: {
                line1: 'B-42, Sector 15',
                city: 'Noida',
                state: 'Uttar Pradesh',
                pincode: '201301',
              },
              deliveries: [
                { date: '2026-11-29', status: 'Delivered', deliveredAt: '06:15 AM' },
                { date: '2026-11-30', status: 'Scheduled' },
                { date: '2026-12-01', status: 'Scheduled' },
              ],
            },
          ]);
        }
      })
      .catch(() => {
        if (mounted) {
          setSubscriptions([
            {
              _id: 'sub-demo-1',
              subscriptionNumber: 'SUB-849201-108',
              flowerName: 'Fresh Orange Marigold Loose Flowers (Daily Altar Drop)',
              frequency: 'daily',
              dailyGrams: 250,
              startDate: '2026-11-20',
              status: 'active',
              pausedDates: ['2026-12-05'],
              pricePerDelivery: 39,
              completedDeliveries: 9,
              totalDeliveries: 30,
              shippingAddress: {
                line1: 'B-42, Sector 15',
                city: 'Noida',
                state: 'Uttar Pradesh',
                pincode: '201301',
              },
            },
          ]);
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [phone]);

  const handleSkipDate = async (subId: string, date: string, action: 'skip' | 'unskip') => {
    try {
      await toggleSubscriptionSkipDate(subId, date, action);
      setSubscriptions((prev) =>
        prev.map((s) => {
          if (s._id === subId || s.subscriptionNumber === subId) {
            const paused = action === 'skip'
              ? [...s.pausedDates, date]
              : s.pausedDates.filter((d) => d !== date);
            return { ...s, pausedDates: paused };
          }
          return s;
        })
      );
      setActionMessage(
        action === 'skip'
          ? `Consecrated delivery paused for ${date}. Your subscription is extended automatically.`
          : `Delivery resumed for ${date}.`
      );
    } catch (e: any) {
      setActionMessage(e.message || 'Failed to update skip date.');
    }
  };

  const handleStatusChange = async (subId: string, newStatus: 'active' | 'paused' | 'cancelled') => {
    try {
      await updateSubscriptionState(subId, newStatus);
      setSubscriptions((prev) =>
        prev.map((s) => (s._id === subId || s.subscriptionNumber === subId ? { ...s, status: newStatus } : s))
      );
      setActionMessage(`Subscription status changed to: ${newStatus.toUpperCase()}`);
    } catch (e: any) {
      setActionMessage(e.message || 'Failed to update status.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#201B19]">
      <PageHeader
        breadcrumbs={[
          { label: 'My Account', href: '/account' },
          { label: 'Flower Subscriptions', href: '/account/subscriptions' },
        ]}
        eyebrow="DAILY ALTAR SEVA • दैनिक नित्य पूजा पुष्प"
        title="My Sacred Flower Subscriptions"
        subtitle="Manage daily morning fresh flower altar drops, pause deliveries while traveling, or skip dates."
      />

      <div className="pb-container py-8 sm:py-12 max-w-5xl mx-auto space-y-8">
        {/* Quick Back Nav */}
        <Link
          href="/account"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#8F1D21]"
        >
          <ArrowLeft size={14} />
          <span>Back to Devotee Account</span>
        </Link>

        {/* Action Alert */}
        {actionMessage && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center justify-between">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
              {actionMessage}
            </span>
            <button onClick={() => setActionMessage(null)} className="text-stone-400 hover:text-stone-700">
              ✕
            </button>
          </div>
        )}

        {subscriptions.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-[#E8DFD2] space-y-4">
            <Flower2 size={40} className="mx-auto text-[#B78332]" />
            <h3 className="font-serif font-bold text-xl">No Active Flower Subscriptions</h3>
            <p className="text-xs text-stone-500 max-w-md mx-auto">
              Start your daily worship with farm-fresh flowers picked at 4:00 AM dawn and delivered straight to your home altar.
            </p>
            <Link href="/flowers" className="btn-primary py-2.5 px-6 rounded-full text-xs font-bold inline-block">
              Explore Fresh Flower Offerings
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {subscriptions.map((sub) => {
              const subId = sub._id || sub.subscriptionNumber;
              return (
                <div
                  key={subId}
                  className="bg-white rounded-3xl border border-[#E8DFD2] shadow-sm overflow-hidden"
                >
                  {/* Top Bar */}
                  <div className="p-6 border-b border-stone-100 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-[#FAF7F0] to-white">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-[#8F1D21]/10 text-[#8F1D21] flex items-center justify-center">
                        <Flower2 size={20} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-serif font-bold text-base text-stone-900">{sub.flowerName}</span>
                          <span
                            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                              sub.status === 'active'
                                ? 'bg-emerald-100 text-emerald-800'
                                : sub.status === 'paused'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            ● {sub.status}
                          </span>
                        </div>
                        <span className="text-[11px] text-stone-400 font-mono">
                          ID: {sub.subscriptionNumber} • Daily {sub.dailyGrams}g Drop
                        </span>
                      </div>
                    </div>

                    {/* Status Toggles */}
                    <div className="flex items-center gap-2">
                      {sub.status === 'active' ? (
                        <button
                          onClick={() => handleStatusChange(subId, 'paused')}
                          className="px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50 text-amber-800 text-xs font-semibold hover:bg-amber-100 flex items-center gap-1"
                        >
                          <Pause size={13} /> Pause Subscription
                        </button>
                      ) : sub.status === 'paused' ? (
                        <button
                          onClick={() => handleStatusChange(subId, 'active')}
                          className="px-3 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 flex items-center gap-1"
                        >
                          <Play size={13} /> Resume Deliveries
                        </button>
                      ) : null}

                      {sub.status !== 'cancelled' && (
                        <button
                          onClick={() => handleStatusChange(subId, 'cancelled')}
                          className="px-3 py-1.5 rounded-xl border border-stone-200 text-stone-500 hover:text-red-700 hover:bg-red-50 text-xs font-medium"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Body Grid */}
                  <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 text-xs">
                    {/* Delivery Details */}
                    <div className="md:col-span-6 space-y-3">
                      <h4 className="font-bold text-stone-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                        <Clock size={14} className="text-[#B78332]" />
                        <span>Sacred Delivery Schedule</span>
                      </h4>
                      <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-100 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-stone-500">Morning Aarti Slot:</span>
                          <span className="font-bold text-stone-800">06:00 AM – 07:30 AM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-stone-500">Completed Deliveries:</span>
                          <span className="font-bold text-stone-800">
                            {sub.completedDeliveries} / {sub.totalDeliveries} Drops
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-stone-500">Rate per daily drop:</span>
                          <span className="font-bold text-[#8F1D21]">{formatPrice(sub.pricePerDelivery)}</span>
                        </div>
                        <div className="flex justify-between pt-1 border-t border-stone-200 text-[11px]">
                          <span className="text-stone-500">Delivery Address:</span>
                          <span className="font-medium text-stone-700 text-right">
                            {sub.shippingAddress.line1}, {sub.shippingAddress.city} - {sub.shippingAddress.pincode}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Skip / Paused Calendar Dates (Going Out of Town) */}
                    <div className="md:col-span-6 space-y-3">
                      <h4 className="font-bold text-stone-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                        <Calendar size={14} className="text-[#8F1D21]" />
                        <span>Skip Specific Days (Going Out of Town)</span>
                      </h4>
                      <div className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] space-y-3">
                        <p className="text-[11px] text-stone-600">
                          Traveling or fasting? Skip specific days below. Your subscription validity will automatically extend by those days.
                        </p>

                        <div className="flex gap-2">
                          <input
                            type="date"
                            value={selectedSkipDate}
                            onChange={(e) => setSelectedSkipDate(e.target.value)}
                            className="px-3 py-1.5 text-xs bg-white border border-stone-200 rounded-xl focus:outline-none flex-1"
                          />
                          <button
                            type="button"
                            disabled={!selectedSkipDate}
                            onClick={() => {
                              if (selectedSkipDate) {
                                handleSkipDate(subId, selectedSkipDate, 'skip');
                                setSelectedSkipDate('');
                              }
                            }}
                            className="btn-primary px-3 py-1.5 rounded-xl text-xs font-bold disabled:opacity-50"
                          >
                            Add Skip Date
                          </button>
                        </div>

                        {/* List of currently skipped dates */}
                        {sub.pausedDates && sub.pausedDates.length > 0 ? (
                          <div className="space-y-1 pt-1">
                            <span className="text-[10px] font-bold text-stone-500 uppercase">
                              Currently Paused Days:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {sub.pausedDates.map((d) => (
                                <span
                                  key={d}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-[11px] font-semibold"
                                >
                                  <span>{d}</span>
                                  <button
                                    onClick={() => handleSkipDate(subId, d, 'unskip')}
                                    className="hover:text-red-600 ml-0.5"
                                    title="Resume this date"
                                  >
                                    ✕
                                  </button>
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <p className="text-[11px] text-stone-400 italic">
                            No dates currently skipped. Delivering every morning without pause.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
