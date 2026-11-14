'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingCart, Star, Check } from 'lucide-react';
import type { Product } from '@/lib/mockData';
import { formatPrice } from '@/lib/mockData';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { lang } = useLangStore();
  const addItem = useCartStore((s) => s.addItem);
  const { toggle, isWishlisted } = useWishlistStore();
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const primaryImg = product.images.find((img) => img.isPrimary) || product.images[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      type: 'product',
      name: product.name,
      imageUrl: primaryImg?.url || '',
      price: product.discountedPrice,
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product.id);
  };

  const displayName = lang === 'hi' && product.nameHi ? product.nameHi : product.name;

  return (
    <div className="pb-card group flex flex-col h-full relative bg-white transition-all duration-200">
      {/* Top Badges */}
      <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start">
        {product.discountPercent > 0 && (
          <span className="pb-badge pb-badge-saffron shadow-sm">
            {product.discountPercent}% {t('product.off', lang)}
          </span>
        )}
        {product.isBestseller && (
          <span className="pb-badge pb-badge-gold shadow-sm">
            ★ {t('section.bestsellers', lang)}
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={handleToggleWishlist}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm border border-stone-200 flex items-center justify-center shadow-sm hover:scale-110 active:scale-95 transition-transform"
      >
        <Heart
          size={16}
          className={wishlisted ? 'fill-red-500 text-red-500' : 'text-stone-600'}
        />
      </button>

      {/* Product Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square w-full overflow-hidden bg-stone-100"
      >
        {!imgError && primaryImg?.url ? (
          <Image
            src={primaryImg.url}
            alt={primaryImg.alt || product.name}
            fill
            unoptimized
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100 text-stone-500 p-4 text-center">
            <span className="text-4xl mb-2">🪔</span>
            <span className="text-xs font-semibold">{product.categoryName}</span>
          </div>
        )}
      </Link>

      {/* Details */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1">
        {/* Category */}
        <span className="text-[11px] font-medium tracking-wide uppercase text-stone-500 mb-1" style={{ color: 'var(--muted)' }}>
          {product.categoryName}
        </span>

        {/* Title */}
        <Link
          href={`/products/${product.slug}`}
          className="font-heading font-semibold text-sm sm:text-base leading-snug line-clamp-2 hover:underline mb-1.5"
          style={{ color: 'var(--maroon)' }}
          title={displayName}
        >
          {displayName}
        </Link>

        {/* Ratings */}
        <div className="flex items-center gap-1.5 mb-2.5">
          <div className="flex items-center text-amber-500">
            <Star size={13} className="fill-amber-400 text-amber-400" />
            <span className="text-xs font-bold ml-1 text-stone-700">{product.rating}</span>
          </div>
          <span className="text-[11px] text-stone-400">({product.reviewCount})</span>
          {product.availability === 'limited' && (
            <span className="ml-auto text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded font-semibold">
              {t('product.limited', lang)}
            </span>
          )}
        </div>

        {/* Price Row */}
        <div className="mt-auto pt-2 border-t border-stone-100 flex items-baseline gap-2">
          <span className="font-bold text-base sm:text-lg" style={{ color: 'var(--saffron)' }}>
            {formatPrice(product.discountedPrice)}
          </span>
          {product.price > product.discountedPrice && (
            <span className="text-xs text-stone-400 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className={`btn-primary w-full mt-3 text-xs sm:text-sm py-2 px-3 flex items-center justify-center gap-1.5 transition-all ${
            added ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : ''
          }`}
          style={added ? { backgroundColor: '#059669' } : undefined}
          aria-live="polite"
        >
          {added ? (
            <>
              <Check size={14} className="stroke-[3]" />
              <span>{lang === 'hi' ? 'कार्ट में जोड़ा गया' : 'Added to Cart'}</span>
            </>
          ) : (
            <>
              <ShoppingCart size={14} />
              <span>{t('product.addToCart', lang)}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
