'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  ShieldCheck,
  Clock,
  Heart,
  ShoppingCart,
  Repeat,
  Check,
  CheckCircle2,
  Calendar,
  Share2,
  ChevronRight,
} from 'lucide-react';
import { FlowerProduct, calculateSubscriptionPrice, subscriptionDurations } from '@/lib/flowersData';
import { FlowerCard } from '@/components/flowers/FlowerCard';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';

interface FlowerDetailClientProps {
  flower: FlowerProduct;
  relatedFlowers: FlowerProduct[];
}

export function FlowerDetailClient({ flower, relatedFlowers }: FlowerDetailClientProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedQty, setSelectedQty] = useState<number>(
    flower.defaultQuantity || flower.availableQuantities[0] || 50
  );
  const [purchaseMode, setPurchaseMode] = useState<'one-time' | 'subscription'>('subscription');
  const [selectedDuration, setSelectedDuration] = useState<number>(30); // 30 days default
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const router = useRouter();

  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const isWishlisted = wishlistIds.includes(flower.id);

  // Dynamic price calculation
  const ratio = selectedQty / (flower.defaultQuantity || 50);
  const currentPrice = Math.round(flower.discountedPrice * ratio);
  const currentOriginalPrice = Math.round(flower.price * ratio);

  // Subscription calculation preview
  const subPricing = calculateSubscriptionPrice({
    product: flower,
    quantity: selectedQty,
    durationDays: selectedDuration,
    frequency: 'daily',
  });

  const activeImage = flower.images[selectedImageIndex]?.url || flower.images[0]?.url || '/assets/fresh-flowers-market.jpg';

  const handleAddToCart = () => {
    addItem({
      id: `${flower.id}-${selectedQty}`,
      name: `${flower.name} (${selectedQty} ${flower.quantityUnit})`,
      price: currentPrice,
      originalPrice: currentOriginalPrice,
      image: activeImage,
      category: flower.categoryName,
      inStock: flower.availability !== 'out_of_stock',
      unit: `${selectedQty} ${flower.quantityUnit}`,
    } as any);

    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  const handleSetupSubscription = () => {
    addItem({
      id: `sub-${flower.id}-${selectedDuration}`,
      type: 'subscription',
      name: `Dawn Flower Subscription: ${flower.name} (${selectedDuration} Days)`,
      price: subPricing.finalTotal,
      imageUrl: activeImage,
      quantity: 1,
      originalPrice: subPricing.baseAmount,
      discount: subPricing.discountAmount,
      category: 'Flower Subscription',
      subscriptionDetails: {
        durationDays: selectedDuration,
        durationLabel: `${selectedDuration} Days (${subPricing.activeDeliveryDays} Drops)`,
        frequency: 'daily',
        quantity: selectedQty,
        quantityUnit: flower.quantityUnit,
        startDate: new Date().toISOString().split('T')[0],
        deliveriesCount: subPricing.activeDeliveryDays,
        pricePerDelivery: subPricing.costPerDelivery,
        totalCommitment: subPricing.finalTotal,
        subscriptionDiscount: subPricing.discountPercent,
      },
    });

    router.push('/checkout?type=subscription');
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#201B19]">
      {/* Breadcrumbs */}
      <div className="border-b border-[#E8DFD2] bg-[#F7F2E7]/70 py-3">
        <div className="pb-container">
          <Breadcrumbs
            items={[
              { label: 'Flowers', href: '/flowers' },
              { label: flower.categoryName, href: `/flowers?category=${flower.categoryId}` },
              { label: flower.name },
            ]}
          />
        </div>
      </div>

      {/* Main Product Showcase */}
      <div className="pb-container py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left: Product Images Gallery */}
          <div className="lg:col-span-6 space-y-4">
            {/* Primary High-Resolution Display */}
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#E8DFD2] bg-white shadow-md">
              <Image
                src={activeImage}
                alt={flower.name}
                fill
                priority
                className="object-cover"
              />
              
              {/* Floating Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 items-start">
                <span className="bg-[#8F1D21] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {flower.categoryName}
                </span>
                <span className="bg-white/95 text-[#201B19] text-xs font-semibold px-2.5 py-1 rounded-md shadow-xs border border-[#E8DFD2] flex items-center gap-1.5">
                  <Sparkles size={13} className="text-[#B78332]" />
                  {flower.freshnessGuarantee}
                </span>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(flower.id)}
                className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isWishlisted
                    ? 'bg-[#8F1D21] text-white shadow-md'
                    : 'bg-white/90 hover:bg-white text-stone-600 hover:text-[#8F1D21] shadow-sm'
                }`}
                aria-label="Wishlist"
              >
                <Heart size={18} className={isWishlisted ? 'fill-current' : ''} />
              </button>
            </div>

            {/* Thumbnail Row */}
            {flower.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {flower.images.map((img, idx) => (
                  <button
                    key={img.url}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      selectedImageIndex === idx
                        ? 'border-[#8F1D21] ring-2 ring-[#8F1D21]/20'
                        : 'border-[#E8DFD2] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image src={img.url} alt={img.alt} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Sacred Devotion & Purity Guarantee Banner */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DFD2] shadow-sm space-y-3">
              <h4 className="font-serif text-sm font-bold text-[#201B19] flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#16A34A]" />
                <span>The Pooja Bhandar Sacred Bloom Promise</span>
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs text-stone-600">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B78332]" />
                  <span>Harvested 4:00 AM Daily</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B78332]" />
                  <span>No synthetic preservatives</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B78332]" />
                  <span>Strictly non-trampled / consecrated</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B78332]" />
                  <span>Direct from trusted growers</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Product Details & Purchase Modes */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Header Titles */}
            <div>
              {flower.deityOffering && flower.deityOffering.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {flower.deityOffering.map((deity) => (
                    <span
                      key={deity}
                      className="text-[11px] font-semibold text-[#8F1D21] bg-[#FCECE8] px-2.5 py-0.5 rounded-full border border-[#8F1D21]/20"
                    >
                      🌸 Sacred for {deity}
                    </span>
                  ))}
                </div>
              )}

              <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#201B19] leading-tight">
                {flower.name}
              </h1>
              <p className="text-base text-[#706862] font-medium mt-1">
                {flower.nameHi}
              </p>

              {/* Rating & Stock */}
              <div className="flex items-center gap-4 mt-3 text-xs">
                <div className="flex items-center gap-1 font-bold text-[#B78332]">
                  <span>★</span>
                  <span>{flower.rating.toFixed(1)}</span>
                  <span className="text-stone-400 font-normal">({flower.reviewCount} devotee reviews)</span>
                </div>
                <div className="h-3 w-px bg-stone-300" />
                <span className="text-[#16A34A] font-semibold flex items-center gap-1">
                  <CheckCircle2 size={13} />
                  <span>In Stock for Morning Delivery</span>
                </span>
              </div>
            </div>

            {/* Pack Size / Quantity Selector */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E8DFD2] shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-[#201B19] uppercase tracking-wider">
                  Select Pack Size ({flower.quantityUnit}):
                </label>
                <span className="text-xs text-stone-500 font-medium">
                  {selectedQty} {flower.quantityUnit} pack
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {flower.availableQuantities.map((qty) => (
                  <button
                    key={qty}
                    type="button"
                    onClick={() => setSelectedQty(qty)}
                    className={`py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-bold transition-all ${
                      selectedQty === qty
                        ? 'bg-[#8F1D21] text-white border-[#8F1D21] shadow-sm'
                        : 'bg-[#FAF7F0] text-stone-700 border-[#E8DFD2] hover:bg-stone-100'
                    }`}
                  >
                    {qty} {flower.quantityUnit}
                  </button>
                ))}
              </div>
            </div>

            {/* PURCHASE MODE TABS: Subscription vs One-Time */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E8DFD2] shadow-md space-y-5">
              {/* Tab Selector */}
              <div className="grid grid-cols-2 p-1 bg-[#FAF7F0] rounded-2xl border border-[#E8DFD2]">
                <button
                  type="button"
                  onClick={() => setPurchaseMode('subscription')}
                  className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                    purchaseMode === 'subscription'
                      ? 'bg-[#8F1D21] text-white shadow-md'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <Repeat size={15} />
                  <span>Subscribe & Save (Up to 20%)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPurchaseMode('one-time')}
                  className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                    purchaseMode === 'one-time'
                      ? 'bg-[#8F1D21] text-white shadow-md'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <ShoppingCart size={15} />
                  <span>One-Time Purchase</span>
                </button>
              </div>

              {/* Mode 1: Subscription Config View */}
              {purchaseMode === 'subscription' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-2xl sm:text-3xl font-bold text-[#8F1D21]">
                        ₹{subPricing.finalTotal}
                      </span>
                      <span className="text-xs text-stone-500 ml-2">
                        for {subPricing.activeDeliveryDays} daily deliveries (₹{subPricing.costPerDelivery}/day)
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#16A34A] bg-[#E8F5E9] px-2.5 py-1 rounded-full">
                      Save {subPricing.discountPercent}%
                    </span>
                  </div>

                  {/* Duration Selector */}
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                      Choose Plan Duration:
                    </label>
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                      {subscriptionDurations.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setSelectedDuration(d.days)}
                          className={`p-3 rounded-xl border text-center transition-all ${
                            selectedDuration === d.days
                              ? 'bg-[#FCECE8] border-[#8F1D21] ring-2 ring-[#8F1D21]/20 font-bold'
                              : 'bg-[#FAF7F0] border-[#E8DFD2] text-stone-700 hover:bg-stone-50'
                          }`}
                        >
                          <span className="block text-xs sm:text-sm text-[#201B19]">{d.days} Days</span>
                          <span className="block text-[11px] text-[#16A34A]">Save {d.discountPercent}%</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Slot Pill */}
                  <div className="bg-[#FAF7F0] p-3 rounded-xl border border-[#E8DFD2] flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-stone-700">
                      <Clock size={16} className="text-[#B78332]" />
                      <span>Dawn Aarti Slot: <strong>6:00 AM – 7:30 AM Daily</strong></span>
                    </div>
                    <span className="text-[10px] font-bold text-[#16A34A]">Free Delivery</span>
                  </div>

                  {/* Main Action Button - Adds to cart and navigates to checkout */}
                  <button
                    type="button"
                    onClick={handleSetupSubscription}
                    className="w-full bg-[#8F1D21] hover:bg-[#721619] text-white font-bold py-3.5 px-6 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-sm"
                  >
                    <Repeat size={16} />
                    <span>Setup Daily Subscription (₹{subPricing.finalTotal})</span>
                  </button>

                  <p className="text-[11px] text-center text-stone-500">
                    🌸 No advance commitment. Pause or cancel anytime from your account.
                  </p>
                </div>
              )}

              {/* Mode 2: One-Time Purchase View */}
              {purchaseMode === 'one-time' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-2xl sm:text-3xl font-bold text-[#8F1D21]">
                        ₹{currentPrice}
                      </span>
                      {currentOriginalPrice > currentPrice && (
                        <span className="text-sm text-stone-400 line-through ml-2">
                          ₹{currentOriginalPrice}
                        </span>
                      )}
                      <span className="text-xs text-stone-500 block mt-0.5">
                        Inclusive of all taxes • For {selectedQty} {flower.quantityUnit}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#16A34A] bg-[#E8F5E9] px-2.5 py-1 rounded-full">
                      {flower.discountPercent}% Off
                    </span>
                  </div>

                  {/* Delivery Note */}
                  <div className="bg-[#FAF7F0] p-3 rounded-xl border border-[#E8DFD2] text-xs text-stone-700 flex items-center gap-2">
                    <Clock size={15} className="text-[#B78332] shrink-0" />
                    <span>Delivered fresh tomorrow morning at 6:00 AM – 7:30 AM.</span>
                  </div>

                  {/* Add to Cart CTA */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className={`w-full py-3.5 px-4 rounded-full font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 ${
                        isAddedToCart
                          ? 'bg-[#16A34A] text-white'
                          : 'bg-[#8F1D21] hover:bg-[#721619] text-white'
                      }`}
                    >
                      {isAddedToCart ? (
                        <>
                          <Check size={16} />
                          <span>Added to Cart!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart size={16} />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>

                    <Link
                      href="/checkout"
                      onClick={handleAddToCart}
                      className="w-full bg-[#B78332] hover:bg-[#9E6E25] text-white py-3.5 px-4 rounded-full font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 text-center"
                    >
                      <span>Buy Now</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Description & Ritual Significance */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E8DFD2] shadow-sm space-y-4">
              <h3 className="font-serif text-base font-bold text-[#201B19]">
                Ritual Significance & Devotional Use
              </h3>
              <p className="text-xs sm:text-sm text-[#706862] leading-relaxed">
                {flower.description}
              </p>

              {flower.tags && flower.tags.length > 0 && (
                <div className="pt-2 border-t border-stone-100 flex flex-wrap gap-1.5">
                  {flower.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] text-stone-500 bg-stone-100 px-2.5 py-0.5 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Flowers Section */}
        {relatedFlowers.length > 0 && (
          <div className="mt-14 sm:mt-20 pt-10 border-t border-[#E8DFD2]">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold text-[#B78332] uppercase tracking-wider block mb-1">
                  COMPLEMENTARY OFFERINGS
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#201B19]">
                  Devotees Also Offer These Blooms
                </h2>
              </div>
              <Link
                href="/flowers"
                className="text-xs sm:text-sm font-semibold text-[#8F1D21] hover:underline flex items-center gap-1"
              >
                <span>View All Flowers</span>
                <ChevronRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedFlowers.map((f) => (
                <FlowerCard key={f.id} flower={f} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
