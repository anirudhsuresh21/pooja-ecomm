'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ShoppingCart,
  Heart,
  User,
  Search,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { t } from '@/lib/translations';
import { useLangStore } from '@/store/langStore';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { products } from '@/lib/mockData';
import type { Product } from '@/lib/mockData';

// ── Nav Links ──────────────────────────────────────────────────────────────
const NAV_LINKS: { key: string; href: string }[] = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.products', href: '/products' },
  { key: 'nav.kits', href: '/kits' },
  { key: 'nav.pandits', href: '/pandits' },
  { key: 'nav.festivals', href: '/festivals' },
];

// ── Search Dropdown ────────────────────────────────────────────────────────
interface SearchDropdownProps {
  query: string;
  results: Product[];
  onSelect: () => void;
}

function SearchDropdown({ query, results, onSelect }: SearchDropdownProps) {
  if (!query || results.length === 0) return null;

  return (
    <div
      className="absolute top-full left-0 right-0 mt-1 rounded-lg shadow-lg border z-50 overflow-hidden"
      style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {results.slice(0, 6).map((product) => (
        <Link
          key={product.id}
          href={`/products/${product.slug}`}
          onClick={onSelect}
          className="flex items-center gap-3 px-4 py-2.5 hover:bg-[var(--cream)] transition-colors"
        >
          <div
            className="w-9 h-9 rounded shrink-0"
            style={{
              background: 'linear-gradient(135deg, var(--gold-light), var(--cream-dark))',
            }}
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium line-clamp-1" style={{ color: 'var(--brown)' }}>
              {product.name}
            </p>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>
              {product.categoryName} · ₹{product.discountedPrice}
            </p>
          </div>
        </Link>
      ))}
      <Link
        href={`/products?search=${encodeURIComponent(query)}`}
        onClick={onSelect}
        className="flex items-center justify-between px-4 py-2.5 text-sm font-medium border-t"
        style={{ borderColor: 'var(--border)', color: 'var(--saffron)' }}
      >
        <span>See all results for &quot;{query}&quot;</span>
        <ChevronRight size={14} />
      </Link>
    </div>
  );
}

// ── Badge ──────────────────────────────────────────────────────────────────
function CountBadge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span
      className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] rounded-full text-white text-[10px] font-bold flex items-center justify-center px-0.5"
      style={{ backgroundColor: 'var(--saffron)' }}
    >
      {count > 99 ? '99+' : count}
    </span>
  );
}

