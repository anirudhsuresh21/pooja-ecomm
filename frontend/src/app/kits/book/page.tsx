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
  Clock,
  Truck,
  Flower2,
  UserCheck,
  CreditCard,
  ArrowLeft,
  Search,
  Trash2,
  Languages,
  ShieldCheck,
  MapPin,
  AlertCircle,
} from 'lucide-react';
import { formatPrice } from '@/lib/mockData';
import type { PoojaKit, KitComponent } from '@/lib/mockData';
import {
  getPublicKits,
  getApiProducts,
  mapApiProduct,
  getPanditLanguages,
  getPublicPandits,
  getAuspiciousDates,
  mapApiPandit,
} from '@/lib/api';
import { useCartStore } from '@/store/cartStore';
import { useLangStore } from '@/store/langStore';
import {
  useKitBookingStore,
  type ExtraSamagriSelection,
  type SelectedFlowerItem,
  type SelectedPanditSummary,
  type PanditPreferenceType,
  type KitBookingSession,
} from '@/store/kitBookingStore';
import { PageHeader } from '@/components/common/PageHeader';
import { SacredLoader } from '@/components/common/SacredLoader';
import {
  PoojaCalendarPicker,
  getTodayKolkataIso,
  addDaysToIso,
  isoToDdMmYyyy,
} from '@/components/common/PoojaCalendarPicker';

interface EditableComponent extends KitComponent {
  enabled: boolean;
  userQty: number;
}

interface RecommendedFlower {
  flowerId: string;
  slug?: string;
  name: string;
  nameHi?: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  quantityUnit: string;
  defaultQuantity: number;
  stock: number;
  availability: 'in_stock' | 'limited' | 'out_of_stock';
  isMandatory: boolean;
  categoryName?: string;
}

const ASSIGNED_PANDIT_PRICE = 2100;

