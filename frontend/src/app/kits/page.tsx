'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Package,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  BookmarkCheck,
  CheckCircle2,
  Sparkles,
  Info,
  Clock,
  Check,
  Search,
} from 'lucide-react';
import { formatPrice } from '@/lib/mockData';
import type { PoojaKit, KitComponent } from '@/lib/mockData';
import { getPublicKits, getApiProducts, mapApiProduct } from '@/lib/api';
import { useCartStore } from '@/store/cartStore';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';
import { PageHeader } from '@/components/common/PageHeader';
import { SacredLoader } from '@/components/common/SacredLoader';

interface EditableComponent extends KitComponent {
  enabled: boolean;
  userQty: number;
}

export default function KitBuilderPage() {
  const { lang } = useLangStore();
  const addItem = useCartStore((s) => s.addItem);

  const [kitsList, setKitsList] = useState<Array<PoojaKit & { allowAllProductsAsOptional?: boolean }>>([]);
  const [catalogProducts, setCatalogProducts] = useState<any[]>([]);
  const [loadingKits, setLoadingKits] = useState<boolean>(true);
  const [extraSearch, setExtraSearch] = useState('');

  // Selected base kit
  const [selectedKitId, setSelectedKitId] = useState<string>('');

  // Load live kits & products from MongoDB
  useEffect(() => {
    let active = true;
    Promise.all([
      getPublicKits().catch(() => ({ kits: [] })),
      getApiProducts({ limit: 100 }).catch(() => ({ data: [] })),
    ])
      .then(([kitsRes, prodRes]) => {
        if (!active) return;
        if (kitsRes?.kits && kitsRes.kits.length > 0) {
          const mapped = kitsRes.kits.map((k: any) => {
            const comps = (k.components || []).map((c: any) => ({
              productId: String(c.productId || c._id || Math.random()),
              productName: c.productName || c.product?.name || 'Sacred Item',
              productNameHi: c.productNameHi || c.productName || 'पूजा सामग्री',
              price: Number(c.price ?? c.product?.discountedPrice ?? c.product?.price ?? 0),
              quantity: Number(c.defaultQty ?? c.quantity ?? 1),
              minQty: Number(c.minQty ?? 1),
              maxQty: Number(c.maxQty ?? 5),
              isMandatory: Boolean(c.isMandatory),
              imageUrl: c.product?.images?.[0]?.url || c.imageUrl || '/assets/products/kumkum.jpg',
            }));
            const computedBase = comps.reduce((sum: number, c: any) => sum + c.price * c.quantity, 0);
            return {
              id: k.slug || k._id,
              name: k.name || 'Sacred Pooja Kit',
              nameHi: k.nameHi || k.name || 'पूजा किट',
              slug: k.slug || k._id,
              occasion: k.occasion || 'Daily & Festival',
              description: k.description || '',
              imageUrl: k.imageUrl || k.image || '/assets/products/satyanarayan-pooja-kit.jpg',
              basePrice: Number(k.basePrice ?? k.price ?? computedBase),
              estimatedDuration: k.estimatedDuration || '60-90 mins',
              discountPercent: k.discountPercent ?? 10,
              allowAllProductsAsOptional: k.allowAllProductsAsOptional !== false,
              components: comps,
            };
          });
          setKitsList(mapped);
          setSelectedKitId(mapped[0].id);
          const initial: Record<string, EditableComponent> = {};
          mapped[0].components.forEach((c: KitComponent) => {
            initial[c.productId] = { ...c, enabled: true, userQty: c.quantity };
          });
          setComponentsState(initial);
        }

        if (prodRes?.data && prodRes.data.length > 0) {
          setCatalogProducts(prodRes.data.map(mapApiProduct));
        }
      })
      .finally(() => {
        if (active) setLoadingKits(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Find active kit
  const activeKit = useMemo(() => {
    return kitsList.find((k) => k.id === selectedKitId) || kitsList[0] || null;
  }, [kitsList, selectedKitId]);

  // Working state for components in the customizer
  const [componentsState, setComponentsState] = useState<Record<string, EditableComponent>>({});

  // When kit changes, reset components state
  const handleSelectKit = (kit: PoojaKit) => {
    setSelectedKitId(kit.id);
    const updated: Record<string, EditableComponent> = {};
    kit.components.forEach((c) => {
      updated[c.productId] = {
        ...c,
        enabled: true,
        userQty: c.quantity,
      };
    });
    setComponentsState(updated);
    setSaveMessage(null);
  };

  // Feedback notifications
  const [cartAdded, setCartAdded] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Component adjustments (mandatory items can also be unchecked if user already has them at home)
  const toggleComponent = (productId: string) => {
    setComponentsState((prev) => {
      const comp = prev[productId];
      if (!comp) return prev;
      return {
        ...prev,
        [productId]: {
          ...comp,
          enabled: !comp.enabled,
        },
      };
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setComponentsState((prev) => {
      const comp = prev[productId];
      if (!comp) return prev;
      const newQty = Math.max(comp.minQty, Math.min(comp.maxQty, comp.userQty + delta));
      return {
        ...prev,
        [productId]: {
          ...comp,
          userQty: newQty,
        },
      };
    });
  };

  // Add extra product to kit
  const handleAddExtraProduct = (product: any) => {
    if (componentsState[product.id]) {
      // If already present, just enable and bump quantity
      setComponentsState((prev) => ({
        ...prev,
        [product.id]: {
          ...prev[product.id],
          enabled: true,
          userQty: Math.min(prev[product.id].maxQty, prev[product.id].userQty + 1),
        },
      }));
    } else {
      setComponentsState((prev) => ({
        ...prev,
        [product.id]: {
          productId: product.id,
          productName: product.name,
          productNameHi: product.nameHi || product.name,
          price: product.discountedPrice,
          quantity: 1,
          isMandatory: false,
          minQty: 1,
          maxQty: 5,
          imageUrl: product.images[0]?.url || '',
          enabled: true,
          userQty: 1,
        },
      }));
    }
  };

  // Live price calculation
  const livePrice = useMemo(() => {
    return Object.values(componentsState).reduce((total, comp) => {
      if (!comp.enabled) return total;
      return total + comp.price * comp.userQty;
    }, 0);
  }, [componentsState]);

  // Total active item count
  const activeItemsCount = useMemo(() => {
    return Object.values(componentsState).filter((c) => c.enabled).length;
  }, [componentsState]);

  // Add customized kit to cart
  const handleAddKitToCart = (checkoutNow: boolean = false) => {
    const activeComponentsList = Object.values(componentsState)
      .filter((c) => c.enabled)
      .map((c) => ({
        productId: c.productId,
        name: c.productName,
        qty: c.userQty,
        price: c.price,
        isMandatory: c.isMandatory,
        imageUrl: '/assets/products/kumkum.jpg',
      }));

    addItem({
      id: `custom-${activeKit.id}-${Date.now()}`,
      type: 'kit',
      name: `${activeKit.name} (Customized - ${activeItemsCount} Items)`,
      imageUrl: activeKit.imageUrl,
      price: livePrice,
      quantity: 1,
      kitComponents: activeComponentsList.map((c) => ({
        productId: c.productId,
        name: c.name,
        qty: c.qty,
      })),
      kitDetails: {
        occasion: activeKit.name,
        kitType: 'Custom Sacred Bundle',
        components: activeComponentsList,
        kitDiscount: 150,
      },
    });

    if (checkoutNow) {
      window.location.href = '/checkout?type=kit';
    } else {
      setCartAdded(true);
      setTimeout(() => setCartAdded(false), 2000);
    }
  };

  // Save kit to LocalStorage
  const handleSaveKitLocally = () => {
    const saved = {
      kitId: activeKit.id,
      kitName: activeKit.name,
      components: Object.values(componentsState).filter((c) => c.enabled),
      totalPrice: livePrice,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem('pb-saved-kit', JSON.stringify(saved));
    setSaveMessage('✅ Customized kit saved to your browser session!');
    setTimeout(() => setSaveMessage(null), 3000);
  };

  const mandatoryComponents = Object.values(componentsState).filter((c) => c.isMandatory);
  const optionalComponents = Object.values(componentsState).filter((c) => !c.isMandatory);

  if (loadingKits || !activeKit) {
    return (
      <div className="bg-[#FAF7F0] min-h-screen text-[#201B19]">
        <PageHeader
          eyebrow="HANDCRAFTED SACRED BUNDLES"
          title={t('kit.builder', lang)}
          subtitle="Select an auspicious occasion, customize each mandatory and optional component, watch live prices update, and order in 1 click."
          breadcrumbs={[{ label: 'Pooja Kits', href: '/kits' }]}
        />
        <div className="pb-container py-12">
          {loadingKits ? (
            <SacredLoader />
          ) : (
            <p className="text-center text-sm text-stone-500 py-8">No Pooja Kits available right now.</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#201B19]">
      {/* Unified Page Header */}
      <PageHeader
        eyebrow="HANDCRAFTED SACRED BUNDLES"
        title={t('kit.builder', lang)}
        subtitle="Select an auspicious occasion, customize each mandatory and optional component, watch live prices update, and order in 1 click."
        breadcrumbs={[{ label: 'Pooja Kits', href: '/kits' }]}
      />

      <div className="pb-container py-8 sm:py-12">

      {/* Step 1: Predefined Kit Selector Tabs */}
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block mb-3 text-center sm:text-left">
          Step 1: Choose Occasion & Base Kit
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {kitsList.map((kit) => {
            const isSelected = selectedKitId === kit.id;
            return (
              <button
                key={kit.id}
                onClick={() => handleSelectKit(kit)}
                className={`p-4 rounded-xl border text-left transition-all duration-200 relative flex flex-col justify-between ${
                  isSelected
                    ? 'border-[var(--saffron)] ring-2 ring-[var(--saffron)]/30 bg-amber-50/50 shadow-md'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-3 right-3 text-[10px] font-bold text-white bg-[var(--saffron)] px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Check size={11} /> Selected
                  </span>
                )}
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xl">🪔</span>
                    <h3 className="font-heading font-bold text-base" style={{ color: 'var(--maroon)' }}>
                      {kit.name}
                    </h3>
                  </div>
                  <p className="text-xs text-stone-500 line-clamp-2 mb-3">
                    {kit.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                  <span className="text-stone-400 flex items-center gap-1">
                    <Clock size={12} /> {kit.estimatedDuration}
                  </span>
                  <span className="font-bold text-sm" style={{ color: 'var(--saffron)' }}>
                    Base {formatPrice(kit.basePrice)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Builder Grid: Left = Component Customizer, Right = Summary & Price */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): Component Customizer */}
        <div className="lg:col-span-8 space-y-6">
          {/* Section: Mandatory Components */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border shadow-sm" style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-600" />
                <h3 className="font-heading font-bold text-base sm:text-lg" style={{ color: 'var(--maroon)' }}>
                  {t('kit.mandatory', lang)} ({mandatoryComponents.length})
                </h3>
              </div>
              <span className="text-[11px] text-stone-500">Uncheck any item you already have at home</span>
            </div>

            <div className="space-y-3">
              {mandatoryComponents.map((comp) => (
                <div
                  key={comp.productId}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl border gap-3 transition-all ${
                    comp.enabled
                      ? 'border-emerald-200 bg-emerald-50/30'
                      : 'border-stone-200 bg-stone-50/70 opacity-65'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={comp.enabled}
                      onChange={() => toggleComponent(comp.productId)}
                      className="w-4 h-4 accent-[#8F1D21] rounded cursor-pointer shrink-0"
                      aria-label={`Include ${comp.productName}`}
                    />
                    <div className="w-10 h-10 rounded-lg bg-amber-100/70 flex items-center justify-center text-lg shrink-0">
                      🌺
                    </div>
                    <div>
                      <span className={`font-semibold text-xs sm:text-sm block ${comp.enabled ? 'text-stone-800' : 'text-stone-400 line-through'}`}>
                        {comp.productName}
                      </span>
                      <span className="text-[11px] text-stone-400">
                        {formatPrice(comp.price)} each • Essential staple {!comp.enabled && '(Excluded — already at home)'}
                      </span>
                    </div>
                  </div>

                  {/* Quantity Controller */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 self-end sm:self-center">
                    <div className="flex items-center border border-stone-300 rounded-lg bg-white">
                      <button
                        onClick={() => updateQuantity(comp.productId, -1)}
                        disabled={!comp.enabled || comp.userQty <= comp.minQty}
                        className="p-1.5 text-stone-600 hover:bg-stone-100 rounded-l disabled:opacity-30 cursor-pointer"
                        aria-label="Decrease"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-xs font-bold">{comp.userQty}</span>
                      <button
                        onClick={() => updateQuantity(comp.productId, 1)}
                        disabled={!comp.enabled || comp.userQty >= comp.maxQty}
                        className="p-1.5 text-stone-600 hover:bg-stone-100 rounded-r disabled:opacity-30 cursor-pointer"
                        aria-label="Increase"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <span className="text-xs font-bold text-stone-800 w-16 text-right">
                      {comp.enabled ? formatPrice(comp.price * comp.userQty) : '₹0'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Optional Components */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border shadow-sm" style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-200">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-amber-500" />
                <h3 className="font-heading font-bold text-base sm:text-lg" style={{ color: 'var(--maroon)' }}>
                  {t('kit.optional', lang)} ({optionalComponents.length})
                </h3>
              </div>
              <span className="text-[11px] text-stone-400">Toggle to personalize</span>
            </div>

            <div className="space-y-3">
              {optionalComponents.map((comp) => (
                <div
                  key={comp.productId}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl border transition-all gap-3 ${
                    comp.enabled
                      ? 'border-amber-200 bg-amber-50/20'
                      : 'border-stone-100 bg-stone-50/40 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={comp.enabled}
                      onChange={() => toggleComponent(comp.productId)}
                      className="w-4 h-4 rounded accent-[var(--saffron)] cursor-pointer"
                    />
                    <div>
                      <span className={`text-xs sm:text-sm font-semibold block ${comp.enabled ? 'text-stone-800' : 'text-stone-400 line-through'}`}>
                        {comp.productName}
                      </span>
                      <span className="text-[11px] text-stone-400">
                        {formatPrice(comp.price)} each
                      </span>
                    </div>
                  </div>

                  {/* Quantity Controller & Price */}
                  {comp.enabled && (
                    <div className="flex items-center justify-between sm:justify-end gap-3 self-end sm:self-center">
                      <div className="flex items-center border border-stone-300 rounded-lg bg-white">
                        <button
                          onClick={() => updateQuantity(comp.productId, -1)}
                          disabled={comp.userQty <= comp.minQty}
                          className="p-1.5 text-stone-600 hover:bg-stone-100 rounded-l disabled:opacity-30"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center text-xs font-bold">{comp.userQty}</span>
                        <button
                          onClick={() => updateQuantity(comp.productId, 1)}
                          disabled={comp.userQty >= comp.maxQty}
                          className="p-1.5 text-stone-600 hover:bg-stone-100 rounded-r disabled:opacity-30"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-stone-800 w-16 text-right">
                        {formatPrice(comp.price * comp.userQty)}
                      </span>

                      <button
                        onClick={() => toggleComponent(comp.productId)}
                        className="text-stone-400 hover:text-red-500 p-1"
                        title="Remove from kit"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Add extra products from store (All products option) */}
          {(activeKit.allowAllProductsAsOptional !== false) && (
            <div className="p-5 rounded-2xl border border-dashed border-stone-300 bg-white space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="font-heading font-bold text-sm text-stone-800">
                    Add Any Product as Optional ({catalogProducts.length} Available)
                  </h4>
                  <p className="text-xs text-stone-500">
                    Search & click any product below to include it into your customized kit at bundle pricing.
                  </p>
                </div>
                <div className="relative w-full sm:w-56">
                  <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={extraSearch}
                    onChange={(e) => setExtraSearch(e.target.value)}
                    placeholder="Search all products..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] text-xs focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-64 overflow-y-auto pr-1">
                {catalogProducts
                  .filter((p) => !extraSearch.trim() || p.name.toLowerCase().includes(extraSearch.toLowerCase()))
                  .map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleAddExtraProduct(p)}
                      className="p-2.5 rounded-xl border border-stone-200 text-left hover:border-[#8F1D21] hover:bg-[#FAF7F0]/60 transition-colors text-xs flex flex-col justify-between cursor-pointer"
                    >
                      <span className="font-medium text-stone-800 line-clamp-2">{p.name}</span>
                      <span className="font-bold text-[#8F1D21] mt-1.5 flex items-center justify-between">
                        <span>{formatPrice(p.discountedPrice || p.price)}</span>
                        <Plus size={12} />
                      </span>
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column (4 cols): Sticky Kit Summary & Live Pricing */}
        <div className="lg:col-span-4 sticky top-24 space-y-4">
          <div className="p-5 sm:p-6 rounded-2xl bg-white border shadow-md" style={{ borderColor: 'var(--border)' }}>
            <h3 className="font-heading font-bold text-lg mb-1" style={{ color: 'var(--maroon)' }}>
              Kit Summary
            </h3>
            <span className="text-xs text-stone-500 block mb-4">
              Base: {activeKit.name} ({activeItemsCount} items included)
            </span>

            {/* List of included items */}
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1 text-xs border-t border-b border-stone-100 py-3 mb-4">
              {Object.values(componentsState)
                .filter((c) => c.enabled)
                .map((comp) => (
                  <div key={comp.productId} className="flex justify-between items-center text-stone-700">
                    <span className="truncate max-w-[180px]">
                      {comp.productName} <span className="text-stone-400">×{comp.userQty}</span>
                    </span>
                    <span className="font-medium shrink-0">
                      {formatPrice(comp.price * comp.userQty)}
                    </span>
                  </div>
                ))}
            </div>

            {/* Live Pricing Breakdown */}
            <div className="space-y-1.5 text-xs text-stone-600 mb-4">
              <div className="flex justify-between">
                <span>Components Subtotal</span>
                <span className="font-semibold">{formatPrice(livePrice)}</span>
              </div>
              <div className="flex justify-between text-emerald-700">
                <span>Bundle Packaging & Puja Blessing</span>
                <span className="font-semibold">FREE</span>
              </div>
              <div className="flex justify-between text-emerald-700">
                <span>Delivery Charge</span>
                <span className="font-semibold">{livePrice >= 499 ? 'FREE' : '₹49'}</span>
              </div>

              <div className="pt-3 border-t border-stone-200 flex justify-between items-baseline">
                <span className="font-heading font-bold text-base text-stone-900">
                  {t('kit.total', lang)}:
                </span>
                <span className="text-2xl font-extrabold" style={{ color: 'var(--saffron)' }}>
                  {formatPrice(livePrice)}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5">
              <button
                onClick={() => handleAddKitToCart(false)}
                className={`btn-primary w-full py-3 text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all ${
                  cartAdded ? 'bg-emerald-600' : ''
                }`}
                style={cartAdded ? { backgroundColor: '#059669' } : undefined}
              >
                {cartAdded ? (
                  <>
                    <Check size={16} className="stroke-[3]" />
                    <span>Added Kit to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart size={16} />
                    <span>{t('kit.addToCart', lang)}</span>
                  </>
                )}
              </button>

              <button
                onClick={() => handleAddKitToCart(true)}
                className="w-full py-3 text-xs font-bold rounded-xl border-2 border-[#8F1D21] text-[#8F1D21] hover:bg-[#FAF7F0] transition-all flex items-center justify-center gap-2"
              >
                <span>Customize & Checkout Now</span>
              </button>

              <button
                onClick={handleSaveKitLocally}
                className="btn-secondary w-full py-2.5 text-xs font-semibold flex items-center justify-center gap-2"
              >
                <BookmarkCheck size={15} />
                <span>{t('kit.saveKit', lang)}</span>
              </button>
            </div>

            {saveMessage && (
              <p className="mt-3 text-xs text-emerald-800 bg-emerald-50 p-2 rounded text-center border border-emerald-200">
                {saveMessage}
              </p>
            )}

            {/* Micro Guarantees */}
            <div className="mt-4 pt-3 border-t border-stone-100 text-[11px] text-stone-500 space-y-1">
              <p>✓ All samagri sealed in sacred air-tight containers</p>
              <p>✓ Includes printed step-by-step pooja vidhi guide</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