// ── Main Header ────────────────────────────────────────────────────────────
export function Header() {
  const pathname = usePathname();
  const { lang, toggle } = useLangStore();
  const cartItems = useCartStore((s) => s.items);
  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const wishlistCount = useWishlistStore((s) => s.ids.length);

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(searchQuery), 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Close search dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const searchResults = debouncedQuery.length >= 2
    ? products.filter((p) =>
        p.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        p.categoryName.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        p.tags.some((tag) => tag.toLowerCase().includes(debouncedQuery.toLowerCase()))
      )
    : [];

  const clearSearch = useCallback(() => {
    setSearchQuery('');
    setDebouncedQuery('');
    setSearchFocused(false);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <header
        className="sticky top-0 z-40 bg-white transition-shadow duration-200"
        style={{
          borderBottom: '1px solid var(--border)',
          boxShadow: scrolled ? 'var(--shadow-md)' : 'none',
        }}
      >
        <div className="pb-container flex items-center gap-3 h-16 md:h-16">
          {/* ── Logo ── */}
          <Link
            href="/"
            className="font-heading flex items-center gap-1.5 shrink-0 text-xl"
            aria-label="Pooja Bhandar - Home"
          >
            <span className="om-decoration text-2xl leading-none">ॐ</span>
            <span>
              <span style={{ color: 'var(--maroon)' }}>Pooja</span>
              <span style={{ color: 'var(--saffron)' }}> Bhandar</span>
            </span>
          </Link>

          {/* ── Search Bar (desktop) ── */}
          <div ref={searchRef} className="hidden md:flex flex-1 mx-4 relative">
            <div
              className="flex items-center w-full rounded-lg border px-3 gap-2 transition-colors"
              style={{
                borderColor: searchFocused ? 'var(--saffron)' : 'var(--border)',
                background: 'var(--cream)',
              }}
            >
              <Search size={16} style={{ color: 'var(--muted)' }} />
              <input
                type="search"
                className="flex-1 bg-transparent py-2 text-sm outline-none"
                placeholder={t('nav.search', lang)}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                style={{ color: 'var(--brown)' }}
                aria-label={t('nav.search', lang)}
              />
              {searchQuery && (
                <button onClick={clearSearch} aria-label={t('common.close', lang)}>
                  <X size={14} style={{ color: 'var(--muted)' }} />
                </button>
              )}
            </div>
            {searchFocused && (
              <SearchDropdown
                query={debouncedQuery}
                results={searchResults}
                onSelect={clearSearch}
              />
            )}
          </div>

          {/* ── Desktop Nav Links ── */}
          <nav className="hidden lg:flex items-center gap-1 shrink-0">
            {NAV_LINKS.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                className="px-3 py-1.5 text-sm font-medium rounded-md transition-colors"
                style={{
                  color: isActive(href) ? 'var(--saffron)' : 'var(--brown)',
                  background: isActive(href) ? 'rgba(232,100,10,0.07)' : 'transparent',
                }}
              >
                {t(key, lang)}
              </Link>
            ))}
          </nav>

          {/* ── Right Icons ── */}
          <div className="flex items-center gap-1 ml-auto lg:ml-0 shrink-0">
            {/* Language Toggle */}
            <button
              onClick={toggle}
              className="hidden sm:flex items-center px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-colors"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--maroon)',
              }}
              aria-label="Toggle language"
            >
              {lang === 'en' ? 'हिं | EN' : 'EN | हिं'}
            </button>

            {/* Wishlist */}
            <Link
              href="/account/wishlist"
              className="relative p-2 rounded-md hover:bg-[var(--cream)] transition-colors"
              aria-label={t('nav.wishlist', lang)}
            >
              <Heart size={20} style={{ color: 'var(--brown)' }} />
              <CountBadge count={wishlistCount} />
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative p-2 rounded-md hover:bg-[var(--cream)] transition-colors"
              aria-label={t('nav.cart', lang)}
            >
              <ShoppingCart size={20} style={{ color: 'var(--brown)' }} />
              <CountBadge count={cartCount} />
            </Link>

            {/* Account */}
            <Link
              href="/account"
              className="hidden sm:flex p-2 rounded-md hover:bg-[var(--cream)] transition-colors"
              aria-label={t('nav.account', lang)}
            >
              <User size={20} style={{ color: 'var(--brown)' }} />
            </Link>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 rounded-md hover:bg-[var(--cream)] transition-colors"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} style={{ color: 'var(--brown)' }} />
            </button>
          </div>
        </div>

        {/* ── Mobile Search Bar ── */}
        <div
          className="md:hidden px-4 pb-3"
          ref={searchFocused ? undefined : undefined}
        >
          <div ref={searchRef} className="relative">
            <div
              className="flex items-center w-full rounded-lg border px-3 gap-2"
              style={{
                borderColor: searchFocused ? 'var(--saffron)' : 'var(--border)',
                background: 'var(--cream)',
              }}
            >
              <Search size={15} style={{ color: 'var(--muted)' }} />
              <input
                type="search"
                className="flex-1 bg-transparent py-2 text-sm outline-none"
                placeholder={t('nav.search', lang)}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                style={{ color: 'var(--brown)' }}
                aria-label={t('nav.search', lang)}
              />
              {searchQuery && (
                <button onClick={clearSearch} aria-label={t('common.close', lang)}>
                  <X size={14} style={{ color: 'var(--muted)' }} />
                </button>
              )}
            </div>
            {searchFocused && (
              <SearchDropdown
                query={debouncedQuery}
                results={searchResults}
                onSelect={clearSearch}
              />
            )}
          </div>
        </div>
      </header>

      {/* ── Mobile Drawer ── */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ background: 'rgba(0,0,0,0.4)' }}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />
      {/* Drawer panel */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 max-w-[85vw] z-50 flex flex-col shadow-xl transition-transform duration-300 lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ background: 'var(--card)' }}
        aria-label="Mobile menu"
      >
        {/* Drawer header */}
        <div
          className="flex items-center justify-between p-4 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <Link
            href="/"
            className="font-heading text-lg flex items-center gap-1.5"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="om-decoration text-xl">ॐ</span>
            <span>
              <span style={{ color: 'var(--maroon)' }}>Pooja</span>
              <span style={{ color: 'var(--saffron)' }}> Bhandar</span>
            </span>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-1.5 rounded-md hover:bg-[var(--cream)]"
            aria-label={t('common.close', lang)}
          >
            <X size={20} style={{ color: 'var(--brown)' }} />
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-3">
          {NAV_LINKS.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-5 py-3 text-sm font-medium transition-colors"
              style={{
                color: isActive(href) ? 'var(--saffron)' : 'var(--brown)',
                background: isActive(href) ? 'rgba(232,100,10,0.06)' : 'transparent',
              }}
            >
              {t(key, lang)}
              <ChevronRight size={16} style={{ color: 'var(--muted)' }} />
            </Link>
          ))}

          <div
            className="my-3 mx-5 h-px"
            style={{ background: 'var(--border)' }}
          />

          <Link
            href="/account"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-5 py-3 text-sm font-medium transition-colors hover:bg-[var(--cream)]"
            style={{ color: 'var(--brown)' }}
          >
            <User size={18} />
            {t('nav.account', lang)}
          </Link>
          <Link
            href="/account/wishlist"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-5 py-3 text-sm font-medium transition-colors hover:bg-[var(--cream)]"
            style={{ color: 'var(--brown)' }}
          >
            <Heart size={18} />
            {t('nav.wishlist', lang)}
            {wishlistCount > 0 && (
              <span
                className="ml-auto text-xs font-bold px-1.5 py-0.5 rounded-full text-white"
                style={{ background: 'var(--saffron)' }}
              >
                {wishlistCount}
              </span>
            )}
          </Link>
        </nav>

        {/* Drawer footer */}
        <div
          className="p-4 border-t"
          style={{ borderColor: 'var(--border)' }}
        >
          <button
            onClick={() => { toggle(); }}
            className="w-full py-2 rounded-lg border text-sm font-semibold transition-colors"
            style={{ borderColor: 'var(--border)', color: 'var(--maroon)' }}
          >
            {lang === 'en' ? '🌐 Switch to हिंदी' : '🌐 Switch to English'}
          </button>
        </div>
      </aside>
    </>
  );
}
