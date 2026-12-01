'use client';

import React, { useState, useId } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  X,
  Sparkles,
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Truck,
  HeartHandshake,
} from 'lucide-react';
import {
  FlowerProduct,
  subscriptionDurations,
  deliverySchedules,
  calculateSubscriptionPrice,
} from '@/lib/flowersData';
import { useSubscriptionStore } from '@/store/subscriptionStore';
import { useUserStore } from '@/store/userStore';

interface FlowerSubscriptionModalProps {
  product: FlowerProduct;
  isOpen: boolean;
  onClose: () => void;
  initialQuantity?: number;
}

export function FlowerSubscriptionModal({
  product,
  isOpen,
  onClose,
  initialQuantity,
}: FlowerSubscriptionModalProps) {
  const formId = useId();
  const addSubscription = useSubscriptionStore((s) => s.addSubscription);

  // Form State
  const [durationDays, setDurationDays] = useState<number>(30); // Default 1 Month
  const [quantity, setQuantity] = useState<number>(
    initialQuantity || product.defaultQuantity || 50
  );
  const [frequency, setFrequency] = useState<'daily' | 'weekdays' | 'custom'>('daily');
  const [timeSlot, setTimeSlot] = useState<string>('Morning (6:00 AM – 7:30 AM)');
  const [startDate, setStartDate] = useState<string>(() => {
    const tmrw = new Date();
    tmrw.setDate(tmrw.getDate() + 1);
    return tmrw.toISOString().split('T')[0];
  });

  // Connect to userStore
  const { user, addresses } = useUserStore();
  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  // Delivery Address State (Clean dynamic defaults)
  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [addressLine, setAddressLine] = useState(defaultAddr?.line1 || '');
  const [city, setCity] = useState(defaultAddr?.city || '');
  const [state, setState] = useState(defaultAddr?.state || 'Delhi');
  const [pincode, setPincode] = useState(defaultAddr?.pincode || '');
  const [pincodeValid, setPincodeValid] = useState(true);

  // Sync when user changes
  React.useEffect(() => {
    if (user) {
      if (user.name) setFullName(user.name);
      if (user.phone) setPhone(user.phone);
    }
    if (defaultAddr) {
      if (defaultAddr.line1) setAddressLine(defaultAddr.line1);
      if (defaultAddr.city) setCity(defaultAddr.city);
      if (defaultAddr.state) setState(defaultAddr.state);
      if (defaultAddr.pincode) setPincode(defaultAddr.pincode);
    }
  }, [user, defaultAddr]);

  // Step state: 'configure' | 'success'
  const [isSuccess, setIsSuccess] = useState(false);
  const [createdSubscriptionId, setCreatedSubscriptionId] = useState<string>('');

  if (!isOpen) return null;

  // Real-time calculation
  const pricing = calculateSubscriptionPrice({
    product,
    quantity,
    durationDays,
    frequency,
  });

  const selectedDurationObj = subscriptionDurations.find((d) => d.days === durationDays);

  const handlePincodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 6);
    setPincode(val);
    setPincodeValid(val.length === 6);
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincodeValid || pincode.length !== 6) return;

    const newSub = addSubscription({
      productId: product.id,
      productName: product.name,
      productImage: product.images[0]?.url || '/assets/fresh-flowers-market.jpg',
      quantity,
      quantityUnit: product.quantityUnit,
      durationDays,
      durationLabel: selectedDurationObj?.label || `${durationDays} Days`,
      frequency,
      timeSlot,
      startDate,
      deliveryAddress: {
        fullName,
        phone,
        addressLine,
        city,
        state,
        pincode,
      },
      pricing: {
        baseAmount: pricing.baseAmount,
        discountAmount: pricing.discountAmount,
        deliveryFee: pricing.deliveryFee,
        finalTotal: pricing.finalTotal,
      },
      status: 'active',
    });

    setCreatedSubscriptionId(newSub.id);
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div
        className="bg-[#FAF7F0] w-full max-w-2xl rounded-2xl sm:rounded-3xl shadow-2xl border border-[#E8DFD2] overflow-hidden relative my-6 text-[#201B19]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-stone-600 hover:text-black flex items-center justify-center shadow-sm border border-[#E8DFD2] transition-colors"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {isSuccess ? (
          /* Success Screen */
          <div className="p-6 sm:p-10 text-center space-y-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center mx-auto border-2 border-[#16A34A]/30">
              <CheckCircle2 size={40} />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#B78332] uppercase tracking-widest">
                DAWN HARVEST SUBSCRIPTION ACTIVATED
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#201B19] font-bold">
                Har Har Mahadev! Your Sacred Flower Plan is Active 🙏
              </h3>
              <p className="text-sm text-[#706862] max-w-md mx-auto">
                Subscription <strong>#{createdSubscriptionId}</strong> is confirmed. Fresh blooms will arrive at your home starting{' '}
                <strong>{startDate}</strong> between {timeSlot.split(' ')[1] || '6:00 AM – 7:30 AM'}.
              </p>
            </div>

            {/* Quick Summary Card */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E8DFD2] text-left text-xs sm:text-sm space-y-2 shadow-sm max-w-md mx-auto">
              <div className="flex justify-between pb-2 border-b border-stone-100">
                <span className="text-stone-500">Flower Item:</span>
                <span className="font-semibold">{product.name}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-stone-100">
                <span className="text-stone-500">Daily Quantity:</span>
                <span className="font-semibold">
                  {quantity} {product.quantityUnit}
                </span>
              </div>
              <div className="flex justify-between pb-2 border-b border-stone-100">
                <span className="text-stone-500">Duration:</span>
                <span className="font-semibold">{selectedDurationObj?.label}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-stone-100">
                <span className="text-stone-500">Delivery Slot:</span>
                <span className="font-semibold">{timeSlot}</span>
              </div>
              <div className="flex justify-between pt-1 text-sm font-bold text-[#8F1D21]">
                <span>Total Amount:</span>
                <span>₹{pricing.finalTotal}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/account"
                onClick={onClose}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#8F1D21] hover:bg-[#721619] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full shadow-md transition-all"
              >
                <span>Manage in My Subscriptions</span>
                <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-stone-600 hover:text-black border border-stone-300 hover:bg-stone-100 transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        ) : (
          /* Subscription Configuration Form */
          <div>
            {/* Modal Header */}
            <div className="bg-[#8F1D21] text-white p-5 sm:p-6 relative">
              <div className="flex items-center gap-2 text-xs text-[#E5B56A] font-semibold tracking-wider uppercase mb-1">
                <Sparkles size={14} />
                <span>DAWN HARVEST SUBSCRIPTION PLAN</span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold pr-8">
                Subscribe to Daily Fresh Flowers
              </h2>
              <p className="text-xs text-stone-200 mt-1">
                Hand-picked at 4:00 AM, delivered pure & unblemished to your doorstep for daily pooja.
              </p>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleConfirm} className="p-5 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              {/* Product Brief Banner */}
              <div className="flex items-center gap-3.5 bg-white p-3.5 rounded-xl border border-[#E8DFD2] shadow-sm">
                <div className="w-14 h-14 rounded-lg overflow-hidden relative shrink-0 border border-stone-200 bg-[#FAF7F0]">
                  <Image
                    src={product.images[0]?.url || '/assets/fresh-flowers-market.jpg'}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-[#8F1D21] uppercase tracking-wide">
                    {product.categoryName}
                  </span>
                  <h4 className="font-serif text-sm font-bold text-[#201B19] truncate">
                    {product.name}
                  </h4>
                  <p className="text-[11px] text-[#706862] truncate">
                    Base: ₹{product.discountedPrice} / {product.defaultQuantity} {product.quantityUnit}
                  </p>
                </div>
              </div>

              {/* Step 1: Select Duration */}
              <div>
                <label className="block text-xs font-bold text-[#201B19] uppercase tracking-wider mb-2">
                  1. Choose Duration & Savings
                </label>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {subscriptionDurations.map((duration) => {
                    const isSelected = durationDays === duration.days;
                    return (
                      <button
                        key={duration.id}
                        type="button"
                        onClick={() => setDurationDays(duration.days)}
                        className={`relative p-3 rounded-xl border text-center transition-all ${
                          isSelected
                            ? 'bg-[#FCECE8] border-[#8F1D21] ring-2 ring-[#8F1D21]/20 shadow-sm'
                            : 'bg-white border-[#E8DFD2] hover:border-stone-400'
                        }`}
                      >
                        {duration.badge && (
                          <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#B78332] text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm whitespace-nowrap">
                            {duration.badge}
                          </span>
                        )}
                        <span className="block text-xs sm:text-sm font-serif font-bold text-[#201B19] mt-0.5">
                          {duration.days} Days
                        </span>
                        <span className="block text-[11px] font-semibold text-[#16A34A] mt-0.5">
                          Save {duration.discountPercent}%
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Daily Quantity */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-[#201B19] uppercase tracking-wider">
                    2. Daily Quantity ({product.quantityUnit})
                  </label>
                  <span className="text-xs text-[#706862]">
                    Selected: <strong>{quantity} {product.quantityUnit}/day</strong>
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {product.availableQuantities.map((qty) => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setQuantity(qty)}
                      className={`py-2 px-3 rounded-lg border text-xs font-bold transition-all ${
                        quantity === qty
                          ? 'bg-[#8F1D21] text-white border-[#8F1D21]'
                          : 'bg-white text-stone-700 border-[#E8DFD2] hover:bg-stone-50'
                      }`}
                    >
                      {qty} {product.quantityUnit}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Delivery Frequency & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Frequency */}
                <div>
                  <label className="block text-xs font-bold text-[#201B19] uppercase tracking-wider mb-2">
                    3. Delivery Schedule
                  </label>
                  <div className="space-y-1.5">
                    {deliverySchedules.map((sched) => (
                      <label
                        key={sched.id}
                        className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs cursor-pointer transition-all ${
                          frequency === sched.type
                            ? 'bg-[#FCECE8] border-[#8F1D21] font-semibold text-[#8F1D21]'
                            : 'bg-white border-[#E8DFD2] text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="frequency"
                          value={sched.type}
                          checked={frequency === sched.type}
                          onChange={() => setFrequency(sched.type as any)}
                          className="accent-[#8F1D21]"
                        />
                        <span>{sched.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Time Slot */}
                <div>
                  <label className="block text-xs font-bold text-[#201B19] uppercase tracking-wider mb-2">
                    4. Morning Delivery Slot
                  </label>
                  <div className="space-y-1.5">
                    {[
                      { slot: 'Morning (6:00 AM – 7:30 AM)', label: 'Dawn Aarti Slot (6:00 AM – 7:30 AM)' },
                      { slot: 'Mid-Morning (8:00 AM – 9:30 AM)', label: 'Regular Morning (8:00 AM – 9:30 AM)' },
                      { slot: 'Evening (5:00 PM – 6:30 PM)', label: 'Evening Sandhya Aarti (5:00 PM – 6:30 PM)' },
                    ].map((item) => (
                      <label
                        key={item.slot}
                        className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs cursor-pointer transition-all ${
                          timeSlot === item.slot
                            ? 'bg-[#FCECE8] border-[#8F1D21] font-semibold text-[#8F1D21]'
                            : 'bg-white border-[#E8DFD2] text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="timeSlot"
                          value={item.slot}
                          checked={timeSlot === item.slot}
                          onChange={() => setTimeSlot(item.slot)}
                          className="accent-[#8F1D21]"
                        />
                        <span className="truncate">{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 4: Start Date & Pincode Checker */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-3.5 rounded-xl border border-[#E8DFD2]">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    First Delivery Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full text-xs p-2 rounded-lg border border-stone-300 bg-stone-50 focus:outline-[#8F1D21]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Delivery Pincode Check
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={pincode}
                      onChange={handlePincodeChange}
                      placeholder="e.g. 110001"
                      className={`w-full text-xs p-2 rounded-lg border bg-stone-50 focus:outline-[#8F1D21] ${
                        pincodeValid ? 'border-stone-300' : 'border-red-400'
                      }`}
                    />
                    {pincodeValid && pincode.length === 6 && (
                      <span className="absolute right-2 top-2 text-[10px] text-[#16A34A] font-bold flex items-center gap-0.5">
                        <CheckCircle2 size={12} /> Available
                      </span>
                    )}
                  </div>
                  {pincode.length < 6 && (
                    <span className="text-[10px] text-stone-400 mt-0.5 block">
                      Enter 6-digit PIN code for instant delivery check
                    </span>
                  )}
                </div>
              </div>

              {/* Delivery Address Summary */}
              <div className="bg-white p-3.5 rounded-xl border border-[#E8DFD2] space-y-2 text-xs">
                <span className="font-bold text-stone-700 flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#8F1D21]" />
                  Deliver To (Pooja Mandir / Home)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    className="p-1.5 rounded border border-stone-300 bg-stone-50 text-xs"
                    required
                  />
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone"
                    className="p-1.5 rounded border border-stone-300 bg-stone-50 text-xs"
                    required
                  />
                </div>
                <input
                  type="text"
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="Address Line, Society, Flat Number"
                  className="w-full p-1.5 rounded border border-stone-300 bg-stone-50 text-xs"
                  required
                />
              </div>

              {/* Live Price Breakdown Box */}
              <div className="bg-[#FAF0E0]/60 p-4 rounded-xl border border-[#E5B56A]/50 space-y-1.5 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>
                    Subtotal ({pricing.activeDeliveryDays} deliveries × ₹{pricing.costPerDelivery}):
                  </span>
                  <span>₹{pricing.baseAmount}</span>
                </div>
                {pricing.discountAmount > 0 && (
                  <div className="flex justify-between text-[#16A34A] font-medium">
                    <span>Plan Duration Discount ({pricing.discountPercent}% off):</span>
                    <span>-₹{pricing.discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-600">
                  <span>Dawn Express Delivery:</span>
                  <span>{pricing.deliveryFee === 0 ? <strong className="text-[#16A34A]">FREE</strong> : `₹${pricing.deliveryFee}`}</span>
                </div>
                <div className="pt-2 border-t border-[#E5B56A]/40 flex justify-between items-center text-sm font-bold text-[#8F1D21]">
                  <span>Total Subscription Cost:</span>
                  <div className="text-right">
                    <span className="text-lg">₹{pricing.finalTotal}</span>
                    <span className="block text-[10px] text-[#16A34A] font-normal">
                      You save ₹{pricing.savingsTotal} overall
                    </span>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={!pincodeValid || pincode.length !== 6}
                  className="w-full bg-[#8F1D21] hover:bg-[#721619] disabled:bg-stone-300 disabled:cursor-not-allowed text-white font-semibold py-3.5 px-6 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <ShieldCheck size={18} />
                  <span>Confirm & Start Sacred Subscription (₹{pricing.finalTotal})</span>
                </button>
                <p className="text-[11px] text-center text-stone-400 mt-2">
                  🔒 No lock-in. Pause, change quantity or cancel anytime from your account.
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
