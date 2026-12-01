'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Package, ArrowLeft, Clock, ShoppingBag, Truck } from 'lucide-react';
import { formatPrice } from '@/lib/mockData';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';
import { getDevoteeOrders } from '@/lib/api';
import { useUserStore } from '@/store/userStore';

interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

interface OrderRecord {
  id: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: string;
  address?: string;
  customer?: { name: string; phone: string };
  shippingAddress?: { line1: string; city: string; state: string; pincode: string };
}

export default function MyOrdersPage() {
  const { lang } = useLangStore();
  const { user } = useUserStore();
  const [orders, setOrders] = useState<OrderRecord[]>([]);

  const fetchOrders = () => {
    const localOrders: OrderRecord[] =
      typeof window !== 'undefined'
        ? JSON.parse(localStorage.getItem('pb-orders') || '[]')
        : [];

    if (!user?.phone) {
      setOrders(localOrders);
      return;
    }

    getDevoteeOrders(user.phone)
      .then((res) => {
        if (res?.orders && res.orders.length > 0) {
          const apiMapped: OrderRecord[] = res.orders.map((o: any) => ({
            id: o.orderNumber || o._id,
            date: new Date(o.createdAt).toISOString().split('T')[0],
            items: o.items.map((it: any) => ({ name: it.name, qty: it.qty, price: it.price })),
            subtotal: o.pricing?.subtotal || 0,
            shipping: o.pricing?.deliveryCharge || 0,
            total: o.pricing?.finalTotal || 0,
            status: o.status?.toLowerCase() || 'confirmed',
            customer: o.customer,
            shippingAddress: o.shippingAddress,
          }));
          const seen = new Set(apiMapped.map((m) => m.id));
          const remainingLocal = localOrders.filter((l) => !seen.has(l.id));
          setOrders([...apiMapped, ...remainingLocal]);
        } else {
          setOrders(localOrders);
        }
      })
      .catch(() => setOrders(localOrders));
  };

  useEffect(() => {
    fetchOrders();

    const handleSync = () => fetchOrders();
    window.addEventListener('pb-order-status-updated', handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener('pb-order-status-updated', handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, [user]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">● Delivered</span>;
      case 'shipped':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">● In Transit / Shipped</span>;
      case 'confirmed':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">● Confirmed (Demo)</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 text-stone-700">● {status}</span>;
    }
  };

  return (
    <div className="pb-container py-8 sm:py-12 max-w-4xl mx-auto">
      <div className="mb-6">
        <Link href="/account" className="text-xs font-semibold text-stone-500 hover:text-stone-800 flex items-center gap-1 mb-2">
          <ArrowLeft size={14} /> Back to My Account
        </Link>
        <h1 className="font-heading font-bold text-2xl sm:text-3xl" style={{ color: 'var(--maroon)' }}>
          {t('account.orders', lang)} ({orders.length})
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Review previous offerings, track shipment status, and check demo purchase details
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border" style={{ borderColor: 'var(--border)' }}>
          <Package size={40} className="mx-auto text-stone-300 mb-3" />
          <h2 className="font-heading font-bold text-base text-stone-800 mb-1">No Orders Found</h2>
          <p className="text-xs text-stone-500 mb-5">You haven't placed any demo orders yet.</p>
          <Link href="/products" className="btn-primary text-xs py-2 px-5">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((ord) => {
            const dest =
              ord.address ||
              (ord.shippingAddress
                ? `${ord.shippingAddress.line1}, ${ord.shippingAddress.city}`
                : 'Noida, UP');

            return (
              <div
                key={ord.id}
                className="bg-white rounded-2xl border p-5 sm:p-6 shadow-sm space-y-4"
                style={{ borderColor: 'var(--border)' }}
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-stone-100 gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-50 text-[var(--maroon)] flex items-center justify-center font-bold text-xs shrink-0">
                      📦
                    </div>
                    <div>
                      <span className="font-mono font-bold text-sm text-stone-900 block">{ord.id}</span>
                      <span className="text-[11px] text-stone-400 flex items-center gap-1">
                        <Clock size={11} /> Placed on {ord.date}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    {getStatusBadge(ord.status)}
                    <span className="font-bold text-base" style={{ color: 'var(--saffron)' }}>
                      {formatPrice(ord.total)}
                    </span>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-2 text-xs text-stone-700">
                  {ord.items && ord.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <span>• {it.name} <span className="text-stone-400">×{it.qty}</span></span>
                      <span className="font-semibold text-stone-900">{formatPrice(it.price * it.qty)}</span>
                    </div>
                  ))}
                </div>

                {/* Footer Meta & Track CTA */}
                <div className="pt-3 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-stone-500 gap-3">
                  <span>Shipping Address: {dest}</span>
                  <Link
                    href={`/account/orders/${ord.id}`}
                    className="btn-primary text-xs py-1.5 px-3.5 rounded-xl font-bold flex items-center gap-1.5 self-start sm:self-auto shadow-2xs"
                  >
                    <Truck size={13} />
                    <span>Track Status & Invoice →</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
