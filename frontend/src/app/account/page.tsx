'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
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
} from 'lucide-react';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  gotra?: string;
  isLoggedIn: boolean;
}

export default function AccountPage() {
  const { lang } = useLangStore();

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
    <div className="pb-container py-8 sm:py-12 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="pb-divider mb-2">
          <span className="om-decoration">ॐ</span>
        </div>
        <h1 className="font-heading font-bold text-2xl sm:text-3xl" style={{ color: 'var(--maroon)' }}>
          {t('nav.account', lang)}
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          {t('account.demoNote', lang)}
        </p>
      </div>

      {user.isLoggedIn ? (
        /* Logged In Dashboard View */
        <div className="space-y-6">
          {/* User Profile Banner */}
          <div className="p-6 rounded-2xl bg-white border shadow-sm flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4" style={{ borderColor: 'var(--border)' }}>
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center font-heading font-bold text-2xl text-white shadow-md shrink-0"
                style={{ backgroundColor: 'var(--maroon)' }}
              >
                {user.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--saffron)] block">
                  Namaste 🙏
                </span>
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-stone-900">
                  {user.name}
                </h2>
                <div className="text-xs text-stone-500 space-y-0.5 mt-1">
                  <p>📧 {user.email}</p>
                  <p>📱 {user.phone}</p>
                  {user.gotra && <p>📿 Gotra: {user.gotra}</p>}
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-stone-300 text-stone-600 hover:text-red-600 hover:border-red-300 transition-colors flex items-center gap-1.5 self-center sm:self-start"
            >
              <LogOut size={14} />
              <span>{t('account.logout', lang)}</span>
            </button>
          </div>

          {/* Account Modules Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              href="/account/orders"
              className="p-5 rounded-xl bg-white border hover:shadow-md transition-all flex flex-col items-center text-center group"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="w-12 h-12 rounded-full bg-amber-50 text-[var(--maroon)] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <ShoppingBag size={22} />
              </div>
              <h3 className="font-heading font-bold text-sm text-stone-900 mb-1">
                {t('account.orders', lang)}
              </h3>
              <p className="text-[11px] text-stone-400">View orders & track delivery status</p>
            </Link>

            <Link
              href="/account/wishlist"
              className="p-5 rounded-xl bg-white border hover:shadow-md transition-all flex flex-col items-center text-center group"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Heart size={22} />
              </div>
              <h3 className="font-heading font-bold text-sm text-stone-900 mb-1">
                {t('account.wishlist', lang)}
              </h3>
              <p className="text-[11px] text-stone-400">Saved items for upcoming pujas</p>
            </Link>

            <div
              className="p-5 rounded-xl bg-white border flex flex-col items-center text-center"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="w-12 h-12 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center mb-3">
                <MapPin size={22} />
              </div>
              <h3 className="font-heading font-bold text-sm text-stone-900 mb-1">
                {t('account.addresses', lang)}
              </h3>
              <p className="text-[11px] text-stone-400">B-42, Sector 15, Noida (Default)</p>
            </div>

            <Link
              href="/pandits"
              className="p-5 rounded-xl bg-white border hover:shadow-md transition-all flex flex-col items-center text-center group"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="w-12 h-12 rounded-full bg-amber-50 text-[var(--saffron)] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Calendar size={22} />
              </div>
              <h3 className="font-heading font-bold text-sm text-stone-900 mb-1">
                {t('account.bookings', lang)}
              </h3>
              <p className="text-[11px] text-stone-400">View Pandit booking appointments</p>
            </Link>
          </div>

          {/* Quick Shortcuts */}
          <div className="p-4 rounded-xl bg-stone-50 border text-xs text-stone-600 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span>Looking for administrator metrics and catalog controls?</span>
            <Link
              href="/admin"
              className="font-bold text-[var(--maroon)] hover:underline flex items-center gap-1"
            >
              Open Admin Demo Dashboard →
            </Link>
          </div>
        </div>
      ) : (
        /* Login / Signup Demo Forms */
        <div className="max-w-md mx-auto bg-white p-6 sm:p-8 rounded-2xl border shadow-md" style={{ borderColor: 'var(--border)' }}>
          <div className="flex border-b border-stone-200 mb-6">
            <button
              onClick={() => setAuthTab('login')}
              className={`flex-1 pb-3 text-sm font-bold text-center transition-colors ${
                authTab === 'login' ? 'border-b-2 border-[var(--saffron)] text-[var(--maroon)]' : 'text-stone-400'
              }`}
            >
              {t('account.login', lang)} (Demo)
            </button>
            <button
              onClick={() => setAuthTab('signup')}
              className={`flex-1 pb-3 text-sm font-bold text-center transition-colors ${
                authTab === 'signup' ? 'border-b-2 border-[var(--saffron)] text-[var(--maroon)]' : 'text-stone-400'
              }`}
            >
              {t('account.signup', lang)}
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

            <div className="p-2.5 rounded-lg bg-amber-50 text-amber-900 text-[11px] border border-amber-200">
              🔔 Phase 0: Any credentials will log you in locally. No real authentication backend exists in this phase.
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-3 text-xs sm:text-sm font-bold shadow-md"
            >
              {authTab === 'login' ? 'Continue as Devotee' : 'Create Demo Account'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
