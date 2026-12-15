'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';
import { ProductSummaryItem } from './ProductSummaryItem';
import { CustomKitSummary } from './CustomKitSummary';
import { SubscriptionSummary } from './SubscriptionSummary';
import { PanditServiceSummary } from './PanditServiceSummary';
import { formatPrice } from '@/lib/mockData';
import type { CartItem } from '@/store/cartStore';

interface OrderSummaryProps {
  items: CartItem[];
  subtotal: number;
  shippingCharge: number;
  total: number;
  onUpdateQuantity?: (id: string, qty: number) => void;
  onRemoveItem?: (id: string) => void;
  isCollapsibleOnMobile?: boolean;
}

export function OrderSummary({
  items,
  subtotal,
  shippingCharge,
  total,
  onUpdateQuantity,
  onRemoveItem,
  isCollapsibleOnMobile = true,
}: OrderSummaryProps) {
  const [mobileExpanded, setMobileExpanded] = useState<boolean>(true);

  if (!items || items.length === 0) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-[#E8DFD2]">
        <ShoppingBag size={36} className="mx-auto text-stone-400 mb-3" />
        <h3 className="font-serif font-bold text-lg text-stone-800">Your Cart is Empty</h3>
        <p className="text-xs text-stone-500 mt-1 mb-4">Add sacred pooja essentials to proceed</p>
        <Link href="/products" className="btn-primary text-xs px-5 py-2 inline-block">
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Mobile Collapsible Header */}
      {isCollapsibleOnMobile && (
        <div className="block lg:hidden bg-white p-4 rounded-2xl border border-[#E8DFD2] shadow-2xs">
          <button
            type="button"
            onClick={() => setMobileExpanded(!mobileExpanded)}
            className="w-full flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag size={18} className="text-[#8F1D21]" />
              <span className="font-serif font-bold text-sm text-stone-900">
                Order & Booking Summary ({items.length} {items.length === 1 ? 'item' : 'items'})
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#8F1D21] text-sm">{formatPrice(total)}</span>
              {mobileExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </div>
          </button>
        </div>
      )}

      {/* Summary Container */}
      <div className={`${isCollapsibleOnMobile && !mobileExpanded ? 'hidden lg:block' : 'block'} space-y-4`}>
        {/* Desktop Header */}
        <div className="hidden lg:flex items-center justify-between pb-2 border-b border-[#E8DFD2]">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-[#8F1D21]" />
            <h3 className="font-serif font-bold text-lg text-stone-900">
              Order & Booking Summary
            </h3>
            <span className="text-xs font-semibold bg-[#FAF7F0] text-stone-600 px-2.5 py-0.5 rounded-full border border-[#E8DFD2]">
              {items.length} {items.length === 1 ? 'Item' : 'Items'}
            </span>
          </div>

          <Link
            href="/cart"
            className="text-xs font-bold text-[#8F1D21] hover:underline flex items-center gap-1"
          >
            <ArrowLeft size={13} />
            <span>Edit Cart</span>
          </Link>
        </div>

        {/* Dynamic Item Cards List */}
        <div className="space-y-3">
          {items.map((item) => {
            if (item.type === 'kit' || item.kitDetails || item.kitComponents) {
              return (
                <CustomKitSummary
                  key={item.id}
                  item={item}
                  onRemove={onRemoveItem}
                />
              );
            }

            if (item.type === 'subscription' || item.subscriptionDetails) {
              return (
                <SubscriptionSummary
                  key={item.id}
                  item={item}
                  onRemove={onRemoveItem}
                />
              );
            }

            if (item.type === 'pandit' || item.panditDetails) {
              return (
                <PanditServiceSummary
                  key={item.id}
                  item={item}
                  onRemove={onRemoveItem}
                />
              );
            }

            // Normal Product or Pandit Clothes
            return (
              <ProductSummaryItem
                key={item.id}
                item={item}
                onUpdateQuantity={onUpdateQuantity}
                onRemove={onRemoveItem}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
