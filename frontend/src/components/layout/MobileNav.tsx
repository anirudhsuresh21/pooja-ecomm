'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid3X3, ShoppingBag, PackageOpen, User } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

export function MobileNav() {
  const pathname = usePathname();
  const { lang } = useLangStore();
  const cartItemCount = useCartStore((s) => s.itemCount());

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const items = [
    { label: t('nav.home', lang), href: '/', icon: Home },
    { label: t('nav.products', lang), href: '/products', icon: Grid3X3 },
    { label: t('nav.kits', lang), href: '/kits', icon: PackageOpen },
    { label: t('nav.cart', lang), href: '/cart', icon: ShoppingBag, badge: cartItemCount },
    { label: t('nav.account', lang), href: '/account', icon: User },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t flex items-center justify-around py-1.5 px-2 shadow-lg"
      style={{ borderColor: 'var(--border)', backgroundColor: '#FFFFFF' }}
      aria-label="Mobile Bottom Navigation"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === '/' ? pathname === '/' : (pathname?.startsWith(item.href) ?? false);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`relative flex flex-col items-center justify-center py-1 px-2 text-xs transition-colors ${
              isActive ? 'font-bold' : 'font-normal opacity-80'
            }`}
            style={{
              color: isActive ? 'var(--saffron)' : 'var(--brown)',
            }}
          >
            <div className="relative">
              <Icon size={20} />
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span
                  className="absolute -top-1.5 -right-2.5 text-[10px] font-bold text-white rounded-full w-4 h-4 flex items-center justify-center"
                  style={{ backgroundColor: 'var(--saffron)' }}
                >
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </div>
            <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
