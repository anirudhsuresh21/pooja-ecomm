'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Package,
  Clock,
  Truck,
  CheckCircle2,
  XCircle,
  Printer,
  ArrowLeft,
  ShieldCheck,
  MapPin,
  Calendar,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { trackOrderLive, cancelDevoteeOrder } from '@/lib/api';
import { PageHeader } from '@/components/common/PageHeader';
import { formatPrice } from '@/lib/mockData';
import { useUserStore } from '@/store/userStore';

interface OrderItem {
  name: string;
  qty: number;
  price: number;
  type?: string;
  variant?: string;
}

interface Milestone {
  step: number;
  title: string;
  description: string;
  completed: boolean;
  current: boolean;
  timestamp?: string;
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function OrderTrackingAndInvoicePage({ params }: PageProps) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { user } = useUserStore();

  const [order, setOrder] = useState<any>(null);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState('Change of family Muhurat');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const orderId = resolvedParams.id;

  const computeMilestonesForStatus = (status: string) => {
    const isCancelled = status === 'Cancelled';
    const isDelivered = ['Delivered', 'Completed'].includes(status);
    const isDispatched = ['Dispatched', 'Delivered', 'Completed'].includes(status);
    const isConfirmed = ['Confirmed', 'Dispatched', 'Delivered', 'Completed'].includes(status);

    if (isCancelled) {
      return [
        { step: 1, title: 'Order Placed', description: 'Sacred order consecrated and recorded', completed: true, current: false },
        { step: 2, title: 'Order Cancelled', description: 'Order was cancelled. Dakshina refund initiated.', completed: true, current: true },
      ];
    }

    return [
      { step: 1, title: 'Order Placed', description: 'Sacred order consecrated and recorded', completed: true, current: status === 'Pending' },
      { step: 2, title: 'Confirmed & Muhurat Checked', description: 'Samagri inventory allocated and verified', completed: isConfirmed, current: status === 'Confirmed' },
      { step: 3, title: 'Consecrated & Packed', description: 'Packaged in aroma-sealed auspicious boxes', completed: isDispatched, current: false },
      { step: 4, title: 'Dispatched / In Transit', description: 'Courier partner en route with doorstep delivery', completed: isDispatched, current: status === 'Dispatched' },
      { step: 5, title: 'Delivered / Ritual Completed', description: 'Doorstep altar delivery accomplished', completed: isDelivered, current: isDelivered },
    ];
  };

