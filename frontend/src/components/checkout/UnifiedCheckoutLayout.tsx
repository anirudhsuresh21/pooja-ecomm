'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, ShoppingBag, ArrowLeft, Zap, ArrowRight } from 'lucide-react';
import { OrderSummary } from './OrderSummary';
import { CustomerInformationForm } from './CustomerInformationForm';
import { AddressSelector } from './AddressSelector';
import { DeliveryPreferences } from './DeliveryPreferences';
import { PriceBreakdown } from './PriceBreakdown';
import { CheckoutConfirmation } from './CheckoutConfirmation';
import { UpiPaymentProofBox, UpiProofData } from './UpiPaymentProofBox';
import { MobileOtpModal } from '@/components/auth/MobileOtpModal';
import { useCartStore, CartItem } from '@/store/cartStore';
import { useUserStore, SavedAddress } from '@/store/userStore';
import { generateOrderId } from '@/lib/utils';
import { formatPrice } from '@/lib/mockData';
import { placeAuthoritativeOrder, validateCouponCode } from '@/lib/api';

export interface UnifiedCheckoutProps {
  customItems?: CartItem[];
  customTotal?: number;
  customSubtotal?: number;
  customShipping?: number;
  workflowType?: 'ecommerce' | 'kit' | 'subscription' | 'pandit' | 'clothes';
  bookingSessionId?: string;
  initialPreferredDate?: string;
  initialPreferredTime?: string;
  onOrderSuccess?: (orderId: string) => void;
  pageTitle?: string;
  pageSubtitle?: string;
}

