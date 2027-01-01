'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  LayoutGrid,
  Bell,
  ShoppingBag,
  Calendar,
  Flower2,
  Truck,
  Package,
  Layers,
  Boxes,
  Gift,
  Users,
  IndianRupee,
  Megaphone,
  BarChart3,
  Activity,
  Settings,
  HelpCircle,
  Search,
  ChevronDown,
  ChevronRight,
  Download,
  Plus,
  ArrowRight,
  ArrowUpRight,
  MoreHorizontal,
  TrendingUp,
  Lock,
  Mail,
  ShieldCheck,
  AlertTriangle,
  ArrowLeft,
  LogOut,
  Menu,
  X,
  RefreshCw,
} from 'lucide-react';
import { formatPrice } from '@/lib/mockData';
import {
  auth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
} from '@/lib/firebaseConfig';
import {
  getAdminOverview,
  getAdminOrders,
  patchAdminOrder,
  getAdminBookings,
  getAdminSubscriptions,
  patchAdminSubscriptionStatus,
  getAdminProducts,
  createAdminProduct,
  patchAdminProduct,
  getAdminCategories,
  createAdminCategory,
  getAdminCustomers,
  getAdminCampaigns,
  createAdminCampaign,
  deleteAdminCampaign,
  getAdminAuditLogs,
  getAdminSettings,
  saveAdminSettings,
  getAdminBrands,
  createAdminBrand,
  mapBrandProducts,
  getAdminKits,
  createAdminKit,
  updateAdminKit,
  deleteAdminKit,
  getPublicFlowers,
} from '@/lib/api';
import { SalesPerformanceChart, CategoryDonutChart } from '@/components/admin/AdminCharts';
import { AdminOrderInspectorModal } from '@/components/admin/AdminOrderInspectorModal';
import { AddProductModal, AddCampaignModal } from '@/components/admin/AdminModals';
import {
  NotificationsView,
  OrdersView,
  BookingsView,
  SubscriptionsView,
  ShippingDeliveryView,
  ProductsView,
  CategoriesBrandsView,
  CustomersView,
  PaymentsFinanceView,
  MarketingView,
  ReportsAnalyticsView,
  AuditLogsView,
  SettingsView,
  HelpSupportView,
  PoojaKitsManagerView,
  PaymentBadge,
  FulfillmentBadge,
  getInitials,
} from '@/components/admin/AdminViews';

type NavKey =
  | 'dashboard'
  | 'notifications'
  | 'orders'
  | 'bookings'
  | 'subscriptions'
  | 'shipping'
  | 'products'
  | 'categories'
  | 'inventory'
  | 'kits'
  | 'customers'
  | 'payments'
  | 'marketing'
  | 'reports'
  | 'audit'
  | 'settings'
  | 'help';

const NAV_LABELS: Record<NavKey, string> = {
  dashboard: 'Dashboard',
  notifications: 'Notifications',
  orders: 'Orders',
  bookings: 'Bookings',
  subscriptions: 'Flower Subscriptions',
  shipping: 'Shipping & Delivery',
  products: 'All Products',
  categories: 'Categories & Brands',
  inventory: 'Inventory',
  kits: 'Pooja Kits',
  customers: 'Customers',
  payments: 'Payments & Finance',
  marketing: 'Marketing',
  reports: 'Sales Reports',
  audit: 'Audit Logs',
  settings: 'Settings',
  help: 'Help & support',
};

const PAGE_TITLES: Record<NavKey, { title: string; subtitle: string }> = {
  dashboard: { title: 'Business overview', subtitle: 'A little clarity for every sacred beginning' },
  notifications: { title: 'Notifications', subtitle: 'Your Pooja Bhandar business workspace.' },
  orders: { title: 'Orders', subtitle: 'Every order, from confirmation to doorstep.' },
  bookings: { title: 'Pandit Bookings', subtitle: 'Ceremony & Muhurat reservations.' },
  subscriptions: { title: 'Flower Subscriptions', subtitle: 'Dawn-harvested pushpa plans.' },
  shipping: { title: 'Shipping & Delivery', subtitle: 'Courier partners & AWB tracking.' },
  products: { title: 'All Products', subtitle: 'Your sacred catalogue & pricing.' },
  categories: { title: 'Categories & Brands', subtitle: 'Organize collections & partner brands.' },
  inventory: { title: 'Inventory', subtitle: 'Live stock levels & restock alerts.' },
  kits: { title: 'Pooja Kits', subtitle: 'Curated ritual sets & festival boxes.' },
  customers: { title: 'Customers', subtitle: 'Your Pooja Bhandar devotee community.' },
  payments: { title: 'Payments & Finance', subtitle: 'Verified revenue & pending collections.' },
  marketing: { title: 'Marketing', subtitle: 'Festival banners & brand campaigns.' },
  reports: { title: 'Sales Reports', subtitle: 'Your Pooja Bhandar business workspace.' },
  audit: { title: 'Audit Logs', subtitle: 'Immutable admin activity trail.' },
  settings: { title: 'Settings', subtitle: 'Workspace & delivery configuration.' },
  help: { title: 'Help & support', subtitle: 'Operations guide & Seva Kendra support.' },
};

