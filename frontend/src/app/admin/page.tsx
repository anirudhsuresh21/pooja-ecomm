'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Package,
  ShoppingBag,
  TrendingUp,
  Users,
  AlertTriangle,
  Plus,
  Search,
  CheckCircle,
  ShieldAlert,
  Calendar,
  Layers,
  ArrowUpRight,
  Eye,
} from 'lucide-react';
import {
  products as initialProducts,
  categories,
  pandits,
  demoOrders,
  formatPrice,
} from '@/lib/mockData';
import type { Product } from '@/lib/mockData';
import { useSubscriptionStore } from '@/store/subscriptionStore';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'pandits' | 'bookings' | 'subscriptions'>('overview');
  const subscriptions = useSubscriptionStore((s) => s.subscriptions);

  // Working state for products (allows toggling stock in demo)
  const [productList, setProductList] = useState<Product[]>(initialProducts);
  const [productSearch, setProductSearch] = useState('');

  // Orders state
  const [allOrders, setAllOrders] = useState<any[]>([]);

  // Bookings state
  const [allBookings, setAllBookings] = useState<any[]>([]);

  // Add Product modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState(categories[0].id);
  const [newProductPrice, setNewProductPrice] = useState('499');
  const [newProductStock, setNewProductStock] = useState('50');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const localOrders = JSON.parse(localStorage.getItem('pb-orders') || '[]');
      setAllOrders([...localOrders, ...demoOrders]);

      const localBookings = JSON.parse(localStorage.getItem('pb-bookings') || '[]');
      setAllBookings(localBookings);
    }
  }, []);

  // Filtered products for admin table
  const displayedProducts = productList.filter((p) => {
    if (!productSearch) return true;
    return (
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.categoryName.toLowerCase().includes(productSearch.toLowerCase())
    );
  });

  // Toggle stock status in memory demo
  const handleToggleStock = (productId: string) => {
    setProductList((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextAvail =
          p.availability === 'in_stock'
            ? 'limited'
            : p.availability === 'limited'
            ? 'out_of_stock'
            : 'in_stock';
        return { ...p, availability: nextAvail };
      })
    );
  };

  // Add new demo product
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim()) return;

    const cat = categories.find((c) => c.id === newProductCategory) || categories[0];
    const newProd: Product = {
      id: `prod-${Date.now()}`,
      name: newProductName,
      nameHi: newProductName,
      slug: newProductName.toLowerCase().replace(/\s+/g, '-'),
      shortDescription: 'Demo added product item',
      description: 'Handcrafted religious item added via Admin demo interface.',
      price: parseInt(newProductPrice, 10) * 1.25,
      discountedPrice: parseInt(newProductPrice, 10),
      discountPercent: 20,
      images: [{ url: '/images/products/brass-pooja-thali-set.svg', alt: newProductName, isPrimary: true }],
      categoryId: cat.id,
      categoryName: cat.name,
      tags: ['demo', 'new'],
      specifications: [{ key: 'Status', value: 'New Demo Addition' }],
      availability: 'in_stock',
      stock: parseInt(newProductStock, 10),
      rating: 5.0,
      reviewCount: 1,
      isFeatured: false,
      isBestseller: false,
      isTrending: true,
      complementaryProductIds: [],
      relatedKitIds: [],
    };

    setProductList([newProd, ...productList]);
    setShowAddModal(false);
    setNewProductName('');
  };

  // Metrics
  const totalProducts = productList.length;
  const totalOrdersCount = allOrders.length;
  const totalRevenue = allOrders.reduce((sum, o) => sum + (o.total || 0), 47850);
  const lowStockCount = productList.filter((p) => p.stock < 50 || p.availability === 'limited').length;

  return (
    <div className="pb-container py-8 sm:py-10">
      {/* Top Banner Disclaimer */}
      <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs sm:text-sm flex items-start gap-3 shadow-sm">
        <ShieldAlert size={20} className="text-amber-700 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block mb-0.5">🔒 Admin Dashboard (Phase 0 Demo Only):</span>
          This is an interactive local demonstration panel. Production role-based authentication (RBAC), JWT token verification, and Express-backed MongoDB mutations will be activated in subsequent phases.
        </div>
      </div>

      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-stone-200">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--saffron)]">
            Administration Portal
          </span>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl" style={{ color: 'var(--maroon)' }}>
            Pooja Bhandar Control Centre
          </h1>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary text-xs py-2 px-4 font-semibold flex items-center gap-1.5 self-start sm:self-auto shadow-sm"
        >
          <Plus size={15} />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex border-b border-stone-200 gap-2 sm:gap-6 overflow-x-auto mb-8 text-xs sm:text-sm">
        {[
          { key: 'overview', label: 'Dashboard Overview', icon: TrendingUp },
          { key: 'products', label: `Products (${totalProducts})`, icon: Package },
          { key: 'orders', label: `Orders (${totalOrdersCount})`, icon: ShoppingBag },
          { key: 'subscriptions', label: `Flower Plans (${subscriptions.length})`, icon: Layers },
          { key: 'pandits', label: 'Pandits (6)', icon: Users },
          { key: 'bookings', label: `Bookings (${allBookings.length})`, icon: Calendar },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`pb-3 font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all border-b-2 ${
                isActive
                  ? 'border-[var(--saffron)] text-[var(--maroon)] font-bold'
                  : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* 4 Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border shadow-sm flex items-center gap-4" style={{ borderColor: 'var(--border)' }}>
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-[var(--saffron)] flex items-center justify-center shrink-0">
                <Package size={24} />
              </div>
              <div>
                <span className="text-xs text-stone-400 block font-medium">Catalog Products</span>
                <span className="text-2xl font-extrabold text-stone-900">{totalProducts}</span>
                <span className="text-[11px] text-emerald-600 block">Across 8 Categories</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border shadow-sm flex items-center gap-4" style={{ borderColor: 'var(--border)' }}>
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-[var(--maroon)] flex items-center justify-center shrink-0">
                <ShoppingBag size={24} />
              </div>
              <div>
                <span className="text-xs text-stone-400 block font-medium">Demo Orders</span>
                <span className="text-2xl font-extrabold text-stone-900">{totalOrdersCount}</span>
                <span className="text-[11px] text-blue-600 block">Includes simulated checkouts</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border shadow-sm flex items-center gap-4" style={{ borderColor: 'var(--border)' }}>
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <TrendingUp size={24} />
              </div>
              <div>
                <span className="text-xs text-stone-400 block font-medium">Sample Gross Revenue</span>
                <span className="text-2xl font-extrabold text-stone-900">{formatPrice(totalRevenue)}</span>
                <span className="text-[11px] text-emerald-600 block">+18.4% vs last festival</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border shadow-sm flex items-center gap-4" style={{ borderColor: 'var(--border)' }}>
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                <AlertTriangle size={24} />
              </div>
              <div>
                <span className="text-xs text-stone-400 block font-medium">Low Stock Alerts</span>
                <span className="text-2xl font-extrabold text-amber-700">{lowStockCount}</span>
                <span className="text-[11px] text-amber-600 block">Restock recommended</span>
              </div>
            </div>
          </div>

          {/* Quick Tables: Recent Orders & Low Stock */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Recent Orders (7 cols) */}
            <div className="lg:col-span-7 bg-white p-5 rounded-2xl border shadow-sm" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-bold text-base" style={{ color: 'var(--maroon)' }}>
                  Recent Orders
                </h3>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-xs text-[var(--saffron)] font-semibold hover:underline"
                >
                  View All
                </button>
              </div>

              <div className="overflow-x-auto text-xs">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-stone-200 text-stone-400 uppercase text-[10px]">
                      <th className="pb-2">Order ID</th>
                      <th className="pb-2">Date</th>
                      <th className="pb-2">Status</th>
                      <th className="pb-2 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {allOrders.slice(0, 5).map((ord) => (
                      <tr key={ord.id} className="hover:bg-stone-50">
                        <td className="py-2.5 font-mono font-semibold text-stone-800">{ord.id}</td>
                        <td className="py-2.5 text-stone-500">{ord.date}</td>
                        <td className="py-2.5">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800">
                            {ord.status}
                          </span>
                        </td>
                        <td className="py-2.5 text-right font-bold text-stone-900">{formatPrice(ord.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Inventory Alerts (5 cols) */}
            <div className="lg:col-span-5 bg-white p-5 rounded-2xl border shadow-sm" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-bold text-base text-amber-900">
                  Inventory Alerts
                </h3>
                <span className="text-xs text-stone-400">Stock &lt; 50 units</span>
              </div>

              <div className="space-y-3 text-xs">
                {productList
                  .filter((p) => p.stock < 50 || p.availability === 'limited')
                  .slice(0, 4)
                  .map((p) => (
                    <div key={p.id} className="p-3 rounded-xl border border-amber-200 bg-amber-50/40 flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-stone-800 block">{p.name}</span>
                        <span className="text-[11px] text-stone-500">{p.categoryName}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-amber-800 block">{p.stock} units left</span>
                        <span className="text-[10px] uppercase font-semibold text-stone-400">{p.availability}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRODUCTS MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="bg-white rounded-2xl border p-5 sm:p-6 shadow-sm space-y-4" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder="Search products by title or category..."
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border bg-stone-50 focus:outline-none"
              />
            </div>
            <span className="text-xs text-stone-500">
              Showing {displayedProducts.length} items
            </span>
          </div>

          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 text-stone-400 uppercase text-[10px]">
                  <th className="py-2">Product Name</th>
                  <th className="py-2">Category</th>
                  <th className="py-2">Price</th>
                  <th className="py-2">Stock</th>
                  <th className="py-2">Availability</th>
                  <th className="py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {displayedProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-stone-50">
                    <td className="py-3 font-semibold text-stone-900 max-w-xs truncate">
                      {p.name}
                    </td>
                    <td className="py-3 text-stone-500">{p.categoryName}</td>
                    <td className="py-3 font-bold text-[var(--saffron)]">{formatPrice(p.discountedPrice)}</td>
                    <td className="py-3 text-stone-700">{p.stock}</td>
                    <td className="py-3">
                      <button
                        onClick={() => handleToggleStock(p.id)}
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-transform hover:scale-105 ${
                          p.availability === 'in_stock'
                            ? 'bg-emerald-100 text-emerald-800'
                            : p.availability === 'limited'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                        title="Click to toggle status (Demo)"
                      >
                        ● {p.availability.replace('_', ' ')}
                      </button>
                    </td>
                    <td className="py-3 text-right">
                      <Link
                        href={`/products/${p.slug}`}
                        className="text-stone-500 hover:text-[var(--maroon)] p-1 inline-flex items-center gap-1 font-semibold"
                      >
                        <Eye size={13} /> View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ORDERS */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-2xl border p-5 sm:p-6 shadow-sm space-y-4" style={{ borderColor: 'var(--border)' }}>
          <h3 className="font-heading font-bold text-base" style={{ color: 'var(--maroon)' }}>
            All Customer Demo Orders ({allOrders.length})
          </h3>

          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 text-stone-400 uppercase text-[10px]">
                  <th className="py-2">Order ID</th>
                  <th className="py-2">Customer</th>
                  <th className="py-2">Date</th>
                  <th className="py-2">Items Count</th>
                  <th className="py-2">Total Amount</th>
                  <th className="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {allOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-stone-50">
                    <td className="py-3 font-mono font-bold text-stone-900">{ord.id}</td>
                    <td className="py-3 text-stone-700">{ord.customer?.name || 'Devotee Customer'}</td>
                    <td className="py-3 text-stone-500">{ord.date}</td>
                    <td className="py-3 text-stone-600">{ord.items?.length || 1} items</td>
                    <td className="py-3 font-bold text-stone-900">{formatPrice(ord.total)}</td>
                    <td className="py-3 text-right">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: PANDITS */}
      {activeTab === 'pandits' && (
        <div className="bg-white rounded-2xl border p-5 sm:p-6 shadow-sm space-y-4" style={{ borderColor: 'var(--border)' }}>
          <h3 className="font-heading font-bold text-base" style={{ color: 'var(--maroon)' }}>
            Registered Verified Pandits ({pandits.length})
          </h3>

          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 text-stone-400 uppercase text-[10px]">
                  <th className="py-2">Pandit Name</th>
                  <th className="py-2">Location</th>
                  <th className="py-2">Experience</th>
                  <th className="py-2">Rating</th>
                  <th className="py-2">Price Base</th>
                  <th className="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {pandits.map((p) => (
                  <tr key={p.id} className="hover:bg-stone-50">
                    <td className="py-3 font-bold text-stone-900">{p.name}</td>
                    <td className="py-3 text-stone-600">{p.location}</td>
                    <td className="py-3 text-stone-600">{p.experience} Years</td>
                    <td className="py-3 text-amber-600 font-bold">★ {p.rating} ({p.reviewCount})</td>
                    <td className="py-3 font-bold text-[var(--saffron)]">{formatPrice(p.pricePerPooja)}</td>
                    <td className="py-3 text-right">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${p.isAvailable ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100 text-stone-600'}`}>
                        {p.isAvailable ? 'Available' : 'Booked'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: BOOKINGS */}
      {activeTab === 'bookings' && (
        <div className="bg-white rounded-2xl border p-5 sm:p-6 shadow-sm space-y-4" style={{ borderColor: 'var(--border)' }}>
          <h3 className="font-heading font-bold text-base" style={{ color: 'var(--maroon)' }}>
            Customer Puja Bookings ({allBookings.length})
          </h3>

          {allBookings.length === 0 ? (
            <div className="text-center py-10 text-stone-400">
              No booking appointments placed yet. Book a Pandit to see records appear here.
            </div>
          ) : (
            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-200 text-stone-400 uppercase text-[10px]">
                    <th className="py-2">Booking ID</th>
                    <th className="py-2">Customer</th>
                    <th className="py-2">Pandit</th>
                    <th className="py-2">Ritual</th>
                    <th className="py-2">Date & Slot</th>
                    <th className="py-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {allBookings.map((b) => (
                    <tr key={b.bookingId} className="hover:bg-stone-50">
                      <td className="py-3 font-mono font-bold text-stone-900">{b.bookingId}</td>
                      <td className="py-3 text-stone-800 font-medium">{b.customerName}</td>
                      <td className="py-3 text-stone-700">{b.panditName}</td>
                      <td className="py-3 font-semibold text-[var(--maroon)]">{b.service}</td>
                      <td className="py-3 text-stone-500">{b.date} ({b.timeSlot})</td>
                      <td className="py-3 text-right">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB: FLOWER SUBSCRIPTIONS */}
      {activeTab === 'subscriptions' && (
        <div className="bg-white rounded-2xl border p-5 shadow-sm space-y-4" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-base sm:text-lg" style={{ color: 'var(--maroon)' }}>
              Active Daily Flower Subscriptions & Dawn Delivery Routes
            </h3>
            <span className="text-xs bg-emerald-50 text-emerald-800 font-bold px-3 py-1 rounded-full border border-emerald-200">
              {subscriptions.filter((s) => s.status === 'active').length} Active Routes
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b text-stone-600">
                <tr>
                  <th className="p-3 font-semibold">Sub ID</th>
                  <th className="p-3 font-semibold">Flower / Offering</th>
                  <th className="p-3 font-semibold">Devotee</th>
                  <th className="p-3 font-semibold">Daily Quantity</th>
                  <th className="p-3 font-semibold">Delivery Window</th>
                  <th className="p-3 font-semibold">Progress</th>
                  <th className="p-3 font-semibold">Plan Total</th>
                  <th className="p-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {subscriptions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-stone-50/50">
                    <td className="p-3 font-mono font-bold text-[#8F1D21]">{sub.id}</td>
                    <td className="p-3 font-medium text-stone-900">{sub.productName}</td>
                    <td className="p-3 text-stone-600">
                      <div>
                        <p className="font-semibold text-stone-800">{sub.deliveryAddress.fullName}</p>
                        <p className="text-[10px] text-stone-400">{sub.deliveryAddress.phone}</p>
                        <p className="text-[10px] text-stone-400 truncate max-w-[150px]">{sub.deliveryAddress.addressLine}</p>
                      </div>
                    </td>
                    <td className="p-3 font-semibold text-stone-800">
                      {sub.quantity} {sub.quantityUnit} / day
                    </td>
                    <td className="p-3 text-stone-600">
                      <p className="font-medium">{sub.timeSlot}</p>
                      <p className="text-[10px] text-stone-400 capitalize">{sub.frequency}</p>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-stone-100 overflow-hidden">
                          <div
                            className="h-full bg-emerald-600"
                            style={{
                              width: `${Math.min(
                                100,
                                Math.round((sub.deliveriesCompleted / (sub.totalDeliveries || 30)) * 100)
                              )}%`,
                            }}
                          />
                        </div>
                        <span className="text-[10px] text-stone-500">
                          {sub.deliveriesCompleted}/{sub.totalDeliveries || 30}
                        </span>
                      </div>
                    </td>
                    <td className="p-3 font-bold text-[#8F1D21]">₹{sub.pricing.finalTotal}</td>
                    <td className="p-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          sub.status === 'active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : sub.status === 'paused'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {sub.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
            <h3 className="font-heading font-bold text-lg mb-4" style={{ color: 'var(--maroon)' }}>
              Add New Product (Demo)
            </h3>
            <form onSubmit={handleAddProduct} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-stone-700 block mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  value={newProductName}
                  onChange={(e) => setNewProductName(e.target.value)}
                  placeholder="e.g. Brass Puja Shankh"
                  className="w-full p-2 rounded-lg border bg-stone-50 text-xs"
                />
              </div>

              <div>
                <label className="font-bold text-stone-700 block mb-1">Category</label>
                <select
                  value={newProductCategory}
                  onChange={(e) => setNewProductCategory(e.target.value)}
                  className="w-full p-2 rounded-lg border bg-stone-50 text-xs cursor-pointer"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-stone-700 block mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={newProductPrice}
                    onChange={(e) => setNewProductPrice(e.target.value)}
                    className="w-full p-2 rounded-lg border bg-stone-50 text-xs"
                  />
                </div>
                <div>
                  <label className="font-bold text-stone-700 block mb-1">Initial Stock</label>
                  <input
                    type="number"
                    required
                    value={newProductStock}
                    onChange={(e) => setNewProductStock(e.target.value)}
                    className="w-full p-2 rounded-lg border bg-stone-50 text-xs"
                  />
                </div>
              </div>

              <div className="pt-3 flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 rounded-lg border border-stone-300 text-stone-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary px-4 py-1.5 text-xs font-bold"
                >
                  Add Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
