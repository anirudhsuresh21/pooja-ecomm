'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Sparkles, Repeat, ShoppingCart, Check } from 'lucide-react';
import { FlowerProduct } from '@/lib/flowersData';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useLangStore } from '@/store/langStore';

interface FlowerCardProps {
  flower: FlowerProduct;
}

export function FlowerCard({ flower }: FlowerCardProps) {
  const { lang } = useLangStore();
  const [selectedQty, setSelectedQty] = useState<number>(
    flower.defaultQuantity || flower.availableQuantities[0] || 50
  );
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const isWishlisted = wishlistIds.includes(flower.id);

  const primaryImage = flower.images[0]?.url || '/assets/fresh-flowers-market.jpg';

  // Calculate dynamic price based on selected quantity ratio
  const ratio = selectedQty / (flower.defaultQuantity || 50);
  const currentPrice = Math.round(flower.discountedPrice * ratio);
  const currentOriginalPrice = Math.round(flower.price * ratio);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addItem({
      id: `${flower.id}-${selectedQty}`,
      name: `${flower.name} (${selectedQty} ${flower.quantityUnit})`,
      price: currentPrice,
      originalPrice: currentOriginalPrice,
      image: primaryImage,
      category: flower.categoryName,
      inStock: flower.availability !== 'out_of_stock',
      unit: `${selectedQty} ${flower.quantityUnit}`,
    } as any);

    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(flower.id);
  };

  return (
    <>
      <div className="group bg-white rounded-2xl border border-[#EED6B3] overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative">
        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            isWishlisted
              ? 'bg-[#B75A22] text-white shadow-md'
              : 'bg-white/80 hover:bg-white text-stone-600 hover:text-[#B75A22] shadow-sm backdrop-blur-sm'
          }`}
        >
          <Heart size={15} className={isWishlisted ? 'fill-current' : ''} />
        </button>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 items-start">
          <span className="text-[10px] font-bold text-white bg-[#B75A22] px-2.5 py-0.5 rounded-full shadow-sm tracking-wide">
            {flower.categoryName}
          </span>
        </div>

        {/* Product Visual Container */}
        <Link href={`/flowers/${flower.slug}`} className="block relative aspect-[4/3] overflow-hidden bg-[#FFF9EF]">
          <Image
            src={primaryImage}
            alt={flower.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </Link>

        {/* Content Section */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
          <div>
            {/* Product Title */}
            <Link href={`/flowers/${flower.slug}`} className="block group-hover:text-[#B75A22] transition-colors">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#201B19] leading-snug line-clamp-1">
                {lang === 'hi' && flower.nameHi ? flower.nameHi : flower.name}
              </h3>
              <p className="text-xs text-[#706862] font-normal line-clamp-1">
                {lang === 'hi' ? flower.name : flower.nameHi}
              </p>
            </Link>

            <p className="text-xs text-[#706862] mt-1.5 line-clamp-2 leading-relaxed">
              {flower.shortDescription}
            </p>
          </div>

          {/* Quantity Selector Chips */}
          <div>
            <span className="text-[11px] font-semibold text-stone-500 block mb-1">
              Select Pack Size ({flower.quantityUnit}):
            </span>
            <div className="flex flex-wrap gap-1.5">
              {flower.availableQuantities.map((qty) => (
                <button
                  key={qty}
                  type="button"
                  onClick={() => setSelectedQty(qty)}
                  className={`px-2 py-0.5 text-xs font-semibold rounded-md border transition-all ${
                    selectedQty === qty
                      ? 'bg-[#B75A22] text-white border-[#B75A22] shadow-xs'
                      : 'bg-[#FFF9EF] text-stone-700 border-[#EED6B3] hover:bg-stone-100'
                  }`}
                >
                  {qty}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing & Rating */}
          <div className="pt-2 border-t border-[#EED6B3]/60 flex items-baseline justify-between">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg sm:text-xl font-bold text-[#B75A22]">
                  ₹{currentPrice}
                </span>
                {currentOriginalPrice > currentPrice && (
                  <span className="text-xs text-stone-400 line-through">
                    ₹{currentOriginalPrice}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-stone-500">
                for {selectedQty} {flower.quantityUnit}
              </span>
            </div>

            {flower.rating && (
              <div className="text-right">
                <div className="text-xs font-bold text-[#B75A22] flex items-center justify-end gap-1">
                  <span>★</span>
                  <span>{flower.rating.toFixed(1)}</span>
                </div>
                <span className="text-[10px] text-stone-400">
                  ({flower.reviewCount} reviews)
                </span>
              </div>
            )}
          </div>

          {/* Dual Action Buttons: Subscribe & Quick Buy */}
          <div className="pt-1 grid grid-cols-2 gap-2">
            {/* Subscribe Action - Navigates to dedicated product detail page */}
            <Link
              href={`/flowers/${flower.slug}`}
              className="w-full inline-flex items-center justify-center gap-1.5 bg-[#FFF9EF] hover:bg-[#F9DBD5] text-[#B75A22] border border-[#B75A22]/30 text-xs font-bold py-2.5 px-3 rounded-xl transition-all shadow-xs"
            >
              <Repeat size={13} className="shrink-0" />
              <span>Subscribe</span>
            </Link>

            {/* Quick Add To Cart */}
            <button
              type="button"
              onClick={handleAddToCart}
              className={`w-full inline-flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 px-3 rounded-xl transition-all shadow-xs ${
                isAddedToCart
                  ? 'bg-[#16A34A] text-white'
                  : 'bg-[#B75A22] hover:bg-[#934317] text-white'
              }`}
            >
              {isAddedToCart ? (
                <>
                  <Check size={14} />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingCart size={13} />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
