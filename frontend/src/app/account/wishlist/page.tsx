'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Heart, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlistStore';
import { getApiProducts, mapApiProduct } from '@/lib/api';
import type { Product } from '@/lib/mockData';
import { ProductCard } from '@/components/products/ProductCard';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

export default function WishlistPage() {
  const { lang } = useLangStore();
  const { ids } = useWishlistStore();
  const [catalogProducts, setCatalogProducts] = useState<Product[]>([]);

  useEffect(() => {
    getApiProducts({ limit: 100 })
      .then((res) => {
        if (res?.data && Array.isArray(res.data)) {
          setCatalogProducts(res.data.map(mapApiProduct));
        }
      })
      .catch(() => {});
  }, []);

  const wishlistedProducts = catalogProducts.filter((p) => ids.includes(p.id) || ids.includes(p.slug));

  return (
    <div className="pb-container py-8 sm:py-12">
      <div className="mb-6">
        <Link href="/account" className="text-xs font-semibold text-stone-500 hover:text-stone-800 flex items-center gap-1 mb-2">
          <ArrowLeft size={14} /> Back to My Account
        </Link>
        <h1 className="font-heading font-bold text-2xl sm:text-3xl" style={{ color: 'var(--maroon)' }}>
          {t('account.wishlist', lang)} ({wishlistedProducts.length})
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Items saved for your upcoming ceremonies, family festivals, and daily rituals
        </p>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border" style={{ borderColor: 'var(--border)' }}>
          <div className="w-16 h-16 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-3">
            <Heart size={30} />
          </div>
          <h2 className="font-heading font-bold text-base text-stone-800 mb-1">Your Wishlist is Empty</h2>
          <p className="text-xs text-stone-500 mb-5 max-w-xs mx-auto">
            Click the heart icon on any brass thali, diya, or idol to save it here.
          </p>
          <Link href="/products" className="btn-primary text-xs py-2 px-5 inline-flex items-center gap-2">
            <ShoppingBag size={14} />
            <span>Discover Products</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {wishlistedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