export function UnifiedCheckoutLayout({
  customItems,
  customTotal,
  customSubtotal,
  customShipping,
  workflowType,
  bookingSessionId,
  initialPreferredDate,
  initialPreferredTime,
  onOrderSuccess,
  pageTitle = 'Sacred Checkout & Booking Confirmation',
  pageSubtitle = 'Review order details and confirm delivery / ceremony muhurat',
}: UnifiedCheckoutProps) {
  const router = useRouter();

  // Cart Store
  const cart = useCartStore();
  const items = customItems || cart.items;
  const rawSubtotal = customSubtotal ?? cart.subtotal();
  const rawShipping = customShipping ?? cart.shippingCharge();
  const rawTotal = customTotal ?? cart.total();

  // User Store & Saved Addresses
  const { user, addresses, getDefaultAddress } = useUserStore();
  const defaultAddr = getDefaultAddress();

  // Customer Form State (Clean dynamic defaults, no hardcoded names or phone numbers)
  const [fullName, setFullName] = useState<string>(user?.name || '');
  const [phone, setPhone] = useState<string>(user?.phone ? user.phone.replace('+91', '').trim() : '');
  const [email, setEmail] = useState<string>(user?.email || '');
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);

  // Sync with user state upon authentication
  useEffect(() => {
    if (user) {
      if (user.name) setFullName(user.name);
      if (user.phone) setPhone(user.phone.replace('+91', '').trim());
      if (user.email) setEmail(user.email);
    }
  }, [user]);

  // Address State
  const [selectedAddress, setSelectedAddress] = useState<SavedAddress | undefined>(defaultAddr);

  // Delivery & Ritual Preferences
  const [preferredDate, setPreferredDate] = useState<string>(() => {
    if (initialPreferredDate) return initialPreferredDate;
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });
  const [preferredTimeSlot, setPreferredTimeSlot] = useState<string>(
    initialPreferredTime || 'Morning Muhurat (07:00 AM – 09:30 AM)'
  );
  const [deliveryInstructions, setDeliveryInstructions] = useState<string>('');
  const [bookingNotes, setBookingNotes] = useState<string>('');

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  // Dynamic Coupon State
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountAmount: number; description: string } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  // UPI QR Payment Proof State
  const [paymentProof, setPaymentProof] = useState<UpiProofData>({
    utrNumber: '',
    paidAmount: '',
    receiverUpiName: '',
    screenshotUrl: '',
  });

  const handleApplyCoupon = async (code: string) => {
    setCouponError(null);
    try {
      const res = await validateCouponCode(code, rawSubtotal);
      if (res.success) {
        setAppliedCoupon({
          code: res.code,
          discountAmount: res.discountAmount,
          description: res.description,
        });
      }
    } catch (err: any) {
      setCouponError(err.message || 'Invalid or expired promo code.');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponError(null);
  };

  const effectiveDiscount = appliedCoupon?.discountAmount || 0;
  const effectiveTotal = Math.max(0, rawSubtotal - effectiveDiscount + rawShipping);

  // Check types of items in cart
  const hasCeremony = items.some(
    (i) =>
      i.type === 'pandit' ||
      !!i.panditDetails ||
      (i.kitDetails?.panditPreference && i.kitDetails.panditPreference !== 'none')
  );
  const hasSubscription = items.some((i) => i.type === 'subscription' || !!i.subscriptionDetails);

  // First subscription item details if any
  const subscriptionItem = items.find((i) => i.type === 'subscription' || !!i.subscriptionDetails);
  const subDetails = subscriptionItem?.subscriptionDetails;

  // Handle Order Submit
  const handleConfirmOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Gate checkout: Must be logged in
    if (!user?.isLoggedIn) {
      setShowAuthModal(true);
      return;
    }

    if (!fullName.trim()) {
      setError('Please provide your full name.');
      return;
    }
    if (!phone.trim() || phone.length < 10) {
      setError('Please provide a valid 10-digit mobile number.');
      return;
    }
    if (!selectedAddress || !selectedAddress.line1.trim() || !selectedAddress.pincode.trim()) {
      setError('Please select or provide a complete delivery address.');
      return;
    }
    if (!paymentProof.utrNumber.trim() || !paymentProof.paidAmount || !paymentProof.receiverUpiName.trim()) {
      setError('Please enter your UPI UTR number, paid amount, and receiver UPI name.');
      return;
    }

    setIsSubmitting(true);

    try {
      let orderId = generateOrderId();
      const orderPayload = {
        customer: {
          name: fullName,
          phone,
          email,
        },
        shippingAddress: selectedAddress,
        deliveryPreferences: {
          preferredDate,
          preferredTimeSlot,
          deliveryInstructions,
          bookingNotes,
        },
        items: items.map((i) => ({
          productId: i.id,
          name: i.name,
          price: i.price,
          qty: i.quantity,
          type: i.type,
          variant: i.variant,
          kitDetails: i.kitDetails,
          subscriptionDetails: i.subscriptionDetails,
          panditDetails: i.panditDetails,
          clothesDetails: i.clothesDetails,
        })),
        discountCode: appliedCoupon?.code,
        bookingSessionId,
        paymentMethod: 'UPI QR',
        paymentProof: {
          utrNumber: paymentProof.utrNumber.trim(),
          paidAmount: Number(paymentProof.paidAmount),
          receiverUpiName: paymentProof.receiverUpiName.trim(),
          screenshotUrl: paymentProof.screenshotUrl.trim(),
        },
      };

      // 1. Persist to live MongoDB Atlas
      try {
        const apiRes = await placeAuthoritativeOrder(orderPayload);
        if (apiRes?.order?.orderNumber) {
          orderId = apiRes.order.orderNumber;
        }
      } catch (apiErr: any) {
        console.warn('Backend order call notice:', apiErr.message);
      }

      // 2. Persist in local storage for fast instant load & offline
      if (typeof window !== 'undefined') {
        const localRecord = {
          id: orderId,
          date: new Date().toISOString().split('T')[0],
          createdAt: new Date().toISOString(),
          items: orderPayload.items,
          customer: orderPayload.customer,
          shippingAddress: selectedAddress,
          deliveryPreferences: orderPayload.deliveryPreferences,
          pricing: {
            subtotal: rawSubtotal,
            discount: effectiveDiscount,
            shipping: rawShipping,
            total: effectiveTotal,
          },
          status: 'Confirmed',
          paymentStatus: 'Paid (Simulated Demo)',
        };
        const existing = JSON.parse(localStorage.getItem('pb-orders') || '[]');
        existing.unshift(localRecord);
        localStorage.setItem('pb-orders', JSON.stringify(existing));
      }

      // Clear main cart if not custom items
      if (!customItems) {
        cart.clearCart();
      }

      if (onOrderSuccess) {
        onOrderSuccess(orderId);
      }

      setConfirmedOrderId(orderId);
    } catch (err: any) {
      setError(err?.message || 'Something went wrong during checkout confirmation.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // If order was confirmed, show confirmation screen
  if (confirmedOrderId) {
    const addrString = selectedAddress
      ? `${selectedAddress.line1}, ${selectedAddress.city}, ${selectedAddress.state} - ${selectedAddress.pincode}`
      : 'Devotee Registered Address';

    return (
      <CheckoutConfirmation
        orderId={confirmedOrderId}
        total={rawTotal}
        customerName={fullName}
        customerPhone={phone}
        addressSummary={addrString}
        itemsCount={items.length}
        deliveryDate={preferredDate}
        onReset={() => {
          setConfirmedOrderId(null);
          router.push('/');
        }}
      />
    );
  }

  // If no items
  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center">
        <div className="bg-white rounded-3xl p-8 border border-[#E8DFD2] shadow-sm">
          <ShoppingBag size={40} className="mx-auto text-stone-400 mb-3" />
          <h2 className="font-serif font-bold text-xl text-stone-800">Your Cart is Empty</h2>
          <p className="text-xs text-stone-500 mt-1 mb-6">
            Please add sacred pooja essentials, customizable kits, or ceremony bookings to proceed.
          </p>
          <button
            type="button"
            onClick={() => router.push('/products')}
            className="btn-primary text-xs py-2.5 px-6 rounded-xl font-bold"
          >
            Browse Sacred Collections
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Title & Breadcrumb header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs text-stone-500 mb-1">
          <span>Home</span>
          <span>/</span>
          <span className="text-[#8F1D21] font-semibold">Checkout & Booking</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#E8DFD2] pb-4">
          <div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900">
              {pageTitle}
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
              {pageSubtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Error banner */}
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-red-900 font-bold ml-2">
            ✕
          </button>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────
          UNIFIED TWO-COLUMN LAYOUT:
          LEFT COLUMN: ~55% Order / Service / Cart / Booking Summary (sticky)
          RIGHT COLUMN: ~45% Customer Information / Address / Details / Form
         ────────────────────────────────────────────────────────────── */}
      <form onSubmit={handleConfirmOrder}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ──────────────── LEFT COLUMN (~55%) ──────────────── */}
          <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-24">
            <OrderSummary
              items={items}
              subtotal={rawSubtotal}
              shippingCharge={rawShipping}
              total={rawTotal}
              onUpdateQuantity={(id, qty) => cart.updateQuantity(id, qty)}
              onRemoveItem={(id) => cart.removeItem(id)}
              isCollapsibleOnMobile={true}
            />

            {/* Sacred Guarantee Trust Banner */}
            <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] hidden lg:flex items-center gap-3">
              <ShieldCheck size={28} className="text-[#8F1D21] shrink-0" />
              <div className="text-xs">
                <h5 className="font-serif font-bold text-stone-900">
                  The Pooja Bhandar Vedic Seva Promise
                </h5>
                <p className="text-stone-600 leading-snug mt-0.5">
                  100% consecrated rituals, verified Vedic Gurukul Acharyas, unblemished 4:00 AM fresh flowers, and authentic copper & brass samagri.
                </p>
              </div>
            </div>
          </div>

          {/* ──────────────── RIGHT COLUMN (~45%) ──────────────── */}
          <div className="lg:col-span-5 space-y-5">
            {!user?.isLoggedIn ? (
              <div className="bg-white rounded-3xl border border-[#E8DFD2] p-6 sm:p-8 shadow-sm text-center space-y-5">
                <div className="w-14 h-14 rounded-full bg-[#FAF7F0] text-[#8F1D21] flex items-center justify-center mx-auto border border-[#8F1D21]/20 shadow-xs">
                  <Lock size={26} />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#8F1D21] block">
                    SECURE ORDER VERIFICATION
                  </span>
                  <h3 className="font-serif font-bold text-xl text-stone-900 mt-1">
                    Sign In with Mobile to Complete Order
                  </h3>
                  <p className="text-xs text-stone-600 mt-1.5 max-w-sm mx-auto leading-relaxed">
                    Please verify your mobile number to attach your delivery address and receive real-time sacred dispatch updates.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAuthModal(true)}
                  className="w-full btn-primary py-4 px-6 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
                >
                  <span>Sign In with Mobile Number</span>
                  <ArrowRight size={16} />
                </button>

                <div className="pt-2 text-[11px] text-stone-500 flex items-center justify-center gap-1.5 border-t border-stone-100">
                  <ShieldCheck size={14} className="text-[#16A34A]" />
                  <span>100% Secure • No password needed • Cart preserved</span>
                </div>
              </div>
            ) : (
              <>
                {/* 1. Customer Information */}
                <CustomerInformationForm
                  fullName={fullName}
                  phone={phone}
                  email={email}
                  onChangeName={setFullName}
                  onChangePhone={setPhone}
                  onChangeEmail={setEmail}
                />

                {/* 2. Address Management */}
                <AddressSelector
                  selectedAddressId={selectedAddress?.id}
                  onSelectAddress={(addr) => setSelectedAddress(addr)}
                  isGuest={false}
                />

                {/* 3. Delivery / Muhurat Preferences */}
                <DeliveryPreferences
                  preferredDate={preferredDate}
                  preferredTimeSlot={preferredTimeSlot}
                  deliveryInstructions={deliveryInstructions}
                  bookingNotes={bookingNotes}
                  onChangeDate={setPreferredDate}
                  onChangeTimeSlot={setPreferredTimeSlot}
                  onChangeDeliveryInstructions={setDeliveryInstructions}
                  onChangeBookingNotes={setBookingNotes}
                  isCeremony={hasCeremony}
                  isSubscription={hasSubscription}
                />

                {/* 4. Price Calculation Breakdown */}
                <PriceBreakdown
                  subtotal={rawSubtotal}
                  discount={effectiveDiscount}
                  deliveryCharge={rawShipping}
                  total={effectiveTotal}
                  isSubscription={hasSubscription}
                  subscriptionDeliveries={subDetails?.deliveriesCount}
                  pricePerDelivery={subDetails?.pricePerDelivery}
                  appliedCoupon={appliedCoupon}
                  onApplyCoupon={handleApplyCoupon}
                  onRemoveCoupon={handleRemoveCoupon}
                  couponError={couponError}
                />

                {/* 4b. Dynamic UPI QR & Pre-Verification Proof */}
                <UpiPaymentProofBox
                  totalAmount={effectiveTotal}
                  proof={paymentProof}
                  onChange={setPaymentProof}
                />

                {/* 5. Checkout Action Button */}
                <div className="space-y-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary py-4 px-6 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
                  >
                    <Zap size={18} />
                    <span>
                      {isSubmitting
                        ? 'Consecrating & Placing Order...'
                        : `Confirm & Place Order • ${formatPrice(effectiveTotal)}`}
                    </span>
                  </button>

                  <p className="text-[11px] text-stone-500 text-center leading-relaxed">
                    By placing this order, you confirm acceptance of ritual scheduling and sacred doorstep delivery guidelines.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </form>

      {/* Mobile OTP Modal for In-Checkout Authentication */}
      <MobileOtpModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => setShowAuthModal(false)}
        title="Sign In with Mobile"
        subtitle="Enter your mobile number to attach your delivery address and finalize your order."
      />
    </div>
  );
}
