'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Plus,
  Minus,
  ShoppingCart,
  Check,
  CheckCircle2,
  Sparkles,
  Calendar,
  Clock,
  Truck,
  Flower2,
  UserCheck,
  CreditCard,
  ArrowLeft,
  Search,
  Trash2,
} from 'lucide-react';
import { formatPrice } from '@/lib/mockData';
import type { PoojaKit, KitComponent } from '@/lib/mockData';
import { getPublicKits, getApiProducts, mapApiProduct } from '@/lib/api';
import { useCartStore } from '@/store/cartStore';
import { useLangStore } from '@/store/langStore';
import { PageHeader } from '@/components/common/PageHeader';
import { SacredLoader } from '@/components/common/SacredLoader';

interface EditableComponent extends KitComponent {
  enabled: boolean;
  userQty: number;
}

const FLOWER_ADDON_PRICE = 199;
const PANDIT_ADDON_PRICE = 2100;

function formatDefaultDdMmYyyy(): string {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function PoojaKitBookContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { lang } = useLangStore();
  const addItem = useCartStore((s) => s.addItem);

  const requestedSlug = searchParams.get('kit') || '';

  const [kitsList, setKitsList] = useState<Array<PoojaKit & { allowAllProductsAsOptional?: boolean }>>([]);
  const [catalogProducts, setCatalogProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [componentsState, setComponentsState] = useState<Record<string, EditableComponent>>({});
  const [extraSearch, setExtraSearch] = useState('');

  // Scheduling, Add-ons & Payment State
  const [poojaDate, setPoojaDate] = useState<string>(() => formatDefaultDdMmYyyy());
  const [poojaTime, setPoojaTime] = useState<string>('08:30');
  const [withFlower, setWithFlower] = useState<boolean>(false);
  const [withPandit, setWithPandit] = useState<boolean>(false);
  const [paymentOption, setPaymentOption] = useState<'upi' | 'cod'>('upi');
  const [cartAdded, setCartAdded] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      getPublicKits({ all: true }).catch(() => ({ kits: [] })),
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
              allowAllProductsAsOptional: k.allowAllProductsAsOptional !== false,
              components: comps,
            };
          });
          setKitsList(mapped);

          const selected =
            mapped.find((k: any) => k.slug === requestedSlug || k.id === requestedSlug) || mapped[0];
          const initial: Record<string, EditableComponent> = {};
          selected.components.forEach((c: KitComponent) => {
            initial[c.productId] = { ...c, enabled: true, userQty: c.quantity };
          });
          setComponentsState(initial);
        }

        if (prodRes?.data && prodRes.data.length > 0) {
          setCatalogProducts(prodRes.data.map(mapApiProduct));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [requestedSlug]);

  const activeKit = useMemo(() => {
    if (kitsList.length === 0) return null;
    return kitsList.find((k) => k.slug === requestedSlug || k.id === requestedSlug) || kitsList[0];
  }, [kitsList, requestedSlug]);

  const toggleComponent = (productId: string) => {
    setComponentsState((prev) => {
      const comp = prev[productId];
      if (!comp) return prev;
      return {
        ...prev,
        [productId]: { ...comp, enabled: !comp.enabled },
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
        [productId]: { ...comp, userQty: newQty },
      };
    });
  };

  const handleAddExtraProduct = (product: any) => {
    if (componentsState[product.id]) {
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
          price: product.discountedPrice || product.price,
          quantity: 1,
          isMandatory: false,
          minQty: 1,
          maxQty: 5,
          imageUrl: product.images?.[0]?.url || '',
          enabled: true,
          userQty: 1,
        },
      }));
    }
  };

  const samagriTotal = useMemo(() => {
    return Object.values(componentsState).reduce((total, comp) => {
      if (!comp.enabled) return total;
      return total + comp.price * comp.userQty;
    }, 0);
  }, [componentsState]);

  const finalTotal =
    samagriTotal + (withFlower ? FLOWER_ADDON_PRICE : 0) + (withPandit ? PANDIT_ADDON_PRICE : 0);

  const activeItemsCount = Object.values(componentsState).filter((c) => c.enabled).length;

  // Format delivery window note based on chosen date & time
  const deliveryNote = useMemo(() => {
    const validDate = /^\d{2}\/\d{2}\/\d{4}$/.test(poojaDate.trim())
      ? poojaDate.trim()
      : 'your selected pooja date';
    const [hhStr, mmStr] = (poojaTime || '08:30').split(':');
    const hh = parseInt(hhStr || '8', 10);
    const mm = parseInt(mmStr || '30', 10);
    const deliveryHour = Math.max(5, hh - 2);
    const formattedDeliveryTime = `${String(deliveryHour).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    return `We will deliver your consecrated Pooja Kit on ${validDate} between 06:00 AM and ${formattedDeliveryTime} (at least 2 hours before your ${poojaTime || 'scheduled'} pooja time).`;
  }, [poojaDate, poojaTime]);

  const handleConfirm = (checkoutNow: boolean) => {
    if (!activeKit) return;
    const activeComponentsList = Object.values(componentsState)
      .filter((c) => c.enabled)
      .map((c) => ({
        productId: c.productId,
        name: c.productName,
        qty: c.userQty,
        price: c.price,
        isMandatory: c.isMandatory,
        imageUrl: c.imageUrl || '/assets/products/kumkum.jpg',
      }));

    const addonsLabel = [
      withFlower ? 'With Fresh Flowers' : null,
      withPandit ? 'With Vedic Pandit' : null,
    ]
      .filter(Boolean)
      .join(' + ');

    addItem({
      id: `custom-${activeKit.id}-${Date.now()}`,
      type: 'kit',
      name: `${activeKit.name}${addonsLabel ? ` (${addonsLabel})` : ''}`,
      imageUrl: activeKit.imageUrl,
      price: finalTotal,
      quantity: 1,
      kitComponents: activeComponentsList.map((c) => ({
        productId: c.productId,
        name: c.name,
        qty: c.qty,
      })),
      kitDetails: {
        occasion: activeKit.name,
        kitType: addonsLabel || 'Standard Pooja Kit',
        poojaDate,
        poojaTime,
        withFlower,
        withPandit,
        paymentOption,
        components: activeComponentsList,
      },
    });

    if (checkoutNow) {
      router.push(`/checkout?type=kit&payment=${paymentOption}`);
    } else {
      setCartAdded(true);
      setTimeout(() => setCartAdded(false), 2200);
    }
  };

  if (loading || !activeKit) {
    return (
      <div className="bg-[#FAF7F0] min-h-screen">
        <SacredLoader />
      </div>
    );
  }

  const mandatoryComponents = Object.values(componentsState).filter((c) => c.isMandatory);
  const optionalComponents = Object.values(componentsState).filter((c) => !c.isMandatory);

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#201B19]">
      <PageHeader
        eyebrow="SACRED POOJA KIT BOOKING"
        title={lang === 'hi' && activeKit.nameHi ? activeKit.nameHi : activeKit.name}
        subtitle={activeKit.description}
        breadcrumbs={[
          { label: 'Pooja Kits', href: '/kits' },
          { label: activeKit.name },
        ]}
      />

      <div className="pb-container py-8 sm:py-10 max-w-4xl mx-auto space-y-6 pb-fade-up">
        <Link
          href="/kits"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8F1D21] hover:underline"
        >
          <ArrowLeft size={14} /> Back to All Pooja Kits
        </Link>

        {/* 1. Pooja Pic, Name, Description & Amount */}
        <div className="bg-white rounded-3xl border border-[#E8DFD2] shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12">
          <div className="relative md:col-span-5 h-64 md:h-auto min-h-[260px] bg-[#FAF7F0]">
            <Image
              src={activeKit.imageUrl}
              alt={activeKit.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#8F1D21]">
                {activeKit.name}
              </h1>
              {activeKit.nameHi && (
                <p className="text-sm font-semibold text-[#B78332]">{activeKit.nameHi}</p>
              )}
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed pt-1">
                {activeKit.description}
              </p>
            </div>

            <div className="pt-4 border-t border-[#E8DFD2] flex items-baseline justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">
                  Total Kit Amount ({activeItemsCount} samagri items)
                </span>
                <span className="text-3xl font-extrabold text-[#8F1D21]">
                  {formatPrice(finalTotal)}
                </span>
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                {finalTotal >= 499 ? 'FREE Dawn Delivery' : 'Delivery ₹49'}
              </span>
            </div>
          </div>
        </div>

        {/* 2. List of Samagri */}
        <div className="bg-white rounded-2xl border border-[#E8DFD2] p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E8DFD2]">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-600" />
              <h2 className="font-serif font-bold text-lg text-[#8F1D21]">
                List of Samagri ({mandatoryComponents.length + optionalComponents.length} Items)
              </h2>
            </div>
            <span className="text-[11px] text-stone-500">
              Uncheck any item you already have at home
            </span>
          </div>

          <div className="space-y-2.5">
            {[...mandatoryComponents, ...optionalComponents].map((comp) => (
              <div
                key={comp.productId}
                className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl border gap-3 transition-all ${
                  comp.enabled
                    ? 'border-emerald-200 bg-emerald-50/25'
                    : 'border-stone-200 bg-stone-50/70 opacity-65'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={comp.enabled}
                    onChange={() => toggleComponent(comp.productId)}
                    className="w-4 h-4 accent-[#8F1D21] rounded cursor-pointer shrink-0"
                  />
                  <div>
                    <span
                      className={`font-semibold text-xs sm:text-sm block ${
                        comp.enabled ? 'text-stone-800' : 'text-stone-400 line-through'
                      }`}
                    >
                      {comp.productName}
                    </span>
                    <span className="text-[11px] text-stone-500">
                      {formatPrice(comp.price)} each · {comp.isMandatory ? 'Essential' : 'Optional'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 self-end sm:self-center">
                  <div className="flex items-center border border-stone-300 rounded-lg bg-white">
                    <button
                      type="button"
                      onClick={() => updateQuantity(comp.productId, -1)}
                      disabled={!comp.enabled || comp.userQty <= Math.max(1, comp.minQty)}
                      className="p-1.5 text-stone-600 hover:bg-stone-100 rounded-l disabled:opacity-30 cursor-pointer"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center text-xs font-bold">{comp.userQty}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(comp.productId, 1)}
                      disabled={!comp.enabled || comp.userQty >= comp.maxQty}
                      className="p-1.5 text-stone-600 hover:bg-stone-100 rounded-r disabled:opacity-30 cursor-pointer"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <span className="text-xs font-bold text-stone-800 w-16 text-right">
                    {comp.enabled ? formatPrice(comp.price * comp.userQty) : '₹0'}
                  </span>
                  {!comp.isMandatory && comp.enabled && (
                    <button
                      type="button"
                      onClick={() => toggleComponent(comp.productId)}
                      className="text-stone-400 hover:text-red-500 p-1 cursor-pointer"
                      title="Remove optional item"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {activeKit.allowAllProductsAsOptional !== false && catalogProducts.length > 0 && (
            <div className="pt-4 border-t border-dashed border-[#E8DFD2] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="font-serif font-bold text-sm text-stone-800 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-[#B78332]" />
                  Add Extra Samagri Items
                </h3>
                <div className="relative w-full sm:w-56">
                  <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={extraSearch}
                    onChange={(e) => setExtraSearch(e.target.value)}
                    placeholder="Search samagri..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] text-xs focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-44 overflow-y-auto pr-1">
                {catalogProducts
                  .filter((p) => !extraSearch.trim() || p.name.toLowerCase().includes(extraSearch.toLowerCase()))
                  .slice(0, 16)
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

        {/* 3. Date (dd/mm/yyyy), Time & When We Will Deliver Note */}
        <div className="bg-white rounded-2xl border border-[#E8DFD2] p-5 sm:p-6 shadow-sm space-y-4">
          <h2 className="font-serif font-bold text-lg text-[#8F1D21]">
            Schedule Pooja Date & Time
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-[#5C4E46] mb-1.5 flex items-center gap-1.5">
                <Calendar size={14} className="text-[#8F1D21]" />
                <span>Pooja Date (dd/mm/yyyy) *</span>
              </label>
              <input
                type="text"
                value={poojaDate}
                onChange={(e) => setPoojaDate(e.target.value)}
                placeholder="dd/mm/yyyy"
                maxLength={10}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] focus:bg-white focus:outline-none focus:border-[#8F1D21] font-semibold"
              />
            </div>

            <div>
              <label className="block font-bold text-[#5C4E46] mb-1.5 flex items-center gap-1.5">
                <Clock size={14} className="text-[#8F1D21]" />
                <span>Pooja Time *</span>
              </label>
              <input
                type="time"
                value={poojaTime}
                onChange={(e) => setPoojaTime(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] focus:bg-white focus:outline-none focus:border-[#8F1D21] font-semibold"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF0E0] border border-[#E5B56A]/60 flex items-start gap-2.5 text-xs text-[#201B19]">
            <Truck size={18} className="text-[#8F1D21] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#8F1D21] block mb-0.5">
                When We Will Deliver
              </span>
              <p className="text-stone-700 leading-relaxed">{deliveryNote}</p>
            </div>
          </div>
        </div>

        {/* 4. With Flower & With Pandit Buttons */}
        <div className="bg-white rounded-2xl border border-[#E8DFD2] p-5 sm:p-6 shadow-sm space-y-4">
          <h2 className="font-serif font-bold text-lg text-[#8F1D21]">
            Enhance Your Pooja Booking
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setWithFlower(!withFlower)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                withFlower
                  ? 'border-[#8F1D21] bg-[#FCECE8]/60 ring-1 ring-[#8F1D21]'
                  : 'border-[#E8DFD2] bg-[#FAF7F0] hover:border-[#8F1D21]/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    withFlower ? 'bg-[#8F1D21] text-white' : 'bg-white text-[#8F1D21] border border-[#E8DFD2]'
                  }`}
                >
                  <Flower2 size={20} />
                </div>
                <div>
                  <span className="font-serif font-bold text-sm text-[#201B19] block">
                    With Flower
                  </span>
                  <span className="text-[11px] text-stone-600">
                    Fresh marigold, rose, bilva & garland (+{formatPrice(FLOWER_ADDON_PRICE)})
                  </span>
                </div>
              </div>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${
                  withFlower ? 'bg-[#8F1D21] text-white' : 'bg-white text-[#8F1D21] border border-[#E8DFD2]'
                }`}
              >
                {withFlower ? '✓ Added' : '+ Add'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setWithPandit(!withPandit)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                withPandit
                  ? 'border-[#8F1D21] bg-[#FCECE8]/60 ring-1 ring-[#8F1D21]'
                  : 'border-[#E8DFD2] bg-[#FAF7F0] hover:border-[#8F1D21]/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    withPandit ? 'bg-[#8F1D21] text-white' : 'bg-white text-[#8F1D21] border border-[#E8DFD2]'
                  }`}
                >
                  <UserCheck size={20} />
                </div>
                <div>
                  <span className="font-serif font-bold text-sm text-[#201B19] block">
                    With Pandit
                  </span>
                  <span className="text-[11px] text-stone-600">
                    Verified Vedic Acharya Dakshina (+{formatPrice(PANDIT_ADDON_PRICE)})
                  </span>
                </div>
              </div>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${
                  withPandit ? 'bg-[#8F1D21] text-white' : 'bg-white text-[#8F1D21] border border-[#E8DFD2]'
                }`}
              >
                {withPandit ? '✓ Added' : '+ Add'}
              </span>
            </button>
          </div>
        </div>

        {/* 5. Payment Option & Add to Cart / Checkout */}
        <div className="bg-white rounded-2xl border border-[#E8DFD2] p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E8DFD2]">
            <h2 className="font-serif font-bold text-lg text-[#8F1D21] flex items-center gap-2">
              <CreditCard size={18} />
              <span>Payment Option</span>
            </h2>
            <span className="text-lg font-extrabold text-[#8F1D21]">
              Total: {formatPrice(finalTotal)}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <button
              type="button"
              onClick={() => setPaymentOption('upi')}
              className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                paymentOption === 'upi'
                  ? 'border-[#8F1D21] bg-[#FCECE8]/50 font-bold text-[#8F1D21]'
                  : 'border-[#E8DFD2] bg-[#FAF7F0] text-stone-700'
              }`}
            >
              Pay Online via UPI QR (Instant Verification)
            </button>
            <button
              type="button"
              onClick={() => setPaymentOption('cod')}
              className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                paymentOption === 'cod'
                  ? 'border-[#8F1D21] bg-[#FCECE8]/50 font-bold text-[#8F1D21]'
                  : 'border-[#E8DFD2] bg-[#FAF7F0] text-stone-700'
              }`}
            >
              Cash on Delivery (COD)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => handleConfirm(false)}
              className={`w-full py-3.5 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 border-2 transition-all cursor-pointer ${
                cartAdded
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'border-[#8F1D21] text-[#8F1D21] hover:bg-[#FCECE8]/50'
              }`}
            >
              {cartAdded ? (
                <>
                  <Check size={17} />
                  <span>Added to Cart!</span>
                </>
              ) : (
                <>
                  <ShoppingCart size={17} />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleConfirm(true)}
              className="btn-primary w-full py-3.5 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <span>Proceed to Payment • {formatPrice(finalTotal)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PoojaKitBookPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF7F0]"><SacredLoader /></div>}>
      <PoojaKitBookContent />
    </Suspense>
  );
}
