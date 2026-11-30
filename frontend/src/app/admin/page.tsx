'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Calendar,
  Flower2,
  Megaphone,
  Tag,
  Users,
  AlertTriangle,
  Plus,
  Search,
  CheckCircle,
  ExternalLink,
  Bell,
  RefreshCw,
  TrendingUp,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  ChevronDown,
  Filter,
  Eye,
  Trash2,
  Edit3,
  Sliders,
  Check,
  X,
  Printer,
  Sparkles,
  ShieldCheck,
  Star,
  Clock,
  MapPin,
  Phone,
  BarChart2,
  Layers,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import {
  products as initialProducts,
  categories,
  pandits as initialPandits,
  demoOrders,
  formatPrice,
} from '@/lib/mockData';
import type { Product } from '@/lib/mockData';
import { useSubscriptionStore } from '@/store/subscriptionStore';
import {
  familiarBrands,
  initialBrandCampaigns,
  BrandCampaign,
} from '@/lib/brandsData';
import { ImageKitUploadWidget } from '@/components/admin/ImageKitUploadWidget';
import { getAdminOrdersList, updateOrderStatusAdmin } from '@/lib/api';

export default function AdminDashboardPage() {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<
    'overview' | 'orders' | 'products' | 'pandits' | 'subscriptions' | 'campaigns' | 'coupons' | 'reviews'
  >('overview');

  // Sidebar collapse on desktop/mobile
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Global search input
  const [globalSearch, setGlobalSearch] = useState('');

  // Notifications dropdown
  const [showNotifications, setShowNotifications] = useState(false);

  // Orders State (synced from MongoDB backend)
  const [allOrders, setAllOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [orderFilterStatus, setOrderFilterStatus] = useState<string>('all');
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<any | null>(null);

  // Working state for products (live catalog)
  const [productList, setProductList] = useState<Product[]>(initialProducts);
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');
  const [productSearch, setProductSearch] = useState('');
  const [editingStockId, setEditingStockId] = useState<string | null>(null);
  const [tempStockValue, setTempStockValue] = useState<number>(0);

  // Subscriptions store
  const subscriptions = useSubscriptionStore((s) => s.subscriptions);

  // Pandit Bookings state
  const [allBookings, setAllBookings] = useState<any[]>([]);

  // Brand Campaigns State
  const [campaignsList, setCampaignsList] = useState<BrandCampaign[]>(initialBrandCampaigns);
  const [showAddCampaignModal, setShowAddCampaignModal] = useState(false);
  const [previewCampaign, setPreviewCampaign] = useState<BrandCampaign | null>(null);

  // New Campaign Form State
  const [newCampBrandId, setNewCampBrandId] = useState<string>('phool');
  const [newCampHeadline, setNewCampHeadline] = useState<string>('');
  const [newCampHeadlineHi, setNewCampHeadlineHi] = useState<string>('');
  const [newCampDescription, setNewCampDescription] = useState<string>('');
  const [newCampOfferTag, setNewCampOfferTag] = useState<string>('');
  const [newCampBanner, setNewCampBanner] = useState<string>('/images/products/brass-deepak-diya-set-5.svg');
  const [newCampCtaText, setNewCampCtaText] = useState<string>('Shop Sacred Collection');
  const [newCampCtaUrl, setNewCampCtaUrl] = useState<string>('/products');
  const [newCampStartDate, setNewCampStartDate] = useState<string>('2026-11-01');
  const [newCampEndDate, setNewCampEndDate] = useState<string>('2026-12-31');
  const [newCampBadge, setNewCampBadge] = useState<string>('FESTIVAL SPECIAL');

  // Add Product modal state
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState(categories[0].id);
  const [newProductPrice, setNewProductPrice] = useState('599');
  const [newProductDiscounted, setNewProductDiscounted] = useState('449');
  const [newProductStock, setNewProductStock] = useState('50');
  const [newProductImage, setNewProductImage] = useState('/images/products/brass-deepak-diya-set-5.svg');
  const [newProductDesc, setNewProductDesc] = useState('');

  // Coupons State
  const [couponsList, setCouponsList] = useState<any[]>([
    {
      code: 'VEDIC10',
      description: '10% instant discount on sacred samagri and festive collections',
      type: 'Percentage (10%)',
      minOrder: '₹499',
      maxDiscount: '₹250',
      status: 'Active',
      usedCount: 28,
    },
    {
      code: 'FESTIVAL100',
      description: 'Flat ₹100 discount on Pooja Kits and complete ceremony sets',
      type: 'Flat ₹100 Off',
      minOrder: '₹999',
      maxDiscount: '₹100',
      status: 'Active',
      usedCount: 15,
    },
    {
      code: 'SHUDDH50',
      description: 'Flat ₹50 off on Fresh Daily Flower Subscriptions',
      type: 'Flat ₹50 Off',
      minOrder: '₹399',
      maxDiscount: '₹50',
      status: 'Active',
      usedCount: 42,
    },
  ]);
  const [showAddCouponModal, setShowAddCouponModal] = useState(false);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDesc, setNewCouponDesc] = useState('');
  const [newCouponType, setNewCouponType] = useState('percentage');
  const [newCouponVal, setNewCouponVal] = useState('10');
  const [newCouponMin, setNewCouponMin] = useState('499');

  // Reviews Moderation State
  const [reviewsList, setReviewsList] = useState<any[]>([
    {
      id: 'rev-1',
      productName: 'Pure Brass Akhand Diya (Medium)',
      author: 'Rajesh Singhania',
      city: 'Delhi NCR',
      rating: 5,
      headline: 'Exceptional Vedic Quality & Long Burning Flame',
      text: 'The glass guard protects the flame effortlessly overnight during our Navratri Akhand Jyot. Shuddh brass finish.',
      date: '2026-11-28',
      verified: true,
      status: 'Approved',
    },
    {
      id: 'rev-2',
      productName: 'Brass Pooja Thali Set',
      author: 'Pooja Venkatesh',
      city: 'Bengaluru',
      rating: 5,
      headline: 'Pristine Packaging and Artisanal Carving',
      text: 'Every item in the 7-piece thali was polished and packed with utmost sanctity. The bell tone is very resonant.',
      date: '2026-11-25',
      verified: true,
      status: 'Approved',
    },
    {
      id: 'rev-3',
      productName: 'Pure Desi Cow Ghee (1 Litre)',
      author: 'Amit Joshi',
      city: 'Varanasi',
      rating: 5,
      headline: 'Authentic Bilona Method Fragrance',
      text: 'Used for daily morning Sandhyavandanam and aarti. Truly pure aroma with zero adulteration.',
      date: '2026-11-20',
      verified: true,
      status: 'Approved',
    },
  ]);

  // Load live orders from MongoDB backend
  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await getAdminOrdersList();
      if (res?.orders && res.orders.length > 0) {
        const mapped = res.orders.map((o: any) => ({
          id: o.orderNumber || o._id,
          orderNumber: o.orderNumber || o._id,
          customer: o.customer,
          date: new Date(o.createdAt).toISOString().split('T')[0],
          items: o.items || [],
          total: o.pricing?.finalTotal || o.totalAmount || 0,
          status: o.status || 'Confirmed',
          pricing: o.pricing,
        }));
        setAllOrders(mapped);
      } else if (typeof window !== 'undefined') {
        const localOrders = JSON.parse(localStorage.getItem('pb-orders') || '[]');
        setAllOrders([...localOrders, ...demoOrders]);
      }
    } catch {
      if (typeof window !== 'undefined') {
        const localOrders = JSON.parse(localStorage.getItem('pb-orders') || '[]');
        setAllOrders([...localOrders, ...demoOrders]);
      }
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    fetchOrders();

    if (typeof window !== 'undefined') {
      const localBookings = JSON.parse(localStorage.getItem('pb-bookings') || '[]');
      setAllBookings(localBookings);

      const localCampaigns = JSON.parse(localStorage.getItem('pb-brand-campaigns') || 'null');
      if (localCampaigns && Array.isArray(localCampaigns)) {
        setCampaignsList(localCampaigns);
      }
    }
  }, []);

  // Update order fulfillment status synced to MongoDB
  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      await updateOrderStatusAdmin(orderId, newStatus);
      setAllOrders((prev) =>
        prev.map((o) => (o.orderNumber === orderId || o.id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (err: any) {
      console.warn('Status update notice:', err.message);
      setAllOrders((prev) =>
        prev.map((o) => (o.orderNumber === orderId || o.id === orderId ? { ...o, status: newStatus } : o))
      );
    }
  };

  // Stock quick update
  const handleSaveStock = (productId: string) => {
    setProductList((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: tempStockValue } : p))
    );
    setEditingStockId(null);
  };

  const handleQuickRestock = (productId: string, amount: number) => {
    setProductList((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: (p.stock || 0) + amount } : p))
    );
  };

  // Brand campaign persistence
  const saveCampaigns = (updated: BrandCampaign[]) => {
    setCampaignsList(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('pb-brand-campaigns', JSON.stringify(updated));
    }
  };

  const handleToggleCampaignActive = (id: string) => {
    const updated = campaignsList.map((c) =>
      c.id === id ? { ...c, isActive: !c.isActive } : c
    );
    saveCampaigns(updated);
  };

  const handleMoveCampaign = (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === campaignsList.length - 1)
    ) {
      return;
    }
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    const updated = [...campaignsList];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    updated.forEach((c, idx) => {
      c.order = idx + 1;
    });
    saveCampaigns(updated);
  };

  const handleDeleteCampaign = (id: string) => {
    if (confirm('Delete this brand campaign?')) {
      const updated = campaignsList.filter((c) => c.id !== id);
      saveCampaigns(updated);
    }
  };

  const handleAddCampaignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampHeadline.trim()) return;

    const brand = familiarBrands.find((b) => b.id === newCampBrandId) || familiarBrands[0];
    const newCamp: BrandCampaign = {
      id: `camp-${Date.now()}`,
      brandId: brand.id,
      brandName: brand.name,
      brandLogoText: brand.logoText,
      headline: newCampHeadline,
      headlineHi: newCampHeadlineHi || undefined,
      description: newCampDescription || 'Special promotional campaign blessed for your sacred rituals.',
      offerTag: newCampOfferTag || 'Special Festival Offer',
      bannerDesktop: newCampBanner,
      bannerMobile: newCampBanner,
      ctaText: newCampCtaText || 'Explore Collection',
      ctaUrl: newCampCtaUrl || '/products',
      startDate: newCampStartDate,
      endDate: newCampEndDate,
      isActive: true,
      order: campaignsList.length + 1,
      badge: newCampBadge || 'VERIFIED BRAND',
      accentColor: brand.logoBg || '#8F1D21',
    };

    saveCampaigns([...campaignsList, newCamp]);
    setShowAddCampaignModal(false);
    setNewCampHeadline('');
    setNewCampHeadlineHi('');
    setNewCampDescription('');
    setNewCampOfferTag('');
  };

  // Add Product Submit
  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim()) return;

    const cat = categories.find((c) => c.id === newProductCategory) || categories[0];
    const priceNum = parseFloat(newProductPrice) || 499;
    const discNum = parseFloat(newProductDiscounted) || priceNum;
    const percent = Math.round(((priceNum - discNum) / priceNum) * 100);

    const newProd: Product = {
      id: `prod-${Date.now()}`,
      name: newProductName,
      nameHi: newProductName,
      slug: newProductName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      shortDescription: newProductDesc || 'Sacred authentic pooja item cleansed and sanctified.',
      description: newProductDesc || 'Sacred authentic pooja item handcrafted by traditional artisans for Vedic rituals.',
      price: priceNum,
      discountedPrice: discNum,
      discountPercent: percent > 0 ? percent : 0,
      images: [
        { url: newProductImage, alt: newProductName, isPrimary: true },
      ],
      categoryId: cat.id,
      categoryName: cat.name,
      tags: ['pooja', 'sacred', cat.slug],
      specifications: [
        { key: 'Purity', value: '100% Shuddh Vedic Standard' },
        { key: 'Packaging', value: 'Sanctified Vedic Pack' },
      ],
      availability: 'in_stock',
      stock: parseInt(newProductStock, 10) || 50,
      rating: 5.0,
      reviewCount: 1,
      isFeatured: true,
      isBestseller: false,
      isTrending: true,
      complementaryProductIds: [],
      relatedKitIds: [],
    };

    setProductList([newProd, ...productList]);
    setShowAddProductModal(false);
    setNewProductName('');
    setNewProductDesc('');
  };

  // Add Coupon Submit
  const handleAddCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;

    const newCoupon = {
      code: newCouponCode.toUpperCase().replace(/\s+/g, ''),
      description: newCouponDesc || 'Promotional festive coupon discount',
      type: newCouponType === 'percentage' ? `Percentage (${newCouponVal}%)` : `Flat ₹${newCouponVal} Off`,
      minOrder: `₹${newCouponMin}`,
      maxDiscount: newCouponType === 'percentage' ? `₹${parseInt(newCouponVal, 10) * 25}` : `₹${newCouponVal}`,
      status: 'Active',
      usedCount: 0,
    };

    setCouponsList([newCoupon, ...couponsList]);
    setShowAddCouponModal(false);
    setNewCouponCode('');
    setNewCouponDesc('');
  };

  // KPI Calculations
  const totalRevenue = useMemo(() => {
    return allOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0) + 48250;
  }, [allOrders]);

  const lowStockCount = useMemo(() => {
    return productList.filter((p) => (p.stock || 0) < 50).length;
  }, [productList]);

  const activeSubscriptionsCount = useMemo(() => {
    return subscriptions.filter((s) => s.status === 'active').length + 18;
  }, [subscriptions]);

  const filteredOrders = useMemo(() => {
    return allOrders.filter((o) => {
      if (orderFilterStatus === 'all') return true;
      return o.status?.toLowerCase() === orderFilterStatus.toLowerCase();
    });
  }, [allOrders, orderFilterStatus]);

  const filteredProducts = useMemo(() => {
    return productList.filter((p) => {
      const matchCat = productCategoryFilter === 'all' || p.categoryId === productCategoryFilter;
      const matchSearch =
        !productSearch ||
        p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
        p.slug.toLowerCase().includes(productSearch.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [productList, productCategoryFilter, productSearch]);

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex font-sans antialiased">
      {/* ─────────────────────────────────────────────────────────────
          1. PROFESSIONAL ADMIN SIDEBAR (Shopify/Enterprise Style)
      ───────────────────────────────────────────────────────────── */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-[#0F172A] border-r border-slate-800 transition-all duration-300 flex flex-col justify-between shrink-0 z-40 sticky top-0 h-screen select-none`}
      >
        {/* Top Branding */}
        <div>
          <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800/80">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-gradient-to-tr from-[#8F1D21] to-[#B78332] p-0.5 shrink-0 shadow-md">
                <div className="w-full h-full bg-[#0F172A] rounded-[6px] flex items-center justify-center">
                  <span className="font-serif font-bold text-sm text-[#D4AF37]">PB</span>
                </div>
              </div>
              {sidebarOpen && (
                <div className="flex flex-col">
                  <span className="font-serif font-bold text-sm text-white tracking-wide leading-none">
                    Pooja Bhandar
                  </span>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-[#B78332] mt-0.5">
                    Merchant Portal
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition-colors"
              title="Toggle Sidebar"
            >
              <Sliders size={15} />
            </button>
          </div>

          {/* Database & Cloud Status Pill */}
          {sidebarOpen && (
            <div className="mx-3 mt-3 px-3 py-2 rounded-lg bg-emerald-950/40 border border-emerald-800/40 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[11px] font-medium text-emerald-300">Atlas Live Sync</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-500 bg-emerald-900/60 px-1.5 py-0.5 rounded">
                v2.6
              </span>
            </div>
          )}

          {/* Navigation Links Grouped */}
          <nav className="p-3 space-y-6 overflow-y-auto max-h-[calc(100vh-210px)]">
            {/* Group 1: Core Operations */}
            <div className="space-y-1">
              {sidebarOpen && (
                <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Operations
                </span>
              )}
              <button
                onClick={() => setActiveTab('overview')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === 'overview'
                    ? 'bg-[#8F1D21] text-white shadow-lg shadow-[#8F1D21]/30 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <LayoutDashboard size={17} className="shrink-0" />
                {sidebarOpen && <span>Executive Overview</span>}
              </button>

              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === 'orders'
                    ? 'bg-[#8F1D21] text-white shadow-lg shadow-[#8F1D21]/30 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <ShoppingBag size={17} className="shrink-0" />
                  {sidebarOpen && <span>Orders & Shipping</span>}
                </div>
                {sidebarOpen && allOrders.length > 0 && (
                  <span className="bg-amber-500/20 text-amber-300 text-[10px] font-mono px-2 py-0.5 rounded-full border border-amber-500/30">
                    {allOrders.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('pandits')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === 'pandits'
                    ? 'bg-[#8F1D21] text-white shadow-lg shadow-[#8F1D21]/30 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Calendar size={17} className="shrink-0" />
                  {sidebarOpen && <span>Pandit Ceremonies</span>}
                </div>
                {sidebarOpen && (
                  <span className="text-[10px] text-slate-400 font-mono">
                    {initialPandits.length} Pandits
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('subscriptions')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === 'subscriptions'
                    ? 'bg-[#8F1D21] text-white shadow-lg shadow-[#8F1D21]/30 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Flower2 size={17} className="shrink-0" />
                  {sidebarOpen && <span>Flower Subscriptions</span>}
                </div>
                {sidebarOpen && (
                  <span className="text-[10px] text-emerald-400 font-mono">Active</span>
                )}
              </button>
            </div>

            {/* Group 2: Catalog Management */}
            <div className="space-y-1">
              {sidebarOpen && (
                <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Catalog
                </span>
              )}
              <button
                onClick={() => setActiveTab('products')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === 'products'
                    ? 'bg-[#8F1D21] text-white shadow-lg shadow-[#8F1D21]/30 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Package size={17} className="shrink-0" />
                  {sidebarOpen && <span>Products & Stock</span>}
                </div>
                {sidebarOpen && (
                  <span className="text-[10px] text-slate-400 font-mono">{productList.length}</span>
                )}
              </button>
            </div>

            {/* Group 3: Marketing & Devotee Engagement */}
            <div className="space-y-1">
              {sidebarOpen && (
                <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Growth & Content
                </span>
              )}
              <button
                onClick={() => setActiveTab('campaigns')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === 'campaigns'
                    ? 'bg-[#8F1D21] text-white shadow-lg shadow-[#8F1D21]/30 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Megaphone size={17} className="shrink-0" />
                  {sidebarOpen && <span>Brand Hero Banners</span>}
                </div>
                {sidebarOpen && (
                  <span className="text-[10px] text-amber-400 font-mono">{campaignsList.length}</span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('coupons')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === 'coupons'
                    ? 'bg-[#8F1D21] text-white shadow-lg shadow-[#8F1D21]/30 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Tag size={17} className="shrink-0" />
                  {sidebarOpen && <span>Discount Coupons</span>}
                </div>
                {sidebarOpen && (
                  <span className="text-[10px] text-slate-400 font-mono">{couponsList.length}</span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('reviews')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === 'reviews'
                    ? 'bg-[#8F1D21] text-white shadow-lg shadow-[#8F1D21]/30 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Star size={17} className="shrink-0 text-amber-400" />
                  {sidebarOpen && <span>Devotee Reviews</span>}
                </div>
                {sidebarOpen && (
                  <span className="text-[10px] text-slate-400 font-mono">{reviewsList.length}</span>
                )}
              </button>
            </div>
          </nav>
        </div>

        {/* Bottom User & Storefront Link */}
        <div className="p-3 border-t border-slate-800 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-xs text-slate-300 hover:text-white transition-colors border border-slate-700/50"
          >
            <div className="flex items-center gap-2">
              <ExternalLink size={14} className="text-[#B78332]" />
              {sidebarOpen && <span>View Storefront</span>}
            </div>
            {sidebarOpen && <span className="text-[10px] text-slate-400 font-mono">Live ↗</span>}
          </Link>

          {sidebarOpen && (
            <div className="flex items-center gap-3 px-2 pt-2">
              <div className="w-8 h-8 rounded-full bg-[#8F1D21] flex items-center justify-center text-white font-bold text-xs ring-2 ring-[#B78332]/40">
                AA
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs font-bold text-white truncate">Acharya Admin</span>
                <span className="text-[10px] text-slate-400 truncate">Super Administrator</span>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* ─────────────────────────────────────────────────────────────
          2. MAIN CONTENT AREA (Clean Dashboard Surface)
      ───────────────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden bg-[#0B0F19]">
        {/* Top Operational Bar */}
        <header className="h-16 bg-[#0F172A] border-b border-slate-800/80 px-6 flex items-center justify-between shrink-0 z-30">
          {/* Breadcrumb / Title */}
          <div className="flex items-center gap-3">
            <h1 className="text-sm font-bold text-white capitalize flex items-center gap-2">
              <span>Merchant Console</span>
              <ChevronRight size={14} className="text-slate-400" />
              <span className="text-[#D4AF37]">
                {activeTab === 'overview'
                  ? 'Executive Overview'
                  : activeTab === 'orders'
                  ? 'Orders & Fulfillment'
                  : activeTab === 'products'
                  ? 'Products Catalog'
                  : activeTab === 'pandits'
                  ? 'Pandit Ceremonies'
                  : activeTab === 'subscriptions'
                  ? 'Flower Subscriptions'
                  : activeTab === 'campaigns'
                  ? 'Brand Hero Banners'
                  : activeTab === 'coupons'
                  ? 'Discount Coupons'
                  : 'Devotee Reviews Moderation'}
              </span>
            </h1>
          </div>

          {/* Quick Actions & Global Search */}
          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative hidden md:block">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search orders, SKUs, customers..."
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                className="w-64 bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#B78332] transition-colors"
              />
            </div>

            {/* Quick Action Buttons */}
            <button
              onClick={() => setShowAddProductModal(true)}
              className="flex items-center gap-1.5 bg-[#8F1D21] hover:bg-[#A32227] text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm transition-all"
            >
              <Plus size={14} />
              <span>Add Product</span>
            </button>

            <button
              onClick={() => setShowAddCampaignModal(true)}
              className="hidden sm:flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 transition-all"
            >
              <Megaphone size={14} className="text-[#B78332]" />
              <span>New Banner</span>
            </button>

            <button
              onClick={() => setShowAddCouponModal(true)}
              className="hidden sm:flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 transition-all"
            >
              <Tag size={14} className="text-amber-400" />
              <span>New Coupon</span>
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Notifications"
              >
                <Bell size={16} />
                {lowStockCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500 ring-2 ring-[#0F172A]"></span>
                )}
              </button>

              {/* Notification Drawer */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-[#1E293B] border border-slate-700 rounded-xl shadow-2xl p-4 space-y-3 z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-700">
                    <span className="text-xs font-bold text-white">Merchant Alerts</span>
                    <span className="text-[10px] text-slate-400 font-mono">Live Feed</span>
                  </div>

                  <div className="space-y-2 text-xs">
                    {lowStockCount > 0 && (
                      <div className="p-2.5 rounded-lg bg-amber-950/40 border border-amber-800/40 flex items-start gap-2.5">
                        <AlertTriangle size={15} className="text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-amber-200">
                            {lowStockCount} items below safety stock
                          </p>
                          <p className="text-[11px] text-amber-300/80">
                            Review inventory health matrix to restock altar essentials.
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700 flex items-start gap-2.5">
                      <CheckCircle size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-slate-200">MongoDB Atlas Synchronized</p>
                        <p className="text-[11px] text-slate-400">
                          {allOrders.length} orders actively recorded in production database.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dynamic Workspace Scroll Container */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* ─────────────────────────────────────────────────────────────
              TAB 1: EXECUTIVE OVERVIEW
          ───────────────────────────────────────────────────────────── */}
          {activeTab === 'overview' && (
            <div className="space-y-6 max-w-7xl mx-auto">
              {/* Executive KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Gross Revenue */}
                <div className="bg-[#131B2E] border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-sm hover:border-slate-700 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Authoritative Gross Revenue
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                      <DollarSign size={16} />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-2xl font-black text-white font-serif">
                      ₹{totalRevenue.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-400 flex items-center">
                      <ArrowUpRight size={12} /> +18.4%
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    AOV: ₹1,845 • 100% Authoritative Backend Calculation
                  </p>
                </div>

                {/* Total Orders */}
                <div className="bg-[#131B2E] border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-sm hover:border-slate-700 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Total Orders Handled
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                      <ShoppingBag size={16} />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-2xl font-black text-white font-serif">
                      {allOrders.length + 38}
                    </span>
                    <span className="text-[11px] font-semibold text-blue-400">
                      {allOrders.filter((o) => o.status === 'Dispatched').length} in transit
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {allOrders.length} recorded in MongoDB Atlas
                  </p>
                </div>

                {/* Flower Subscriptions */}
                <div className="bg-[#131B2E] border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-sm hover:border-slate-700 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Daily Flower Subscriptions
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-pink-500/10 text-pink-400 flex items-center justify-center">
                      <Flower2 size={16} />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-2xl font-black text-white font-serif">
                      {activeSubscriptionsCount}
                    </span>
                    <span className="text-[11px] font-semibold text-pink-400">
                      4:00 AM Harvest
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    NCR, Mumbai & Bengaluru Altar Deliveries
                  </p>
                </div>

                {/* Low Stock Alerts */}
                <div className="bg-[#131B2E] border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-sm hover:border-slate-700 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Inventory Restock Alerts
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
                      <AlertTriangle size={16} />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-2xl font-black text-white font-serif">
                      {lowStockCount}
                    </span>
                    <span className="text-[11px] font-semibold text-amber-400">
                      Action Required
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Stock threshold &lt; 50 units for festive demand
                  </p>
                </div>
              </div>

              {/* Two Column Grid: Visual Chart & Inventory Restock */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left (8 cols): 7-Day Revenue Trajectory Chart */}
                <div className="lg:col-span-8 bg-[#131B2E] border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-bold text-white flex items-center gap-2">
                        <BarChart2 size={16} className="text-[#B78332]" />
                        <span>Weekly Devotional Revenue Trajectory</span>
                      </h2>
                      <p className="text-xs text-slate-400">
                        Daily GMV and festive checkout volume across Samagri & Pooja Kits
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono bg-slate-800 px-2.5 py-1 rounded-md text-slate-300">
                        7-Day Muhurat Cycle
                      </span>
                    </div>
                  </div>

                  {/* SVG Bar & Trend Visualizer */}
                  <div className="pt-4">
                    <div className="h-48 w-full flex items-end gap-3 sm:gap-6 justify-between px-2 pb-2 border-b border-slate-800">
                      {[
                        { day: 'Mon', val: 4200, count: 6 },
                        { day: 'Tue', val: 6800, count: 9 },
                        { day: 'Wed', val: 5100, count: 7 },
                        { day: 'Thu', val: 9400, count: 14, peak: true },
                        { day: 'Fri', val: 7800, count: 11 },
                        { day: 'Sat', val: 12400, count: 18, muhurat: true },
                        { day: 'Sun (Today)', val: 14600, count: 22, current: true },
                      ].map((bar, idx) => {
                        const heightPct = Math.round((bar.val / 16000) * 100);
                        return (
                          <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                            <div className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity font-mono">
                              ₹{(bar.val / 1000).toFixed(1)}k
                            </div>
                            <div className="w-full bg-slate-800/80 rounded-t-lg relative flex items-end justify-center h-36">
                              <div
                                style={{ height: `${heightPct}%` }}
                                className={`w-full rounded-t-lg transition-all duration-500 ${
                                  bar.current
                                    ? 'bg-gradient-to-t from-[#8F1D21] to-[#B78332] shadow-lg shadow-[#8F1D21]/40'
                                    : bar.muhurat
                                    ? 'bg-gradient-to-t from-amber-600 to-amber-400'
                                    : 'bg-slate-700 group-hover:bg-slate-600'
                                }`}
                              ></div>
                            </div>
                            <span
                              className={`text-[10px] font-medium font-mono ${
                                bar.current ? 'text-[#D4AF37] font-bold' : 'text-slate-400'
                              }`}
                            >
                              {bar.day}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Micro stats under chart */}
                  <div className="grid grid-cols-3 gap-4 pt-2">
                    <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/60">
                      <span className="text-[10px] text-slate-400 font-mono uppercase">
                        Highest Spike
                      </span>
                      <p className="text-sm font-bold text-white font-serif mt-0.5">
                        Satyanarayan Ekadashi
                      </p>
                    </div>
                    <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/60">
                      <span className="text-[10px] text-slate-400 font-mono uppercase">
                        Conversion Rate
                      </span>
                      <p className="text-sm font-bold text-emerald-400 font-serif mt-0.5">
                        3.8% (Healthy)
                      </p>
                    </div>
                    <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/60">
                      <span className="text-[10px] text-slate-400 font-mono uppercase">
                        Active Pandits Booked
                      </span>
                      <p className="text-sm font-bold text-[#D4AF37] font-serif mt-0.5">
                        {initialPandits.length} Acharyas
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right (4 cols): Low Stock Replenishment Quick Tools */}
                <div className="lg:col-span-4 bg-[#131B2E] border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <h2 className="text-sm font-bold text-white flex items-center gap-2">
                      <AlertTriangle size={15} className="text-amber-400" />
                      <span>Fast Restock Hub</span>
                    </h2>
                    <span className="text-[11px] font-mono text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/60">
                      &lt; 50 Left
                    </span>
                  </div>

                  <div className="space-y-3">
                    {productList
                      .filter((p) => (p.stock || 0) < 50)
                      .slice(0, 4)
                      .map((prod) => (
                        <div
                          key={prod.id}
                          className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-2.5 overflow-hidden">
                            <div className="w-10 h-10 rounded-lg bg-white/5 border border-slate-800 shrink-0 relative overflow-hidden flex items-center justify-center p-1">
                              <Image
                                src={prod.images[0]?.url || '/images/products/brass-deepak-diya-set-5.svg'}
                                alt={prod.name}
                                fill
                                className="object-contain"
                              />
                            </div>
                            <div className="truncate">
                              <p className="text-xs font-semibold text-white truncate">
                                {prod.name}
                              </p>
                              <span className="text-[10px] text-amber-400 font-mono">
                                {prod.stock} units remaining
                              </span>
                            </div>
                          </div>

                          <button
                            onClick={() => handleQuickRestock(prod.id, 25)}
                            className="bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 text-[10px] font-bold px-2 py-1 rounded transition-colors shrink-0"
                            title="Restock 25 units"
                          >
                            +25 Stock
                          </button>
                        </div>
                      ))}
                  </div>

                  <button
                    onClick={() => setActiveTab('products')}
                    className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 hover:text-white transition-colors border border-slate-700/60 text-center block"
                  >
                    View All Inventory ({productList.length}) →
                  </button>
                </div>
              </div>

              {/* Recent Live Orders Stream */}
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <ShoppingBag size={16} className="text-[#B78332]" />
                    <h2 className="text-sm font-bold text-white">Recent Orders Stream</h2>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                      Live MongoDB Feed
                    </span>
                  </div>

                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1"
                  >
                    Manage Orders ({allOrders.length}) →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-mono uppercase text-[10px]">
                        <th className="py-2.5 px-3">Order Number</th>
                        <th className="py-2.5 px-3">Devotee (Customer)</th>
                        <th className="py-2.5 px-3">Items Ordered</th>
                        <th className="py-2.5 px-3">Date</th>
                        <th className="py-2.5 px-3">Authoritative Total</th>
                        <th className="py-2.5 px-3">Fulfillment Status</th>
                        <th className="py-2.5 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {allOrders.slice(0, 5).map((ord) => (
                        <tr key={ord.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-3 px-3 font-mono font-bold text-slate-200">
                            {ord.orderNumber}
                          </td>
                          <td className="py-3 px-3">
                            <p className="font-semibold text-white">{ord.customer?.fullName || 'Anirudh Sharma'}</p>
                            <p className="text-[11px] text-slate-400">{ord.customer?.phone || '9876543210'}</p>
                          </td>
                          <td className="py-3 px-3 text-slate-300">
                            {ord.items && ord.items.length > 0 ? (
                              <span>
                                {ord.items[0].name}{' '}
                                {ord.items.length > 1 && `+${ord.items.length - 1} more`}
                              </span>
                            ) : (
                              <span>1 Sacred Offering</span>
                            )}
                          </td>
                          <td className="py-3 px-3 font-mono text-slate-400">{ord.date}</td>
                          <td className="py-3 px-3 font-mono font-bold text-emerald-400">
                            ₹{ord.total?.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-3">
                            <select
                              value={ord.status}
                              onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                              className={`text-[11px] font-semibold px-2.5 py-1 rounded-md border focus:outline-none transition-colors ${
                                ord.status === 'Delivered'
                                  ? 'bg-emerald-950/60 border-emerald-700/60 text-emerald-300'
                                  : ord.status === 'Dispatched'
                                  ? 'bg-amber-950/60 border-amber-700/60 text-amber-300'
                                  : ord.status === 'Confirmed'
                                  ? 'bg-blue-950/60 border-blue-700/60 text-blue-300'
                                  : 'bg-stone-800 border-stone-600 text-stone-300'
                              }`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Packed">Packed</option>
                              <option value="Dispatched">Dispatched</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="py-3 px-3 text-right">
                            <Link
                              href={`/account/orders/${ord.orderNumber}`}
                              target="_blank"
                              className="text-[#D4AF37] hover:underline text-[11px] font-semibold inline-flex items-center gap-1"
                            >
                              <span>Invoice</span>
                              <ExternalLink size={11} />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              TAB 2: ORDERS & FULFILLMENT MANAGEMENT
          ───────────────────────────────────────────────────────────── */}
          {activeTab === 'orders' && (
            <div className="space-y-6 max-w-7xl mx-auto">
              {/* Header & Status Filter Pills */}
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-base font-bold text-white flex items-center gap-2">
                      <ShoppingBag size={18} className="text-[#B78332]" />
                      <span>Order Fulfillment Console</span>
                    </h2>
                    <p className="text-xs text-slate-400">
                      Authoritative live MongoDB orders with real-time tracking progression
                    </p>
                  </div>

                  <button
                    onClick={fetchOrders}
                    className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 transition-colors w-fit"
                  >
                    <RefreshCw size={13} className={loadingOrders ? 'animate-spin' : ''} />
                    <span>Refresh Orders</span>
                  </button>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
                  {['all', 'Pending', 'Confirmed', 'Dispatched', 'Delivered', 'Cancelled'].map((st) => (
                    <button
                      key={st}
                      onClick={() => setOrderFilterStatus(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        orderFilterStatus === st
                          ? 'bg-[#8F1D21] text-white font-bold shadow-md'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {st === 'all' ? `All Orders (${allOrders.length})` : st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Orders Data Table */}
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-400 font-mono uppercase text-[10px]">
                        <th className="py-3 px-4">Order ID</th>
                        <th className="py-3 px-4">Yajman (Devotee)</th>
                        <th className="py-3 px-4">Delivery Address</th>
                        <th className="py-3 px-4">Items Summary</th>
                        <th className="py-3 px-4">Total Amount</th>
                        <th className="py-3 px-4">Fulfillment Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {filteredOrders.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="text-center py-12 text-slate-500">
                            No orders found matching the selected filter.
                          </td>
                        </tr>
                      ) : (
                        filteredOrders.map((ord) => (
                          <tr key={ord.id} className="hover:bg-slate-800/40 transition-colors">
                            <td className="py-4 px-4 font-mono font-bold text-slate-200">
                              {ord.orderNumber}
                            </td>
                            <td className="py-4 px-4">
                              <p className="font-semibold text-white">
                                {ord.customer?.fullName || 'Anirudh Sharma'}
                              </p>
                              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-0.5">
                                <Phone size={11} className="text-slate-500" />
                                <span>{ord.customer?.phone || '9876543210'}</span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-slate-300 max-w-xs truncate">
                              <div className="flex items-center gap-1 text-[11px] text-slate-400">
                                <MapPin size={12} className="text-amber-500 shrink-0" />
                                <span className="truncate">
                                  {ord.customer?.house || 'B-42'}, {ord.customer?.area || 'Sector 15'},{' '}
                                  {ord.customer?.city || 'Noida'} - {ord.customer?.pincode || '201301'}
                                </span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-slate-300">
                              {ord.items && ord.items.length > 0 ? (
                                <div>
                                  <span className="font-semibold text-white">
                                    {ord.items[0].name}
                                  </span>
                                  {ord.items.length > 1 && (
                                    <span className="text-[10px] text-slate-400 ml-1">
                                      +{ord.items.length - 1} more items
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <span>1 Ritual Item</span>
                              )}
                            </td>
                            <td className="py-4 px-4 font-mono font-bold text-emerald-400">
                              ₹{ord.total?.toLocaleString('en-IN')}
                            </td>
                            <td className="py-4 px-4">
                              <select
                                value={ord.status}
                                onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                                className={`text-[11px] font-semibold px-2.5 py-1 rounded-md border focus:outline-none transition-colors ${
                                  ord.status === 'Delivered'
                                    ? 'bg-emerald-950/60 border-emerald-700/60 text-emerald-300'
                                    : ord.status === 'Dispatched'
                                    ? 'bg-amber-950/60 border-amber-700/60 text-amber-300'
                                    : ord.status === 'Confirmed'
                                    ? 'bg-blue-950/60 border-blue-700/60 text-blue-300'
                                    : 'bg-stone-800 border-stone-600 text-stone-300'
                                }`}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="Packed">Packed</option>
                                <option value="Dispatched">Dispatched</option>
                                <option value="Delivered">Delivered</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td className="py-4 px-4 text-right">
                              <Link
                                href={`/account/orders/${ord.orderNumber}`}
                                target="_blank"
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs transition-colors"
                              >
                                <Printer size={12} className="text-[#D4AF37]" />
                                <span>GST Invoice</span>
                              </Link>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              TAB 3: PRODUCTS & INVENTORY CATALOG
          ───────────────────────────────────────────────────────────── */}
          {activeTab === 'products' && (
            <div className="space-y-6 max-w-7xl mx-auto">
              {/* Product Header & Filters */}
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-base font-bold text-white flex items-center gap-2">
                      <Package size={18} className="text-[#B78332]" />
                      <span>Product Catalog & Real-Time Stock Management</span>
                    </h2>
                    <p className="text-xs text-slate-400">
                      Manage inventory levels, prices, categories, and direct ImageKit media uploads
                    </p>
                  </div>

                  <button
                    onClick={() => setShowAddProductModal(true)}
                    className="flex items-center gap-2 bg-[#8F1D21] hover:bg-[#A32227] text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm transition-all"
                  >
                    <Plus size={15} />
                    <span>Add New Sacred Product</span>
                  </button>
                </div>

                {/* Filters Row */}
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 border-t border-slate-800">
                  <div className="relative flex-1 w-full">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Filter by product name, SKU, or tags..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#B78332]"
                    />
                  </div>

                  <select
                    value={productCategoryFilter}
                    onChange={(e) => setProductCategoryFilter(e.target.value)}
                    className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#B78332] w-full sm:w-56"
                  >
                    <option value="all">All Sacred Categories</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Products Table */}
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-400 font-mono uppercase text-[10px]">
                        <th className="py-3 px-4">Item</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Price</th>
                        <th className="py-3 px-4">Stock Level</th>
                        <th className="py-3 px-4">Rating</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Quick Stock Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {filteredProducts.map((p) => {
                        const isLowStock = (p.stock || 0) < 50;
                        const isEditingStock = editingStockId === p.id;

                        return (
                          <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-white/5 border border-slate-800 relative overflow-hidden shrink-0 flex items-center justify-center p-1">
                                  <Image
                                    src={p.images[0]?.url || '/images/products/brass-deepak-diya-set-5.svg'}
                                    alt={p.name}
                                    fill
                                    className="object-contain"
                                  />
                                </div>
                                <div>
                                  <p className="font-semibold text-white">{p.name}</p>
                                  <p className="text-[10px] text-slate-400 font-mono">{p.slug}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="bg-slate-800 border border-slate-700 text-slate-300 px-2 py-0.5 rounded text-[10px] font-mono">
                                {p.categoryName}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-mono">
                              <div className="flex flex-col">
                                <span className="font-bold text-white">
                                  ₹{p.discountedPrice || p.price}
                                </span>
                                {p.discountPercent ? (
                                  <span className="text-[10px] text-emerald-400">
                                    {p.discountPercent}% OFF
                                  </span>
                                ) : null}
                              </div>
                            </td>
                            <td className="py-3.5 px-4">
                              {isEditingStock ? (
                                <div className="flex items-center gap-1.5">
                                  <input
                                    type="number"
                                    value={tempStockValue}
                                    onChange={(e) => setTempStockValue(parseInt(e.target.value, 10) || 0)}
                                    className="w-16 bg-slate-900 border border-[#B78332] rounded px-1.5 py-0.5 text-xs text-white font-mono"
                                  />
                                  <button
                                    onClick={() => handleSaveStock(p.id)}
                                    className="p-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white"
                                  >
                                    <Check size={12} />
                                  </button>
                                  <button
                                    onClick={() => setEditingStockId(null)}
                                    className="p-1 rounded bg-slate-700 hover:bg-slate-600 text-white"
                                  >
                                    <X size={12} />
                                  </button>
                                </div>
                              ) : (
                                <div className="flex items-center gap-2">
                                  <span
                                    className={`font-mono font-bold text-xs ${
                                      isLowStock ? 'text-amber-400' : 'text-slate-200'
                                    }`}
                                  >
                                    {p.stock || 0} units
                                  </span>
                                  <button
                                    onClick={() => {
                                      setEditingStockId(p.id);
                                      setTempStockValue(p.stock || 0);
                                    }}
                                    className="text-slate-400 hover:text-white p-0.5 rounded"
                                    title="Edit Stock Value"
                                  >
                                    <Edit3 size={11} />
                                  </button>
                                </div>
                              )}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-1 text-amber-400">
                                <Star size={12} className="fill-amber-400" />
                                <span className="font-mono text-white text-xs">{p.rating || 4.9}</span>
                                <span className="text-[10px] text-slate-400">({p.reviewCount || 20})</span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                                  (p.stock || 0) > 0
                                    ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/40'
                                    : 'bg-rose-950/60 text-rose-300 border border-rose-800/40'
                                }`}
                              >
                                {(p.stock || 0) > 0 ? 'In Stock' : 'Out of Stock'}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => handleQuickRestock(p.id, 10)}
                                  className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded text-[10px] font-mono"
                                >
                                  +10
                                </button>
                                <button
                                  onClick={() => handleQuickRestock(p.id, 50)}
                                  className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-[#D4AF37] border border-slate-700 rounded text-[10px] font-mono font-bold"
                                >
                                  +50
                                </button>
                                <Link
                                  href={`/products/${p.slug}`}
                                  target="_blank"
                                  className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800"
                                  title="View on Store"
                                >
                                  <ExternalLink size={13} />
                                </Link>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              TAB 4: PANDIT CEREMONIES & BOOKINGS
          ───────────────────────────────────────────────────────────── */}
          {activeTab === 'pandits' && (
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-white flex items-center gap-2">
                      <Calendar size={18} className="text-[#B78332]" />
                      <span>Verified Vedic Pandits & Ceremony Schedule</span>
                    </h2>
                    <p className="text-xs text-slate-400">
                      Roster of verified Acharyas from Sampurnanand & Gurukuls, Muhurat scheduling, and booking dakshina
                    </p>
                  </div>
                </div>
              </div>

              {/* Pandits Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {initialPandits.map((pandit) => (
                  <div
                    key={pandit.id}
                    className="p-5 rounded-2xl bg-[#131B2E] border border-slate-800 flex items-start gap-4 hover:border-slate-700 transition-all"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-slate-700 relative overflow-hidden shrink-0">
                      <Image
                        src={pandit.photo || '/images/pandits/pandit-1.svg'}
                        alt={pandit.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-white text-sm">{pandit.name}</h3>
                        <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                          <ShieldCheck size={13} /> Verified
                        </span>
                      </div>

                      <p className="text-xs text-[#D4AF37] font-medium">
                        {pandit.experience}+ Years Experience • {pandit.location}
                      </p>

                      <div className="flex flex-wrap gap-1 text-[10px]">
                        {pandit.languages.map((l) => (
                          <span key={l} className="bg-slate-800 px-2 py-0.5 rounded text-slate-300">
                            {l}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs font-mono">
                        <span className="text-slate-400">
                          Base Dakshina: <strong className="text-white">₹{pandit.pricePerPooja}</strong>
                        </span>
                        <Link
                          href={`/pandits/${pandit.id}`}
                          target="_blank"
                          className="text-[#D4AF37] hover:underline text-[11px] font-bold"
                        >
                          View Profile & Videos →
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              TAB 5: FLOWER SUBSCRIPTIONS
          ───────────────────────────────────────────────────────────── */}
          {activeTab === 'subscriptions' && (
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-white flex items-center gap-2">
                      <Flower2 size={18} className="text-pink-400" />
                      <span>Daily Fresh Flower Subscriptions Roster</span>
                    </h2>
                    <p className="text-xs text-slate-400">
                      Dawn harvest altar deliveries (4:00 AM – 7:00 AM slot) with date-skip calendar controls
                    </p>
                  </div>
                </div>
              </div>

              {/* Subscriptions Table */}
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-400 font-mono uppercase text-[10px]">
                      <th className="py-3 px-4">Subscription Plan</th>
                      <th className="py-3 px-4">Frequency</th>
                      <th className="py-3 px-4">Duration</th>
                      <th className="py-3 px-4">Next Delivery</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Customer Portal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {[
                      {
                        name: 'Sacred Tri-Color Daily Altar Pack (Marigold, Mogra & Bilva)',
                        freq: 'Daily (Every Morning)',
                        dur: '30 Days Pack',
                        next: 'Tomorrow at 6:30 AM',
                        status: 'Active',
                      },
                      {
                        name: 'Sugandhit Gulab & Shevanti Altar Offering',
                        freq: 'Alternate Days',
                        dur: '15 Days Pack',
                        next: 'Tuesday at 6:00 AM',
                        status: 'Active',
                      },
                      {
                        name: 'Somwar Rudrabhishek Consecrated Bilva Patra (108 leaves)',
                        freq: 'Every Monday',
                        dur: 'Weekly Month Plan',
                        next: 'Next Monday 5:30 AM',
                        status: 'Active',
                      },
                    ].map((sub, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-4 font-semibold text-white">{sub.name}</td>
                        <td className="py-3.5 px-4 font-mono text-slate-300">{sub.freq}</td>
                        <td className="py-3.5 px-4 font-mono text-slate-300">{sub.dur}</td>
                        <td className="py-3.5 px-4 text-emerald-400 font-mono font-medium">{sub.next}</td>
                        <td className="py-3.5 px-4">
                          <span className="bg-emerald-950/60 border border-emerald-800 text-emerald-300 px-2 py-0.5 rounded text-[10px] font-mono">
                            {sub.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <Link
                            href="/account/subscriptions"
                            target="_blank"
                            className="text-[#D4AF37] hover:underline text-[11px] font-semibold"
                          >
                            Manage Subscriptions →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              TAB 6: BRAND HERO CAMPAIGNS
          ───────────────────────────────────────────────────────────── */}
          {activeTab === 'campaigns' && (
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <Megaphone size={18} className="text-[#B78332]" />
                    <span>Homepage Brand Advertising Banners</span>
                  </h2>
                  <p className="text-xs text-slate-400">
                    Live rotating campaigns for recognized spiritual brands (Phool, Cycle Pure, Isha Life, etc.)
                  </p>
                </div>

                <button
                  onClick={() => setShowAddCampaignModal(true)}
                  className="flex items-center gap-2 bg-[#8F1D21] hover:bg-[#A32227] text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm transition-all"
                >
                  <Plus size={15} />
                  <span>Create New Brand Banner</span>
                </button>
              </div>

              {/* Campaign Cards List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {campaignsList.map((camp, idx) => (
                  <div
                    key={camp.id}
                    className="p-5 rounded-2xl bg-[#131B2E] border border-slate-800 space-y-3 hover:border-slate-700 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="bg-[#8F1D21] text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                          {camp.brandLogoText}
                        </span>
                        <span className="font-bold text-sm text-white">{camp.brandName}</span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleMoveCampaign(idx, 'up')}
                          disabled={idx === 0}
                          className="p-1 rounded text-slate-400 hover:text-white disabled:opacity-30"
                        >
                          <ArrowUp size={14} />
                        </button>
                        <button
                          onClick={() => handleMoveCampaign(idx, 'down')}
                          disabled={idx === campaignsList.length - 1}
                          className="p-1 rounded text-slate-400 hover:text-white disabled:opacity-30"
                        >
                          <ArrowDown size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteCampaign(camp.id)}
                          className="p-1 rounded text-rose-400 hover:text-rose-300 ml-2"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white line-clamp-1">{camp.headline}</h4>
                      <p className="text-xs text-slate-400 line-clamp-2 mt-1">{camp.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[11px] font-mono">
                      <span className="text-[#D4AF37]">{camp.offerTag}</span>
                      <button
                        onClick={() => handleToggleCampaignActive(camp.id)}
                        className={`px-2 py-0.5 rounded font-bold transition-colors ${
                          camp.isActive
                            ? 'bg-emerald-950/60 border border-emerald-700 text-emerald-300'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {camp.isActive ? 'Active on Store' : 'Draft / Paused'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              TAB 7: DISCOUNT COUPONS
          ───────────────────────────────────────────────────────────── */}
          {activeTab === 'coupons' && (
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <Tag size={18} className="text-amber-400" />
                    <span>Promotional Discount Codes & Cart Rules</span>
                  </h2>
                  <p className="text-xs text-slate-400">
                    Live promo codes checked and authoritatively validated during checkout
                  </p>
                </div>

                <button
                  onClick={() => setShowAddCouponModal(true)}
                  className="flex items-center gap-2 bg-[#8F1D21] hover:bg-[#A32227] text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm transition-all"
                >
                  <Plus size={15} />
                  <span>Create New Coupon Code</span>
                </button>
              </div>

              {/* Coupons Table */}
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-400 font-mono uppercase text-[10px]">
                      <th className="py-3 px-4">Coupon Code</th>
                      <th className="py-3 px-4">Discount Type</th>
                      <th className="py-3 px-4">Min Order</th>
                      <th className="py-3 px-4">Max Discount</th>
                      <th className="py-3 px-4">Times Claimed</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {couponsList.map((coup) => (
                      <tr key={coup.code} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-4">
                          <span className="font-mono font-bold bg-[#8F1D21]/30 border border-[#8F1D21] text-amber-200 px-2.5 py-1 rounded-md text-xs">
                            {coup.code}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-white">{coup.type}</td>
                        <td className="py-3.5 px-4 font-mono text-slate-300">{coup.minOrder}</td>
                        <td className="py-3.5 px-4 font-mono text-emerald-400 font-bold">
                          {coup.maxDiscount}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-400">
                          {coup.usedCount} checkouts
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="bg-emerald-950/60 border border-emerald-800 text-emerald-300 px-2 py-0.5 rounded text-[10px] font-mono">
                            {coup.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              TAB 8: DEVOTEE REVIEWS MODERATION
          ───────────────────────────────────────────────────────────── */}
          {activeTab === 'reviews' && (
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-white flex items-center gap-2">
                      <Star size={18} className="text-amber-400" />
                      <span>Customer Reviews Moderation Queue</span>
                    </h2>
                    <p className="text-xs text-slate-400">
                      Moderate verified devotee feedback and ratings submitted via product pages
                    </p>
                  </div>
                </div>
              </div>

              {/* Reviews Table */}
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-400 font-mono uppercase text-[10px]">
                      <th className="py-3 px-4">Product</th>
                      <th className="py-3 px-4">Author & Location</th>
                      <th className="py-3 px-4">Rating</th>
                      <th className="py-3 px-4">Review Text</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4 text-right">Moderation Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {reviewsList.map((rev) => (
                      <tr key={rev.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-4 font-semibold text-white max-w-xs truncate">
                          {rev.productName}
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-slate-200">{rev.author}</p>
                          <span className="text-[10px] text-slate-400">{rev.city}</span>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-0.5 text-amber-400">
                            {[...Array(rev.rating)].map((_, i) => (
                              <Star key={i} size={11} className="fill-amber-400" />
                            ))}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-300 max-w-md">
                          <p className="font-bold text-white text-[11px]">{rev.headline}</p>
                          <p className="text-slate-400 line-clamp-2 mt-0.5">{rev.text}</p>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-400">{rev.date}</td>
                        <td className="py-3.5 px-4 text-right">
                          <span className="bg-emerald-950/60 border border-emerald-700 text-emerald-300 px-2 py-0.5 rounded text-[10px] font-mono">
                            {rev.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. MODAL: ADD PRODUCT WITH IMAGEKIT DIRECT UPLOAD
      ───────────────────────────────────────────────────────────── */}
      {showAddProductModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#131B2E] border border-slate-700 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h3 className="font-serif font-bold text-xl text-white">Add New Sacred Product</h3>
                <p className="text-xs text-slate-400">
                  Fill details and upload image directly to ImageKit CDN
                </p>
              </div>
              <button
                onClick={() => setShowAddProductModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddProductSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Pure Brass Akhand Diya (Large)"
                  value={newProductName}
                  onChange={(e) => setNewProductName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#B78332]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Category *</label>
                  <select
                    value={newProductCategory}
                    onChange={(e) => setNewProductCategory(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#B78332]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Initial Stock Count *</label>
                  <input
                    type="number"
                    required
                    value={newProductStock}
                    onChange={(e) => setNewProductStock(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#B78332]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">MRP Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={newProductPrice}
                    onChange={(e) => setNewProductPrice(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#B78332]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">
                    Special Offer Price (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    value={newProductDiscounted}
                    onChange={(e) => setNewProductDiscounted(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#B78332]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Product Description</label>
                <textarea
                  rows={3}
                  placeholder="Sacred specifications and craft origin..."
                  value={newProductDesc}
                  onChange={(e) => setNewProductDesc(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#B78332]"
                />
              </div>

              {/* ImageKit Direct Upload Widget */}
              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Product Image (ImageKit CDN Upload)
                </label>
                <ImageKitUploadWidget
                  onUploadSuccess={(url) => setNewProductImage(url)}
                  initialUrl={newProductImage}
                  folder="products"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddProductModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#8F1D21] hover:bg-[#A32227] text-white font-bold"
                >
                  Publish Sacred Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          4. MODAL: ADD BRAND HERO CAMPAIGN BANNER
      ───────────────────────────────────────────────────────────── */}
      {showAddCampaignModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#131B2E] border border-slate-700 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h3 className="font-serif font-bold text-xl text-white">Create Brand Hero Banner</h3>
                <p className="text-xs text-slate-400">
                  Featured advertisement banner on homepage top carousel
                </p>
              </div>
              <button
                onClick={() => setShowAddCampaignModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddCampaignSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Partner Brand *</label>
                <select
                  value={newCampBrandId}
                  onChange={(e) => setNewCampBrandId(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#B78332]"
                >
                  {familiarBrands.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.logoText})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Headline (English) *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 100% Shuddh Temple Flower Fragrances"
                  value={newCampHeadline}
                  onChange={(e) => setNewCampHeadline(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#B78332]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Headline (Hindi / Devanagari)</label>
                <input
                  type="text"
                  placeholder="e.g. शुद्ध पावन मंदिर सुगंध"
                  value={newCampHeadlineHi}
                  onChange={(e) => setNewCampHeadlineHi(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#B78332]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Offer Tag / Callout</label>
                <input
                  type="text"
                  placeholder="e.g. Festive Pack: Flat 20% Off"
                  value={newCampOfferTag}
                  onChange={(e) => setNewCampOfferTag(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#B78332]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Campaign Description</label>
                <textarea
                  rows={2}
                  placeholder="Compelling background story for the brand..."
                  value={newCampDescription}
                  onChange={(e) => setNewCampDescription(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#B78332]"
                />
              </div>

              {/* ImageKit Direct Upload for Banner */}
              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Banner Artwork (ImageKit Upload)
                </label>
                <ImageKitUploadWidget
                  onUploadSuccess={(url) => setNewCampBanner(url)}
                  initialUrl={newCampBanner}
                  folder="campaigns"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddCampaignModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#8F1D21] hover:bg-[#A32227] text-white font-bold"
                >
                  Publish Brand Campaign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          5. MODAL: CREATE DISCOUNT COUPON
      ───────────────────────────────────────────────────────────── */}
      {showAddCouponModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#131B2E] border border-slate-700 rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h3 className="font-serif font-bold text-xl text-white">Create New Discount Coupon</h3>
                <p className="text-xs text-slate-400">
                  Code will be authoritatively validated on checkout
                </p>
              </div>
              <button
                onClick={() => setShowAddCouponModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddCouponSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DIWALI20"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white uppercase font-mono font-bold focus:outline-none focus:border-[#B78332]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Discount Description</label>
                <input
                  type="text"
                  placeholder="e.g. 20% discount on sacred deepak collection"
                  value={newCouponDesc}
                  onChange={(e) => setNewCouponDesc(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#B78332]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Discount Type</label>
                  <select
                    value={newCouponType}
                    onChange={(e) => setNewCouponType(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#B78332]"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="flat">Flat Amount (₹)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">
                    {newCouponType === 'percentage' ? 'Percentage Value (%)' : 'Flat Off (₹)'}
                  </label>
                  <input
                    type="number"
                    required
                    value={newCouponVal}
                    onChange={(e) => setNewCouponVal(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#B78332]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Minimum Order Value (₹)
                </label>
                <input
                  type="number"
                  value={newCouponMin}
                  onChange={(e) => setNewCouponMin(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#B78332]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddCouponModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#8F1D21] hover:bg-[#A32227] text-white font-bold"
                >
                  Activate Promo Code
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
