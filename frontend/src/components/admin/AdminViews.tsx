'use client';

import React, { useState } from 'react';
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  MoreHorizontal,
  IndianRupee,
  Package,
  Truck,
  CheckCircle,
  Clock,
  Users,
  Calendar,
  Flower2,
  Layers,
  Megaphone,
  Trash2,
  Plus,
  Activity,
  Settings as SettingsIcon,
  HelpCircle,
  Phone,
  Mail,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import { formatPrice } from '@/lib/mockData';
import { SalesPerformanceChart, SalesPoint } from './AdminCharts';

export function getInitials(name?: string) {
  if (!name) return 'DV';
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || 'DV';
}

export function PaymentBadge({ status }: { status?: string }) {
  if (status === 'Paid') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
        ✓ Verified
      </span>
    );
  }
  if (status === 'Refunded') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200/70">
        Refunded
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/70">
      Pending
    </span>
  );
}

export function FulfillmentBadge({ status }: { status?: string }) {
  const s = status || 'Confirmed';
  const styles: Record<string, string> = {
    Confirmed: 'bg-[#FAF7F0] text-[#8F1D21] border-[#F4D0C8]',
    Pending: 'bg-amber-50 text-amber-800 border-amber-200/80',
    Packed: 'bg-purple-50 text-purple-800 border-purple-200/80',
    Dispatched: 'bg-orange-50 text-orange-800 border-orange-200/80',
    Delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    Cancelled: 'bg-rose-50 text-rose-700 border-rose-200/80',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${styles[s] || styles.Confirmed}`}>
      {s}
    </span>
  );
}

/* ── 1. NOTIFICATIONS VIEW ── */
export function NotificationsView({
  notifications,
  onNavigate,
}: {
  notifications: Array<{ id: string; type: string; title: string; subtitle: string; targetTab: string }>;
  onNavigate: (tab: string) => void;
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs overflow-hidden">
      <div className="p-6 border-b border-[#FAF7F0]">
        <h2 className="font-serif font-bold text-lg text-[#201B19]">Operational notifications</h2>
        <p className="text-xs text-[#8C7E74] mt-0.5">Current exceptions derived from your live database records</p>
      </div>
      {notifications.length === 0 ? (
        <div className="p-10 text-center text-xs text-[#8C7E74]">
          All operational queues are clear. No pending exceptions.
        </div>
      ) : (
        <div className="divide-y divide-[#FAF7F0]">
          {notifications.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => onNavigate(n.targetTab)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#FAF7F0]/70 transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    n.type === 'payment'
                      ? 'bg-amber-50 text-amber-700'
                      : n.type === 'out_of_stock'
                      ? 'bg-rose-50 text-rose-700'
                      : 'bg-[#FAF7F0] text-[#8F5B1E]'
                  }`}
                >
                  {n.type === 'payment' ? <IndianRupee size={16} /> : <Package size={16} />}
                </div>
                <div>
                  <p className="text-xs font-bold text-[#201B19]">{n.title}</p>
                  <p className="text-[11px] text-[#8C7E74] mt-0.5">{n.subtitle}</p>
                </div>
              </div>
              <ArrowRight size={15} className="text-[#8C7E74]" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── 2. ORDERS MANAGEMENT VIEW ── */
export function OrdersView({
  orders,
  onInspectOrder,
  onQuickStatus,
  initialFilter = 'all',
}: {
  orders: any[];
  onInspectOrder: (ord: any) => void;
  onQuickStatus: (orderId: string, status: string) => void;
  initialFilter?: string;
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState(initialFilter);

  const filtered = orders.filter((o) => {
    if (statusFilter !== 'all' && o.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const idMatch = (o.orderNumber || o.id || '').toLowerCase().includes(q);
      const nameMatch = (o.customer?.name || '').toLowerCase().includes(q);
      const phoneMatch = (o.customer?.phone || '').includes(q);
      if (!idMatch && !nameMatch && !phoneMatch) return false;
    }
    return true;
  });

  return (
    <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs overflow-hidden">
      <div className="p-6 border-b border-[#FAF7F0] space-y-4">
        <div>
          <h2 className="font-serif font-bold text-lg text-[#201B19]">Order management</h2>
          <p className="text-xs text-[#8C7E74]">Up to 150 latest orders from MongoDB</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7E74]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order ID or customer..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]/60 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#68171B]"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 rounded-xl border border-[#E8DFD2] bg-white text-xs font-semibold text-[#201B19] focus:outline-none"
          >
            <option value="all">All fulfillment statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Packed">Packed</option>
            <option value="Dispatched">Dispatched</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF7F0] text-[#7C6F66] text-[11px] font-semibold border-b border-[#E8DFD2]">
            <tr>
              <th className="py-3 px-6">Order ID</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Payment</th>
              <th className="py-3 px-4">Fulfillment</th>
              <th className="py-3 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#FAF7F0]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-[#8C7E74]">
                  No orders match your current filters.
                </td>
              </tr>
            ) : (
              filtered.map((ord) => {
                const oid = ord.orderNumber || ord.id || ord._id;
                const amount = ord.pricing?.finalTotal ?? ord.total ?? 0;
                return (
                  <tr key={oid} className="hover:bg-[#FAF7F0]/50 transition-colors">
                    <td className="py-3.5 px-6">
                      <button
                        type="button"
                        onClick={() => onInspectOrder(ord)}
                        className="font-mono font-semibold text-[#201B19] hover:text-[#68171B] cursor-pointer block"
                      >
                        {oid}
                      </button>
                      <span className="text-[10px] text-[#8C7E74]">
                        {ord.createdAt ? new Date(ord.createdAt).toISOString().split('T')[0] : ord.date || 'Live'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-full bg-[#FAF7F0] text-[#68171B] text-[10px] font-bold flex items-center justify-center shrink-0">
                          {getInitials(ord.customer?.name)}
                        </span>
                        <div>
                          <span className="font-semibold text-[#201B19] block">{ord.customer?.name || 'Devotee'}</span>
                          <span className="text-[10px] text-[#8C7E74]">{ord.customer?.phone || ''}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#201B19]">{formatPrice(amount)}</td>
                    <td className="py-3.5 px-4">
                      <PaymentBadge status={ord.paymentStatus} />
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={ord.status || 'Confirmed'}
                        onChange={(e) => onQuickStatus(oid, e.target.value)}
                        className="px-2.5 py-1 rounded-full text-[11px] font-semibold border border-[#E8DFD2] bg-white text-[#201B19] cursor-pointer focus:outline-none"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Packed">Packed</option>
                        <option value="Dispatched">Dispatched</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => onInspectOrder(ord)}
                        className="p-1.5 rounded-lg hover:bg-[#FAF7F0] text-[#7C6F66] hover:text-[#201B19] cursor-pointer"
                        title="Open Order Inspector"
                      >
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── 3. PANDIT BOOKINGS VIEW ── */
export function BookingsView({
  bookings,
  pandits,
  onInspectOrder,
}: {
  bookings: any[];
  pandits: any[];
  onInspectOrder: (ord: any) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs overflow-hidden">
        <div className="p-6 border-b border-[#FAF7F0] flex items-center justify-between">
          <div>
            <h2 className="font-serif font-bold text-lg text-[#201B19]">Vedic Pandit Bookings ({bookings.length})</h2>
            <p className="text-xs text-[#8C7E74]">Ceremony & Muhurat reservations synced from checkout orders</p>
          </div>
        </div>
        {bookings.length === 0 ? (
          <div className="p-10 text-center text-xs text-[#8C7E74]">
            No pandit ceremony bookings recorded in the current period.
          </div>
        ) : (
          <div className="divide-y divide-[#FAF7F0]">
            {bookings.map((b) => {
              const panditItem = (b.items || []).find((i: any) => i.type === 'pandit') || b.items?.[0];
              return (
                <div key={b.orderNumber || b._id} className="px-6 py-4 flex items-center justify-between text-xs hover:bg-[#FAF7F0]/50">
                  <div>
                    <p className="font-bold text-[#201B19]">{panditItem?.name || 'Vedic Ceremony'}</p>
                    <p className="text-[#8C7E74] mt-0.5">
                      Devotee: {b.customer?.name} ({b.customer?.phone}) · {b.deliveryPreferences?.preferredDate || 'Scheduled'} · {b.deliveryPreferences?.preferredTimeSlot || 'Morning Muhurat'}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <FulfillmentBadge status={b.status} />
                    <button
                      type="button"
                      onClick={() => onInspectOrder(b)}
                      className="text-[#68171B] font-bold hover:underline cursor-pointer"
                    >
                      Inspect →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs p-6 space-y-4">
        <h3 className="font-serif font-bold text-base text-[#201B19]">Verified Vedic Acharyas ({pandits.length})</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pandits.map((p) => (
            <div key={p._id || p.id} className="p-4 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]/50 flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#431217] text-[#E5B56A] font-serif font-bold flex items-center justify-center shrink-0">
                {getInitials(p.name)}
              </div>
              <div className="text-xs space-y-1">
                <p className="font-bold text-[#201B19]">{p.name}</p>
                <p className="text-[#8C7E74]">{p.location} · ★ {p.rating || 4.9}</p>
                <p className="font-semibold text-[#68171B]">Dakshina from {formatPrice(p.startingDakshina || p.price || 1100)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── 4. FLOWER SUBSCRIPTIONS VIEW ── */
export function SubscriptionsView({
  subscriptions,
  onUpdateStatus,
}: {
  subscriptions: any[];
  onUpdateStatus: (id: string, status: 'active' | 'paused' | 'cancelled') => void;
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs overflow-hidden">
      <div className="p-6 border-b border-[#FAF7F0]">
        <h2 className="font-serif font-bold text-lg text-[#201B19]">Daily Flower Subscriptions ({subscriptions.length})</h2>
        <p className="text-xs text-[#8C7E74]">Dawn-harvested pushpa plans & delivery schedules</p>
      </div>
      {subscriptions.length === 0 ? (
        <div className="p-10 text-center text-xs text-[#8C7E74]">No active flower subscriptions found in database.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF7F0] text-[#7C6F66] text-[11px] font-semibold border-b border-[#E8DFD2]">
              <tr>
                <th className="py-3 px-6">Subscription</th>
                <th className="py-3 px-4">Devotee</th>
                <th className="py-3 px-4">Flower Plan</th>
                <th className="py-3 px-4">Frequency</th>
                <th className="py-3 px-4">Rate</th>
                <th className="py-3 px-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FAF7F0]">
              {subscriptions.map((sub) => {
                const sid = sub.subscriptionNumber || sub._id || sub.id;
                return (
                  <tr key={sid} className="hover:bg-[#FAF7F0]/50">
                    <td className="py-3.5 px-6 font-mono font-bold text-[#68171B]">{sid}</td>
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-[#201B19] block">{sub.customer?.name || sub.deliveryAddress?.fullName || 'Devotee'}</span>
                      <span className="text-[10px] text-[#8C7E74]">{sub.customer?.phone || sub.deliveryAddress?.phone || ''}</span>
                    </td>
                    <td className="py-3.5 px-4 font-medium">{sub.flowerName || sub.productName} ({sub.dailyGrams || sub.quantity || 250}g)</td>
                    <td className="py-3.5 px-4 capitalize">{sub.frequency || 'daily'}</td>
                    <td className="py-3.5 px-4 font-bold">{formatPrice(sub.pricePerDelivery || 39)}/day</td>
                    <td className="py-3.5 px-6 text-right">
                      <select
                        value={sub.status || 'active'}
                        onChange={(e) => onUpdateStatus(sid, e.target.value as any)}
                        className="px-2.5 py-1 rounded-full text-[11px] font-semibold border border-[#E8DFD2] bg-white cursor-pointer"
                      >
                        <option value="active">Active</option>
                        <option value="paused">Paused</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ── 5. SHIPPING & DELIVERY VIEW ── */
export function ShippingDeliveryView({
  orders,
  onInspectOrder,
  onQuickStatus,
}: {
  orders: any[];
  onInspectOrder: (ord: any) => void;
  onQuickStatus: (orderId: string, status: string) => void;
}) {
  const queue = orders.filter((o) => ['Confirmed', 'Packed', 'Dispatched'].includes(o.status));
  return (
    <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs overflow-hidden">
      <div className="p-6 border-b border-[#FAF7F0]">
        <h2 className="font-serif font-bold text-lg text-[#201B19]">Shipping & Dispatch Queue ({queue.length})</h2>
        <p className="text-xs text-[#8C7E74]">Orders confirmed, packed, or currently in transit</p>
      </div>
      {queue.length === 0 ? (
        <div className="p-10 text-center text-xs text-[#8C7E74]">No shipments currently awaiting dispatch.</div>
      ) : (
        <div className="divide-y divide-[#FAF7F0]">
          {queue.map((ord) => {
            const oid = ord.orderNumber || ord.id;
            return (
              <div key={oid} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[#68171B]">{oid}</span>
                    <FulfillmentBadge status={ord.status} />
                  </div>
                  <p className="text-[#8C7E74] mt-1">
                    {ord.customer?.name} · {ord.shippingAddress?.city || 'India'} · Carrier: {ord.courierPartner || 'Blue Dart Express'} {ord.trackingNumber ? `(${ord.trackingNumber})` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {ord.status !== 'Dispatched' && (
                    <button
                      type="button"
                      onClick={() => onQuickStatus(oid, 'Dispatched')}
                      className="px-3 py-1.5 rounded-xl bg-[#8F1D21] text-white font-bold cursor-pointer"
                    >
                      Mark Dispatched
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onInspectOrder(ord)}
                    className="px-3 py-1.5 rounded-xl border border-[#E8DFD2] font-semibold text-[#201B19] hover:border-[#68171B] cursor-pointer"
                  >
                    Assign AWB
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ── 6. PRODUCTS & POOJA KITS VIEW ── */
export function ProductsView({
  products,
  title,
  subtitle,
  onAdjustStock,
}: {
  products: any[];
  title: string;
  subtitle: string;
  onAdjustStock: (id: string, newStock: number) => void;
}) {
  const [search, setSearch] = useState('');
  const filtered = products.filter((p) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return p.name.toLowerCase().includes(q) || (p.category?.name || p.categoryName || '').toLowerCase().includes(q);
  });

  return (
    <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs overflow-hidden">
      <div className="p-6 border-b border-[#FAF7F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif font-bold text-lg text-[#201B19]">{title} ({filtered.length})</h2>
          <p className="text-xs text-[#8C7E74]">{subtitle}</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8C7E74]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search catalogue..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]/60 text-xs focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF7F0] text-[#7C6F66] text-[11px] font-semibold border-b border-[#E8DFD2]">
            <tr>
              <th className="py-3 px-6">Product</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">Stock</th>
              <th className="py-3 px-6 text-right">Quick Restock</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#FAF7F0]">
            {filtered.map((p) => {
              const pid = p._id || p.id || p.slug;
              const img = p.images?.[0]?.url || p.image || '/assets/pooja-bhandar-emblem.png';
              const cat = p.category?.name || p.categoryName || 'Pooja Essentials';
              const stock = p.stock ?? 0;
              return (
                <tr key={pid} className="hover:bg-[#FAF7F0]/50">
                  <td className="py-3 px-6">
                    <div className="flex items-center gap-3">
                      <img src={img} alt={p.name} className="w-9 h-9 rounded-lg object-cover border border-[#E8DFD2]" />
                      <span className="font-semibold text-[#201B19]">{p.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[#7C6F66]">{cat}</td>
                  <td className="py-3 px-4 font-bold text-[#201B19]">{formatPrice(p.discountedPrice || p.price)}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        stock === 0
                          ? 'bg-rose-50 text-rose-700'
                          : stock <= 15
                          ? 'bg-amber-50 text-amber-800'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {stock} units
                    </span>
                  </td>
                  <td className="py-3 px-6 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onAdjustStock(pid, Math.max(0, stock - 5))}
                        className="px-2 py-1 rounded-lg border border-[#E8DFD2] hover:bg-[#FAF7F0] cursor-pointer"
                      >
                        -5
                      </button>
                      <button
                        type="button"
                        onClick={() => onAdjustStock(pid, stock + 10)}
                        className="px-2 py-1 rounded-lg border border-[#E8DFD2] hover:bg-[#FAF7F0] font-semibold text-[#68171B] cursor-pointer"
                      >
                        +10
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── 7. CATEGORIES & BRANDS VIEW ── */
export function CategoriesBrandsView({
  categories,
  brands,
  products,
  onCreateCategory,
  onCreateBrand,
  onMapBrandProducts,
}: {
  categories: any[];
  brands: any[];
  products: any[];
  onCreateCategory: (name: string, description: string) => Promise<void>;
  onCreateBrand: (payload: { name: string; tagline: string; logoText: string; logoBg: string; category: string }) => Promise<void>;
  onMapBrandProducts: (brandId: string, productIds: string[]) => Promise<void>;
}) {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [saving, setSaving] = useState(false);

  // Add Brand State
  const [brandName, setBrandName] = useState('');
  const [brandTagline, setBrandTagline] = useState('');
  const [brandLogoText, setBrandLogoText] = useState('');
  const [brandColor, setBrandColor] = useState('#8F1D21');
  const [brandCategory, setBrandCategory] = useState('Pooja Samagri');
  const [savingBrand, setSavingBrand] = useState(false);

  // Product Mapping Modal State
  const [mappingBrand, setMappingBrand] = useState<any | null>(null);
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);
  const [savingMapping, setSavingMapping] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      await onCreateCategory(name.trim(), desc.trim());
      setName('');
      setDesc('');
    } finally {
      setSaving(false);
    }
  };

  const handleCreateBrandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim()) return;
    setSavingBrand(true);
    try {
      await onCreateBrand({
        name: brandName.trim(),
        tagline: brandTagline.trim() || 'Authentic Sacred Essentials',
        logoText: (brandLogoText.trim() || brandName.trim().slice(0, 5)).toUpperCase(),
        logoBg: brandColor,
        category: brandCategory,
      });
      setBrandName('');
      setBrandTagline('');
      setBrandLogoText('');
    } finally {
      setSavingBrand(false);
    }
  };

  const openMappingModal = (brand: any) => {
    setMappingBrand(brand);
    const existingIds = (brand.products || []).map((p: any) => String(p._id || p.slug || p.id));
    setSelectedProductIds(existingIds);
  };

  const toggleProductInMapping = (pid: string) => {
    setSelectedProductIds((prev) =>
      prev.includes(pid) ? prev.filter((id) => id !== pid) : [...prev, pid]
    );
  };

  const handleSaveMapping = async () => {
    if (!mappingBrand) return;
    setSavingMapping(true);
    try {
      await onMapBrandProducts(mappingBrand._id || mappingBrand.slug, selectedProductIds);
      setMappingBrand(null);
    } finally {
      setSavingMapping(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs p-6 space-y-4">
          <h2 className="font-serif font-bold text-lg text-[#201B19]">Categories ({categories.length})</h2>
          <div className="divide-y divide-[#FAF7F0]">
            {categories.map((c) => (
              <div key={c._id || c.id} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-[#201B19]">{c.name}</p>
                  <p className="text-[#8C7E74]">{c.description || c.slug}</p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FAF7F0] border border-[#E8DFD2] font-semibold text-[#68171B]">
                  {c.productCount ?? 0} products
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleCreate} className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs p-6 space-y-4 text-xs">
            <h3 className="font-serif font-bold text-base text-[#201B19]">Add New Category</h3>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Category name (e.g. Temple Brassware)"
              className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
            />
            <input
              type="text"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Short description"
              className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
            />
            <button
              type="submit"
              disabled={saving}
              className="w-full bg-[#8F1D21] text-white py-2.5 rounded-xl font-bold cursor-pointer"
            >
              {saving ? 'Adding...' : '+ Create Category'}
            </button>
          </form>

          <form onSubmit={handleCreateBrandSubmit} className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs p-6 space-y-3 text-xs">
            <h3 className="font-serif font-bold text-base text-[#201B19]">Add New Partner Brand</h3>
            <input
              type="text"
              required
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Brand name (e.g. Kashi Heritage)"
              className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
            />
            <input
              type="text"
              value={brandTagline}
              onChange={(e) => setBrandTagline(e.target.value)}
              placeholder="Brand tagline"
              className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={brandLogoText}
                onChange={(e) => setBrandLogoText(e.target.value)}
                placeholder="Logo text (e.g. KASHI)"
                maxLength={6}
                className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] uppercase"
              />
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]">
                <span className="text-[#7C6F66]">Color:</span>
                <input
                  type="color"
                  value={brandColor}
                  onChange={(e) => setBrandColor(e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                />
              </div>
            </div>
            <input
              type="text"
              value={brandCategory}
              onChange={(e) => setBrandCategory(e.target.value)}
              placeholder="Primary category"
              className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
            />
            <button
              type="submit"
              disabled={savingBrand}
              className="w-full bg-[#68171B] hover:bg-[#431217] text-white py-2.5 rounded-xl font-bold cursor-pointer"
            >
              {savingBrand ? 'Creating Brand...' : '+ Add Partner Brand'}
            </button>
          </form>
        </div>
      </div>

      {/* Brands & Product Mapping Section */}
      <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs p-6 space-y-4">
        <div>
          <h2 className="font-serif font-bold text-lg text-[#201B19]">
            Partner Brands & Product Mapping ({brands.length})
          </h2>
          <p className="text-xs text-[#8C7E74]">
            Manage brands and map products from your catalogue to each brand
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {brands.map((b) => {
            const bid = b._id || b.slug || b.id;
            const mappedProducts = b.products || [];
            return (
              <div key={bid} className="p-4 rounded-2xl border border-[#E8DFD2] bg-[#FAF7F0]/60 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-serif font-bold text-[10px] shrink-0"
                      style={{ backgroundColor: b.logoBg || '#8F1D21', color: b.logoTextColor || '#FFFFFF' }}
                    >
                      {(b.logoText || b.name).slice(0, 5)}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[#201B19]">{b.name}</p>
                      <p className="text-[11px] text-[#8C7E74]">{b.tagline}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openMappingModal(b)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-[#E8DFD2] hover:border-[#68171B] text-[11px] font-bold text-[#68171B] cursor-pointer shrink-0"
                  >
                    Map Products ({mappedProducts.length})
                  </button>
                </div>

                {mappedProducts.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {mappedProducts.slice(0, 6).map((mp: any) => (
                      <span
                        key={mp._id || mp.slug}
                        className="px-2 py-0.5 rounded-md bg-white border border-[#E8DFD2] text-[10px] font-medium text-[#3C312B]"
                      >
                        {mp.name}
                      </span>
                    ))}
                    {mappedProducts.length > 6 && (
                      <span className="text-[10px] text-[#8C7E74] self-center">
                        +{mappedProducts.length - 6} more
                      </span>
                    )}
                  </div>
                ) : (
                  <p className="text-[11px] text-[#8C7E74] italic">
                    No products mapped yet. Click &quot;Map Products&quot; to assign items.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Product Mapping Modal */}
      {mappingBrand && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl border border-[#E8DFD2] overflow-hidden max-h-[85vh] flex flex-col">
            <div className="px-6 py-4 bg-[#FAF7F0] border-b border-[#E8DFD2] flex items-center justify-between">
              <div>
                <h3 className="font-serif font-bold text-lg text-[#201B19]">
                  Map Products to {mappingBrand.name}
                </h3>
                <p className="text-xs text-[#8C7E74]">
                  Select products that belong to this brand ({selectedProductIds.length} selected)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMappingBrand(null)}
                className="px-3 py-1 rounded-lg border border-[#E8DFD2] bg-white text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="p-5 overflow-y-auto divide-y divide-[#FAF7F0] text-xs">
              {products.map((p) => {
                const pid = String(p._id || p.slug || p.id);
                const checked = selectedProductIds.includes(pid);
                return (
                  <label
                    key={pid}
                    className="py-2.5 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#FAF7F0]/60 px-2 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleProductInMapping(pid)}
                        className="w-4 h-4 accent-[#68171B] rounded"
                      />
                      <span className="font-semibold text-[#201B19]">{p.name}</span>
                    </div>
                    <span className="font-bold text-[#68171B]">{formatPrice(p.discountedPrice || p.price)}</span>
                  </label>
                );
              })}
            </div>

            <div className="px-6 py-4 bg-[#FAF7F0] border-t border-[#E8DFD2] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setMappingBrand(null)}
                className="px-4 py-2 rounded-xl border border-[#E8DFD2] bg-white text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingMapping}
                onClick={handleSaveMapping}
                className="px-5 py-2 rounded-xl bg-[#8F1D21] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                {savingMapping ? 'Saving...' : 'Save Product Mapping'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── 8. CUSTOMERS VIEW (Matches Screenshot 6) ── */
export function CustomersView({
  customers,
  onOpenOrderById,
}: {
  customers: any[];
  onOpenOrderById: (orderNumber: string) => void;
}) {
  const [search, setSearch] = useState('');
  const filtered = customers.filter((c) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (c.name || '').toLowerCase().includes(q) || (c.phone || '').includes(q);
  });

  return (
    <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs overflow-hidden">
      <div className="p-6 border-b border-[#FAF7F0] space-y-4">
        <div>
          <h2 className="font-serif font-bold text-lg text-[#201B19]">Customer overview</h2>
          <p className="text-xs text-[#8C7E74]">Customers aggregated from your live orders & accounts</p>
        </div>
        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7E74]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]/60 text-xs focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF7F0] text-[#7C6F66] text-[11px] font-semibold border-b border-[#E8DFD2]">
            <tr>
              <th className="py-3 px-6">Customer</th>
              <th className="py-3 px-4">Orders</th>
              <th className="py-3 px-4">Total order value</th>
              <th className="py-3 px-6 text-right">Latest order</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#FAF7F0]">
            {filtered.map((c, idx) => (
              <tr key={`${c.phone}-${idx}`} className="hover:bg-[#FAF7F0]/50">
                <td className="py-3.5 px-6 font-semibold text-[#201B19]">
                  {c.name}
                  <span className="block text-[10px] font-normal text-[#8C7E74]">{c.phone}</span>
                </td>
                <td className="py-3.5 px-4 text-[#3C312B]">{c.ordersCount}</td>
                <td className="py-3.5 px-4 font-bold text-[#201B19]">{formatPrice(c.totalSpent)}</td>
                <td className="py-3.5 px-6 text-right">
                  {c.latestOrder ? (
                    <button
                      type="button"
                      onClick={() => onOpenOrderById(c.latestOrder)}
                      className="inline-flex items-center gap-1 font-mono text-[#68171B] font-semibold hover:underline cursor-pointer"
                    >
                      <span>{c.latestOrder}</span>
                      <ArrowUpRight size={13} />
                    </button>
                  ) : (
                    <span className="text-[#8C7E74]">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── 9. PAYMENTS & FINANCE VIEW ── */
export function PaymentsFinanceView({
  orders,
  onVerifyPayment,
  onInspectOrder,
}: {
  orders: any[];
  onVerifyPayment: (orderId: string, paymentStatus: 'Paid' | 'Pending' | 'Refunded') => void;
  onInspectOrder: (ord: any) => void;
}) {
  const verifiedTotal = orders
    .filter((o) => o.paymentStatus === 'Paid' && o.status !== 'Cancelled')
    .reduce((acc, o) => acc + (o.pricing?.finalTotal ?? o.total ?? 0), 0);
  const pendingTotal = orders
    .filter((o) => o.paymentStatus !== 'Paid' && o.paymentStatus !== 'Refunded' && o.status !== 'Cancelled')
    .reduce((acc, o) => acc + (o.pricing?.finalTotal ?? o.total ?? 0), 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2]">
          <span className="text-xs text-[#7C6F66] font-medium">Verified Revenue</span>
          <p className="font-serif text-2xl font-bold text-[#201B19] mt-2">{formatPrice(verifiedTotal)}</p>
          <span className="text-[11px] text-emerald-700 font-medium">Collected & settled</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2]">
          <span className="text-xs text-[#7C6F66] font-medium">Pending Verification</span>
          <p className="font-serif text-2xl font-bold text-[#201B19] mt-2">{formatPrice(pendingTotal)}</p>
          <span className="text-[11px] text-amber-700 font-medium">Excluded from verified revenue</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2]">
          <span className="text-xs text-[#7C6F66] font-medium">Total Transactions</span>
          <p className="font-serif text-2xl font-bold text-[#201B19] mt-2">{orders.length}</p>
          <span className="text-[11px] text-[#8C7E74]">UPI, Cards & COD</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs overflow-hidden">
        <div className="p-6 border-b border-[#FAF7F0]">
          <h2 className="font-serif font-bold text-lg text-[#201B19]">Payment Verification Ledger</h2>
          <p className="text-xs text-[#8C7E74]">Verify pending UPI/COD collections directly into settled revenue</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF7F0] text-[#7C6F66] text-[11px] font-semibold border-b border-[#E8DFD2]">
              <tr>
                <th className="py-3 px-6">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Method</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Pre-Check (Amount / UPI)</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FAF7F0]">
              {orders.map((ord) => {
                const oid = ord.orderNumber || ord.id;
                const amt = ord.pricing?.finalTotal ?? ord.total ?? 0;
                const pv = ord.paymentVerification;
                const preStatus = pv?.preCheckStatus || 'unverified';
                return (
                  <tr key={oid} className="hover:bg-[#FAF7F0]/50">
                    <td className="py-3.5 px-6 font-mono font-bold text-[#68171B]">
                      <button type="button" onClick={() => onInspectOrder(ord)} className="hover:underline cursor-pointer">
                        {oid}
                      </button>
                    </td>
                    <td className="py-3.5 px-4">{ord.customer?.name || 'Devotee'}</td>
                    <td className="py-3.5 px-4 text-[#7C6F66]">{ord.paymentMethod || 'UPI QR'}</td>
                    <td className="py-3.5 px-4 font-bold">{formatPrice(amt)}</td>
                    <td className="py-3.5 px-4">
                      <div className="space-y-0.5 max-w-[230px]">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            preStatus === 'auto_matched'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : preStatus === 'mismatch'
                                ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                : 'bg-stone-100 text-stone-600'
                          }`}
                        >
                          {preStatus === 'auto_matched'
                            ? '✓ Auto-Matched'
                            : preStatus === 'mismatch'
                              ? '⚠ Mismatch'
                              : 'Unverified'}
                        </span>
                        {pv?.utrNumber && (
                          <p className="text-[10px] font-mono text-stone-600">UTR: {pv.utrNumber}</p>
                        )}
                        {pv?.preCheckNotes && (
                          <p className="text-[10px] text-[#7C6F66] line-clamp-2" title={pv.preCheckNotes}>
                            {pv.preCheckNotes}
                          </p>
                        )}
                        {pv?.screenshotUrl && (
                          <a
                            href={pv.screenshotUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] font-bold text-[#8F1D21] hover:underline inline-block"
                          >
                            View Screenshot ↗
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <PaymentBadge status={ord.paymentStatus} />
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      {ord.paymentStatus !== 'Paid' ? (
                        <button
                          type="button"
                          onClick={() => onVerifyPayment(oid, 'Paid')}
                          className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 cursor-pointer"
                        >
                          Verify Payment
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onInspectOrder(ord)}
                          className="text-[#68171B] font-semibold hover:underline cursor-pointer"
                        >
                          View Receipt
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ── 10. MARKETING VIEW ── */
export function MarketingView({
  campaigns,
  onOpenAdd,
  onDelete,
}: {
  campaigns: any[];
  onOpenAdd: () => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif font-bold text-lg text-[#201B19]">Brand Campaigns & Festival Banners ({campaigns.length})</h2>
          <p className="text-xs text-[#8C7E74]">Promotional banners synced with the storefront</p>
        </div>
        <button
          type="button"
          onClick={onOpenAdd}
          className="px-4 py-2 rounded-xl bg-[#8F1D21] text-white text-xs font-bold cursor-pointer"
        >
          + New Campaign
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campaigns.map((c) => {
          const cid = c._id || c.id;
          return (
            <div key={cid} className="rounded-2xl border border-[#E8DFD2] overflow-hidden bg-[#FAF7F0]/50">
              <div className="h-36 relative">
                <img src={c.bannerDesktop || '/assets/fresh-flowers-market.jpg'} alt={c.headline} className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#431217] text-[#E5B56A] text-[10px] font-bold">
                  {c.badge || 'CAMPAIGN'}
                </span>
              </div>
              <div className="p-4 flex items-start justify-between gap-3">
                <div className="text-xs">
                  <p className="font-bold text-[#201B19] text-sm">{c.headline}</p>
                  <p className="text-[#8C7E74] mt-1">{c.description}</p>
                  {c.offerTag && <span className="inline-block mt-2 px-2 py-0.5 rounded bg-amber-50 text-amber-800 font-bold text-[10px]">{c.offerTag}</span>}
                </div>
                <button
                  type="button"
                  onClick={() => onDelete(cid)}
                  className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                  title="Delete Campaign"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── 11. REPORTS & ANALYTICS VIEW (Matches Screenshot 5) ── */
export function ReportsAnalyticsView({
  overview,
  orders,
  onInspectOrder,
  onQuickStatus,
}: {
  overview: any;
  orders: any[];
  onInspectOrder: (ord: any) => void;
  onQuickStatus: (orderId: string, status: string) => void;
}) {
  const [chartMode, setChartMode] = useState<'revenue' | 'orders'>('revenue');
  const kpis = overview?.kpis || {};
  const salesPoints: SalesPoint[] = overview?.salesPerformance || [];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2]">
          <span className="text-xs text-[#7C6F66] font-medium">Verified revenue</span>
          <p className="font-serif text-2xl font-bold text-[#201B19] mt-2">{formatPrice(kpis.verifiedRevenue || 0)}</p>
          <span className="text-[11px] text-[#8C7E74]">• Collected payments only</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2]">
          <span className="text-xs text-[#7C6F66] font-medium">Pending payments</span>
          <p className="font-serif text-2xl font-bold text-[#201B19] mt-2">{formatPrice(kpis.pendingPaymentsTotal || 0)}</p>
          <span className="text-[11px] text-[#8C7E74]">• Not included in revenue</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2]">
          <span className="text-xs text-[#7C6F66] font-medium">Orders</span>
          <p className="font-serif text-2xl font-bold text-[#201B19] mt-2">{kpis.totalOrders || 0}</p>
          <span className="text-[11px] text-[#8C7E74]">• Selected reporting period</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2]">
          <span className="text-xs text-[#7C6F66] font-medium">Active products</span>
          <p className="font-serif text-2xl font-bold text-[#201B19] mt-2">{kpis.activeProducts || 0}</p>
          <span className="text-[11px] text-[#8C7E74]">• Current catalogue</span>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-[#E8DFD2]">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-serif font-bold text-base text-[#201B19]">Sales performance</h3>
            <p className="text-xs text-[#8C7E74]">Your revenue story, one day at a time</p>
            <p className="font-serif text-xl font-bold text-[#201B19] mt-2">
              {chartMode === 'revenue' ? formatPrice(kpis.verifiedRevenue || 0) : `${kpis.totalOrders || 0} orders`}
              <span className="font-sans text-[11px] font-normal text-[#8C7E74] ml-2">• selected period</span>
            </p>
          </div>
          <div className="inline-flex rounded-xl bg-[#FAF7F0] p-1 border border-[#E8DFD2] text-xs font-semibold">
            <button
              type="button"
              onClick={() => setChartMode('revenue')}
              className={`px-3 py-1 rounded-lg cursor-pointer ${chartMode === 'revenue' ? 'bg-white shadow-2xs text-[#201B19]' : 'text-[#8C7E74]'}`}
            >
              Revenue
            </button>
            <button
              type="button"
              onClick={() => setChartMode('orders')}
              className={`px-3 py-1 rounded-lg cursor-pointer ${chartMode === 'orders' ? 'bg-white shadow-2xs text-[#201B19]' : 'text-[#8C7E74]'}`}
            >
              Orders
            </button>
          </div>
        </div>
        <SalesPerformanceChart data={salesPoints} mode={chartMode} />
      </div>

      <OrdersView orders={orders} onInspectOrder={onInspectOrder} onQuickStatus={onQuickStatus} />
    </div>
  );
}

/* ── 12. AUDIT LOGS VIEW ── */
export function AuditLogsView({ logs }: { logs: any[] }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs overflow-hidden">
      <div className="p-6 border-b border-[#FAF7F0]">
        <h2 className="font-serif font-bold text-lg text-[#201B19]">System Audit Logs ({logs.length})</h2>
        <p className="text-xs text-[#8C7E74]">Immutable activity trail of admin actions recorded in MongoDB</p>
      </div>
      {logs.length === 0 ? (
        <div className="p-10 text-center text-xs text-[#8C7E74]">No admin actions logged yet. Updates to orders, products, or settings will appear here.</div>
      ) : (
        <div className="divide-y divide-[#FAF7F0]">
          {logs.map((log) => (
            <div key={log._id} className="px-6 py-3.5 flex items-center justify-between text-xs">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-[#FAF7F0] border border-[#E8DFD2] font-mono text-[10px] font-bold text-[#68171B]">
                    {log.action}
                  </span>
                  <span className="font-semibold text-[#201B19]">{log.details}</span>
                </div>
                <p className="text-[11px] text-[#8C7E74] mt-0.5">Actor: {log.actor} · Entity: {log.entityType} ({log.entityId})</p>
              </div>
              <span className="text-[11px] text-[#8C7E74]">
                {new Date(log.createdAt).toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── 13. SETTINGS VIEW ── */
export function SettingsView({
  initialSettings,
  onSave,
}: {
  initialSettings: any;
  onSave: (payload: any) => Promise<void>;
}) {
  const [form, setForm] = useState(
    initialSettings || {
      storeName: 'Pooja Bhandar',
      tagline: 'Har Pooja Ka Aadhar, Pooja Bhandar',
      supportPhone: '+91 98765 43210',
      supportEmail: 'seva@poojabhandar.com',
      freeDeliveryThreshold: 499,
      standardDeliveryCharge: 49,
      lowStockThreshold: 15,
      dawnCutoffHour: '07:00 AM',
      enableCod: true,
      enableDawnDelivery: true,
      auspiciousDates: ['2026-12-06', '2026-12-11', '2026-12-14', '2026-12-18', '2026-12-21', '2026-12-25', '2026-12-28'],
    }
  );
  const [newAuspiciousDate, setNewAuspiciousDate] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
      setSavedMsg(true);
      setTimeout(() => setSavedMsg(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs p-6 max-w-3xl space-y-5 text-xs">
      <div>
        <h2 className="font-serif font-bold text-lg text-[#201B19]">Workspace & Store Settings</h2>
        <p className="text-[#8C7E74]">Persisted directly to MongoDB StoreSettings collection</p>
      </div>

      {savedMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold">
          ✓ Store settings saved to database.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-bold text-[#5C4E46] mb-1">Store Name</label>
          <input
            type="text"
            value={form.storeName || ''}
            onChange={(e) => setForm({ ...form, storeName: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
          />
        </div>
        <div>
          <label className="block font-bold text-[#5C4E46] mb-1">Support Phone</label>
          <input
            type="text"
            value={form.supportPhone || ''}
            onChange={(e) => setForm({ ...form, supportPhone: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
          />
        </div>
        <div>
          <label className="block font-bold text-[#5C4E46] mb-1">Merchant UPI ID (for Checkout QR)</label>
          <input
            type="text"
            value={form.merchantUpiId || 'poojabhandar@okaxis'}
            onChange={(e) => setForm({ ...form, merchantUpiId: e.target.value })}
            placeholder="e.g. poojabhandar@okaxis"
            className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
          />
        </div>
        <div>
          <label className="block font-bold text-[#5C4E46] mb-1">Merchant Receiver UPI Name</label>
          <input
            type="text"
            value={form.merchantUpiName || 'Pooja Bhandar'}
            onChange={(e) => setForm({ ...form, merchantUpiName: e.target.value })}
            placeholder="e.g. Pooja Bhandar"
            className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
          />
        </div>
        <div>
          <label className="block font-bold text-[#5C4E46] mb-1">Free Delivery Threshold (₹)</label>
          <input
            type="number"
            value={form.freeDeliveryThreshold ?? 499}
            onChange={(e) => setForm({ ...form, freeDeliveryThreshold: Number(e.target.value) })}
            className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
          />
        </div>
        <div>
          <label className="block font-bold text-[#5C4E46] mb-1">Low Stock Alert Threshold (Units)</label>
          <input
            type="number"
            value={form.lowStockThreshold ?? 15}
            onChange={(e) => setForm({ ...form, lowStockThreshold: Number(e.target.value) })}
            className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
          />
        </div>
      </div>

      <div className="flex items-center gap-6 pt-2">
        <label className="flex items-center gap-2 font-semibold cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(form.enableCod)}
            onChange={(e) => setForm({ ...form, enableCod: e.target.checked })}
          />
          Enable Cash on Delivery
        </label>
        <label className="flex items-center gap-2 font-semibold cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(form.enableDawnDelivery)}
            onChange={(e) => setForm({ ...form, enableDawnDelivery: e.target.checked })}
          />
          Enable 7:00 AM Dawn Flower Delivery
        </label>
      </div>

      {/* Auspicious Dates Manager for Pandit Booking Calendar */}
      <div className="pt-4 border-t border-[#FAF7F0] space-y-3">
        <div>
          <h3 className="font-serif font-bold text-sm text-[#201B19]">
            Auspicious Muhurat Dates (Pandit Booking Calendar)
          </h3>
          <p className="text-[11px] text-[#8C7E74]">
            Selected dates will be highlighted in gold (✦) on the Pandit Booking calendar for devotees.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={newAuspiciousDate}
            onChange={(e) => setNewAuspiciousDate(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
          />
          <button
            type="button"
            onClick={() => {
              if (!newAuspiciousDate) return;
              const current = Array.isArray(form.auspiciousDates) ? form.auspiciousDates : [];
              if (!current.includes(newAuspiciousDate)) {
                setForm({ ...form, auspiciousDates: [...current, newAuspiciousDate].sort() });
              }
              setNewAuspiciousDate('');
            }}
            className="px-4 py-2 rounded-xl bg-[#68171B] text-white font-bold cursor-pointer"
          >
            + Add Date
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {(form.auspiciousDates || []).map((d: string) => (
            <span
              key={d}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F0] border border-[#E5B56A] text-[#68171B] font-semibold"
            >
              <span>✦ {d}</span>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    auspiciousDates: (form.auspiciousDates || []).filter((x: string) => x !== d),
                  })
                }
                className="text-[#8F1D21] hover:text-black font-bold cursor-pointer"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="px-5 py-2.5 rounded-xl bg-[#8F1D21] text-white font-bold cursor-pointer"
      >
        {saving ? 'Saving...' : 'Save Settings'}
      </button>
    </form>
  );
}

/* ── 14. HELP & SUPPORT VIEW ── */
export function HelpSupportView() {
  return (
    <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs p-6 max-w-3xl space-y-4 text-xs">
      <h2 className="font-serif font-bold text-lg text-[#201B19]">Merchant Help & Support</h2>
      <p className="text-[#7C6F66]">
        Pooja Bhandar Business Control Centre operations guide & Seva Kendra escalation contacts.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="p-4 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] space-y-1">
          <p className="font-bold text-[#201B19] flex items-center gap-1.5">
            <Phone size={14} className="text-[#68171B]" /> Operations Helpline
          </p>
          <p className="text-[#5C4E46]">1800-POOJA-00 · +91 98765 43210</p>
        </div>
        <div className="p-4 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] space-y-1">
          <p className="font-bold text-[#201B19] flex items-center gap-1.5">
            <Mail size={14} className="text-[#68171B]" /> Merchant Desk
          </p>
          <p className="text-[#5C4E46]">seva@poojabhandar.com</p>
        </div>
      </div>
    </div>
  );
}

/* ── 15. POOJA KITS MANAGER VIEW ── */
export function PoojaKitsManagerView({
  kits,
  products,
  flowers = [],
  onCreateKit,
  onUpdateKit,
  onDeleteKit,
}: {
  kits: any[];
  products: any[];
  flowers?: any[];
  onCreateKit: (payload: any) => Promise<void>;
  onUpdateKit: (id: string, payload: any) => Promise<void>;
  onDeleteKit: (id: string) => Promise<void>;
}) {
  const [editingKit, setEditingKit] = useState<any | null>(null);
  const [showBuilder, setShowBuilder] = useState(false);
  const [name, setName] = useState('');
  const [nameHi, setNameHi] = useState('');
  const [occasion, setOccasion] = useState('Daily Worship');
  const [description, setDescription] = useState('');
  const [discountPercent, setDiscountPercent] = useState(10);
  const [allowAllProductsAsOptional, setAllowAllProductsAsOptional] = useState(true);
  const [enableFlowerRecommendations, setEnableFlowerRecommendations] = useState(true);
  const [components, setComponents] = useState<any[]>([]);
  const [recommendedFlowers, setRecommendedFlowers] = useState<any[]>([]);
  const [productSearch, setProductSearch] = useState('');
  const [flowerSearch, setFlowerSearch] = useState('');
  const [saving, setSaving] = useState(false);

  const openNewBuilder = () => {
    setEditingKit(null);
    setName('');
    setNameHi('');
    setOccasion('Daily Worship');
    setDescription('');
    setDiscountPercent(10);
    setAllowAllProductsAsOptional(true);
    setEnableFlowerRecommendations(true);
    setComponents([]);
    setRecommendedFlowers([]);
    setFlowerSearch('');
    setShowBuilder(true);
  };

  const openEditBuilder = (kit: any) => {
    setEditingKit(kit);
    setName(kit.name || '');
    setNameHi(kit.nameHi || '');
    setOccasion(kit.occasion || 'Daily Worship');
    setDescription(kit.description || '');
    setDiscountPercent(kit.discountPercent ?? 10);
    setAllowAllProductsAsOptional(kit.allowAllProductsAsOptional !== false);
    setEnableFlowerRecommendations(kit.enableFlowerRecommendations !== false);
    setComponents(kit.components || []);
    setRecommendedFlowers(
      (kit.recommendedFlowers || []).map((rf: any, idx: number) => ({
        flower: rf.flower?._id || rf.flower || undefined,
        flowerId: String(rf.flowerId || rf.flower?.id || rf.flower?.slug || ''),
        flowerName: rf.flowerName || rf.flower?.name || 'Sacred Flower',
        defaultQty: Number(rf.defaultQty ?? 1),
        isMandatory: Boolean(rf.isMandatory),
        sortOrder: Number(rf.sortOrder ?? idx),
        isActive: rf.isActive !== false,
      }))
    );
    setFlowerSearch('');
    setShowBuilder(true);
  };

  const toggleProductInKit = (p: any) => {
    const pid = String(p.slug || p._id || p.id);
    const exists = components.find((c) => c.productId === pid);
    if (exists) {
      setComponents((prev) => prev.filter((c) => c.productId !== pid));
    } else {
      setComponents((prev) => [
        ...prev,
        {
          product: p._id && String(p._id).length === 24 ? p._id : undefined,
          productId: pid,
          productName: p.name,
          price: p.discountedPrice || p.price || 199,
          defaultQty: 1,
          minQty: 1,
          maxQty: 5,
          isMandatory: false,
          isOptional: true,
        },
      ]);
    }
  };

  const setComponentRole = (pid: string, isMandatory: boolean) => {
    setComponents((prev) =>
      prev.map((c) =>
        c.productId === pid ? { ...c, isMandatory, isOptional: !isMandatory } : c
      )
    );
  };

  const addAllRemainingAsOptional = () => {
    const existingIds = new Set(components.map((c) => c.productId));
    const additions = products
      .filter((p) => !existingIds.has(String(p.slug || p._id || p.id)))
      .map((p) => ({
        product: p._id && String(p._id).length === 24 ? p._id : undefined,
        productId: String(p.slug || p._id || p.id),
        productName: p.name,
        price: p.discountedPrice || p.price || 199,
        defaultQty: 1,
        minQty: 1,
        maxQty: 5,
        isMandatory: false,
        isOptional: true,
      }));
    setComponents((prev) => [...prev, ...additions]);
  };

  const toggleFlowerInKit = (fl: any) => {
    const fid = String(fl.id || fl.slug || fl._id);
    const exists = recommendedFlowers.find((rf) => rf.flowerId === fid);
    if (exists) {
      setRecommendedFlowers((prev) =>
        prev.filter((rf) => rf.flowerId !== fid).map((rf, idx) => ({ ...rf, sortOrder: idx }))
      );
    } else {
      setRecommendedFlowers((prev) => [
        ...prev,
        {
          flower: fl._id && String(fl._id).length === 24 ? fl._id : undefined,
          flowerId: fid,
          flowerName: fl.name,
          defaultQty: 1,
          isMandatory: false,
          sortOrder: prev.length,
          isActive: true,
        },
      ]);
    }
  };

  const updateRecommendedFlower = (fid: string, patch: Record<string, any>) => {
    setRecommendedFlowers((prev) =>
      prev.map((rf) => (rf.flowerId === fid ? { ...rf, ...patch } : rf))
    );
  };

  const moveRecommendedFlower = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= recommendedFlowers.length) return;
    setRecommendedFlowers((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next.map((rf, idx) => ({ ...rf, sortOrder: idx }));
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        nameHi: nameHi.trim(),
        occasion: occasion.trim(),
        description: description.trim(),
        discountPercent: Number(discountPercent) || 0,
        allowAllProductsAsOptional,
        enableFlowerRecommendations,
        components,
        recommendedFlowers: recommendedFlowers.map((rf, idx) => ({ ...rf, sortOrder: idx })),
      };
      if (editingKit) {
        await onUpdateKit(editingKit._id || editingKit.slug, payload);
      } else {
        await onCreateKit(payload);
      }
      setShowBuilder(false);
    } finally {
      setSaving(false);
    }
  };

  const filteredCatalog = products.filter((p) =>
    !productSearch.trim() ? true : p.name.toLowerCase().includes(productSearch.toLowerCase())
  );
  const filteredFlowers = flowers.filter((f) =>
    !flowerSearch.trim()
      ? true
      : `${f.name || ''} ${(f.deityOffering || []).join(' ')} ${f.categoryName || ''}`
          .toLowerCase()
          .includes(flowerSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-serif font-bold text-lg text-[#201B19]">
              Customizable Pooja Kits ({kits.length})
            </h2>
            <p className="text-xs text-[#8C7E74]">
              Create ritual kits, choose mandatory vs optional items, or enable all catalogue products as optional add-ons.
            </p>
          </div>
          <button
            type="button"
            onClick={openNewBuilder}
            className="px-4 py-2 rounded-xl bg-[#8F1D21] hover:bg-[#68171B] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Plus size={14} />
            <span>Add Pooja Kit</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {kits.map((kit) => {
            const mandatoryCount = (kit.components || []).filter((c: any) => c.isMandatory).length;
            const optionalCount = (kit.components || []).filter((c: any) => !c.isMandatory).length;
            return (
              <div key={kit._id || kit.slug} className="p-4 rounded-2xl border border-[#E8DFD2] bg-[#FAF7F0]/60 space-y-3 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8F1D21]">
                      {kit.occasion} · {kit.discountPercent || 0}% Kit Discount
                    </span>
                    <h3 className="font-serif font-bold text-base text-[#201B19]">{kit.name}</h3>
                    <p className="text-[#7C6F66] mt-0.5 line-clamp-2">{kit.description}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditBuilder(kit)}
                      className="px-3 py-1 rounded-lg bg-white border border-[#E8DFD2] font-bold text-[#68171B] hover:border-[#68171B] cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteKit(kit._id || kit.slug)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-[10px]">
                    {mandatoryCount} Essential
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 font-semibold text-[10px]">
                    {optionalCount} Optional
                  </span>
                  {kit.allowAllProductsAsOptional !== false && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FAF7F0] text-[#8F1D21] font-semibold text-[10px]">
                      ✓ All Catalogue Products Allowed
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 font-semibold text-[10px]">
                    {(kit.recommendedFlowers || []).length > 0
                      ? `${kit.recommendedFlowers.length} Curated Flowers`
                      : 'Auto Contextual Flowers'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Kit Builder Modal */}
      {showBuilder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl border border-[#E8DFD2] overflow-hidden my-auto max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-4 bg-[#FAF7F0] border-b border-[#E8DFD2] flex items-center justify-between">
              <h3 className="font-serif font-bold text-lg text-[#201B19]">
                {editingKit ? `Edit Kit: ${editingKit.name}` : 'Create New Pooja Kit'}
              </h3>
              <button
                type="button"
                onClick={() => setShowBuilder(false)}
                className="px-3 py-1 rounded-lg border border-[#E8DFD2] bg-white text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#5C4E46] mb-1">Kit Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Griha Pravesh Samagri Kit"
                    className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#5C4E46] mb-1">Occasion *</label>
                  <input
                    type="text"
                    required
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    placeholder="e.g. Griha Pravesh, Diwali, Daily Worship"
                    className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-[#5C4E46] mb-1">Description</label>
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Complete authentic ritual kit..."
                    className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#5C4E46] mb-1">Bundle Discount (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={80}
                    value={discountPercent}
                    onChange={(e) => setDiscountPercent(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]"
                  />
                </div>
              </div>

              {/* Allow All Products Option */}
              <div className="p-3.5 rounded-2xl bg-[#FAF7F0]/60 border border-[#E5B56A] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <label className="flex items-center gap-2.5 font-bold text-[#68171B] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={allowAllProductsAsOptional}
                    onChange={(e) => setAllowAllProductsAsOptional(e.target.checked)}
                    className="w-4 h-4 accent-[#68171B]"
                  />
                  <span>Keep ALL catalogue products available to user as optional add-ons</span>
                </label>
                <button
                  type="button"
                  onClick={addAllRemainingAsOptional}
                  className="px-3 py-1.5 rounded-xl bg-white border border-[#E5B56A] text-[#68171B] font-bold hover:bg-[#FAF7F0] cursor-pointer shrink-0"
                >
                  + Add All Products as Optional
                </button>
              </div>

              {/* Product Selector & Mandatory/Optional Role Assignment */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#201B19]">
                    Kit Products ({components.length} selected)
                  </span>
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Filter products..."
                    className="px-3 py-1 rounded-lg border border-[#E8DFD2] bg-[#FAF7F0] w-48"
                  />
                </div>

                <div className="max-h-60 overflow-y-auto border border-[#E8DFD2] rounded-2xl divide-y divide-[#FAF7F0]">
                  {filteredCatalog.map((p) => {
                    const pid = String(p.slug || p._id || p.id);
                    const selected = components.find((c) => c.productId === pid);
                    return (
                      <div key={pid} className="px-3 py-2 flex items-center justify-between gap-2 hover:bg-[#FAF7F0]/50">
                        <label className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0">
                          <input
                            type="checkbox"
                            checked={Boolean(selected)}
                            onChange={() => toggleProductInKit(p)}
                            className="w-4 h-4 accent-[#68171B] shrink-0"
                          />
                          <span className="font-semibold text-[#201B19] truncate">{p.name}</span>
                          <span className="text-[#8C7E74] shrink-0">{formatPrice(p.discountedPrice || p.price)}</span>
                        </label>

                        {selected && (
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => setComponentRole(pid, true)}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold cursor-pointer ${
                                selected.isMandatory
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-stone-100 text-stone-600'
                              }`}
                            >
                              Mandatory
                            </button>
                            <button
                              type="button"
                              onClick={() => setComponentRole(pid, false)}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold cursor-pointer ${
                                !selected.isMandatory
                                  ? 'bg-[#8F1D21] text-white'
                                  : 'bg-stone-100 text-stone-600'
                              }`}
                            >
                              Optional
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recommended Flowers and Offerings Section */}
              <div className="space-y-3 pt-3 border-t border-[#E8DFD2]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#8F1D21]">
                      Recommended Flowers and Offerings ({recommendedFlowers.length} selected)
                    </h4>
                    <p className="text-[11px] text-[#8C7E74]">
                      Link flower catalogue items for this pooja. Leave empty to use contextual deity matching automatically.
                    </p>
                  </div>
                  <label className="flex items-center gap-2 font-bold text-[#201B19] cursor-pointer shrink-0">
                    <input
                      type="checkbox"
                      checked={enableFlowerRecommendations}
                      onChange={(e) => setEnableFlowerRecommendations(e.target.checked)}
                      className="w-4 h-4 accent-[#8F1D21]"
                    />
                    <span>Enable Recommendations</span>
                  </label>
                </div>

                {recommendedFlowers.length > 0 && (
                  <div className="space-y-1.5 bg-[#FAF7F0] p-3 rounded-2xl border border-[#E8DFD2]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7E74] block">
                      Selected Flowers Order & Rules
                    </span>
                    {recommendedFlowers.map((rf, idx) => (
                      <div
                        key={rf.flowerId}
                        className="flex flex-wrap items-center justify-between gap-2 bg-white px-3 py-2 rounded-xl border border-[#E8DFD2]"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-[10px] font-bold text-[#8C7E74] w-5">#{idx + 1}</span>
                          <span className="font-semibold text-[#201B19] truncate">{rf.flowerName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="flex items-center gap-1 text-[10px] text-[#5C4E46]">
                            <span>Qty:</span>
                            <input
                              type="number"
                              min={1}
                              max={20}
                              value={rf.defaultQty}
                              onChange={(e) =>
                                updateRecommendedFlower(rf.flowerId, {
                                  defaultQty: Math.max(1, Number(e.target.value) || 1),
                                })
                              }
                              className="w-12 px-1.5 py-0.5 rounded border border-[#E8DFD2] bg-[#FAF7F0] text-center font-bold"
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => updateRecommendedFlower(rf.flowerId, { isMandatory: !rf.isMandatory })}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                              rf.isMandatory ? 'bg-emerald-600 text-white' : 'bg-stone-100 text-stone-700'
                            }`}
                          >
                            {rf.isMandatory ? 'Mandatory' : 'Optional'}
                          </button>
                          <button
                            type="button"
                            onClick={() => moveRecommendedFlower(idx, -1)}
                            disabled={idx === 0}
                            className="px-1.5 py-0.5 rounded border border-[#E8DFD2] disabled:opacity-30 cursor-pointer"
                            title="Move up"
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            onClick={() => moveRecommendedFlower(idx, 1)}
                            disabled={idx === recommendedFlowers.length - 1}
                            className="px-1.5 py-0.5 rounded border border-[#E8DFD2] disabled:opacity-30 cursor-pointer"
                            title="Move down"
                          >
                            ↓
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleFlowerInKit({ id: rf.flowerId })}
                            className="text-rose-600 hover:underline text-[10px] font-bold cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#201B19]">Search Flower Catalogue</span>
                  <input
                    type="text"
                    value={flowerSearch}
                    onChange={(e) => setFlowerSearch(e.target.value)}
                    placeholder="Search hibiscus, lotus, durva, bel..."
                    className="px-3 py-1 rounded-lg border border-[#E8DFD2] bg-[#FAF7F0] w-60"
                  />
                </div>
                <div className="max-h-48 overflow-y-auto border border-[#E8DFD2] rounded-2xl divide-y divide-[#FAF7F0]">
                  {filteredFlowers.slice(0, 40).map((fl) => {
                    const fid = String(fl.id || fl.slug || fl._id);
                    const isSelected = recommendedFlowers.some((rf) => rf.flowerId === fid);
                    return (
                      <label
                        key={fid}
                        className="px-3 py-2 flex items-center justify-between gap-2 hover:bg-[#FAF7F0]/50 cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleFlowerInKit(fl)}
                            className="w-4 h-4 accent-[#8F1D21] shrink-0"
                          />
                          <span className="font-semibold text-[#201B19] truncate">{fl.name}</span>
                          <span className="text-[10px] text-[#8C7E74] shrink-0">
                            {fl.categoryName}
                          </span>
                        </div>
                        <span className="font-bold text-[#8F1D21] shrink-0">
                          {formatPrice(fl.discountedPrice ?? fl.price ?? 0)}
                        </span>
                      </label>
                    );
                  })}
                  {filteredFlowers.length === 0 && (
                    <div className="p-4 text-center text-[#8C7E74]">No matching flowers found.</div>
                  )}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#FAF7F0] border-t border-[#E8DFD2] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowBuilder(false)}
                className="px-4 py-2 rounded-xl border border-[#E8DFD2] bg-white text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-xl bg-[#8F1D21] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                {saving ? 'Saving Kit...' : editingKit ? 'Save Kit Changes' : 'Create Pooja Kit'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