function formatTimeAmPm(time24: string): string {
  const [hhStr, mmStr] = (time24 || '08:30').split(':');
  const hh = parseInt(hhStr || '8', 10);
  const mm = parseInt(mmStr || '30', 10);
  const period = hh >= 12 ? 'PM' : 'AM';
  const hour12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${String(hour12).padStart(2, '0')}:${String(mm).padStart(2, '0')} ${period}`;
}

function PoojaKitBookContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { lang } = useLangStore();
  const addItem = useCartStore((s) => s.addItem);
  const saveBookingSession = useKitBookingStore((s) => s.saveSession);

  const requestedSlug = searchParams.get('kit') || '';

  const [kitsList, setKitsList] = useState<
    Array<
      PoojaKit & {
        allowAllProductsAsOptional?: boolean;
        resolvedRecommendedFlowers?: RecommendedFlower[];
      }
    >
  >([]);
  const [catalogProducts, setCatalogProducts] = useState<any[]>([]);
  const [auspiciousDates, setAuspiciousDates] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Kit components & Extra Samagri (kept cleanly separated)
  const [componentsState, setComponentsState] = useState<Record<string, EditableComponent>>({});
  const [extraSamagriState, setExtraSamagriState] = useState<Record<string, ExtraSamagriSelection>>({});
  const [extraSearch, setExtraSearch] = useState('');

  // Recommended Flowers state
  const [selectedFlowersState, setSelectedFlowersState] = useState<Record<string, SelectedFlowerItem>>({});

  // Date & Time state (Asia/Kolkata IST)
  const defaultIso = useMemo(() => addDaysToIso(getTodayKolkataIso(), 2), []);
  const [poojaDateIso, setPoojaDateIso] = useState<string>(defaultIso);
  const [poojaDate, setPoojaDate] = useState<string>(() => isoToDdMmYyyy(defaultIso));
  const [poojaTime, setPoojaTime] = useState<string>('08:30');

  // Pandit Language & Preference state
  const [availableLanguages, setAvailableLanguages] = useState<Array<{ name: string; count: number }>>([]);
  const [preferredLanguage, setPreferredLanguage] = useState<string>('No Preference');
  const [panditPreference, setPanditPreference] = useState<PanditPreferenceType>('none');
  const [eligiblePandits, setEligiblePandits] = useState<Array<any>>([]);
  const [loadingPandits, setLoadingPandits] = useState(false);
  const [selectedPandit, setSelectedPandit] = useState<SelectedPanditSummary | null>(null);

  // Payment & Cart feedback
  const [paymentOption, setPaymentOption] = useState<'upi' | 'cod'>('upi');
  const [cartAdded, setCartAdded] = useState(false);

  // Stable booking session ID for this customization flow
  const [bookingSessionId, setBookingSessionId] = useState<string>(
    () => `bk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
  );

  // Reset session ID if user switches to a different kit
  useEffect(() => {
    setBookingSessionId(`bk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
    setExtraSamagriState({});
    setSelectedPandit(null);
    setPanditPreference('none');
  }, [requestedSlug]);

  useEffect(() => {
    let active = true;
    Promise.all([
      getPublicKits({ all: true }).catch(() => ({ kits: [] })),
      getApiProducts({ limit: 100 }).catch(() => ({ data: [] })),
      getPanditLanguages().catch(() => ({ languages: [] })),
      getAuspiciousDates().catch(() => ({ auspiciousDates: [] })),
    ])
      .then(([kitsRes, prodRes, langRes, auspRes]) => {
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
              resolvedRecommendedFlowers: Array.isArray(k.resolvedRecommendedFlowers)
                ? k.resolvedRecommendedFlowers
                : [],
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

          // Pre-select any mandatory recommended flowers configured by admin
          const initialFlowers: Record<string, SelectedFlowerItem> = {};
          (selected.resolvedRecommendedFlowers || []).forEach((fl: RecommendedFlower) => {
            if (fl.isMandatory && fl.availability !== 'out_of_stock') {
              initialFlowers[fl.flowerId] = {
                flowerId: fl.flowerId,
                slug: fl.slug,
                name: fl.name,
                price: fl.price,
                qty: fl.defaultQuantity || 1,
                quantityUnit: fl.quantityUnit,
                stock: fl.stock,
                isMandatory: true,
                imageUrl: fl.imageUrl,
              };
            }
          });
          setSelectedFlowersState(initialFlowers);
        }

        if (prodRes?.data && prodRes.data.length > 0) {
          setCatalogProducts(prodRes.data.map(mapApiProduct));
        }
        if (langRes?.languages && Array.isArray(langRes.languages)) {
          setAvailableLanguages(langRes.languages);
        }
        if (auspRes?.auspiciousDates && Array.isArray(auspRes.auspiciousDates)) {
          setAuspiciousDates(auspRes.auspiciousDates);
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

  // Dynamically fetch eligible Pandits when language, date, time, or preference changes
  useEffect(() => {
    if (!activeKit) return;
    let active = true;
    setLoadingPandits(true);
    getPublicPandits({
      language: preferredLanguage !== 'No Preference' ? preferredLanguage : undefined,
      date: poojaDateIso,
      timeSlot: poojaTime,
      pooja: activeKit.name,
    })
      .then((res) => {
        if (!active) return;
        const list = (res?.pandits || []).map((p: any) => ({
          ...mapApiPandit(p),
          isAvailableForSlot: p.isAvailableForSlot !== false,
        }));
        setEligiblePandits(list);
        if (selectedPandit) {
          const stillEligible = list.find(
            (p: any) => p.id === selectedPandit.id && p.isAvailableForSlot
          );
          if (!stillEligible) {
            setSelectedPandit(null);
          }
        }
      })
      .catch(() => {
        if (active) setEligiblePandits([]);
      })
      .finally(() => {
        if (active) setLoadingPandits(false);
      });

    return () => {
      active = false;
    };
  }, [activeKit, preferredLanguage, poojaDateIso, poojaTime]);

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

  const updateComponentQuantity = (productId: string, delta: number) => {
    setComponentsState((prev) => {
      const comp = prev[productId];
      if (!comp) return prev;
      const newQty = Math.max(Math.max(1, comp.minQty), Math.min(comp.maxQty, comp.userQty + delta));
      return {
        ...prev,
        [productId]: { ...comp, userQty: newQty },
      };
    });
  };

  // Extra Samagri Handlers
  const handleAddExtraProduct = (product: any) => {
    const maxStock = typeof product.stock === 'number' && product.stock > 0 ? product.stock : 20;
    if (product.availability === 'out_of_stock' || product.stock === 0) return;

    setExtraSamagriState((prev) => {
      const existing = prev[product.id];
      if (existing) {
        return {
          ...prev,
          [product.id]: {
            ...existing,
            qty: Math.min(maxStock, existing.qty + 1),
          },
        };
      }
      return {
        ...prev,
        [product.id]: {
          productId: product.id,
          name: product.name,
          price: Number(product.discountedPrice || product.price || 0),
          qty: 1,
          weight: product.weight || product.unit || '1 Pack',
          stock: maxStock,
          imageUrl: product.images?.[0]?.url || '/assets/products/kumkum.jpg',
        },
      };
    });
  };

  const updateExtraSamagriQty = (productId: string, delta: number) => {
    setExtraSamagriState((prev) => {
      const item = prev[productId];
      if (!item) return prev;
      const maxStock = item.stock ?? 20;
      const nextQty = item.qty + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return {
        ...prev,
        [productId]: { ...item, qty: Math.min(maxStock, nextQty) },
      };
    });
  };

  const removeExtraSamagri = (productId: string) => {
    setExtraSamagriState((prev) => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  // Prevent accidental duplicate charges for flowers already included in active kit components
  const includedKitNamesAndIds = useMemo(() => {
    const set = new Set<string>();
    Object.values(componentsState).forEach((c) => {
      if (!c.enabled) return;
      if (c.productId) set.add(c.productId.toLowerCase());
      if (c.productName) set.add(c.productName.trim().toLowerCase());
    });
    return set;
  }, [componentsState]);

  const isFlowerAlreadyInKit = (fl: RecommendedFlower) =>
    includedKitNamesAndIds.has(fl.flowerId.toLowerCase()) ||
    includedKitNamesAndIds.has(fl.name.trim().toLowerCase());

  const handleAddFlower = (fl: RecommendedFlower) => {
    if (fl.availability === 'out_of_stock' || fl.stock === 0) return;
    if (isFlowerAlreadyInKit(fl)) return;
    const maxStock = fl.stock > 0 ? fl.stock : 20;

    setSelectedFlowersState((prev) => {
      const existing = prev[fl.flowerId];
      if (existing) {
        return {
          ...prev,
          [fl.flowerId]: {
            ...existing,
            qty: Math.min(maxStock, existing.qty + 1),
          },
        };
      }
      return {
        ...prev,
        [fl.flowerId]: {
          flowerId: fl.flowerId,
          slug: fl.slug,
          name: fl.name,
          price: fl.price,
          qty: Math.min(maxStock, fl.defaultQuantity || 1),
          quantityUnit: fl.quantityUnit || 'pack',
          stock: maxStock,
          isMandatory: fl.isMandatory,
          imageUrl: fl.imageUrl,
        },
      };
    });
  };

  const updateFlowerQty = (flowerId: string, delta: number) => {
    setSelectedFlowersState((prev) => {
      const fl = prev[flowerId];
      if (!fl) return prev;
      const maxStock = fl.stock ?? 20;
      const nextQty = fl.qty + delta;
      if (nextQty <= 0) {
        if (fl.isMandatory) return prev;
        const copy = { ...prev };
        delete copy[flowerId];
        return copy;
      }
      return {
        ...prev,
        [flowerId]: { ...fl, qty: Math.min(maxStock, nextQty) },
      };
    });
  };

  const removeFlower = (flowerId: string) => {
    setSelectedFlowersState((prev) => {
      if (prev[flowerId]?.isMandatory) return prev;
      const copy = { ...prev };
      delete copy[flowerId];
      return copy;
    });
  };

  // Price Breakdown Calculations
  const kitItemsTotal = useMemo(() => {
    return Object.values(componentsState).reduce((total, comp) => {
      if (!comp.enabled) return total;
      return total + comp.price * comp.userQty;
    }, 0);
  }, [componentsState]);

  const extraSamagriList = useMemo(() => Object.values(extraSamagriState), [extraSamagriState]);
  const extraSamagriTotal = useMemo(
    () => extraSamagriList.reduce((sum, item) => sum + item.price * item.qty, 0),
    [extraSamagriList]
  );

  const selectedFlowersList = useMemo(
    () => Object.values(selectedFlowersState),
    [selectedFlowersState]
  );
  const flowersTotal = useMemo(
    () => selectedFlowersList.reduce((sum, fl) => sum + fl.price * fl.qty, 0),
    [selectedFlowersList]
  );

  const panditCharge = useMemo(() => {
    if (panditPreference === 'preferred' && selectedPandit) return selectedPandit.price;
    if (panditPreference === 'assign') return ASSIGNED_PANDIT_PRICE;
    return 0;
  }, [panditPreference, selectedPandit]);

  const subtotal = kitItemsTotal + extraSamagriTotal + flowersTotal + panditCharge;
  const deliveryCharge = subtotal >= 499 ? 0 : 49;
  const finalTotal = subtotal + deliveryCharge;

  const activeItemsCount =
    Object.values(componentsState).filter((c) => c.enabled).length +
    extraSamagriList.length +
    selectedFlowersList.length;

  // Dynamic delivery estimate based on IST date & time
  const deliveryNote = useMemo(() => {
    const [hhStr, mmStr] = (poojaTime || '08:30').split(':');
    const hh = parseInt(hhStr || '8', 10);
    const mm = parseInt(mmStr || '30', 10);
    const deliveryHour = Math.max(5, hh - 2);
    const deliveryTime24 = `${String(deliveryHour).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    return `We will deliver your consecrated Pooja Kit & fresh flowers on ${poojaDate} (IST) between 06:00 AM and ${formatTimeAmPm(
      deliveryTime24
    )} — at least 2 hours before your ${formatTimeAmPm(poojaTime)} pooja.`;
  }, [poojaDate, poojaTime]);

  const handleConfirm = (checkoutNow: boolean) => {
    if (!activeKit) return;

    const mandatoryList = Object.values(componentsState)
      .filter((c) => c.enabled && c.isMandatory)
      .map((c) => ({
        productId: c.productId,
        name: c.productName,
        qty: c.userQty,
        price: c.price,
        isMandatory: true,
        imageUrl: c.imageUrl || '/assets/products/kumkum.jpg',
      }));

    const optionalList = Object.values(componentsState)
      .filter((c) => c.enabled && !c.isMandatory)
      .map((c) => ({
        productId: c.productId,
        name: c.productName,
        qty: c.userQty,
        price: c.price,
        isMandatory: false,
        imageUrl: c.imageUrl || '/assets/products/kumkum.jpg',
      }));

    if (checkoutNow) {
      const session: KitBookingSession = {
        bookingSessionId,
        kitId: activeKit.id,
        kitSlug: activeKit.slug,
        kitName: activeKit.name,
        kitNameHi: activeKit.nameHi,
        occasion: activeKit.occasion,
        imageUrl: activeKit.imageUrl,
        mandatoryComponents: mandatoryList,
        optionalComponents: optionalList,
        extraSamagri: extraSamagriList,
        selectedFlowers: selectedFlowersList,
        poojaDate,
        poojaDateIso,
        poojaTime,
        preferredLanguage,
        panditPreference,
        selectedPandit: panditPreference === 'preferred' ? selectedPandit : null,
        paymentOption,
        priceBreakdown: {
          kitItemsTotal,
          extraSamagriTotal,
          flowersTotal,
          panditCharge,
          subtotal,
          deliveryCharge,
          total: finalTotal,
        },
        updatedAt: new Date().toISOString(),
      };
      saveBookingSession(session);
      router.push(
        `/checkout?type=kit&bookingId=${encodeURIComponent(bookingSessionId)}&payment=${paymentOption}`
      );
      return;
    }

    // Add to general cart without disturbing dedicated booking flow
    const allComps = [...mandatoryList, ...optionalList];
    addItem({
      id: `custom-${activeKit.id}-${Date.now()}`,
      type: 'kit',
      name: activeKit.name,
      imageUrl: activeKit.imageUrl,
      price: subtotal,
      quantity: 1,
      kitComponents: allComps.map((c) => ({
        productId: c.productId,
        name: c.name,
        qty: c.qty,
      })),
      kitDetails: {
        kitId: activeKit.id,
        kitSlug: activeKit.slug,
        occasion: activeKit.occasion,
        kitType:
          panditPreference === 'preferred' && selectedPandit
            ? `Pandit: ${selectedPandit.name}`
            : panditPreference === 'assign'
            ? 'Assigned Vedic Pandit'
            : 'Custom Pooja Kit',
        poojaDate,
        poojaDateIso,
        poojaTime,
        withFlower: selectedFlowersList.length > 0,
        withPandit: panditPreference !== 'none',
        preferredLanguage,
        panditPreference,
        selectedPandit: panditPreference === 'preferred' ? selectedPandit : null,
        extraSamagri: extraSamagriList,
        selectedFlowers: selectedFlowersList,
        paymentOption,
        components: allComps,
        priceBreakdown: {
          kitItemsTotal,
          extraSamagriTotal,
          flowersTotal,
          panditCharge,
          subtotal,
          deliveryCharge,
          total: finalTotal,
        },
      },
    });
    setCartAdded(true);
    setTimeout(() => setCartAdded(false), 2200);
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
  const recommendedFlowers = activeKit.resolvedRecommendedFlowers || [];

  const filteredExtraProducts = catalogProducts
    .filter((p) => !extraSearch.trim() || p.name.toLowerCase().includes(extraSearch.toLowerCase()))
    .slice(0, 18);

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

      <div className="pb-container py-8 sm:py-10 max-w-5xl mx-auto space-y-6 pb-fade-up">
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
              <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#8F1D21] bg-[#FAF7F0] border border-[#E8DFD2] px-2.5 py-0.5 rounded-full">
                {activeKit.occasion}
              </span>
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

            <div className="pt-4 border-t border-[#E8DFD2] flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">
                  Estimated Booking Total ({activeItemsCount} items)
                </span>
                <span className="text-3xl font-extrabold text-[#8F1D21]">
                  {formatPrice(finalTotal)}
                </span>
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                {deliveryCharge === 0 ? 'FREE Dawn Delivery' : `Delivery ${formatPrice(deliveryCharge)}`}
              </span>
            </div>
          </div>
        </div>

        {/* 2. List of Samagri + Image-based Extra Samagri Grid */}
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
                  <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-white border border-[#E8DFD2] shrink-0">
                    <Image
                      src={comp.imageUrl || '/assets/products/kumkum.jpg'}
                      alt={comp.productName}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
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
                      onClick={() => updateComponentQuantity(comp.productId, -1)}
                      disabled={!comp.enabled || comp.userQty <= Math.max(1, comp.minQty)}
                      className="p-1.5 text-stone-600 hover:bg-stone-100 rounded-l disabled:opacity-30 cursor-pointer"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center text-xs font-bold">{comp.userQty}</span>
                    <button
                      type="button"
                      onClick={() => updateComponentQuantity(comp.productId, 1)}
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

          {/* Redesign: Extra Samagri with Product Images */}
          {activeKit.allowAllProductsAsOptional !== false && catalogProducts.length > 0 && (
            <div className="pt-5 border-t border-dashed border-[#E8DFD2] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif font-bold text-base text-[#8F1D21] flex items-center gap-1.5">
                    <Sparkles size={15} className="text-[#B78332]" />
                    Add Extra Samagri Items
                  </h3>
                  <p className="text-[11px] text-stone-500">
                    Add pure brassware, camphor, ghee, or extra ritual items to this booking.
                  </p>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={extraSearch}
                    onChange={(e) => setExtraSearch(e.target.value)}
                    placeholder="Search samagri..."
                    className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] text-xs focus:bg-white focus:outline-none focus:border-[#8F1D21]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1">
                {filteredExtraProducts.map((p) => {
                  const selected = extraSamagriState[p.id];
                  const isOutOfStock = p.availability === 'out_of_stock' || p.stock === 0;
                  const maxStock = typeof p.stock === 'number' && p.stock > 0 ? p.stock : 20;
                  const imgSrc = p.images?.[0]?.url || '/assets/products/kumkum.jpg';

                  return (
                    <div
                      key={p.id}
                      className={`rounded-2xl border p-3 flex flex-col justify-between gap-3 transition-all ${
                        selected
                          ? 'border-[#8F1D21] bg-[#FCECE8]/30 shadow-xs'
                          : 'border-[#E8DFD2] bg-[#FAF7F0]/50 hover:border-[#D4AF37]'
                      }`}
                    >
                      <div className="flex gap-3 items-start">
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#E8DFD2] shrink-0">
                          <Image
                            src={imgSrc}
                            alt={p.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <h4 className="font-semibold text-xs text-[#201B19] line-clamp-2 leading-snug">
                            {p.name}
                          </h4>
                          <p className="text-[11px] text-stone-500">
                            {p.weight || p.unit || '1 Pack'}
                          </p>
                          <div className="flex items-center justify-between gap-1 pt-0.5">
                            <span className="font-bold text-sm text-[#8F1D21]">
                              {formatPrice(p.discountedPrice || p.price)}
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                isOutOfStock
                                  ? 'bg-rose-50 text-rose-700'
                                  : p.stock <= 5
                                  ? 'bg-amber-50 text-amber-800'
                                  : 'bg-emerald-50 text-emerald-700'
                              }`}
                            >
                              {isOutOfStock ? 'Out of Stock' : p.stock <= 5 ? `Only ${p.stock} left` : 'In Stock'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {selected ? (
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E8DFD2]/70">
                          <div className="flex items-center border border-[#8F1D21]/30 rounded-lg bg-white">
                            <button
                              type="button"
                              onClick={() => updateExtraSamagriQty(p.id, -1)}
                              className="p-1.5 text-[#8F1D21] hover:bg-[#FAF7F0] rounded-l cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-8 text-center text-xs font-bold text-[#201B19]">
                              {selected.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateExtraSamagriQty(p.id, 1)}
                              disabled={selected.qty >= maxStock}
                              className="p-1.5 text-[#8F1D21] hover:bg-[#FAF7F0] rounded-r disabled:opacity-30 cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeExtraSamagri(p.id)}
                            className="text-[11px] font-bold text-rose-600 hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 size={12} /> Remove
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={isOutOfStock}
                          onClick={() => handleAddExtraProduct(p)}
                          className="w-full py-2 rounded-xl border border-[#8F1D21] text-[#8F1D21] hover:bg-[#8F1D21] hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <Plus size={13} />
                          <span>{isOutOfStock ? 'Unavailable' : 'Add'}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 3. Date (Working Calendar IST), Time (Preserved) & Delivery Note */}
        <div className="bg-white rounded-2xl border border-[#E8DFD2] p-5 sm:p-6 shadow-sm space-y-4">
          <h2 className="font-serif font-bold text-lg text-[#8F1D21]">
            Schedule Pooja Date & Time
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <PoojaCalendarPicker
              valueDdMmYyyy={poojaDate}
              auspiciousDates={auspiciousDates}
              onChange={(ddmm, iso) => {
                setPoojaDate(ddmm);
                setPoojaDateIso(iso);
              }}
            />

            <div>
              <label className="block font-bold text-[#5C4E46] mb-1.5 flex items-center justify-between gap-1.5">
                <span className="flex items-center gap-1.5">
                  <Clock size={14} className="text-[#8F1D21]" />
                  <span>Pooja Time *</span>
                </span>
                <span className="text-[11px] font-bold text-[#8F1D21] bg-[#FAF0E0] px-2 py-0.5 rounded-full">
                  {formatTimeAmPm(poojaTime)}
                </span>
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

        {/* 4. Product-Driven Selection Experience: Flowers -> Pandit Language -> Pandit Preference */}
        <div className="bg-white rounded-2xl border border-[#E8DFD2] p-5 sm:p-6 shadow-sm space-y-8">
          {/* Subsection 4.1: Contextual Flower Recommendations */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E8DFD2]">
              <div>
                <h2 className="font-serif font-bold text-lg text-[#8F1D21] flex items-center gap-2">
                  <Flower2 size={18} />
                  <span>Flowers Recommended for This Pooja</span>
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Fresh 4:00 AM temple-grade blooms curated for {activeKit.occasion}. Select multiple offerings as needed.
                </p>
              </div>
              {selectedFlowersList.length > 0 && (
                <span className="text-xs font-bold text-[#8F1D21] bg-[#FCECE8] px-3 py-1 rounded-full shrink-0">
                  {selectedFlowersList.length} selected · {formatPrice(flowersTotal)}
                </span>
              )}
            </div>

            {recommendedFlowers.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {recommendedFlowers.map((fl) => {
                  const selected = selectedFlowersState[fl.flowerId];
                  const alreadyInKit = isFlowerAlreadyInKit(fl);
                  const isOutOfStock = fl.availability === 'out_of_stock' || fl.stock === 0;
                  const maxStock = fl.stock > 0 ? fl.stock : 20;

                  return (
                    <div
                      key={fl.flowerId}
                      className={`rounded-2xl border p-3 flex flex-col justify-between gap-3 transition-all ${
                        selected
                          ? 'border-[#8F1D21] bg-[#FCECE8]/30 shadow-xs'
                          : 'border-[#E8DFD2] bg-[#FAF7F0]/50 hover:border-[#D4AF37]'
                      }`}
                    >
                      <div className="flex gap-3 items-start">
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#E8DFD2] shrink-0">
                          <Image
                            src={fl.imageUrl}
                            alt={fl.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <h4 className="font-semibold text-xs text-[#201B19] line-clamp-2 leading-snug">
                            {fl.name}
                          </h4>
                          <p className="text-[11px] text-stone-500">
                            {fl.defaultQuantity} {fl.quantityUnit}
                          </p>
                          <div className="flex items-center justify-between gap-1 pt-0.5">
                            <span className="font-bold text-sm text-[#8F1D21]">
                              {formatPrice(fl.price)}
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                isOutOfStock
                                  ? 'bg-rose-50 text-rose-700'
                                  : fl.stock <= 5
                                  ? 'bg-amber-50 text-amber-800'
                                  : 'bg-emerald-50 text-emerald-700'
                              }`}
                            >
                              {isOutOfStock ? 'Out of Stock' : 'Fresh Stock'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {alreadyInKit ? (
                        <div className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl py-2 px-3 text-center">
                          ✓ Already Included in Kit
                        </div>
                      ) : selected ? (
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E8DFD2]/70">
                          <div className="flex items-center border border-[#8F1D21]/30 rounded-lg bg-white">
                            <button
                              type="button"
                              onClick={() => updateFlowerQty(fl.flowerId, -1)}
                              disabled={Boolean(selected.isMandatory && selected.qty <= 1)}
                              className="p-1.5 text-[#8F1D21] hover:bg-[#FAF7F0] rounded-l disabled:opacity-30 cursor-pointer"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-8 text-center text-xs font-bold">{selected.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateFlowerQty(fl.flowerId, 1)}
                              disabled={selected.qty >= maxStock}
                              className="p-1.5 text-[#8F1D21] hover:bg-[#FAF7F0] rounded-r disabled:opacity-30 cursor-pointer"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          {!selected.isMandatory ? (
                            <button
                              type="button"
                              onClick={() => removeFlower(fl.flowerId)}
                              className="text-[11px] font-bold text-rose-600 hover:underline flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 size={12} /> Remove
                            </button>
                          ) : (
                            <span className="text-[10px] font-bold text-emerald-700">Mandatory</span>
                          )}
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={isOutOfStock}
                          onClick={() => handleAddFlower(fl)}
                          className="w-full py-2 rounded-xl border border-[#8F1D21] text-[#8F1D21] hover:bg-[#8F1D21] hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <Plus size={13} />
                          <span>{isOutOfStock ? 'Unavailable' : 'Add'}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[#FAF7F0] border border-[#E8DFD2] text-xs text-stone-600">
                No flower recommendations are enabled for this Pooja Kit. You can still browse all blooms in the{' '}
                <Link href="/flowers" className="text-[#8F1D21] font-bold underline">
                  Fresh Flowers
                </Link>{' '}
                section.
              </div>
            )}
          </div>

          {/* Subsection 4.2: Preferred Pandit Language */}
          <div className="space-y-3 pt-4 border-t border-[#E8DFD2]">
            <div>
              <h2 className="font-serif font-bold text-lg text-[#8F1D21] flex items-center gap-2">
                <Languages size={18} />
                <span>Preferred Pandit Language</span>
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Select your preferred ritual & chanting language from our verified Acharya roster.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setPreferredLanguage('No Preference')}
                className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                  preferredLanguage === 'No Preference'
                    ? 'bg-[#8F1D21] text-white border-[#8F1D21] shadow-xs'
                    : 'bg-[#FAF7F0] text-[#201B19] border-[#E8DFD2] hover:border-[#8F1D21]'
                }`}
              >
                No Preference
              </button>
              {availableLanguages.map((l) => (
                <button
                  key={l.name}
                  type="button"
                  onClick={() => setPreferredLanguage(l.name)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    preferredLanguage === l.name
                      ? 'bg-[#8F1D21] text-white border-[#8F1D21] shadow-xs'
                      : 'bg-[#FAF7F0] text-[#201B19] border-[#E8DFD2] hover:border-[#8F1D21]'
                  }`}
                >
                  {l.name} ({l.count})
                </button>
              ))}
            </div>
          </div>

          {/* Subsection 4.3: Pandit Preference */}
          <div className="space-y-4 pt-4 border-t border-[#E8DFD2]">
            <div>
              <h2 className="font-serif font-bold text-lg text-[#8F1D21] flex items-center gap-2">
                <UserCheck size={18} />
                <span>Pandit Preference</span>
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Purchase the Pooja Kit alone or include an authentic Gurukul-trained Vedic Acharya.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <button
                type="button"
                onClick={() => {
                  setPanditPreference('none');
                  setSelectedPandit(null);
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  panditPreference === 'none'
                    ? 'border-[#8F1D21] bg-[#FCECE8]/60 ring-1 ring-[#8F1D21]'
                    : 'border-[#E8DFD2] bg-[#FAF7F0] hover:border-[#8F1D21]/50'
                }`}
              >
                <span className="font-serif font-bold text-sm text-[#201B19] block">
                  No Pandit Required
                </span>
                <span className="text-[11px] text-stone-600 block mt-0.5">
                  Pooja Kit & flowers delivery only (₹0)
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPanditPreference('assign');
                  setSelectedPandit(null);
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  panditPreference === 'assign'
                    ? 'border-[#8F1D21] bg-[#FCECE8]/60 ring-1 ring-[#8F1D21]'
                    : 'border-[#E8DFD2] bg-[#FAF7F0] hover:border-[#8F1D21]/50'
                }`}
              >
                <span className="font-serif font-bold text-sm text-[#201B19] block">
                  Assign an Available Pandit
                </span>
                <span className="text-[11px] text-stone-600 block mt-0.5">
                  Auto-assign verified Acharya (+{formatPrice(ASSIGNED_PANDIT_PRICE)})
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPanditPreference('preferred')}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  panditPreference === 'preferred'
                    ? 'border-[#8F1D21] bg-[#FCECE8]/60 ring-1 ring-[#8F1D21]'
                    : 'border-[#E8DFD2] bg-[#FAF7F0] hover:border-[#8F1D21]/50'
                }`}
              >
                <span className="font-serif font-bold text-sm text-[#201B19] block">
                  Choose a Preferred Pandit
                </span>
                <span className="text-[11px] text-stone-600 block mt-0.5">
                  Browse & select from available Acharyas
                </span>
              </button>
            </div>

            {panditPreference === 'preferred' && (
              <div className="space-y-3 pt-2">
                {loadingPandits ? (
                  <div className="p-6 text-center text-xs text-stone-500">
                    Checking Acharya availability for {poojaDate} ({formatTimeAmPm(poojaTime)})...
                  </div>
                ) : eligiblePandits.filter((p) => p.isAvailableForSlot).length === 0 ? (
                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">No matching Pandit is available for this selection.</p>
                      <p className="mt-0.5">
                        Try selecting &quot;No Preference&quot; for language, choosing another date/time, or selecting &quot;Assign an Available Pandit&quot;.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {eligiblePandits
                      .filter((p) => p.isAvailableForSlot)
                      .map((p) => {
                        const isPicked = selectedPandit?.id === p.id;
                        return (
                          <div
                            key={p.id}
                            className={`p-4 rounded-2xl border transition-all flex flex-col justify-between gap-3 ${
                              isPicked
                                ? 'border-[#8F1D21] bg-[#FCECE8]/40 ring-1 ring-[#8F1D21]'
                                : 'border-[#E8DFD2] bg-[#FAF7F0]/50'
                            }`}
                          >
                            <div className="flex gap-3 items-start">
                              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#E8DFD2] shrink-0">
                                <Image
                                  src={p.photo}
                                  alt={p.name}
                                  fill
                                  sizes="64px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0 flex-1 space-y-1 text-xs">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <h4 className="font-serif font-bold text-sm text-[#201B19]">
                                    {p.name}
                                  </h4>
                                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                                    <ShieldCheck size={10} /> Verified
                                  </span>
                                </div>
                                <p className="text-[11px] text-stone-600">
                                  {p.experience}+ Years Experience ·{' '}
                                  <span className="inline-flex items-center gap-0.5">
                                    <MapPin size={10} /> {p.location}
                                  </span>
                                </p>
                                <p className="text-[11px] text-stone-600">
                                  <strong>Languages:</strong> {(p.languages || []).join(', ')}
                                </p>
                                <p className="text-[11px] text-stone-500 line-clamp-1">
                                  <strong>Specializations:</strong>{' '}
                                  {(p.specializations || []).join(', ')}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-[#E8DFD2]/70">
                              <div>
                                <span className="text-[10px] text-emerald-700 font-bold block">
                                  ● Available on {poojaDate}
                                </span>
                                <span className="font-bold text-sm text-[#8F1D21]">
                                  {formatPrice(p.pricePerPooja)}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setSelectedPandit(
                                    isPicked
                                      ? null
                                      : {
                                          id: p.id,
                                          name: p.name,
                                          photo: p.photo,
                                          experience: `${p.experience}+ Years`,
                                          languages: p.languages || [],
                                          specialties: p.specializations || [],
                                          verified: true,
                                          price: Number(p.pricePerPooja || 2100),
                                          location: p.location,
                                        }
                                  )
                                }
                                className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                                  isPicked
                                    ? 'bg-[#8F1D21] text-white'
                                    : 'bg-white border border-[#8F1D21] text-[#8F1D21] hover:bg-[#8F1D21] hover:text-white'
                                }`}
                              >
                                {isPicked ? '✓ Selected' : 'Select Pandit'}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 5. Live Booking Summary, Payment Option & Proceed */}
        <div className="bg-white rounded-2xl border border-[#E8DFD2] p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E8DFD2]">
            <h2 className="font-serif font-bold text-lg text-[#8F1D21] flex items-center gap-2">
              <CreditCard size={18} />
              <span>Booking Summary & Payment Option</span>
            </h2>
            <span className="text-lg font-extrabold text-[#8F1D21]">
              Total: {formatPrice(finalTotal)}
            </span>
          </div>

          <div className="bg-[#FAF7F0] rounded-2xl border border-[#E8DFD2] p-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-stone-600">Pooja Date & Time (IST)</span>
              <span className="font-bold text-[#201B19]">
                {poojaDate} · {formatTimeAmPm(poojaTime)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Kit Samagri ({Object.values(componentsState).filter((c) => c.enabled).length} items)</span>
              <span className="font-semibold">{formatPrice(kitItemsTotal)}</span>
            </div>
            {extraSamagriList.length > 0 && (
              <div className="flex justify-between">
                <span className="text-stone-600">Extra Samagri ({extraSamagriList.length} items)</span>
                <span className="font-semibold">{formatPrice(extraSamagriTotal)}</span>
              </div>
            )}
            {selectedFlowersList.length > 0 && (
              <div className="flex justify-between">
                <span className="text-stone-600">Selected Flowers ({selectedFlowersList.length} items)</span>
                <span className="font-semibold">{formatPrice(flowersTotal)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-stone-600">Preferred Pandit Language</span>
              <span className="font-semibold">{preferredLanguage}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Pandit Service</span>
              <span className="font-semibold">
                {panditPreference === 'none'
                  ? 'Not Required (₹0)'
                  : panditPreference === 'assign'
                  ? `Assign Available (${formatPrice(panditCharge)})`
                  : selectedPandit
                  ? `${selectedPandit.name} (${formatPrice(panditCharge)})`
                  : 'Select a Pandit above'}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#E8DFD2]">
              <span className="text-stone-600">Delivery</span>
              <span className="font-semibold text-emerald-700">
                {deliveryCharge === 0 ? 'FREE' : formatPrice(deliveryCharge)}
              </span>
            </div>
            <div className="flex justify-between font-bold text-sm text-[#8F1D21] pt-1">
              <span>Final Payable Amount</span>
              <span>{formatPrice(finalTotal)}</span>
            </div>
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
              disabled={panditPreference === 'preferred' && !selectedPandit}
              onClick={() => handleConfirm(true)}
              className="btn-primary w-full py-3.5 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>
                {panditPreference === 'preferred' && !selectedPandit
                  ? 'Select a Pandit Above to Continue'
                  : `Proceed to Booking Checkout • ${formatPrice(finalTotal)}`}
              </span>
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
