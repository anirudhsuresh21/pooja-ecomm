'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingCart, Star, Check, ArrowRight } from 'lucide-react';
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
    <div className="group relative flex flex-col justify-between rounded-2xl border border-[#E8DFD2] bg-white overflow-hidden p-4 hover:shadow-xl transition-all duration-300">
      {/* Top Floating Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 items-start">
        {product.discountPercent > 0 && (
          <span className="text-[10px] font-bold text-[#8F1D21] bg-[#FCECE8] border border-[#8F1D21]/20 px-2.5 py-0.5 rounded-full shadow-xs">
            {product.discountPercent}% OFF
          </span>
        )}
        {product.isBestseller && (
          <span className="text-[10px] font-bold text-[#201B19] bg-[#FAF7F0] border border-[#E8DFD2] px-2 py-0.5 rounded-full shadow-xs">
            ★ Bestseller
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={handleToggleWishlist}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm border border-[#E8DFD2] flex items-center justify-center text-[#706862] hover:text-[#8F1D21] transition-all shadow-sm"
      >
        <Heart
          size={15}
          className={wishlisted ? 'fill-[#8F1D21] text-[#8F1D21]' : ''}
        />
      </button>

      {/* Product Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square w-full rounded-xl overflow-hidden bg-[#FAF7F0] mb-3 flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-300"
      >
        {!imgError && primaryImg?.url ? (
          <Image
            src={primaryImg.url}
            alt={primaryImg.alt || product.name}
            fill
            unoptimized
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain p-2"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50 text-stone-500 p-4 text-center">
            <span className="text-4xl mb-2">🪔</span>
            <span className="text-xs font-semibold">{product.categoryName}</span>
          </div>
        )}
      </Link>

      {/* Card Info & Details */}
      <div className="flex flex-col flex-1 justify-between pt-1">
        <div>
          {/* Category Eyebrow */}
          <span className="text-[10px] font-bold text-[#B78332] tracking-wider uppercase block mb-0.5">
            {product.categoryName}
          </span>

          {/* Title */}
          <Link
            href={`/products/${product.slug}`}
            className="font-serif font-bold text-sm sm:text-base text-[#201B19] leading-snug line-clamp-2 group-hover:text-[#8F1D21] transition-colors"
            title={displayName}
          >
            {displayName}
          </Link>

          {/* Short Desc */}
          <p className="text-[11px] text-[#706862] mt-1 line-clamp-1">
            {product.shortDescription}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center text-[#B78332]">
              <Star size={12} className="fill-[#B78332] text-[#B78332]" />
              <span className="text-xs font-bold ml-1 text-[#201B19]">{product.rating}</span>
            </div>
            <span className="text-[10px] text-stone-400">({product.reviewCount})</span>
            {product.availability === 'limited' && (
              <span className="ml-auto text-[9px] text-[#8F1D21] bg-[#FCECE8] px-1.5 py-0.5 rounded font-semibold">
                Limited Stock
              </span>
            )}
          </div>
        </div>

        {/* Price & Action Row */}
        <div className="mt-3 pt-2.5 border-t border-[#E8DFD2]/60 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-base sm:text-lg text-[#8F1D21]">
                {formatPrice(product.discountedPrice)}
              </span>
              {product.price > product.discountedPrice && (
                <span className="text-xs text-stone-400 line-through">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>
            <p className="text-[10px] text-[#706862]">
              Inclusive of all taxes
            </p>
          </div>

          {/* Add to Cart button */}
          <button
            onClick={handleAddToCart}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-xs ${
              added
                ? 'bg-[#16A34A] text-white'
                : 'bg-[#FAF7F0] hover:bg-[#8F1D21] text-[#201B19] hover:text-white border border-[#E8DFD2]'
            }`}
            title="Add to Cart"
            aria-label="Add to Cart"
          >
            {added ? (
              <Check size={16} className="stroke-[2.5]" />
            ) : (
              <ShoppingCart size={15} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
