'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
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
} from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';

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

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Shop All', href: '/products', hasDropdown: true },
  { label: 'Samagri', href: '/products?category=pooja-samagri' },
  { label: 'Pooja Kits', href: '/kits' },
  { label: 'Fresh Flowers', href: '/products?category=fresh-flowers' },
  { label: 'Pandit Cloth', href: '/products?category=pandit-cloth' },
  { label: 'Festival Kits', href: '/products?category=festival-kits' },
  { label: 'Pandit Booking', href: '/pandits' },
  { label: 'About Us', href: '#story' },
];

export function Header() {
  const pathname = usePathname();
  const cartItems = useCartStore((s) => s.items);
  const wishlistIds = useWishlistStore((s) => s.ids);

  const [selectedCity, setSelectedCity] = useState('Select location');
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cityDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(e.target as Node)) {
        setCityDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="w-full sticky top-0 z-50 shadow-sm">
      {/* ── 1. Top Utility Header (White background) ── */}
      <div className="bg-white border-b border-[#E8DFD2]">
        <div className="pb-container flex items-center justify-between h-[80px] md:h-[86px] gap-3 md:gap-6">
          
          {/* Left: Brand Logo & Location */}
          <div className="flex items-center gap-4 lg:gap-8 shrink-0">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 md:w-12 md:h-12 shrink-0">
                <Image
                  src="/assets/pooja-bhandar-emblem.png"
                  alt="Pooja Bhandar Emblem"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl md:text-[26px] font-semibold text-[#8F1D21] tracking-tight leading-none group-hover:text-[#70161A] transition-colors">
                  pooja bhandar
                </span>
                <span className="text-[9px] md:text-[9.5px] font-bold text-[#B78332] tracking-[0.16em] uppercase mt-1">
                  HAR POOJA KA AADHAR, POOJA BHANDAR
                </span>
              </div>
            </Link>

            {/* Deliver To Location Selector */}
            <div className="hidden lg:block relative" ref={cityDropdownRef}>
              <button
                onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                className="flex items-center gap-1.5 text-left text-xs py-1 px-2 rounded-lg hover:bg-[#FAF7F0] transition-colors border border-transparent hover:border-[#E8DFD2]"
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
                <div className="absolute top-full left-0 mt-1 w-44 bg-white border border-[#E8DFD2] rounded-xl shadow-lg py-1.5 z-50 animate-in fade-in slide-in-from-top-1">
                  {CITIES.map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        setSelectedCity(city);
                        setCityDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-1.5 text-xs font-medium hover:bg-[#FAF7F0] transition-colors flex items-center justify-between ${
                        selectedCity === city ? 'text-[#8F1D21] font-semibold bg-[#FAF7F0]' : 'text-[#201B19]'
                      }`}
                    >
                      <span>{city}</span>
                      {selectedCity === city && <span className="text-[#8F1D21]">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Center: Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xl mx-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  window.location.href = `/products?q=${encodeURIComponent(searchQuery)}`;
                }
              }}
              className="w-full relative flex items-center"
            >
              <div className="w-full flex items-center rounded-full bg-[#FAF7F0] border border-[#E8DFD2] px-4 py-2 text-xs md:text-sm focus-within:border-[#8F1D21] focus-within:bg-white transition-all shadow-inner">
                <Search size={16} className="text-[#706862] mr-2.5 shrink-0" />
                <input
                  type="text"
                  placeholder="Search flowers, pooja essentials, kits…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent outline-none text-[#201B19] placeholder:text-[#706862]/70 text-xs md:text-sm"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#E8DFD2] transition-colors shrink-0 text-[#706862] hover:text-[#201B19]"
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </form>
          </div>

          {/* Right: Wishlist, Sign in, Sign up, Cart */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0 text-[#201B19]">
            {/* Wishlist */}
            <Link
              href="/account/wishlist"
              className="p-1.5 rounded-full hover:bg-[#FAF7F0] transition-colors text-[#201B19] hover:text-[#8F1D21]"
              aria-label="Wishlist"
            >
              <Heart size={21} className="stroke-[1.6]" />
            </Link>

            {/* Auth links (Desktop) */}
            <div className="hidden sm:flex items-center gap-3 text-xs md:text-[13px] font-medium">
              <Link
                href="/account"
                className="flex items-center gap-1 hover:text-[#8F1D21] transition-colors"
              >
                <User size={16} className="text-[#706862]" />
                <span>Sign in</span>
              </Link>
              <span className="text-[#E8DFD2]">|</span>
              <Link
                href="/account"
                className="hover:text-[#8F1D21] transition-colors"
              >
                Sign up
              </Link>
            </div>

            {/* Shopping Cart Bag */}
            <Link
              href="/cart"
              className="relative p-1.5 rounded-full hover:bg-[#FAF7F0] transition-colors text-[#201B19]"
              aria-label="Cart"
            >
              <ShoppingBag size={21} className="stroke-[1.6]" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8F1D21] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                {totalCartCount}
              </span>
            </Link>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-md hover:bg-[#FAF7F0] text-[#201B19]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="md:hidden px-4 pb-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                window.location.href = `/products?q=${encodeURIComponent(searchQuery)}`;
              }
            }}
            className="flex items-center rounded-full bg-[#FAF7F0] border border-[#E8DFD2] px-3.5 py-1.5 text-xs"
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

      {/* ── 2. Primary Navigation Bar (Maroon background) ── */}
      <nav className="bg-[#8F1D21] text-white">
        <div className="pb-container">
          <div className="hidden md:flex items-center justify-start gap-1 py-1 text-[13px] md:text-[13.5px] font-medium tracking-wide">
            {NAV_ITEMS.map((item) => {
              const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`px-3 py-1.5 rounded transition-all duration-150 flex items-center gap-1 ${
                    isActive
                      ? 'bg-[#761519] border border-white/20 text-white font-semibold'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && <ChevronDown size={13} className="opacity-80" />}
                </Link>
              );
            })}
          </div>

          {/* Mobile Collapsible Navigation Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden py-3 border-t border-white/10 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded text-sm text-white/95 hover:bg-white/10 transition-colors"
                >
                  {item.label}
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
    </header>
  );
}