export default function AdminControlCentrePage() {
  // ── Firebase Admin Auth State ──
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminAuthError, setAdminAuthError] = useState<string | null>(null);
  const [adminAuthSubmitting, setAdminAuthSubmitting] = useState(false);

  // ── Navigation & Shell State ──
  const [activeNav, setActiveNav] = useState<NavKey>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [daysFilter, setDaysFilter] = useState<number>(30);
  const [chartMode, setChartMode] = useState<'revenue' | 'orders'>('revenue');
  const [globalSearch, setGlobalSearch] = useState('');
  const [orderInitialFilter, setOrderInitialFilter] = useState<string>('all');
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // ── Live Backend Data State ──
  const [backendConnected, setBackendConnected] = useState(true);
  const [loadingData, setLoadingData] = useState(false);
  const [overview, setOverview] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [pandits, setPandits] = useState<any[]>([]);
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [kits, setKits] = useState<any[]>([]);
  const [flowers, setFlowers] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [storeSettings, setStoreSettings] = useState<any>(null);

  // ── Modals & Toast ──
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAddCampaign, setShowAddCampaign] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Auth listener
  useEffect(() => {
    setMounted(true);
    const unsub = onAuthStateChanged(auth, (user) => {
      setAdminUser(user);
      setIsAuthChecking(false);
    });
    return () => unsub();
  }, []);

  // Load all backend admin data
  const loadDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [ovRes, ordRes, prodRes, catRes, brandRes, kitRes, flRes] = await Promise.all([
        getAdminOverview(daysFilter),
        getAdminOrders(),
        getAdminProducts(),
        getAdminCategories(),
        getAdminBrands().catch(() => ({ brands: [] })),
        getAdminKits().catch(() => ({ kits: [] })),
        getPublicFlowers().catch(() => ({ data: [] })),
      ]);
      setBackendConnected(true);
      if (ovRes?.success) setOverview(ovRes);
      if (ordRes?.orders) setOrders(ordRes.orders);
      if (prodRes?.products) setProducts(prodRes.products);
      if (catRes?.categories) setCategories(catRes.categories);
      if (brandRes?.brands) setBrands(brandRes.brands);
      if (kitRes?.kits) setKits(kitRes.kits);
      if (flRes?.data) setFlowers(flRes.data);
    } catch {
      setBackendConnected(false);
      // Graceful fallback if offline
      if (orders.length === 0) {
        const localOrders = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('pb-orders') || '[]') : [];
        setOrders(localOrders);
      }
    } finally {
      setLoadingData(false);
    }
  }, [daysFilter]);

  useEffect(() => {
    if (adminUser) {
      loadDashboardData();
    }
  }, [adminUser, loadDashboardData]);

  // Lazy-load secondary tabs when visited
  useEffect(() => {
    if (!adminUser) return;
    if (activeNav === 'bookings') {
      getAdminBookings()
        .then((res) => {
          if (res?.bookings) setBookings(res.bookings);
          if (res?.pandits?.length) setPandits(res.pandits);
        })
        .catch(() => {});
    } else if (activeNav === 'subscriptions') {
      getAdminSubscriptions()
        .then((res) => {
          if (res?.subscriptions) setSubscriptions(res.subscriptions);
        })
        .catch(() => {});
    } else if (activeNav === 'customers') {
      getAdminCustomers()
        .then((res) => {
          if (res?.customers) setCustomers(res.customers);
        })
        .catch(() => {});
    } else if (activeNav === 'marketing') {
      getAdminCampaigns()
        .then((res) => {
          if (res?.campaigns?.length) setCampaigns(res.campaigns);
        })
        .catch(() => {});
    } else if (activeNav === 'audit') {
      getAdminAuditLogs()
        .then((res) => {
          if (res?.logs) setAuditLogs(res.logs);
        })
        .catch(() => {});
    } else if (activeNav === 'settings') {
      getAdminSettings()
        .then((res) => {
          if (res?.settings) setStoreSettings(res.settings);
        })
        .catch(() => {});
    }
  }, [activeNav, adminUser]);

  // ── Mutations ──
  const handleQuickOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      await patchAdminOrder(orderId, {
        status: newStatus,
        actor: adminUser?.email || 'Admin',
      });
      notify(`Order ${orderId} updated to ${newStatus}`);
      // Sync localStorage & custom event for customer tabs
      if (typeof window !== 'undefined') {
        const stored = JSON.parse(localStorage.getItem('pb-orders') || '[]');
        const updated = stored.map((o: any) =>
          o.id === orderId || o.orderNumber === orderId ? { ...o, status: newStatus } : o
        );
        localStorage.setItem('pb-orders', JSON.stringify(updated));
        window.dispatchEvent(new CustomEvent('pb-order-status-updated', { detail: { orderId, status: newStatus } }));
      }
      await loadDashboardData();
    } catch (err: any) {
      notify(err.message || 'Failed to update order');
    }
  };

  const handleSaveOrderInspector = async (
    orderId: string,
    payload: {
      status: string;
      paymentStatus: string;
      courierPartner: string;
      trackingNumber: string;
      adminNotes: string;
    }
  ) => {
    await patchAdminOrder(orderId, { ...payload, actor: adminUser?.email || 'Admin' });
    if (typeof window !== 'undefined') {
      const stored = JSON.parse(localStorage.getItem('pb-orders') || '[]');
      const updated = stored.map((o: any) =>
        o.id === orderId || o.orderNumber === orderId ? { ...o, ...payload } : o
      );
      localStorage.setItem('pb-orders', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('pb-order-status-updated', { detail: { orderId, status: payload.status } }));
    }
    await loadDashboardData();
  };

  const handleVerifyPayment = async (orderId: string, paymentStatus: 'Paid' | 'Pending' | 'Refunded') => {
    try {
      await patchAdminOrder(orderId, { paymentStatus, actor: adminUser?.email || 'Admin' });
      notify(`Payment marked ${paymentStatus} for ${orderId}`);
      await loadDashboardData();
    } catch (err: any) {
      notify(err.message || 'Payment update failed');
    }
  };

  const handleAdjustStock = async (productId: string, newStock: number) => {
    try {
      await patchAdminProduct(productId, { stock: newStock, actor: adminUser?.email || 'Admin' });
      notify(`Stock updated to ${newStock} units`);
      await loadDashboardData();
    } catch (err: any) {
      notify(err.message || 'Stock update failed');
    }
  };

  const handleCreateProduct = async (payload: any) => {
    await createAdminProduct({ ...payload, actor: adminUser?.email || 'Admin' });
    notify(`Product "${payload.name}" added to catalogue`);
    await loadDashboardData();
  };

  const handleCreateCategory = async (name: string, description: string) => {
    await createAdminCategory({ name, description, actor: adminUser?.email || 'Admin' });
    notify(`Category "${name}" created`);
    await loadDashboardData();
  };

  const handleCreateBrand = async (payload: {
    name: string;
    tagline: string;
    logoText: string;
    logoBg: string;
    category: string;
  }) => {
    await createAdminBrand({ ...payload, actor: adminUser?.email || 'Admin' });
    notify(`Brand "${payload.name}" added`);
    await loadDashboardData();
  };

  const handleMapBrandProducts = async (brandId: string, productIds: string[]) => {
    await mapBrandProducts(brandId, productIds, adminUser?.email || 'Admin');
    notify(`Mapped ${productIds.length} products to brand`);
    await loadDashboardData();
  };

  const handleCreateKit = async (payload: any) => {
    await createAdminKit({ ...payload, actor: adminUser?.email || 'Admin' });
    notify(`Pooja Kit "${payload.name}" created`);
    await loadDashboardData();
  };

  const handleUpdateKit = async (id: string, payload: any) => {
    await updateAdminKit(id, { ...payload, actor: adminUser?.email || 'Admin' });
    notify(`Pooja Kit updated`);
    await loadDashboardData();
  };

  const handleDeleteKit = async (id: string) => {
    await deleteAdminKit(id);
    notify(`Pooja Kit deleted`);
    await loadDashboardData();
  };

  const handleUpdateSubscriptionStatus = async (id: string, status: 'active' | 'paused' | 'cancelled') => {
    await patchAdminSubscriptionStatus(id, status, adminUser?.email || 'Admin');
    notify(`Subscription ${id} set to ${status}`);
    const res = await getAdminSubscriptions();
    if (res?.subscriptions) setSubscriptions(res.subscriptions);
  };

  const handleCreateCampaign = async (payload: any) => {
    await createAdminCampaign(payload);
    notify('Campaign published');
    const res = await getAdminCampaigns();
    if (res?.campaigns) setCampaigns(res.campaigns);
  };

  const handleDeleteCampaign = async (id: string) => {
    await deleteAdminCampaign(id);
    notify('Campaign removed');
    setCampaigns((prev) => prev.filter((c) => (c._id || c.id) !== id));
  };

  const handleSaveSettings = async (payload: any) => {
    await saveAdminSettings({ ...payload, actor: adminUser?.email || 'Admin' });
    notify('Store settings updated');
  };

  const handleExportCsv = () => {
    const headers = ['Order ID', 'Date', 'Customer', 'Phone', 'Amount', 'Payment', 'Fulfillment'];
    const rows = orders.map((o) => [
      o.orderNumber || o.id,
      o.createdAt ? new Date(o.createdAt).toISOString().split('T')[0] : o.date || '',
      `"${o.customer?.name || 'Devotee'}"`,
      `"${o.customer?.phone || ''}"`,
      o.pricing?.finalTotal ?? o.total ?? 0,
      o.paymentStatus || 'Paid',
      o.status || 'Confirmed',
    ]);
    const csv = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csv);
    link.download = `pooja-bhandar-orders-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminAuthError(null);
    setAdminAuthSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, adminEmail.trim(), adminPassword);
    } catch (err: any) {
      setAdminAuthError(
        err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found'
          ? 'Invalid administrator email or password.'
          : err.message || 'Authentication failed.'
      );
    } finally {
      setAdminAuthSubmitting(false);
    }
  };

  const handleAdminLogout = async () => {
    await signOut(auth);
    setAdminUser(null);
  };

  // ── Auth Gate ──
  if (!mounted || isAuthChecking) {
    return (
      <div className="min-h-screen bg-[#FAF7F0] flex flex-col items-center justify-center p-4">
        <div className="w-12 h-12 rounded-full border-4 border-[#68171B] border-t-transparent animate-spin mb-3" />
        <p className="font-serif text-[#68171B] font-bold">॥ श्री गणेशाय नमः ॥</p>
        <p className="text-xs text-[#8C7E74] mt-1">Verifying Business Control Centre session...</p>
      </div>
    );
  }

  if (!adminUser) {
    return (
      <div className="min-h-screen bg-[#FAF7F0] flex flex-col justify-center items-center p-4 text-[#201B19]">
        <div className="max-w-md w-full bg-white rounded-3xl border border-[#E8DFD2] shadow-xl p-7 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#431217] text-[#E5B56A] flex items-center justify-center font-serif font-bold text-2xl mx-auto shadow-md">
              ॐ
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#8F1D21] block">
              Pooja Bhandar · Business Control Centre
            </span>
            <h1 className="font-serif font-bold text-2xl text-[#68171B]">Admin Sign In</h1>
            <p className="text-xs text-[#7C6F66]">
              Role-Based Access Control (RBAC). Pre-provisioned administrator credentials required.
            </p>
          </div>

          {adminAuthError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
              <AlertTriangle size={15} className="shrink-0 mt-0.5" />
              <span>{adminAuthError}</span>
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-[#5C4E46] mb-1.5">Administrator Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7E74]" />
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@poojabhandar.com"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#68171B]"
                />
              </div>
            </div>
            <div>
              <label className="block font-bold text-[#5C4E46] mb-1.5">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7E74]" />
                <input
                  type="password"
                  required
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#68171B]"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={adminAuthSubmitting}
              className="w-full bg-[#68171B] hover:bg-[#431217] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <ShieldCheck size={16} />
              <span>{adminAuthSubmitting ? 'Signing in...' : 'Sign In as Administrator'}</span>
            </button>
          </form>

          <div className="pt-3 border-t border-[#FAF7F0] text-center">
            <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#68171B] hover:underline">
              <ArrowLeft size={13} />
              <span>Return to Storefront</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Computed metrics for Dashboard Overview
  const kpis = overview?.kpis || {
    verifiedRevenue: orders.filter((o) => o.paymentStatus === 'Paid').reduce((a, o) => a + (o.pricing?.finalTotal ?? o.total ?? 0), 0),
    totalOrders: orders.length,
    awaitingConfirmation: orders.filter((o) => o.status === 'Pending').length,
    uniqueCustomers: new Set(orders.map((o) => o.customer?.phone).filter(Boolean)).size || orders.length,
    averageOrderValue: orders.length
      ? Math.round(orders.reduce((a, o) => a + (o.pricing?.finalTotal ?? o.total ?? 0), 0) / orders.length)
      : 0,
  };
  const attention = overview?.needsAttention || {
    ordersToConfirm: orders.filter((o) => o.status === 'Pending').length,
    readyForDispatch: orders.filter((o) => o.status === 'Confirmed' || o.status === 'Packed').length,
    paymentsToReview: orders.filter((o) => o.paymentStatus !== 'Paid' && o.status !== 'Cancelled').length,
    lowStockCount: products.filter((p) => (p.stock ?? 0) <= 15).length,
  };
  const recentOrders = overview?.recentOrders || orders.slice(0, 5);
  const catalogueHighlights = overview?.catalogueHighlights || products.slice(0, 4);
  const inventoryWatch = overview?.inventoryWatch || products.filter((p) => (p.stock ?? 0) <= 15).slice(0, 4);
  const notificationsList = overview?.notifications || [];

  const handleGlobalSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && globalSearch.trim()) {
      const q = globalSearch.toLowerCase();
      if (q.startsWith('pb-')) {
        setActiveNav('orders');
      } else {
        setActiveNav('products');
      }
    }
  };

  const navGroups: Array<{
    heading: string;
    items: Array<{ key: NavKey; label: string; icon: any; badge?: number; chevron?: boolean }>;
  }> = [
    {
      heading: 'OVERVIEW',
      items: [
        { key: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
        { key: 'notifications', label: 'Notifications', icon: Bell },
      ],
    },
    {
      heading: 'SALES & OPERATIONS',
      items: [
        { key: 'orders', label: 'Orders', icon: ShoppingBag, badge: attention.ordersToConfirm || undefined },
        { key: 'bookings', label: 'Bookings', icon: Calendar, chevron: true },
        { key: 'subscriptions', label: 'Flower Subscriptions', icon: Flower2, chevron: true },
        { key: 'shipping', label: 'Shipping & Delivery', icon: Truck, chevron: true },
      ],
    },
    {
      heading: 'CATALOGUE',
      items: [
        { key: 'products', label: 'All Products', icon: Package },
        { key: 'categories', label: 'Categories & Brands', icon: Layers, chevron: true },
        { key: 'inventory', label: 'Inventory', icon: Boxes },
        { key: 'kits', label: 'Pooja Kits', icon: Gift, chevron: true },
      ],
    },
    {
      heading: 'BUSINESS',
      items: [
        { key: 'customers', label: 'Customers', icon: Users },
        { key: 'payments', label: 'Payments & Finance', icon: IndianRupee, chevron: true },
        { key: 'marketing', label: 'Marketing', icon: Megaphone, chevron: true },
        { key: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
      ],
    },
    {
      heading: 'SYSTEM',
      items: [
        { key: 'audit', label: 'Audit Logs', icon: Activity },
        { key: 'settings', label: 'Settings', icon: Settings },
      ],
    },
  ];

  const pageMeta = PAGE_TITLES[activeNav];

  return (
    <div className="min-h-screen flex bg-[#FAF7F0] text-[#201B19]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* ── LEFT FIXED DEEP BURGUNDY SIDEBAR ── */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 bg-[#431217] text-[#F5EDE2] flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="px-5 pt-5 pb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-serif text-2xl text-[#D4AF37] leading-none">ॐ</span>
            <div>
              <div className="font-serif font-semibold text-[18px] leading-tight text-white">
                Pooja Bhandar
              </div>
              <div className="text-[9px] tracking-[0.14em] uppercase text-[#C9A87C] font-semibold mt-0.5">
                Business Control Centre
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-[#C9A87C] hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Workspace Switcher */}
        <div className="px-4 pb-4">
          <div className="px-3 py-2.5 rounded-xl bg-[#52181E] border border-[#68232A] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#68232A] text-[#D4AF37] flex items-center justify-center">
                <ShoppingBag size={14} />
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold text-white leading-tight">Business workspace</div>
                <div className="text-[10px] text-[#C9A87C]">
                  {backendConnected ? 'Live MongoDB' : 'Local fallback'}
                </div>
              </div>
            </div>
            <ChevronDown size={14} className="text-[#C9A87C]" />
          </div>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 overflow-y-auto px-3 space-y-5 pb-4">
          {navGroups.map((group) => (
            <div key={group.heading} className="space-y-1">
              <div className="px-3 text-[10px] font-bold tracking-[0.12em] text-[#B3877F] uppercase mb-1.5">
                {group.heading}
              </div>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activeNav === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setOrderInitialFilter('all');
                      setActiveNav(item.key);
                      setSidebarOpen(false);
                    }}
                    className={`w-full px-3 py-2 rounded-xl text-[12.5px] font-medium flex items-center justify-between transition-all relative cursor-pointer ${
                      active
                        ? 'bg-[#5B1D24] text-white font-semibold shadow-xs'
                        : 'text-[#DFD1C7] hover:bg-[#52181E]/60 hover:text-white'
                    }`}
                  >
                    {active && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-[#D4AF37]" />
                    )}
                    <span className="flex items-center gap-2.5">
                      <Icon size={15} className={active ? 'text-[#D4AF37]' : 'text-[#C29C94]'} />
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && item.badge > 0 ? (
                      <span className="px-1.5 py-0.5 rounded bg-[#D4AF37] text-[#2A0B0E] text-[10px] font-bold leading-none">
                        {item.badge}
                      </span>
                    ) : item.chevron ? (
                      <ChevronRight size={13} className="text-[#9E756E]" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom Help & Support */}
        <div className="p-3 border-t border-[#5A1D23]">
          <button
            type="button"
            onClick={() => {
              setActiveNav('help');
              setSidebarOpen(false);
            }}
            className="w-full px-3 py-2 rounded-xl text-[12.5px] text-[#DFD1C7] hover:bg-[#52181E]/60 hover:text-white flex items-center justify-between cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <HelpCircle size={15} className="text-[#C29C94]" />
              <span>Help & support</span>
            </span>
            <ArrowUpRight size={13} className="text-[#9E756E]" />
          </button>
        </div>
      </aside>

      {/* ── RIGHT WORKSPACE COLUMN ── */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top White Utility Bar */}
        <header className="sticky top-0 z-30 h-14 bg-[#FAF7F0] border-b border-[#E8DFD2] px-4 sm:px-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-lg border border-[#E8DFD2] text-[#5C4E46]"
            >
              <Menu size={17} />
            </button>
            <div className="flex items-center gap-2 text-[#8C7E74]">
              <span>Pooja Bhandar</span>
              <span>›</span>
              <span className="font-semibold text-[#201B19]">{NAV_LABELS[activeNav]}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="hidden md:flex items-center relative w-64">
              <Search size={14} className="absolute left-3 text-[#8C7E74]" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                onKeyDown={handleGlobalSearchKeyDown}
                placeholder="Search products, orders, customers..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0]/60 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#68171B]"
              />
            </div>

            {/* Refresh */}
            <button
              type="button"
              onClick={loadDashboardData}
              className="p-1.5 rounded-lg border border-[#E8DFD2] text-[#7C6F66] hover:text-[#201B19] bg-white cursor-pointer"
              title="Refresh live data"
            >
              <RefreshCw size={13} className={loadingData ? 'animate-spin' : ''} />
            </button>

            {/* Live Status Pill */}
            <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium text-[#5C4E46]">
              <span className={`w-2 h-2 rounded-full ${backendConnected ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              <span>{backendConnected ? 'Live database' : 'Local mode'}</span>
            </div>

            {/* Notification Bell */}
            <button
              type="button"
              onClick={() => setActiveNav('notifications')}
              className="relative p-1.5 rounded-lg hover:bg-[#FAF7F0] text-[#5C4E46] cursor-pointer"
              title="Operational notifications"
            >
              <Bell size={16} />
              {notificationsList.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#8F1D21]" />
              )}
            </button>

            {/* Admin Profile Dropdown */}
            <div className="relative pl-2 border-l border-[#E8DFD2]">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((v) => !v)}
                className="flex items-center gap-2 cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-[#FAF7F0] border border-[#E2D4BD] text-[#68171B] font-bold text-xs flex items-center justify-center">
                  {(adminUser.email?.[0] || 'A').toUpperCase()}
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-[11px] font-bold text-[#201B19] leading-tight">
                    {adminUser.email?.split('@')[0] || 'Admin'}
                  </div>
                  <div className="text-[10px] text-[#8C7E74]">Business workspace</div>
                </div>
                <ChevronDown size={13} className="text-[#8C7E74]" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl border border-[#E8DFD2] shadow-xl py-2 z-50 text-xs">
                  <div className="px-4 py-2 border-b border-[#FAF7F0]">
                    <p className="font-bold text-[#201B19] truncate">{adminUser.email}</p>
                    <p className="text-[10px] text-[#8C7E74]">Administrator</p>
                  </div>
                  <Link
                    href="/"
                    target="_blank"
                    className="block px-4 py-2 text-[#3C312B] hover:bg-[#FAF7F0]"
                  >
                    Open Live Storefront ↗
                  </Link>
                  <button
                    type="button"
                    onClick={handleAdminLogout}
                    className="w-full text-left px-4 py-2 text-rose-700 font-semibold hover:bg-rose-50 flex items-center gap-1.5 cursor-pointer"
                  >
                    <LogOut size={13} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Scrollable Content */}
        <main className="flex-1 px-4 sm:px-7 py-6 space-y-6 max-w-[1440px] w-full mx-auto">
          {/* Page Header & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#8C7E74] block mb-1">
                YOUR BUSINESS, AT A GLANCE
              </span>
              <h1 className="font-serif text-3xl sm:text-[34px] font-normal text-[#54161D] leading-tight">
                {pageMeta.title}
              </h1>
              <p className="text-xs text-[#7C6F66] mt-1">{pageMeta.subtitle}</p>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <select
                value={daysFilter}
                onChange={(e) => setDaysFilter(Number(e.target.value))}
                className="px-3.5 py-2 rounded-xl border border-[#E8DFD2] bg-white text-xs font-semibold text-[#201B19] cursor-pointer focus:outline-none"
              >
                <option value={7}>Last 7 days</option>
                <option value={30}>Last 30 days</option>
                <option value={90}>Last 90 days</option>
              </select>

              <button
                type="button"
                onClick={handleExportCsv}
                className="px-3.5 py-2 rounded-xl border border-[#E8DFD2] bg-white text-xs font-semibold text-[#201B19] hover:border-[#68171B] flex items-center gap-1.5 cursor-pointer"
              >
                <Download size={14} />
                <span>Export</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAddProduct(true)}
                className="px-4 py-2 rounded-xl bg-[#8F1D21] hover:bg-[#68171B] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Plus size={14} />
                <span>Add product</span>
              </button>
            </div>
          </div>

          {/* ── VIEW ROUTER ── */}
          {activeNav === 'dashboard' && (
            <div className="space-y-6">
              {/* Deep Maroon Welcome Banner */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#58161D] via-[#681C24] to-[#4A1218] text-white px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                <div className="relative z-10 space-y-2 max-w-xl">
                  <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#E5B56A] block">
                    — NAMASTE, ADMIN
                  </span>
                  <h2 className="font-serif text-2xl sm:text-[26px] font-normal text-white leading-snug">
                    Good things begin with devotion.
                  </h2>
                  <p className="text-xs text-[#E8D7CE]">
                    You have{' '}
                    <span className="font-bold text-white underline decoration-[#E5B56A]/60">
                      {attention.ordersToConfirm} orders
                    </span>{' '}
                    to confirm and{' '}
                    <span className="font-bold text-white underline decoration-[#E5B56A]/60">
                      {attention.paymentsToReview} payments
                    </span>{' '}
                    awaiting review.
                  </p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveNav('orders')}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#76272F] hover:bg-[#8A3039] border border-[#96424B] text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      <span>Let&apos;s get started</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>

                {/* Subtle Om Watermark */}
                <span className="hidden md:block font-serif text-[120px] leading-none text-[#E5B56A]/10 select-none pointer-events-none mr-12">
                  ॐ
                </span>

                <div className="relative z-10 sm:text-right">
                  <span className="text-[9px] font-bold tracking-[0.16em] uppercase text-[#C9A87C] block">
                    BUSINESS WORKSPACE
                  </span>
                  <div className="font-serif text-xl text-white mt-0.5">Pooja Bhandar</div>
                  <div className="text-[11px] text-[#D8C1B6] mt-0.5">
                    {backendConnected ? 'MongoDB live records' : 'Local workspace'}
                  </div>
                </div>
              </div>

              {/* 4 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2] shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#7C6F66] font-medium">Verified revenue</span>
                    <span className="w-8 h-8 rounded-xl bg-[#FAF7F0] text-[#8F1D21] flex items-center justify-center text-xs font-bold">
                      ₹
                    </span>
                  </div>
                  <div className="font-serif text-3xl font-bold text-[#201B19] mt-3">
                    {formatPrice(kpis.verifiedRevenue || 0)}
                  </div>
                  <div className="text-[11px] text-[#8C7E74] mt-1.5">• Collected payments only</div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2] shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#7C6F66] font-medium">Total orders</span>
                    <span className="w-8 h-8 rounded-xl bg-[#FAF7F0] text-[#8F1D21] flex items-center justify-center">
                      <ShoppingBag size={15} />
                    </span>
                  </div>
                  <div className="font-serif text-3xl font-bold text-[#201B19] mt-3">
                    {kpis.totalOrders || 0}
                  </div>
                  <div className="text-[11px] text-[#8C7E74] mt-1.5">
                    • {kpis.awaitingConfirmation || 0} awaiting confirmation
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2] shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#7C6F66] font-medium">Customers</span>
                    <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                      <Users size={15} />
                    </span>
                  </div>
                  <div className="font-serif text-3xl font-bold text-[#201B19] mt-3">
                    {kpis.uniqueCustomers || 0}
                  </div>
                  <div className="text-[11px] text-[#8C7E74] mt-1.5">• Unique customers in this period</div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2] shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#7C6F66] font-medium">Average order value</span>
                    <span className="w-8 h-8 rounded-xl bg-[#FAF7F0] text-[#5C4E46] flex items-center justify-center">
                      <TrendingUp size={15} />
                    </span>
                  </div>
                  <div className="font-serif text-3xl font-bold text-[#201B19] mt-3">
                    {formatPrice(kpis.averageOrderValue || 0)}
                  </div>
                  <div className="text-[11px] text-[#8C7E74] mt-1.5">• Across this period&apos;s orders</div>
                </div>
              </div>

              {/* Sales Performance + Needs Your Attention */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-[#E8DFD2] shadow-2xs">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-serif font-bold text-base text-[#201B19]">Sales performance</h3>
                      <p className="text-xs text-[#8C7E74]">Your revenue story, one day at a time</p>
                      <p className="font-serif text-2xl font-bold text-[#201B19] mt-2">
                        {chartMode === 'revenue' ? formatPrice(kpis.verifiedRevenue || 0) : `${kpis.totalOrders || 0} orders`}
                        <span className="font-sans text-[11px] font-normal text-[#8C7E74] ml-2">
                          • {chartMode === 'revenue' ? 'verified revenue' : 'order volume'} · selected period
                        </span>
                      </p>
                    </div>
                    <div className="inline-flex rounded-xl bg-[#FAF7F0] p-1 border border-[#E8DFD2] text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => setChartMode('revenue')}
                        className={`px-3 py-1 rounded-lg cursor-pointer ${
                          chartMode === 'revenue' ? 'bg-white shadow-2xs text-[#201B19]' : 'text-[#8C7E74]'
                        }`}
                      >
                        Revenue
                      </button>
                      <button
                        type="button"
                        onClick={() => setChartMode('orders')}
                        className={`px-3 py-1 rounded-lg cursor-pointer ${
                          chartMode === 'orders' ? 'bg-white shadow-2xs text-[#201B19]' : 'text-[#8C7E74]'
                        }`}
                      >
                        Orders
                      </button>
                    </div>
                  </div>
                  <SalesPerformanceChart data={overview?.salesPerformance || []} mode={chartMode} />
                </div>

                {/* Needs Your Attention */}
                <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-[#E8DFD2] shadow-2xs flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-base text-[#201B19]">Needs your attention</h3>
                    <p className="text-xs text-[#8C7E74] mb-4">Keep your business flowing</p>

                    <div className="divide-y divide-[#FAF7F0]">
                      {[
                        {
                          label: 'Orders to confirm',
                          count: attention.ordersToConfirm,
                          icon: ShoppingBag,
                          iconBg: 'bg-[#FAF7F0] text-[#8F1D21]',
                          onClick: () => {
                            setOrderInitialFilter('Pending');
                            setActiveNav('orders');
                          },
                        },
                        {
                          label: 'Ready for dispatch',
                          count: attention.readyForDispatch,
                          icon: Truck,
                          iconBg: 'bg-emerald-50 text-emerald-700',
                          onClick: () => setActiveNav('shipping'),
                        },
                        {
                          label: 'Payments to review',
                          count: attention.paymentsToReview,
                          icon: IndianRupee,
                          iconBg: 'bg-[#FAF7F0] text-[#8F1D21]',
                          onClick: () => setActiveNav('payments'),
                        },
                        {
                          label: 'Low-stock products',
                          count: attention.lowStockCount,
                          icon: Boxes,
                          iconBg: 'bg-amber-50 text-amber-800',
                          onClick: () => setActiveNav('inventory'),
                        },
                      ].map((row) => {
                        const Icon = row.icon;
                        return (
                          <button
                            key={row.label}
                            type="button"
                            onClick={row.onClick}
                            className="w-full py-3.5 flex items-center justify-between hover:bg-[#FAF7F0]/60 px-1 rounded-lg transition-colors cursor-pointer"
                          >
                            <span className="flex items-center gap-3 text-xs font-semibold text-[#201B19]">
                              <span className={`w-8 h-8 rounded-xl flex items-center justify-center ${row.iconBg}`}>
                                <Icon size={15} />
                              </span>
                              <span>{row.label}</span>
                            </span>
                            <span className="flex items-center gap-2 font-serif text-base font-bold text-[#201B19]">
                              <span>{String(row.count).padStart(2, '0')}</span>
                              <ChevronRight size={14} className="text-[#8C7E74]" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Orders + Revenue by Category */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E8DFD2] shadow-2xs overflow-hidden">
                  <div className="p-6 pb-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-base text-[#201B19]">Recent orders</h3>
                      <p className="text-xs text-[#8C7E74]">The latest activity from your customers</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveNav('orders')}
                      className="text-xs font-semibold text-[#68171B] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>View all orders</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#FAF7F0] text-[#7C6F66] text-[11px] font-semibold border-y border-[#E8DFD2]">
                        <tr>
                          <th className="py-2.5 px-6">Order ID</th>
                          <th className="py-2.5 px-4">Customer</th>
                          <th className="py-2.5 px-4">Amount</th>
                          <th className="py-2.5 px-4">Payment</th>
                          <th className="py-2.5 px-4">Fulfillment</th>
                          <th className="py-2.5 px-6 text-right"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#FAF7F0]">
                        {recentOrders.slice(0, 5).map((ord: any) => {
                          const oid = ord.orderNumber || ord.id;
                          return (
                            <tr key={oid} className="hover:bg-[#FAF7F0]/50">
                              <td className="py-3.5 px-6 font-mono font-semibold text-[#201B19]">
                                <button type="button" onClick={() => setSelectedOrder(ord)} className="hover:text-[#68171B] cursor-pointer">
                                  {oid}
                                </button>
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-2.5">
                                  <span className="w-7 h-7 rounded-full bg-[#FAF7F0] text-[#68171B] text-[10px] font-bold flex items-center justify-center">
                                    {getInitials(ord.customer?.name)}
                                  </span>
                                  <span className="font-medium text-[#201B19]">{ord.customer?.name || 'Devotee'}</span>
                                </div>
                              </td>
                              <td className="py-3.5 px-4 font-bold text-[#201B19]">
                                {formatPrice(ord.pricing?.finalTotal ?? ord.total ?? 0)}
                              </td>
                              <td className="py-3.5 px-4">
                                <PaymentBadge status={ord.paymentStatus} />
                              </td>
                              <td className="py-3.5 px-4">
                                <FulfillmentBadge status={ord.status} />
                              </td>
                              <td className="py-3.5 px-6 text-right">
                                <button
                                  type="button"
                                  onClick={() => setSelectedOrder(ord)}
                                  className="p-1.5 rounded-lg hover:bg-[#FAF7F0] text-[#8C7E74] hover:text-[#201B19] cursor-pointer"
                                >
                                  <MoreHorizontal size={15} />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-[#E8DFD2] shadow-2xs">
                  <h3 className="font-serif font-bold text-base text-[#201B19]">Revenue by category</h3>
                  <p className="text-xs text-[#8C7E74] mb-5">Where devotion meets demand</p>
                  <CategoryDonutChart data={overview?.revenueByCategory || []} />
                </div>
              </div>

              {/* Catalogue Highlights + Inventory Watch */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-[#E8DFD2] shadow-2xs">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-serif font-bold text-base text-[#201B19]">Catalogue highlights</h3>
                      <p className="text-xs text-[#8C7E74]">Essentials that bring your collection to life</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveNav('products')}
                      className="text-xs font-semibold text-[#68171B] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>View catalogue</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </div>

                  <div className="divide-y divide-[#FAF7F0]">
                    {catalogueHighlights.slice(0, 4).map((p: any) => (
                      <div key={p._id || p.id || p.slug} className="py-3 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images?.[0]?.url || p.image || '/assets/pooja-bhandar-emblem.png'}
                            alt={p.name}
                            className="w-10 h-10 rounded-xl object-cover border border-[#E8DFD2]"
                          />
                          <div>
                            <p className="font-bold text-[#201B19]">{p.name}</p>
                            <p className="text-[11px] text-[#8C7E74]">{p.category?.name || p.categoryName || 'Pooja Essentials'}</p>
                          </div>
                        </div>
                        <span className="font-bold text-[#201B19]">{formatPrice(p.discountedPrice || p.price)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-[#E8DFD2] shadow-2xs flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-base text-[#201B19]">Inventory watch</h3>
                    <p className="text-xs text-[#8C7E74] mb-4">A little attention goes a long way</p>

                    <div className="divide-y divide-[#FAF7F0]">
                      {inventoryWatch.length === 0 ? (
                        <p className="text-xs text-[#8C7E74] py-4">All products are well stocked.</p>
                      ) : (
                        inventoryWatch.slice(0, 4).map((p: any) => (
                          <div key={p._id || p.id} className="py-3 flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={p.images?.[0]?.url || p.image || '/assets/pooja-bhandar-emblem.png'}
                                alt={p.name}
                                className="w-9 h-9 rounded-lg object-cover border border-[#E8DFD2] shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="font-semibold text-[#201B19] truncate">{p.name}</p>
                                <p className="text-[10px] text-[#8C7E74] font-mono">{p.slug?.slice(0, 14)}</p>
                              </div>
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold shrink-0">
                              {p.stock ?? 0} left
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveNav('inventory')}
                    className="mt-4 text-xs font-bold text-[#68171B] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Manage inventory</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeNav === 'notifications' && (
            <NotificationsView notifications={notificationsList} onNavigate={(t) => setActiveNav(t as NavKey)} />
          )}

          {activeNav === 'orders' && (
            <OrdersView
              orders={orders}
              onInspectOrder={(ord) => setSelectedOrder(ord)}
              onQuickStatus={handleQuickOrderStatus}
              initialFilter={orderInitialFilter}
            />
          )}

          {activeNav === 'bookings' && (
            <BookingsView bookings={bookings} pandits={pandits} onInspectOrder={(ord) => setSelectedOrder(ord)} />
          )}

          {activeNav === 'subscriptions' && (
            <SubscriptionsView subscriptions={subscriptions} onUpdateStatus={handleUpdateSubscriptionStatus} />
          )}

          {activeNav === 'shipping' && (
            <ShippingDeliveryView
              orders={orders}
              onInspectOrder={(ord) => setSelectedOrder(ord)}
              onQuickStatus={handleQuickOrderStatus}
            />
          )}

          {activeNav === 'products' && (
            <ProductsView
              products={products}
              title="All Products"
              subtitle="Live MongoDB product catalogue with quick stock adjustments"
              onAdjustStock={handleAdjustStock}
            />
          )}

          {activeNav === 'kits' && (
            <PoojaKitsManagerView
              kits={kits}
              products={products}
              flowers={flowers}
              onCreateKit={handleCreateKit}
              onUpdateKit={handleUpdateKit}
              onDeleteKit={handleDeleteKit}
            />
          )}

          {activeNav === 'inventory' && (
            <ProductsView
              products={[...products].sort((a, b) => (a.stock ?? 0) - (b.stock ?? 0))}
              title="Inventory Control"
              subtitle="Sorted by lowest stock first for rapid replenishment"
              onAdjustStock={handleAdjustStock}
            />
          )}

          {activeNav === 'categories' && (
            <CategoriesBrandsView
              categories={categories}
              brands={brands}
              products={products}
              onCreateCategory={handleCreateCategory}
              onCreateBrand={handleCreateBrand}
              onMapBrandProducts={handleMapBrandProducts}
            />
          )}

          {activeNav === 'customers' && (
            <CustomersView
              customers={customers}
              onOpenOrderById={(ordNum) => {
                const found = orders.find((o) => o.orderNumber === ordNum || o.id === ordNum);
                if (found) setSelectedOrder(found);
                else setActiveNav('orders');
              }}
            />
          )}

          {activeNav === 'payments' && (
            <PaymentsFinanceView
              orders={orders}
              onVerifyPayment={handleVerifyPayment}
              onInspectOrder={(ord) => setSelectedOrder(ord)}
            />
          )}

          {activeNav === 'marketing' && (
            <MarketingView
              campaigns={campaigns}
              onOpenAdd={() => setShowAddCampaign(true)}
              onDelete={handleDeleteCampaign}
            />
          )}

          {activeNav === 'reports' && (
            <ReportsAnalyticsView
              overview={overview}
              orders={orders}
              onInspectOrder={(ord) => setSelectedOrder(ord)}
              onQuickStatus={handleQuickOrderStatus}
            />
          )}

          {activeNav === 'audit' && <AuditLogsView logs={auditLogs} />}

          {activeNav === 'settings' && (
            <SettingsView initialSettings={storeSettings} onSave={handleSaveSettings} />
          )}

          {activeNav === 'help' && <HelpSupportView />}
        </main>

        {/* Footer */}
        <footer className="px-4 sm:px-7 py-4 border-t border-[#E8DFD2] text-[11px] text-[#8C7E74] flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>ॐ Pooja Bhandar · Business Control Centre</span>
          <span>{backendConnected ? 'Connected to Express & MongoDB' : 'Local fallback mode'}</span>
        </footer>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#431217] text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xl border border-[#68232A]">
          {toast}
        </div>
      )}

      {/* Modals */}
      <AdminOrderInspectorModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onSave={handleSaveOrderInspector}
      />

      <AddProductModal
        open={showAddProduct}
        categories={categories}
        brands={brands}
        onClose={() => setShowAddProduct(false)}
        onCreate={handleCreateProduct}
      />

      <AddCampaignModal
        open={showAddCampaign}
        onClose={() => setShowAddCampaign(false)}
        onCreate={handleCreateCampaign}
      />
    </div>
  );
}
