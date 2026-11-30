'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

export function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="w-full bg-[#68171B] text-[#FAF7F0] pt-14 pb-8 border-t border-[#8F1D21]">
      <div className="pb-container">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12 pb-12">
          
          {/* Column 1: Brand (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-full overflow-hidden bg-white/10 p-0.5">
                <Image
                  src="/assets/pooja-bhandar-emblem.png"
                  alt="Pooja Bhandar"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-2xl font-semibold tracking-tight text-white">
                Pooja Bhandar
              </span>
            </Link>

            <p className="text-xs font-semibold text-[#E5B56A] tracking-wider uppercase">
              Rooted in faith. Connected by tradition.
            </p>

            <p className="text-xs text-white/75 leading-relaxed max-w-sm">
              From prayers learned at childhood to traditions shared with your children, we’re here for the moments that feel like home.
            </p>
          </div>

          {/* Column 2: Explore (2.5 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <Link href="/products?category=pooja-samagri" className="hover:text-white hover:underline transition-colors">
                  Pooja essentials
                </Link>
              </li>
              <li>
                <Link href="/products?category=fresh-flowers" className="hover:text-white hover:underline transition-colors">
                  Fresh flowers
                </Link>
              </li>
              <li>
                <Link href="/kits" className="hover:text-white hover:underline transition-colors">
                  Pooja kits
                </Link>
              </li>
              <li>
                <Link href="/products?category=pandit-cloth" className="hover:text-white hover:underline transition-colors">
                  Pandit clothing
                </Link>
              </li>
              <li>
                <Link href="/products?category=festival-kits" className="hover:text-white hover:underline transition-colors">
                  Festival collections
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Let Us Help (2.5 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
              Let us help
            </h4>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <Link href="/account/orders" className="hover:text-white hover:underline transition-colors">
                  My account & orders
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-white hover:underline transition-colors">
                  Customer support
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-white hover:underline transition-colors">
                  Delivery & returns
                </Link>
              </li>
              <li>
                <Link href="#story" className="hover:text-white hover:underline transition-colors">
                  Our story
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: A Moment of Devotion (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
              A moment of devotion
            </h4>
            <p className="text-xs text-white/80 leading-relaxed">
              Make space for the rituals that bring you home.
            </p>
            <div className="pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 border border-white/40 text-white hover:bg-white/10 text-xs px-4 py-2 rounded-full transition-colors"
              >
                <span>Discover the collection</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/60 gap-3 text-center sm:text-left">
          <p>© 2026 Pooja Bhandar. All rights reserved. · Sample catalogue · Live payments and delivery not yet enabled.</p>
          <div className="flex items-center gap-4 text-white/70">
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <span>·</span>
            <Link href="/terms" className="hover:underline">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
