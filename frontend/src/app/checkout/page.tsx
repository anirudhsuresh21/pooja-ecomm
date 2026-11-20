'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldAlert, CheckCircle2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/mockData';
import { generateOrderId } from '@/lib/utils';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';
import { PageHeader } from '@/components/common/PageHeader';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

export default function CheckoutPage() {
  const router = useRouter();
  const { lang } = useLangStore();
  const { items, subtotal, shippingCharge, total, clearCart } = useCartStore();

  const [formData, setFormData] = useState({
    name: 'Anirudh Sharma',
    phone: '9876543210',
    email: 'anirudh.demo@example.com',
    line1: 'B-42, Devotee Enclave, Near Shiv Temple',
    line2: 'Sector 15',
    city: 'Noida',
    state: 'Uttar Pradesh',
    pincode: '201301',
    paymentMethod: 'demo_simulated',
  });

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const rawSubtotal = subtotal();
  const shipping = shippingCharge();
  const finalTotal = total();

  if (items.length === 0) {
    return (
      <div className="pb-container py-16 text-center">
        <h1 className="font-heading font-bold text-2xl mb-2" style={{ color: 'var(--maroon)' }}>
          Your Cart is Empty
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mb-6">
          Please add items to your cart before proceeding to checkout.
        </p>
        <Link href="/products" className="btn-primary text-xs py-2 px-5">
          Browse Products
        </Link>
      </div>
    );
  }

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Basic validation
    if (!formData.name.trim()) {
      setError('Please provide your full name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setError('Please provide a valid 10-digit mobile number.');
      return;
    }
    if (!formData.line1.trim() || !formData.city.trim() || !formData.pincode.trim()) {
      setError('Please fill in complete delivery address details.');
      return;
    }

    setSubmitting(true);

    const orderId = generateOrderId();
    const orderData = {
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      items: items.map((i) => ({
        productId: i.id,
        name: i.name,
        price: i.price,
        qty: i.quantity,
        type: i.type,
      })),
      customer: {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
      },
      shippingAddress: {
        line1: formData.line1,
        line2: formData.line2,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      },
      subtotal: rawSubtotal,
      shipping,
      total: finalTotal,
      status: 'confirmed',
      paymentMethod: 'Demo Payment (Simulated)',
    };

    // Save to LocalStorage 'pb-orders'
    const existingOrders = JSON.parse(localStorage.getItem('pb-orders') || '[]');
    localStorage.setItem('pb-orders', JSON.stringify([orderData, ...existingOrders]));

    // Clear cart and navigate
    clearCart();
    setTimeout(() => {
      router.push(`/order-confirmation?id=${orderId}`);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0]">
      <PageHeader
        breadcrumbs={[
          { label: 'Cart', href: '/cart' },
          { label: 'Checkout', href: '/checkout' },
        ]}
        badge="SECURE CHECKOUT"
        title="Place Your Sacred Order"
        subtitle="Complete your shipping address and confirm your devotional order."
      />

      <div className="pb-container py-8 sm:py-10">

      {/* Prominent Demo Mode Disclaimer Banner */}
      <div className="mb-8 p-4 rounded-xl bg-amber-50 border border-amber-300 flex items-start gap-3 text-amber-900 text-xs sm:text-sm">
        <ShieldAlert size={20} className="text-amber-700 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block mb-0.5">Phase 0 Demonstration Mode:</span>
          {t('checkout.demoNote', lang)} Real order fulfillment and payment gateway (UPI / Cards / NetBanking) will be integrated in Phase 1.
        </div>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): Customer & Address Forms */}
        <div className="lg:col-span-8 space-y-6">
          {/* Section 1: Customer Details */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border shadow-sm" style={{ borderColor: 'var(--border)' }}>
            <h2 className="font-heading font-bold text-base sm:text-lg mb-4" style={{ color: 'var(--maroon)' }}>
              1. {t('checkout.customerDetails', lang)}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold text-stone-700 block mb-1">
                  {t('checkout.name', lang)} *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-2.5 rounded-lg border bg-stone-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[var(--saffron)]"
                  style={{ borderColor: 'var(--border)' }}
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1">
                  {t('checkout.phone', lang)} *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="10-digit mobile"
                  className="w-full p-2.5 rounded-lg border bg-stone-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[var(--saffron)]"
                  style={{ borderColor: 'var(--border)' }}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold text-stone-700 block mb-1">
                  {t('checkout.email', lang)}
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="For order receipts"
                  className="w-full p-2.5 rounded-lg border bg-stone-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[var(--saffron)]"
                  style={{ borderColor: 'var(--border)' }}
                />
              </div>
            </div>
          </div>

          {/* Section 2: Delivery Address */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border shadow-sm" style={{ borderColor: 'var(--border)' }}>
            <h2 className="font-heading font-bold text-base sm:text-lg mb-4" style={{ color: 'var(--maroon)' }}>
              2. {t('checkout.deliveryAddress', lang)}
            </h2>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-stone-700 block mb-1">
                  Flat, House No., Building, Street *
                </label>
                <input
                  type="text"
                  required
                  value={formData.line1}
                  onChange={(e) => setFormData({ ...formData, line1: e.target.value })}
                  placeholder="e.g. 104, Shanti Apartments"
                  className="w-full p-2.5 rounded-lg border bg-stone-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[var(--saffron)]"
                  style={{ borderColor: 'var(--border)' }}
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1">
                  Area, Colony, Landmark (Optional)
                </label>
                <input
                  type="text"
                  value={formData.line2}
                  onChange={(e) => setFormData({ ...formData, line2: e.target.value })}
                  placeholder="Near Hanuman Mandir"
                  className="w-full p-2.5 rounded-lg border bg-stone-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[var(--saffron)]"
                  style={{ borderColor: 'var(--border)' }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-stone-700 block mb-1">
                    {t('checkout.city', lang)} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full p-2.5 rounded-lg border bg-stone-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[var(--saffron)]"
                    style={{ borderColor: 'var(--border)' }}
                  />
                </div>

                <div>
                  <label className="font-semibold text-stone-700 block mb-1">
                    {t('checkout.state', lang)} *
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full p-2.5 rounded-lg border bg-stone-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[var(--saffron)] cursor-pointer"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-stone-700 block mb-1">
                    {t('checkout.pincode', lang)} *
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    placeholder="6 digits"
                    className="w-full p-2.5 rounded-lg border bg-stone-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[var(--saffron)]"
                    style={{ borderColor: 'var(--border)' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Payment Method Selection */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border shadow-sm" style={{ borderColor: 'var(--border)' }}>
            <h2 className="font-heading font-bold text-base sm:text-lg mb-3" style={{ color: 'var(--maroon)' }}>
              3. Payment Method (Demo)
            </h2>

            <div className="p-3.5 rounded-xl border border-emerald-300 bg-emerald-50/50 flex items-center justify-between text-xs">
              <label className="flex items-center gap-2.5 cursor-pointer font-semibold text-stone-800">
                <input
                  type="radio"
                  name="paymentOption"
                  checked={true}
                  readOnly
                  className="accent-emerald-600"
                />
                <span>Simulated Demo Instant Order (No Real Charge)</span>
              </label>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                Active for Phase 0
              </span>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Sticky Order Summary */}
        <div className="lg:col-span-4 sticky top-24 space-y-4">
          <div className="bg-white p-5 sm:p-6 rounded-2xl border shadow-md" style={{ borderColor: 'var(--border)' }}>
            <h3 className="font-heading font-bold text-lg mb-3" style={{ color: 'var(--maroon)' }}>
              {t('checkout.orderSummary', lang)}
            </h3>

            {/* Items Mini List */}
            <div className="space-y-2 max-h-52 overflow-y-auto pr-1 text-xs border-t border-b border-stone-100 py-3 mb-4">
              {items.map((i) => (
                <div key={i.id} className="flex justify-between items-center text-stone-700">
                  <span className="truncate max-w-[190px]">
                    {i.name} <span className="text-stone-400">×{i.quantity}</span>
                  </span>
                  <span className="font-semibold shrink-0">
                    {formatPrice(i.price * i.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="space-y-2 text-xs text-stone-600 mb-4">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold">{formatPrice(rawSubtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Charges</span>
                <span className={shipping === 0 ? 'text-emerald-700 font-bold' : 'font-semibold'}>
                  {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                </span>
              </div>
              <div className="pt-3 border-t border-stone-200 flex justify-between items-baseline">
                <span className="font-heading font-bold text-base text-stone-900">Total Payable:</span>
                <span className="text-2xl font-extrabold" style={{ color: 'var(--saffron)' }}>
                  {formatPrice(finalTotal)}
                </span>
              </div>
            </div>

            {error && (
              <p className="mb-3 text-xs text-red-600 bg-red-50 p-2 rounded border border-red-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
            >
              {submitting ? (
                <span>Generating Demo Order...</span>
              ) : (
                <>
                  <CheckCircle2 size={16} />
                  <span>{t('checkout.placeOrder', lang)}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
      </div>
    </div>
  );
}
