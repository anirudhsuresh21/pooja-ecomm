'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  MapPin,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Globe,
  Package,
  Bell,
  LogOut,
  Layers,
} from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useLangStore } from '@/store/langStore';
import { useUserStore } from '@/store/userStore';
import { MobileOtpModal } from '@/components/auth/MobileOtpModal';
import { getApiProducts, getPublicFlowers } from '@/lib/api';

const CITIES = [
  'Select location',
  'Delhi NCR',
  'Mumbai',
  'Bengaluru',
  'Pune',
  'Varanasi',
  'Ayodhya',
  'Hyderabad',
  'Chennai',
  'Kolkata',
];

// Exact 8 categories mandated in Section 3.C
const NAV_ITEMS = [
  { label: 'Home', labelHi: 'होम', href: '/' },
  { label: 'Flowers', labelHi: 'पुष्प सेवा', href: '/flowers', badge: 'Fresh Daily' },
  { label: 'All Brands', labelHi: 'सभी ब्रांड', href: '/products' },
  { label: 'Samagri', labelHi: 'पूजा सामग्री', href: '/products?category=pooja-samagri' },
  { label: 'Pooja Kits', labelHi: 'पूजा किट', href: '/kits' },
  { label: 'Pandit Clothes', labelHi: 'पंडित वस्त्र', href: '/products?category=pandit-cloth' },
  { label: 'Pandit Booking', labelHi: 'पंडित बुकिंग', href: '/pandits' },
  { label: 'About Us', labelHi: 'हमारे बारे में', href: '/about' },
];

