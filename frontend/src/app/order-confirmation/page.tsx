'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, PackageCheck, ArrowRight, ShieldAlert, ShoppingBag } from 'lucide-react';
import { formatPrice } from '@/lib/mockData';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

interface OrderRecord {
  id: string;
  date: string;
  items: { productId: string; name: string; price: number; qty: number; type: string }[];
  customer: { name: string; phone: string; email?: string };
  shippingAddress: { line1: string; line2?: string; city: string; state: string; pincode: string };
  subtotal: number;
  shipping: number;
  total: number;
  status: string;
}

function OrderConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams?.get('id');
  const { lang } = useLangStore();
  const [order, setOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && orderId) {
      const orders: OrderRecord[] = JSON.parse(localStorage.getItem('pb-orders') || '[]');
      const found = orders.find((o) => o.id === orderId);
      if (found) {
        setOrder(found);
      }
    }
  }, [orderId]);

  return (
    <div className="pb-container py-10 sm:py-16 max-w-3xl mx-auto">
      {/* Success Badge & Headline */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 shadow-sm animate-bounce">
          <CheckCircle2 size={40} />
        </div>
        <span className="pb-badge pb-badge-gold mb-2 inline-block">
          🕉 जय श्री राम • Har Har Mahadev
        </span>
        <h1 className="font-heading font-bold text-2xl sm:text-4xl" style={{ color: 'var(--maroon)' }}>
          {t('order.confirmed', lang)}
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-2">
          Thank you for choosing Pooja Bhandar for your sacred offerings.
        </p>
      </div>

      {/* Demo Warning Box */}
      <div className="mb-8 p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs sm:text-sm flex items-start gap-3">
        <ShieldAlert size={20} className="text-amber-700 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block mb-0.5">Demonstration Notice:</span>
          {t('order.demoNote', lang)} Your demo order has been stored locally in your browser storage.
        </div>
      </div>

      {/* Order Details Card */}
      <div className="bg-white rounded-2xl border p-5 sm:p-8 shadow-sm space-y-6" style={{ borderColor: 'var(--border)' }}>
        {/* Order Meta Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-200 gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
              {t('order.id', lang)}
            </span>
            <span className="font-mono font-bold text-base sm:text-lg text-stone-900">
              {orderId || 'PB-2026-DEMO'}
            </span>
          </div>
          <div className="sm:text-right">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
              Status
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
              ● Confirmed (Demo)
            </span>
          </div>
        </div>

        {/* Ordered Items */}
        <div>
          <h2 className="font-heading font-bold text-sm uppercase tracking-wide text-stone-700 mb-3">
            Ordered Items
          </h2>
          {order && order.items && order.items.length > 0 ? (
            <div className="space-y-2.5 divide-y divide-stone-100">
              {order.items.map((item, idx) => (
                <div key={idx} className="pt-2 first:pt-0 flex justify-between items-center text-xs sm:text-sm">
                  <div>
                    <span className="font-semibold text-stone-800 block">{item.name}</span>
                    <span className="text-xs text-stone-400">Qty: {item.qty} × {formatPrice(item.price)}</span>
                  </div>
                  <span className="font-bold text-stone-900">{formatPrice(item.price * item.qty)}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs text-stone-500 py-2">
              Brass Pooja Thali Set & Daily Samagri Bundle
            </div>
          )}
        </div>

        {/* Shipping Destination */}
        {order && order.shippingAddress && (
          <div className="pt-4 border-t border-stone-200 text-xs sm:text-sm">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wide text-stone-700 mb-2">
              Delivery Destination
            </h3>
            <p className="font-semibold text-stone-800">{order.customer.name} ({order.customer.phone})</p>
            <p className="text-stone-600">
              {order.shippingAddress.line1}, {order.shippingAddress.line2 ? `${order.shippingAddress.line2}, ` : ''}
              {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
            </p>
          </div>
        )}

        {/* Payment Summary */}
        <div className="pt-4 border-t border-stone-200 flex justify-between items-center text-sm">
          <span className="font-heading font-bold text-stone-800">Total Paid (Demo):</span>
          <span className="text-2xl font-extrabold" style={{ color: 'var(--saffron)' }}>
            {formatPrice(order?.total || 1748)}
          </span>
        </div>
      </div>

      {/* Bottom Navigation CTAs */}
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/account/orders" className="btn-secondary text-xs sm:text-sm py-2.5 px-6 font-semibold flex items-center justify-center gap-2">
          <PackageCheck size={16} />
          <span>{t('order.viewOrder', lang)}</span>
        </Link>
        <Link href="/products" className="btn-primary text-xs sm:text-sm py-2.5 px-6 font-semibold flex items-center justify-center gap-2">
          <ShoppingBag size={16} />
          <span>{t('order.continueShopping', lang)}</span>
        </Link>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="pb-container py-16 text-center">Loading order confirmation...</div>}>
      <OrderConfirmationContent />
    </Suspense>
  );
}