  const loadOrder = () => {
    trackOrderLive(orderId)
      .then((res) => {
        if (res?.success && res.order) {
          setOrder(res.order);
          setMilestones(res.milestones && res.milestones.length > 0 ? res.milestones : computeMilestonesForStatus(res.order.status || 'Confirmed'));
        }
      })
      .catch(() => {
        // Fallback to localStorage or mock order
        if (typeof window !== 'undefined') {
          const localOrders = JSON.parse(localStorage.getItem('pb-orders') || '[]');
          const found = localOrders.find((o: any) => o.id === orderId || o.orderNumber === orderId);
          if (found) {
            setOrder(found);
            setMilestones(computeMilestonesForStatus(found.status || 'Confirmed'));
          } else {
            // Default fallback order record
            const fallbackOrder = {
              orderNumber: orderId,
              createdAt: new Date().toISOString(),
              customer: { name: user?.name || 'Devotee', phone: user?.phone || '' },
              shippingAddress: { line1: 'Delivery Mandir / Home', city: 'Delhi NCR', state: 'Delhi', pincode: '110001' },
              deliveryPreferences: { preferredDate: '2026-12-01', preferredTimeSlot: 'Morning Muhurat (07:00 AM – 09:30 AM)' },
              items: [
                { name: 'Pure Brass Akhand Diya (Medium)', price: 499, qty: 1, type: 'product' },
                { name: 'Shuddha Desi Cow Ghee (500ml)', price: 520, qty: 1, type: 'product' },
              ],
              pricing: { subtotal: 1019, discount: 0, deliveryCharge: 0, taxes: 0, finalTotal: 1019 },
              status: 'Confirmed',
              paymentStatus: 'Paid (Simulated Demo)',
            };
            setOrder(fallbackOrder);
            setMilestones(computeMilestonesForStatus('Confirmed'));
          }
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOrder();

    // Real-time synchronization listeners for status updates from Admin or another tab
    const handleStatusSync = (e: any) => {
      if (!e.detail || e.detail.orderId === orderId) {
        if (e.detail?.status) {
          setOrder((prev: any) => prev ? { ...prev, status: e.detail.status } : prev);
          setMilestones(computeMilestonesForStatus(e.detail.status));
        }
        loadOrder();
      }
    };

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'pb-orders') {
        loadOrder();
      }
    };

    window.addEventListener('pb-order-status-updated', handleStatusSync);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('pb-order-status-updated', handleStatusSync);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [orderId]);

  const handleCancelOrder = async () => {
    setCancelling(true);
    try {
      await cancelDevoteeOrder(orderId, cancelReason);
      setStatusNotice('Your order has been cancelled successfully. Any simulated dakshina has been refunded.');
      setCancelModalOpen(false);
      loadOrder();
    } catch (err: any) {
      setStatusNotice(err.message || 'Failed to cancel order.');
    } finally {
      setCancelling(false);
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  if (loading || !order) {
    return (
      <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center text-xs text-stone-500">
        Loading Order Details & Live Tracking...
      </div>
    );
  }

  const isCancelled = order.status === 'Cancelled';
  const canCancel = ['Pending', 'Confirmed'].includes(order.status) && !isCancelled;

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#201B19]">
      {/* Screen Header (Hidden on Print) */}
      <div className="print:hidden">
        <PageHeader
          breadcrumbs={[
            { label: 'My Account', href: '/account' },
            { label: 'Order History', href: '/account/orders' },
            { label: order.orderNumber || order.id, href: '#' },
          ]}
          eyebrow="LIVE CONSECRATED TRACKING • आदेश स्थिति एवं रसीद"
          title={`Order #${order.orderNumber || order.id}`}
          subtitle="Real-time Vedic fulfillment status, delivery Muhurat, and official tax invoice."
        />
      </div>

      <div className="pb-container py-8 sm:py-12 max-w-4xl mx-auto space-y-8">
        {/* Navigation & Actions (Hidden on Print) */}
        <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            href="/account/orders"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#8F1D21]"
          >
            <ArrowLeft size={14} />
            <span>Back to All Orders</span>
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="py-2 px-4 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-xs font-bold text-stone-700 flex items-center gap-1.5 shadow-xs"
            >
              <Printer size={14} />
              <span>Print Tax Invoice (PDF)</span>
            </button>

            {canCancel && (
              <button
                onClick={() => setCancelModalOpen(true)}
                className="py-2 px-4 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-xs font-bold text-red-700 flex items-center gap-1.5"
              >
                <XCircle size={14} />
                <span>Cancel Order</span>
              </button>
            )}
          </div>
        </div>

        {/* Status Notice */}
        {statusNotice && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium print:hidden">
            {statusNotice}
          </div>
        )}

        {/* ── 1. LIVE ORDER TRACKING STEPPER (Hidden on Print) ── */}
        {!isCancelled ? (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD2] shadow-sm space-y-6 print:hidden">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-[#B78332] uppercase tracking-wider block mb-1">
                  ORDER FULFILLMENT TIMELINE
                </span>
                <h3 className="font-serif font-bold text-xl text-stone-900">
                  Current Status: <span className="text-[#8F1D21]">{order.status}</span>
                </h3>
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                <ShieldCheck size={14} /> Consecrated Handling
              </span>
            </div>

            {/* Stepper Progress */}
            <div className="relative pt-4 pb-2">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
                {milestones.map((m, idx) => (
                  <div key={m.step} className="flex md:flex-col items-center md:text-center gap-3 md:gap-2">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-all ${
                        m.completed
                          ? 'bg-[#16A34A] text-white shadow-md'
                          : m.current
                          ? 'bg-[#8F1D21] text-white ring-4 ring-[#8F1D21]/20 animate-pulse'
                          : 'bg-stone-100 text-stone-400 border border-stone-200'
                      }`}
                    >
                      {m.completed ? <CheckCircle2 size={20} /> : m.step}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-stone-900">{m.title}</h4>
                      <p className="text-[10px] text-stone-500 leading-tight mt-0.5">{m.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-red-50 rounded-3xl p-6 border border-red-200 text-red-800 space-y-2 print:hidden">
            <div className="flex items-center gap-2 font-bold text-base">
              <AlertTriangle size={18} />
              <span>This order has been cancelled</span>
            </div>
            <p className="text-xs text-red-700">
              Devotee cancellation confirmed. Items have been released back to sacred inventory and simulated payments refunded.
            </p>
          </div>
        )}

        {/* ── 2. OFFICIAL TAX INVOICE & SACRED RECEIPT (Printable & Screen) ── */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8DFD2] shadow-sm space-y-8 print:border-none print:shadow-none print:p-0">
          {/* Invoice Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-stone-200">
            <div>
              <div className="font-serif font-black text-2xl sm:text-3xl text-[#8F1D21] tracking-tight">
                पूजा भंडार • Pooja Bhandar
              </div>
              <p className="text-[11px] text-stone-500 mt-1">
                Har Pooja Ka Aadhar • Sacred Religious E-Commerce & Vedic Seva
              </p>
              <p className="text-[10px] text-stone-400">
                GSTIN: 09AAECP1080P1Z4 • CIN: U52100UP2026PTC108108
              </p>
            </div>

            <div className="sm:text-right space-y-1 text-xs">
              <span className="font-serif font-bold text-lg text-stone-900 block">
                TAX INVOICE & RECEIPT
              </span>
              <p className="font-mono text-stone-600 font-bold">
                Invoice No: {order.orderNumber || order.id}
              </p>
              <p className="text-stone-500">
                Date:{' '}
                {new Date(order.createdAt || Date.now()).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
              <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Payment: {order.paymentStatus || 'Paid (Demo)'}
              </span>
            </div>
          </div>

          {/* Devotee & Shipping Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-stone-700 pb-6 border-b border-stone-100">
            <div>
              <span className="font-bold text-stone-900 uppercase tracking-wider block mb-1 text-[10px]">
                BILLED & SHIPPED TO:
              </span>
              <p className="font-bold text-sm text-stone-900">{order.customer?.name || 'Devotee Family'}</p>
              <p className="text-stone-600">{order.customer?.phone}</p>
              {order.customer?.email && <p className="text-stone-500">{order.customer.email}</p>}
              <p className="text-stone-600 mt-1 leading-relaxed">
                {order.shippingAddress?.line1}
                {order.shippingAddress?.line2 ? `, ${order.shippingAddress.line2}` : ''}
                <br />
                {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}
              </p>
            </div>

            <div className="sm:text-right">
              <span className="font-bold text-stone-900 uppercase tracking-wider block mb-1 text-[10px]">
                MUHURAT & DELIVERY INSTRUCTIONS:
              </span>
              <p className="text-stone-800 font-semibold">
                Date: {order.deliveryPreferences?.preferredDate || 'Auspicious Next Morning'}
              </p>
              <p className="text-stone-600">
                Slot: {order.deliveryPreferences?.preferredTimeSlot || 'Morning Muhurat (07:00 AM – 09:30 AM)'}
              </p>
              {order.deliveryPreferences?.deliveryInstructions && (
                <p className="text-stone-500 italic mt-1">
                  Note: {order.deliveryPreferences.deliveryInstructions}
                </p>
              )}
            </div>
          </div>

          {/* Itemized Table */}
          <div>
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FAF7F0] border-y border-[#E8DFD2] text-[11px] font-bold text-stone-800">
                  <th className="py-2.5 px-3">Item Description</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3 text-center">Qty</th>
                  <th className="py-2.5 px-3 text-right">Unit Price</th>
                  <th className="py-2.5 px-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700">
                {(order.items || []).map((item: any, i: number) => (
                  <tr key={i}>
                    <td className="py-3 px-3">
                      <p className="font-bold text-stone-900">{item.name}</p>
                      {item.variant && (
                        <span className="text-[10px] text-stone-500">Variant: {item.variant}</span>
                      )}
                    </td>
                    <td className="py-3 px-3 capitalize text-stone-500">{item.type || 'Pooja Samagri'}</td>
                    <td className="py-3 px-3 text-center font-bold">{item.qty || item.quantity || 1}</td>
                    <td className="py-3 px-3 text-right">{formatPrice(item.price)}</td>
                    <td className="py-3 px-3 text-right font-bold text-stone-900">
                      {formatPrice((item.price || 0) * (item.qty || item.quantity || 1))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Price Summary Calculation */}
          <div className="pt-4 border-t border-stone-200 flex justify-end">
            <div className="w-72 space-y-2 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal:</span>
                <span className="font-semibold text-stone-900">
                  {formatPrice(order.pricing?.subtotal || 0)}
                </span>
              </div>
              {(order.pricing?.discount || 0) > 0 && (
                <div className="flex justify-between text-[#16A34A] font-medium">
                  <span>Devotional Discount:</span>
                  <span>-{formatPrice(order.pricing.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <span>Sacred Doorstep Delivery:</span>
                <span>
                  {order.pricing?.deliveryCharge === 0 ? 'FREE' : formatPrice(order.pricing?.deliveryCharge || 0)}
                </span>
              </div>
              <div className="flex justify-between text-stone-500 text-[11px]">
                <span>Taxes (GST Included):</span>
                <span>₹0.00</span>
              </div>
              <div className="pt-2 border-t border-stone-200 flex justify-between font-serif font-black text-base text-[#8F1D21]">
                <span>Total Amount Paid:</span>
                <span>{formatPrice(order.pricing?.finalTotal || order.total || 0)}</span>
              </div>
            </div>
          </div>

          {/* Invoice Footer Seal */}
          <div className="pt-8 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-stone-500">
            <div className="flex items-center gap-2 text-emerald-800 font-semibold">
              <ShieldCheck size={16} className="text-emerald-600" />
              <span>Certified 100% Shuddha & Consecrated Sacred Ritual Materials</span>
            </div>
            <p className="text-center sm:text-right">
              Thank you for choosing Pooja Bhandar. May the divine blessings always be with your family.
            </p>
          </div>
        </div>
      </div>

      {/* Cancel Order Confirmation Modal */}
      {cancelModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-[#E8DFD2] shadow-2xl space-y-4">
            <div className="flex items-center gap-2.5 text-red-600 font-serif font-bold text-lg">
              <AlertTriangle size={20} />
              <span>Cancel Order Confirmation</span>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              Are you sure you wish to cancel Order <strong>#{order.orderNumber || order.id}</strong>? Reserved inventory will be restocked immediately.
            </p>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Reason for Cancellation</label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full p-2 text-xs border border-stone-200 rounded-xl"
              >
                <option value="Change of family Muhurat">Change of family Muhurat / Date</option>
                <option value="Ordered duplicate items">Ordered duplicate samagri</option>
                <option value="Pooja ceremony postponed">Ceremony postponed</option>
                <option value="Other">Other personal reason</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCancelModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-stone-600 hover:text-stone-900"
              >
                Keep Order
              </button>
              <button
                type="button"
                disabled={cancelling}
                onClick={handleCancelOrder}
                className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs disabled:opacity-50"
              >
                {cancelling ? 'Cancelling...' : 'Confirm Cancellation'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
