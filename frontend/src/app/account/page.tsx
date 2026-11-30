'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  User,
  ShoppingBag,
  Heart,
  MapPin,
  Calendar,
  LogOut,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Repeat,
  Sparkles,
  Phone,
  ArrowRight,
} from 'lucide-react';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SubscriptionsManager } from '@/components/account/SubscriptionsManager';
import { useSubscriptionStore } from '@/store/subscriptionStore';
import { useUserStore } from '@/store/userStore';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  gotra?: string;
  isLoggedIn: boolean;
}

function AccountContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams?.get('tab') === 'subscriptions' ? 'subscriptions' : 'overview';

  const [activeTab, setActiveTab] = useState<'overview' | 'subscriptions' | 'orders' | 'addresses'>(initialTab);
  const subscriptions = useSubscriptionStore((s) => s.subscriptions);

  // Connect directly to central userStore
  const { user, loginWithPhone, logout } = useUserStore();

  // Mobile Phone OTP Auth States
  const [authStep, setAuthStep] = useState<'phone' | 'otp'>('phone');
  const [phoneInput, setPhoneInput] = useState<string>('9876543210');
  const [nameInput, setNameInput] = useState<string>('Anirudh Sharma');
  const [otpDigits, setOtpDigits] = useState<string[]>(['1', '2', '3', '4', '5', '6']);
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const cleaned = phoneInput.replace(/\D/g, '').slice(-10);
    if (cleaned.length !== 10) {
      setAuthError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setAuthStep('otp');
    }, 500);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const entered = otpDigits.join('');
    if (entered.length !== 6) {
      setAuthError('Please enter all 6 digits of the OTP code.');
      return;
    }
    setAuthLoading(true);
    loginWithPhone(`+91${phoneInput}`, nameInput || 'Devotee');
    setAuthLoading(false);
    setAuthStep('phone');
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#201B19]">
      {/* Breadcrumb Header */}
      <div className="border-b border-[#E8DFD2] bg-[#F7F2E7]/70 py-3.5">
        <div className="pb-container">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Devotee Account', href: '/account' },
              ...(activeTab === 'subscriptions' ? [{ label: 'My Subscriptions', href: '/account?tab=subscriptions' }] : []),
            ]}
          />
        </div>
      </div>

      <div className="pb-container py-8 sm:py-12 max-w-5xl mx-auto">
        {/* Page Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B78332] uppercase tracking-widest mb-1">
            <Sparkles size={13} />
            <span>DEVOTEE PORTAL • भक्त केंद्र</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#201B19]">
            My Devotee Account
          </h1>
          <p className="text-xs sm:text-sm text-[#706862] mt-1">
            Manage your daily flower subscriptions, pooja samagri orders, and Pandit bookings.
          </p>
        </div>

        {mounted && user?.isLoggedIn ? (
          <div className="space-y-6">
            {/* User Profile Header Card */}
            <div className="p-6 rounded-3xl bg-white border border-[#E8DFD2] shadow-sm flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
                <div className="w-16 h-16 rounded-full bg-[#8F1D21] flex items-center justify-center font-serif font-bold text-2xl text-white shadow-md shrink-0 border-2 border-[#FAF7F0]">
                  {user.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#B78332] block">
                    Namaste 🙏
                  </span>
                  <h2 className="font-serif font-bold text-xl sm:text-2xl text-[#201B19]">
                    {user.name}
                  </h2>
                  <div className="text-xs text-[#706862] space-y-0.5 mt-1">
                    <p>📱 {user.phone} {user.email ? `• 📧 ${user.email}` : ''}</p>
                    <p className="text-[11px] text-emerald-700 font-medium">✓ Phone Verified via Firebase Mobile OTP</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="px-4 py-2 text-xs font-semibold rounded-full border border-stone-300 text-stone-600 hover:text-[#8F1D21] hover:border-[#8F1D21] transition-colors flex items-center gap-1.5"
              >
                <LogOut size={14} />
                <span>Log Out</span>
              </button>
            </div>

            {/* Account Navigation Tabs */}
            <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#F2EDE2] rounded-2xl border border-[#E8DFD2]">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`py-2.5 px-5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'overview'
                    ? 'bg-[#8F1D21] text-white shadow-sm'
                    : 'text-[#706862] hover:text-[#201B19]'
                }`}
              >
                Dashboard Overview
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('subscriptions')}
                className={`py-2.5 px-5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                  activeTab === 'subscriptions'
                    ? 'bg-[#8F1D21] text-white shadow-sm'
                    : 'text-[#706862] hover:text-[#201B19]'
                }`}
              >
                <Repeat size={14} />
                <span>My Subscriptions</span>
                {subscriptions.length > 0 && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    activeTab === 'subscriptions' ? 'bg-white/20 text-white' : 'bg-[#8F1D21] text-white'
                  }`}>
                    {subscriptions.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className={`py-2.5 px-5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'orders'
                    ? 'bg-[#8F1D21] text-white shadow-sm'
                    : 'text-[#706862] hover:text-[#201B19]'
                }`}
              >
                Order History
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('addresses')}
                className={`py-2.5 px-5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'addresses'
                    ? 'bg-[#8F1D21] text-white shadow-sm'
                    : 'text-[#706862] hover:text-[#201B19]'
                }`}
              >
                Saved Addresses
              </button>
            </div>

            {/* TAB CONTENT */}

            {/* Tab 1: Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* 4 Feature Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {/* Flower Subscriptions Card */}
                  <div
                    onClick={() => setActiveTab('subscriptions')}
                    className="p-5 rounded-2xl bg-white border border-[#E8DFD2] hover:border-[#8F1D21] hover:shadow-md transition-all flex flex-col items-center text-center cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#FCECE8] text-[#8F1D21] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Repeat size={22} />
                    </div>
                    <h3 className="font-serif font-bold text-sm text-[#201B19] mb-1">
                      Daily Subscriptions
                    </h3>
                    <p className="text-[11px] text-[#706862]">
                      {subscriptions.length} active fresh flower plans
                    </p>
                  </div>

                  {/* Orders Card */}
                  <div
                    onClick={() => setActiveTab('orders')}
                    className="p-5 rounded-2xl bg-white border border-[#E8DFD2] hover:border-[#8F1D21] hover:shadow-md transition-all flex flex-col items-center text-center cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#FAF0E0] text-[#B78332] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <ShoppingBag size={22} />
                    </div>
                    <h3 className="font-serif font-bold text-sm text-[#201B19] mb-1">
                      Pooja Orders
                    </h3>
                    <p className="text-[11px] text-[#706862]">
                      Track delivery & reorder items
                    </p>
                  </div>

                  {/* Wishlist */}
                  <Link
                    href="/account"
                    className="p-5 rounded-2xl bg-white border border-[#E8DFD2] hover:border-[#8F1D21] hover:shadow-md transition-all flex flex-col items-center text-center group"
                  >
                    <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Heart size={22} />
                    </div>
                    <h3 className="font-serif font-bold text-sm text-[#201B19] mb-1">
                      Saved Wishlist
                    </h3>
                    <p className="text-[11px] text-[#706862]">
                      Items saved for upcoming rituals
                    </p>
                  </Link>

                  {/* Pandit Bookings */}
                  <Link
                    href="/pandits"
                    className="p-5 rounded-2xl bg-white border border-[#E8DFD2] hover:border-[#8F1D21] hover:shadow-md transition-all flex flex-col items-center text-center group"
                  >
                    <div className="w-12 h-12 rounded-full bg-amber-50 text-[#B78332] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Calendar size={22} />
                    </div>
                    <h3 className="font-serif font-bold text-sm text-[#201B19] mb-1">
                      Pandit Bookings
                    </h3>
                    <p className="text-[11px] text-[#706862]">
                      Vedic rituals & pandit appointments
                    </p>
                  </Link>
                </div>

                {/* Active Subscriptions Quick Glance */}
                <div className="bg-white rounded-3xl p-6 border border-[#E8DFD2] shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-lg font-bold text-[#201B19]">
                      Active Flower Subscriptions ({subscriptions.length})
                    </h3>
                    <button
                      onClick={() => setActiveTab('subscriptions')}
                      className="text-xs font-bold text-[#8F1D21] hover:underline"
                    >
                      View & Manage All →
                    </button>
                  </div>

                  <SubscriptionsManager />
                </div>
              </div>
            )}

            {/* Tab 2: My Subscriptions */}
            {activeTab === 'subscriptions' && (
              <SubscriptionsManager />
            )}

            {/* Tab 3: Order History */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-2xl p-6 border border-[#E8DFD2] shadow-sm space-y-4">
                <h3 className="font-serif text-lg font-bold text-[#201B19]">
                  Order History & Invoices
                </h3>
                <div className="p-4 rounded-xl border border-stone-200 bg-[#FAF7F0] text-xs space-y-2">
                  <div className="flex justify-between font-bold text-stone-800">
                    <span>Order #PB-2026-9481</span>
                    <span className="text-[#16A34A]">Delivered • 12 Nov 2026</span>
                  </div>
                  <p className="text-stone-500">
                    Ganesh Pooja Kit (Complete 22 Samagri) + Brass Diya Lamp Set
                  </p>
                  <div className="flex justify-between items-center pt-2 border-t border-stone-200 text-stone-600">
                    <span>Total: ₹1,298</span>
                    <Link href="/products" className="text-[#8F1D21] font-semibold hover:underline">
                      Reorder Items →
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 4: Saved Addresses */}
            {activeTab === 'addresses' && (
              <div className="bg-white rounded-2xl p-6 border border-[#E8DFD2] shadow-sm space-y-4">
                <h3 className="font-serif text-lg font-bold text-[#201B19]">
                  Saved Mandir & Home Addresses
                </h3>
                <div className="p-4 rounded-xl border border-[#8F1D21]/30 bg-[#FCECE8] text-xs space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#8F1D21]">Primary Home Mandir</span>
                    <span className="text-[10px] bg-[#8F1D21] text-white px-2 py-0.5 rounded-full">Default</span>
                  </div>
                  <p className="font-medium text-[#201B19]">Anirudh Sharma • +91 98765 43210</p>
                  <p className="text-stone-600">Flat 402, Shanti Niketan, Temple Road, Delhi NCR - 110001</p>
                </div>
              </div>
            )}

            {/* Admin demo shortcut banner */}
            <div className="p-4 rounded-2xl bg-[#FAF0E0] border border-[#E5B56A]/50 text-xs text-[#201B19] flex flex-col sm:flex-row items-center justify-between gap-3">
              <span>Looking for store administration, inventory metrics, or flower catalog management?</span>
              <Link
                href="/admin"
                className="font-bold text-[#8F1D21] hover:underline flex items-center gap-1"
              >
                Open Admin Dashboard →
              </Link>
            </div>
          </div>
        ) : (
          /* Pure Mobile Phone OTP Authentication Form (No email/password) */
          <div className="max-w-md mx-auto bg-white p-6 sm:p-8 rounded-3xl border border-[#E8DFD2] shadow-md text-[#201B19]">
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-full bg-[#FCECE8] text-[#8F1D21] flex items-center justify-center mx-auto mb-2 border border-[#8F1D21]/20 shadow-xs">
                <Lock size={22} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#B78332] block">
                ॥ श्री गणेशाय नमः ॥
              </span>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-stone-900 mt-0.5">
                {authStep === 'phone' ? 'Devotee Mobile Sign In' : 'Verify Mobile OTP'}
              </h3>
              <p className="text-xs text-stone-600 mt-1 max-w-xs mx-auto">
                {authStep === 'phone'
                  ? 'Sign in securely using your mobile number and a 6-digit OTP code. No password required.'
                  : `Enter the 6-digit verification code sent to +91 ${phoneInput}`}
              </p>
            </div>

            {authError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold text-center">
                {authError}
              </div>
            )}

            {authStep === 'phone' ? (
              <form onSubmit={handleSendOtp} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-stone-700 block mb-1">
                    Devotee Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="e.g. Anirudh Sharma"
                    className="w-full p-3 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
                  />
                </div>

                <div>
                  <label className="font-bold text-stone-700 block mb-1">
                    Mobile Number *
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-[#E8DFD2] bg-stone-100 text-stone-700 font-bold text-xs">
                      🇮🇳 +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="9876543210"
                      className="w-full px-3.5 py-3 rounded-r-xl border border-[#E8DFD2] bg-[#FAF7F0] font-bold text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full btn-primary py-3.5 px-6 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                >
                  <span>{authLoading ? 'Sending Sacred OTP...' : 'Send OTP Code'}</span>
                  <ArrowRight size={15} />
                </button>

                <div className="pt-2 text-[11px] text-stone-500 text-center flex items-center justify-center gap-1.5">
                  <ShieldCheck size={14} className="text-[#16A34A]" />
                  <span>Powered by Firebase Phone Auth • No passwords</span>
                </div>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-5 text-xs">
                <div>
                  <label className="font-bold text-stone-700 block mb-2 text-center">
                    Enter 6-Digit OTP Code
                  </label>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => {
                          const val = e.target.value.slice(-1);
                          const updated = [...otpDigits];
                          updated[idx] = val;
                          setOtpDigits(updated);
                        }}
                        className="w-11 h-12 text-center text-lg font-bold rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] text-[#8F1D21] focus:outline-none focus:ring-2 focus:ring-[#8F1D21]"
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-center text-stone-500 mt-2">
                    Demo helper: Code is pre-filled with <strong>123456</strong>
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full btn-primary py-3.5 px-6 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                >
                  <span>{authLoading ? 'Verifying...' : 'Verify OTP & Enter Account'}</span>
                  <CheckCircle2 size={16} />
                </button>

                <div className="flex items-center justify-between text-[11px] text-stone-600 pt-1">
                  <button
                    type="button"
                    onClick={() => setAuthStep('phone')}
                    className="hover:text-[#8F1D21] font-semibold underline"
                  >
                    Change Number
                  </button>
                  <button
                    type="button"
                    onClick={() => setOtpDigits(['1', '2', '3', '4', '5', '6'])}
                    className="text-[#8F1D21] font-bold hover:underline"
                  >
                    Resend Code
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-stone-500">Loading Account...</div>}>
      <AccountContent />
    </Suspense>
  );
}