export function Header() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category') || '';
  const cartItems = useCartStore((s) => s.items);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const { lang, toggle: toggleLang } = useLangStore();
  const { user, logout } = useUserStore();

  const [selectedCity, setSelectedCity] = useState('Select location');
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cityDropdownRef = useRef<HTMLDivElement>(null);
  const profileDropdownRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on route change
  useEffect(() => {
    setProfileDropdownOpen(false);
    setCityDropdownOpen(false);
  }, [pathname]);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(e.target as Node)) {
        setCityDropdownOpen(false);
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(e.target as Node)) {
        setProfileDropdownOpen(false);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Live search suggestions from backend API
  const [searchResults, setSearchResults] = useState<{ name: string; href: string; tag: string }[]>([]);
  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setSearchResults([]);
      return;
    }
    let active = true;
    const timer = setTimeout(() => {
      Promise.all([
        getPublicFlowers({ search: q }).catch(() => ({ data: [] })),
        getApiProducts({ search: q, limit: 4 }).catch(() => ({ data: [] })),
      ]).then(([flRes, prRes]) => {
        if (!active) return;
        const fList = (flRes?.data || []).slice(0, 3).map((f: any) => ({
          name: f.name,
          href: `/flowers/${f.slug}`,
          tag: 'Flowers',
        }));
        const pList = (prRes?.data || []).slice(0, 4).map((p: any) => ({
          name: p.name,
          href: `/products/${p.slug}`,
          tag: 'Pooja Items',
        }));
        setSearchResults([...fList, ...pList].slice(0, 6));
      });
    }, 220);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  return (
    <header className="w-full sticky top-0 z-50 shadow-sm bg-[#FFF9EF]">
      {/* ── 1. Top Utility Header ── */}
      <div className="bg-[#FFF9EF] border-b border-[#E6CAA0]">
        <div className="pb-container flex items-center justify-between h-[68px] md:h-[84px] gap-2 md:gap-6">
          
          {/* Left: Brand Logo & Location */}
          <div className="flex items-center gap-2 lg:gap-6 min-w-0">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 group min-w-0">
              <div className="relative w-8 h-8 sm:w-11 sm:h-11 md:w-12 md:h-12 shrink-0">
                <Image
                  src="/assets/pooja-bhandar-emblem.png"
                  alt="Pooja Bhandar Emblem"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-serif text-lg sm:text-2xl md:text-[26px] font-semibold text-[#B75A22] tracking-tight leading-none group-hover:text-[#934317] transition-colors truncate">
                  pooja bhandar
                </span>
                <span className="hidden sm:block text-[8.5px] sm:text-[9.5px] font-bold text-[#B75A22] tracking-[0.16em] uppercase mt-1 truncate">
                  HAR POOJA KA AADHAR, POOJA BHANDAR
                </span>
              </div>
            </Link>

            {/* Deliver To Location Selector */}
            <div className="hidden lg:block relative" ref={cityDropdownRef}>
              <button
                onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                className="flex items-center gap-1.5 text-left text-xs py-1 px-2 rounded-lg hover:bg-[#F8E5C2] transition-colors border border-transparent hover:border-[#E6CAA0]"
              >
                <MapPin size={15} className="text-[#706862] shrink-0" />
                <div className="flex flex-col leading-tight">
                  <span className="text-[10px] text-[#706862]">Deliver to</span>
                  <div className="flex items-center gap-1 font-semibold text-[#201B19]">
                    <span>{selectedCity}</span>
                    <ChevronDown size={13} className="text-[#706862]" />
                  </div>
                </div>
              </button>

              {cityDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-44 bg-white border border-[#E6CAA0] rounded-xl shadow-lg py-1.5 z-50 animate-in fade-in slide-in-from-top-1">
                  {CITIES.map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        setSelectedCity(city);
                        setCityDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-1.5 text-xs font-medium hover:bg-[#F8E5C2] transition-colors flex items-center justify-between ${
                        selectedCity === city ? 'text-[#B75A22] font-semibold bg-[#F8E5C2]' : 'text-[#201B19]'
                      }`}
                    >
                      <span>{city}</span>
                      {selectedCity === city && <span className="text-[#B75A22]">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Center: Search Bar with Live Suggestions Dropdown */}
          <div className="hidden md:flex flex-1 max-w-lg lg:max-w-xl mx-2 relative" ref={searchContainerRef}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  window.location.href = `/products?q=${encodeURIComponent(searchQuery)}`;
                }
              }}
              className="w-full relative flex items-center"
            >
              <div className="w-full flex items-center rounded-full bg-[#F8E5C2] border border-[#E6CAA0] px-4 py-2 text-xs md:text-sm focus-within:border-[#B75A22] focus-within:bg-white transition-all shadow-inner">
                <Search size={16} className="text-[#706862] mr-2.5 shrink-0" />
                <input
                  type="text"
                  placeholder="Search flowers, pooja essentials, kits…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  className="w-full bg-transparent outline-none text-[#201B19] placeholder:text-[#706862]/70 text-xs md:text-sm"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#E6CAA0] transition-colors shrink-0 text-[#706862] hover:text-[#201B19]"
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </form>

            {/* Live Search Suggestions Dropdown */}
            {searchFocused && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-[#E6CAA0] rounded-xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-1">
                <div className="px-3 py-1.5 bg-[#F8E5C2] text-[10px] font-bold text-[#706862] tracking-wider uppercase border-b border-[#E6CAA0]">
                  Suggested Sacred Items
                </div>
                {searchResults.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={() => setSearchFocused(false)}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-[#F8E5C2] text-xs transition-colors border-b last:border-0 border-[#E6CAA0]/40"
                  >
                    <span className="font-medium text-[#201B19]">{item.name}</span>
                    <span className="text-[10px] text-[#B75A22] bg-[#FFF9EF] px-2 py-0.5 rounded-full font-semibold">
                      {item.tag}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Right Actions: Language Toggle, Wishlist, Sign in/up, Cart */}
          <div className="flex items-center gap-1.5 sm:gap-4 shrink-0 text-[#201B19]">
            
            {/* Language Selector */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-[#B75A22] bg-[#F8E5C2] hover:bg-[#FFF9EF] border border-[#E6CAA0] px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-full transition-colors"
              title="Toggle Hindi / English language"
            >
              <Globe size={12} className="text-[#B75A22] shrink-0" />
              <span>{lang === 'hi' ? 'EN' : 'हिन्दी'}</span>
            </button>

            {/* Wishlist */}
            <Link
              href="/account/wishlist"
              className="hidden sm:inline-flex relative p-1.5 rounded-full hover:bg-[#F8E5C2] transition-colors text-[#201B19] hover:text-[#B75A22]"
              aria-label="Wishlist"
            >
              <Heart size={21} className="stroke-[1.6]" />
              {wishlistIds.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#B75A22] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            {/* ── Flipkart-style "Your Account" Profile Dropdown ── */}
            <div className="relative" ref={profileDropdownRef}>
              {mounted && user?.isLoggedIn ? (
                <button
                  type="button"
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-1 text-xs md:text-[13px] font-medium hover:text-[#B75A22] transition-colors p-1 rounded-lg hover:bg-[#F8E5C2]"
                  aria-expanded={profileDropdownOpen}
                  aria-label="User account menu"
                >
                  <div className="w-6 h-6 rounded-full bg-[#B75A22] text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                    {user.name ? user.name[0].toUpperCase() : 'U'}
                  </div>
                  <span className="hidden sm:inline font-semibold text-stone-900">{user.name.split(' ')[0]}</span>
                  <ChevronDown
                    size={14}
                    className={`hidden sm:block text-stone-400 transition-transform duration-200 ${
                      profileDropdownOpen ? 'rotate-180 text-[#B75A22]' : ''
                    }`}
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-1 text-xs md:text-[13px] font-medium hover:text-[#B75A22] transition-colors p-1 rounded-lg hover:bg-[#F8E5C2]"
                  aria-expanded={profileDropdownOpen}
                  aria-label="Account login menu"
                >
                  <User size={18} className="text-[#706862]" />
                  <span className="hidden sm:inline">Sign in</span>
                  <ChevronDown
                    size={14}
                    className={`hidden sm:block text-stone-400 transition-transform duration-200 ${
                      profileDropdownOpen ? 'rotate-180 text-[#B75A22]' : ''
                    }`}
                  />
                </button>
              )}

              {/* Floating Menu Popover (Flipkart Style) */}
              {profileDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl bg-white shadow-2xl border border-stone-200/90 py-2 z-50 text-stone-800 animate-in fade-in slide-in-from-top-1 duration-150">
                  {/* Top Header */}
                  <div className="px-4 py-2.5 border-b border-stone-100 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-stone-900 text-[13px]">
                        Your Account
                      </h4>
                      {user?.isLoggedIn && (
                        <p className="text-[11px] text-stone-500 truncate max-w-[170px]">
                          {user.phone}
                        </p>
                      )}
                    </div>
                    {user?.isLoggedIn && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                        Verified
                      </span>
                    )}
                  </div>

                  {/* Guest Sign-in Promotion */}
                  {!user?.isLoggedIn && (
                    <div className="p-3 mx-2 my-1.5 bg-[#F8E5C2] rounded-xl border border-[#E6CAA0]/70 text-xs">
                      <p className="font-bold text-stone-800 text-[12px]">Namaste Devotee 🙏</p>
                      <p className="text-[11px] text-stone-500 mt-0.5 leading-snug">
                        Sign in to access your sacred orders, addresses & flower subscriptions.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          setShowAuthModal(true);
                        }}
                        className="w-full mt-2.5 btn-primary py-2 px-3 rounded-xl font-bold text-xs shadow-2xs flex items-center justify-center gap-1.5"
                      >
                        <User size={13} />
                        <span>Sign In with Mobile</span>
                      </button>
                    </div>
                  )}

                  {/* Menu Items (Excluding coupons, supercoin, plus zone, cards, gift cards as instructed) */}
                  <div className="py-1 text-xs">
                    <Link
                      href="/account"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F8E5C2] hover:text-[#B75A22] transition-colors"
                    >
                      <User size={16} className="text-[#B75A22] shrink-0" />
                      <span className="font-medium">My Profile</span>
                    </Link>

                    <Link
                      href="/account/orders"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F8E5C2] hover:text-[#B75A22] transition-colors"
                    >
                      <Package size={16} className="text-stone-600 shrink-0" />
                      <span className="font-medium">Orders</span>
                    </Link>

                    <Link
                      href="/account?tab=subscriptions"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F8E5C2] hover:text-[#B75A22] transition-colors"
                    >
                      <Layers size={16} className="text-[#B75A22] shrink-0" />
                      <span className="font-medium">Daily Subscriptions</span>
                    </Link>

                    <Link
                      href="/account?tab=addresses"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F8E5C2] hover:text-[#B75A22] transition-colors"
                    >
                      <MapPin size={16} className="text-stone-600 shrink-0" />
                      <span className="font-medium">Saved Addresses</span>
                    </Link>

                    <Link
                      href="/account/wishlist"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F8E5C2] hover:text-[#B75A22] transition-colors"
                    >
                      <Heart size={16} className="text-[#B75A22] shrink-0" />
                      <span className="font-medium">Wishlist</span>
                    </Link>

                    <Link
                      href="/account"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F8E5C2] hover:text-[#B75A22] transition-colors"
                    >
                      <Bell size={16} className="text-stone-600 shrink-0" />
                      <span className="font-medium">Notifications</span>
                    </Link>

                    {user?.isLoggedIn && (
                      <div className="pt-1 mt-1 border-t border-stone-100">
                        <button
                          type="button"
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-stone-700 hover:bg-rose-50 hover:text-rose-700 transition-colors text-left font-medium"
                        >
                          <LogOut size={16} className="text-stone-500 shrink-0" />
                          <span>Logout</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Cart Bag */}
            <Link
              href="/cart"
              className="relative p-1.5 rounded-full hover:bg-[#F8E5C2] transition-colors text-[#201B19]"
              aria-label="Cart"
            >
              <ShoppingBag size={21} className="stroke-[1.6]" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#B75A22] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                {totalCartCount}
              </span>
            </Link>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-md hover:bg-[#F8E5C2] text-[#201B19]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="md:hidden px-4 pb-2.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                window.location.href = `/products?q=${encodeURIComponent(searchQuery)}`;
              }
            }}
            className="flex items-center rounded-full bg-[#F8E5C2] border border-[#E6CAA0] px-3.5 py-1.5 text-xs"
          >
            <Search size={15} className="text-[#706862] mr-2 shrink-0" />
            <input
              type="text"
              placeholder="Search flowers, pooja essentials, kits…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent outline-none text-[#201B19] placeholder:text-[#706862]/70 text-xs"
            />
            <button type="submit" className="text-[#706862]">
              <ArrowRight size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* ── 2. Primary Navigation Bar (Light Bhagwa #F4B65F) ── */}
      <nav className="bg-[#F4B65F] text-[#2B1508] border-b border-[#E6CAA0]">
        <div className="pb-container">
          <div className="hidden md:flex items-center justify-start gap-1 py-1 text-[13px] md:text-[13.5px] font-medium tracking-wide">
            {NAV_ITEMS.map((item) => {
              let isActive = false;
              if (item.href === '/') {
                isActive = pathname === '/';
              } else if (item.href === '/products') {
                isActive = pathname === '/products' && !currentCategory;
              } else if (item.href === '/products?category=pandit-cloth') {
                isActive = pathname === '/products' && currentCategory === 'pandit-cloth';
              } else if (item.href === '/products?category=pooja-samagri') {
                isActive = pathname === '/products' && Boolean(currentCategory) && currentCategory !== 'pandit-cloth';
              } else {
                isActive = pathname.startsWith(item.href);
              }
              const label = lang === 'hi' ? item.labelHi : item.label;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`px-3 py-1.5 rounded transition-all duration-150 flex items-center gap-1.5 relative ${
                    isActive
                      ? 'bg-[#B75A22] border border-[#934317]/30 text-white font-semibold shadow-2xs'
                      : 'text-[#2B1508] hover:bg-[#B75A22]/15'
                  }`}
                >
                  <span>{label}</span>
                  {item.badge && (
                    <span className="text-[9px] font-bold text-[#201B19] bg-[#F6C542] px-1.5 py-0.2 rounded-full uppercase tracking-tight">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Collapsible Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden py-3 border-t border-white/10 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded text-sm text-white/95 hover:bg-white/10 transition-colors flex items-center justify-between"
                >
                  <span>{lang === 'hi' ? item.labelHi : item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-bold text-[#201B19] bg-[#F6C542] px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
              <div className="pt-2 mt-2 border-t border-white/10 flex items-center justify-between px-3 text-xs text-white/80">
                <span>Deliver to: {selectedCity}</span>
                <Link href="/account" onClick={() => setMobileMenuOpen(false)} className="underline">
                  Sign in
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* 100% Mobile Phone OTP Authentication Modal */}
      <MobileOtpModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </header>
  );
}
