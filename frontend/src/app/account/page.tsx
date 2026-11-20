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
} from 'lucide-react';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SubscriptionsManager } from '@/components/account/SubscriptionsManager';
import { useSubscriptionStore } from '@/store/subscriptionStore';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  gotra?: string;
  isLoggedIn: boolean;
}

function AccountContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') === 'subscriptions' ? 'subscriptions' : 'overview';

  const [activeTab, setActiveTab] = useState<'overview' | 'subscriptions' | 'orders' | 'addresses'>(initialTab);
  const subscriptions = useSubscriptionStore((s) => s.subscriptions);

  const [user, setUser] = useState<UserProfile>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('pb-demo-user');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {}
      }
    }
    return {
      name: 'Anirudh Sharma',
      email: 'anirudh.demo@poojabhandar.in',
      phone: '+91 98765 43210',
      gotra: 'Kashyap',
      isLoggedIn: true,
    };
  });

  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  const [loginEmail, setLoginEmail] = useState('anirudh.demo@poojabhandar.in');
  const [loginName, setLoginName] = useState('Anirudh Sharma');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser = {
      name: loginName || 'Devotee User',
      email: loginEmail || 'user@example.com',
      phone: '+91 98765 43210',
      gotra: 'Kashyap',
      isLoggedIn: true,
    };
    setUser(newUser);
    localStorage.setItem('pb-demo-user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    const loggedOut = { ...user, isLoggedIn: false };
    setUser(loggedOut);
    localStorage.setItem('pb-demo-user', JSON.stringify(loggedOut));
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

        {user.isLoggedIn ? (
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
                    <p>📧 {user.email} • 📱 {user.phone}</p>
                    {user.gotra && <p>📿 Gotra: <strong className="text-[#201B19]">{user.gotra}</strong></p>}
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
          /* Login Form */
          <div className="max-w-md mx-auto bg-white p-6 sm:p-8 rounded-3xl border border-[#E8DFD2] shadow-md">
            <div className="flex border-b border-stone-200 mb-6">
              <button
                onClick={() => setAuthTab('login')}
                className={`flex-1 pb-3 text-sm font-bold text-center transition-colors ${
                  authTab === 'login' ? 'border-b-2 border-[#8F1D21] text-[#8F1D21]' : 'text-stone-400'
                }`}
              >
                Log In (Demo)
              </button>
              <button
                onClick={() => setAuthTab('signup')}
                className={`flex-1 pb-3 text-sm font-bold text-center transition-colors ${
                  authTab === 'signup' ? 'border-b-2 border-[#8F1D21] text-[#8F1D21]' : 'text-stone-400'
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              {authTab === 'signup' && (
                <div>
                  <label className="font-bold text-stone-700 block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={loginName}
                    onChange={(e) => setLoginName(e.target.value)}
                    className="w-full p-2.5 rounded-lg border bg-stone-50 text-xs"
                  />
                </div>
              )}

              <div>
                <label className="font-bold text-stone-700 block mb-1">Email Address</label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full p-2.5 rounded-lg border bg-stone-50 text-xs"
                />
              </div>

              <div>
                <label className="font-bold text-stone-700 block mb-1">Password</label>
                <input
                  type="password"
                  defaultValue="demo1234"
                  className="w-full p-2.5 rounded-lg border bg-stone-50 text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#8F1D21] hover:bg-[#721619] text-white py-3 rounded-full text-xs sm:text-sm font-bold shadow-md transition-all"
              >
                {authTab === 'login' ? 'Continue as Devotee' : 'Create Account'}
              </button>
            </form>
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
