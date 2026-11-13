'use client';

import Link from 'next/link';
import { ShieldCheck, Truck, UserCheck, RotateCcw } from 'lucide-react';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

export function Footer() {
  const { lang } = useLangStore();

  return (
    <footer className="mt-auto border-t" style={{ backgroundColor: 'var(--cream-dark)', borderColor: 'var(--border)' }}>
      {/* Trust Badges Bar */}
      <div className="border-b" style={{ borderColor: 'var(--border)', backgroundColor: 'rgba(201, 168, 76, 0.08)' }}>
        <div className="pb-container py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center p-2">
              <ShieldCheck className="w-7 h-7 mb-2" style={{ color: 'var(--saffron)' }} />
              <span className="font-heading font-semibold text-sm" style={{ color: 'var(--maroon)' }}>
                {t('whyUs.1.title', lang)}
              </span>
              <span className="text-xs text-muted-foreground mt-0.5 line-clamp-2" style={{ color: 'var(--muted)' }}>
                {t('whyUs.1.desc', lang)}
              </span>
            </div>
            <div className="flex flex-col items-center p-2">
              <Truck className="w-7 h-7 mb-2" style={{ color: 'var(--saffron)' }} />
              <span className="font-heading font-semibold text-sm" style={{ color: 'var(--maroon)' }}>
                {t('whyUs.2.title', lang)}
              </span>
              <span className="text-xs text-muted-foreground mt-0.5 line-clamp-2" style={{ color: 'var(--muted)' }}>
                {t('whyUs.2.desc', lang)}
              </span>
            </div>
            <div className="flex flex-col items-center p-2">
              <UserCheck className="w-7 h-7 mb-2" style={{ color: 'var(--saffron)' }} />
              <span className="font-heading font-semibold text-sm" style={{ color: 'var(--maroon)' }}>
                {t('whyUs.3.title', lang)}
              </span>
              <span className="text-xs text-muted-foreground mt-0.5 line-clamp-2" style={{ color: 'var(--muted)' }}>
                {t('whyUs.3.desc', lang)}
              </span>
            </div>
            <div className="flex flex-col items-center p-2">
              <RotateCcw className="w-7 h-7 mb-2" style={{ color: 'var(--saffron)' }} />
              <span className="font-heading font-semibold text-sm" style={{ color: 'var(--maroon)' }}>
                {t('whyUs.4.title', lang)}
              </span>
              <span className="text-xs text-muted-foreground mt-0.5 line-clamp-2" style={{ color: 'var(--muted)' }}>
                {t('whyUs.4.desc', lang)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="pb-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="text-2xl" style={{ color: 'var(--gold)' }}>ॐ</span>
              <span className="font-heading font-bold text-2xl tracking-tight" style={{ color: 'var(--maroon)' }}>
                Pooja <span style={{ color: 'var(--saffron)' }}>Bhandar</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm font-devanagari text-stone-600" style={{ color: 'var(--brown)' }}>
              शुद्धता और श्रद्धा का विश्वास • Your premier destination for authentic pooja samagri, handcrafted brass items, customized kits, and verified Pandits.
            </p>
            <div className="pt-2 text-xs" style={{ color: 'var(--muted)' }}>
              <p>📍 Moradabad &bull; Varanasi &bull; Ayodhya &bull; Delhi</p>
              <p className="mt-1">📞 Helpline: 1800-POOJA-00 (Mon-Sat, 8am-8pm)</p>
            </div>
          </div>

          {/* Quick links: Shop */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider mb-3" style={{ color: 'var(--maroon)' }}>
              {lang === 'hi' ? 'दुकान' : 'Shop'}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><Link href="/products" className="hover:underline" style={{ color: 'var(--brown)' }}>{t('nav.products', lang)}</Link></li>
              <li><Link href="/kits" className="hover:underline" style={{ color: 'var(--brown)' }}>{t('nav.kits', lang)}</Link></li>
              <li><Link href="/pandits" className="hover:underline" style={{ color: 'var(--brown)' }}>{t('nav.pandits', lang)}</Link></li>
              <li><Link href="/products?category=brass-copper" className="hover:underline" style={{ color: 'var(--brown)' }}>Brass & Copper</Link></li>
              <li><Link href="/products?category=diyas-lighting" className="hover:underline" style={{ color: 'var(--brown)' }}>Diyas & Lamps</Link></li>
            </ul>
          </div>

          {/* Festivals */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider mb-3" style={{ color: 'var(--maroon)' }}>
              {t('section.festivals', lang)}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><Link href="/products?festival=diwali" className="hover:underline" style={{ color: 'var(--brown)' }}>Diwali 2026</Link></li>
              <li><Link href="/products?festival=ganesh-chaturthi" className="hover:underline" style={{ color: 'var(--brown)' }}>Ganesh Chaturthi</Link></li>
              <li><Link href="/products?festival=navratri" className="hover:underline" style={{ color: 'var(--brown)' }}>Navratri</Link></li>
              <li><Link href="/products?festival=satyanarayan" className="hover:underline" style={{ color: 'var(--brown)' }}>Satyanarayan Vrat</Link></li>
              <li><Link href="/products?festival=griha-pravesh" className="hover:underline" style={{ color: 'var(--brown)' }}>Griha Pravesh</Link></li>
            </ul>
          </div>

          {/* Account & Administration */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider mb-3" style={{ color: 'var(--maroon)' }}>
              {t('nav.account', lang)}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><Link href="/account" className="hover:underline" style={{ color: 'var(--brown)' }}>{t('account.profile', lang)}</Link></li>
              <li><Link href="/account/orders" className="hover:underline" style={{ color: 'var(--brown)' }}>{t('account.orders', lang)}</Link></li>
              <li><Link href="/account/wishlist" className="hover:underline" style={{ color: 'var(--brown)' }}>{t('account.wishlist', lang)}</Link></li>
              <li><Link href="/cart" className="hover:underline" style={{ color: 'var(--brown)' }}>{t('nav.cart', lang)}</Link></li>
              <li className="pt-2"><Link href="/admin" className="inline-flex items-center gap-1 font-semibold text-xs px-2 py-1 rounded border" style={{ color: 'var(--maroon)', borderColor: 'var(--maroon)' }}>⚙️ {t('nav.admin', lang)} Demo</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 pt-6 border-t flex flex-col sm:flex-row items-center justify-between text-xs gap-3" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
          <p>© 2026 Pooja Bhandar. All rights reserved. Handcrafted with devotion for Indian rituals.</p>
          <div className="flex items-center gap-4">
            <span>Phase 0 Interactive Demo MVP</span>
            <span>•</span>
            <span className="text-[var(--gold)]">ॐ नमः शिवाय</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
