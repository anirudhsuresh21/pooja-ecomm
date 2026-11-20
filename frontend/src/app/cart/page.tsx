'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Tag,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/mockData';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';
import { PageHeader } from '@/components/common/PageHeader';

export default function CartPage() {
  const { lang } = useLangStore();
  const { items, removeItem, updateQuantity, clearCart, subtotal, shippingCharge, total } = useCartStore();

  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [expandedKit, setExpandedKit] = useState<string | null>(null);

  const rawSubtotal = subtotal();
  const discountAmount = couponApplied ? Math.round(rawSubtotal * 0.1) : 0;
  const delivery = shippingCharge();
  const finalTotal = Math.max(0, rawSubtotal - discountAmount + delivery);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'POOJA10') {
      setCouponApplied(true);
      setCouponError(null);
    } else {
      setCouponError('Invalid coupon. Try "POOJA10" for 10% demo discount.');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF7F0]">
        <PageHeader
          breadcrumbs={[
            { label: 'Cart', href: '/cart' },
          ]}
          badge="YOUR SACRED ORDER"
          title="Shopping Cart"
          subtitle="Your pooja basket is currently waiting to be filled with sacred samagri."
        />
        <div className="pb-container py-16 text-center">
          <div className="w-20 h-20 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-5">
            <ShoppingBag size={36} />
          </div>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl mb-2" style={{ color: 'var(--maroon)' }}>
            {t('cart.empty', lang)}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 max-w-sm mx-auto mb-6">
            {t('cart.emptyDesc', lang)}. Discover our sacred diyas, authentic copper items, and customizable kits.
          </p>
          <Link href="/products" className="btn-primary text-sm py-2.5 px-6 font-semibold inline-flex items-center gap-2">
            <span>{t('cart.continueShopping', lang)}</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F0]">
      <PageHeader
        breadcrumbs={[
          { label: 'Cart', href: '/cart' },
        ]}
        badge="YOUR SACRED ORDER"
        title="Shopping Cart"
        subtitle={`Review your handpicked spiritual essentials, kits, and sacred items (${items.reduce((acc, i) => acc + i.quantity, 0)} items).`}
        rightAction={
          <button
            onClick={clearCart}
            className="text-xs text-stone-500 hover:text-red-700 transition-colors underline font-medium"
          >
            Clear Cart
          </button>
        }
      />

      <div className="pb-container py-8 sm:py-10">

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): Items List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-2xl border p-4 sm:p-6 shadow-sm divide-y divide-stone-100" style={{ borderColor: 'var(--border)' }}>
            {items.map((item) => {
              const isKit = item.type === 'kit';
              const isExpanded = expandedKit === item.id;

              return (
                <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex flex-col gap-3">
                  <div className="flex items-start gap-4">
                    {/* Item Image */}
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 shrink-0">
                      {item.imageUrl ? (
                        <Image src={item.imageUrl} alt={item.name} fill unoptimized className="object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl">
                          {isKit ? '📦' : '🪔'}
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          {isKit && (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full inline-block mb-1">
                              Custom Kit Bundle
                            </span>
                          )}
                          <h3 className="font-heading font-semibold text-sm sm:text-base text-stone-900 leading-snug">
                            {item.name}
                          </h3>
                        </div>

                        <span className="font-bold text-sm sm:text-base shrink-0" style={{ color: 'var(--saffron)' }}>
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>

                      <div className="text-xs text-stone-500 mt-0.5">
                        Unit price: {formatPrice(item.price)}
                      </div>

                      {/* Kit Components Accordion Toggle */}
                      {isKit && item.kitComponents && item.kitComponents.length > 0 && (
                        <button
                          onClick={() => setExpandedKit(isExpanded ? null : item.id)}
                          className="mt-2 text-xs font-semibold text-amber-800 flex items-center gap-1 hover:underline"
                        >
                          <span>{isExpanded ? 'Hide' : 'View'} {item.kitComponents.length} included components</span>
                          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                      )}

                      {/* Controls Row */}
                      <div className="flex items-center justify-between mt-3">
                        {/* Qty */}
                        <div className="flex items-center border border-stone-300 rounded-lg bg-stone-50">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 text-stone-600 hover:bg-stone-200 rounded-l"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 text-stone-600 hover:bg-stone-200 rounded-r"
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-stone-400 hover:text-red-600 transition-colors p-1 flex items-center gap-1 text-xs"
                        >
                          <Trash2 size={14} />
                          <span className="hidden sm:inline">{t('cart.remove', lang)}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Kit Items Box */}
                  {isKit && isExpanded && item.kitComponents && (
                    <div className="mt-2 p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-1">
                      <span className="font-bold text-stone-700 block mb-1">Kit Breakdown:</span>
                      {item.kitComponents.map((c, i) => (
                        <div key={i} className="flex justify-between text-stone-600">
                          <span>• {c.name}</span>
                          <span className="text-stone-400">Qty: {c.qty}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center text-xs pt-2">
            <Link href="/products" className="font-semibold hover:underline flex items-center gap-1" style={{ color: 'var(--maroon)' }}>
              ← {t('cart.continueShopping', lang)}
            </Link>
          </div>
        </div>

        {/* Right Column (4 cols): Order Summary */}
        <div className="lg:col-span-4 sticky top-24 space-y-4">
          <div className="bg-white p-5 sm:p-6 rounded-2xl border shadow-sm" style={{ borderColor: 'var(--border)' }}>
            <h2 className="font-heading font-bold text-lg mb-4" style={{ color: 'var(--maroon)' }}>
              {t('checkout.orderSummary', lang)}
            </h2>

            {/* Calculations */}
            <div className="space-y-2.5 text-xs text-stone-600 pb-4 border-b border-stone-200">
              <div className="flex justify-between">
                <span>{t('cart.subtotal', lang)}</span>
                <span className="font-semibold text-stone-800">{formatPrice(rawSubtotal)}</span>
              </div>

              {couponApplied && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Coupon Discount (10% POOJA10)</span>
                  <span>- {formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between items-center">
                <span>{t('cart.shipping', lang)}</span>
                <span className={delivery === 0 ? 'text-emerald-700 font-bold' : 'font-semibold text-stone-800'}>
                  {delivery === 0 ? t('cart.shippingFree', lang) : formatPrice(delivery)}
                </span>
              </div>

              {rawSubtotal < 499 ? (
                <p className="text-[11px] text-amber-800 bg-amber-50 p-2 rounded border border-amber-200">
                  Add {formatPrice(499 - rawSubtotal)} more to qualify for <strong>FREE Delivery</strong>!
                </p>
              ) : (
                <p className="text-[11px] text-emerald-800 bg-emerald-50 p-2 rounded border border-emerald-200">
                  🎉 You have unlocked <strong>FREE Pan-India Delivery</strong>!
                </p>
              )}
            </div>

            {/* Total */}
            <div className="py-4 border-b border-stone-200 flex justify-between items-baseline">
              <span className="font-heading font-bold text-base text-stone-900">{t('cart.total', lang)}</span>
              <span className="text-2xl font-extrabold" style={{ color: 'var(--saffron)' }}>
                {formatPrice(finalTotal)}
              </span>
            </div>

            {/* Coupon Code Input */}
            <form onSubmit={handleApplyCoupon} className="pt-4 pb-2">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon (e.g. POOJA10)"
                    className="w-full pl-8 pr-2 py-2 text-xs rounded-lg border bg-stone-50 focus:outline-none focus:ring-1 focus:ring-[var(--saffron)] uppercase"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3.5 py-2 text-xs font-bold rounded-lg border border-stone-300 bg-stone-100 hover:bg-stone-200 transition-colors"
                >
                  Apply
                </button>
              </div>
              {couponError && <p className="text-[10px] text-red-600 mt-1">{couponError}</p>}
              {couponApplied && <p className="text-[10px] text-emerald-700 mt-1">✓ POOJA10 applied successfully!</p>}
            </form>

            {/* Checkout Button */}
            <Link
              href="/checkout"
              className="btn-primary w-full py-3.5 mt-2 text-sm font-bold flex items-center justify-center gap-2 shadow-md"
            >
              <span>{t('cart.checkout', lang)}</span>
              <ArrowRight size={16} />
            </Link>

            {/* Micro Trust Badges */}
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-center gap-4 text-[11px] text-stone-500">
              <span className="flex items-center gap-1">
                <ShieldCheck size={14} className="text-emerald-600" /> 100% Secure
              </span>
              <span>•</span>
              <span>7-Day Return Policy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
