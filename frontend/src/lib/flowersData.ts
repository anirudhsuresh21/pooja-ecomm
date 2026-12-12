// TypeScript definitions & subscription calculation helpers only.
// All flower catalog data is fetched dynamically from the backend API.

export interface FlowerCategory {
  id: string;
  name: string;
  nameHi: string;
  slug: string;
  icon: string;
  image: string;
  description: string;
  descriptionHi: string;
  productCount: number;
}

export interface FlowerProduct {
  id: string;
  name: string;
  nameHi: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  price: number;
  discountedPrice: number;
  discountPercent: number;
  images: { url: string; alt: string; isPrimary: boolean }[];
  availableQuantities: number[];
  defaultQuantity: number;
  quantityUnit: string;
  isSubscriptionAvailable: boolean;
  freshnessGuarantee: string;
  rating: number;
  reviewCount: number;
  stock: number;
  availability: 'in_stock' | 'limited' | 'out_of_stock';
  tags: string[];
  deityOffering: string[];
  complementaryProductIds: string[];
}

export interface SubscriptionDurationOption {
  id: string;
  days: number;
  label: string;
  labelHi: string;
  discountPercent: number;
  badge?: string;
}

export interface DeliveryScheduleOption {
  id: string;
  type: 'daily' | 'weekdays' | 'custom';
  label: string;
  labelHi: string;
  description: string;
}

export interface FlowerSubscriptionRecord {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  quantityUnit: string;
  durationDays: number;
  durationLabel: string;
  frequency: 'daily' | 'weekdays' | 'custom';
  timeSlot: string;
  startDate: string;
  deliveryAddress: {
    fullName: string;
    phone: string;
    addressLine: string;
    city: string;
    state: string;
    pincode: string;
  };
  pricing: {
    baseAmount: number;
    discountAmount: number;
    deliveryFee: number;
    finalTotal: number;
  };
  status: 'active' | 'paused' | 'cancelled';
  createdAt: string;
  nextDeliveryDate: string;
  deliveriesCompleted: number;
  totalDeliveries: number;
}

export const subscriptionDurations: SubscriptionDurationOption[] = [
  {
    id: 'sub-7',
    days: 7,
    label: '7 Days',
    labelHi: '7 दिन',
    discountPercent: 5,
    badge: 'Popular for Vrat',
  },
  {
    id: 'sub-14',
    days: 14,
    label: '14 Days (Fortnight)',
    labelHi: '14 दिन (पाक्षिक)',
    discountPercent: 10,
    badge: 'Save 10%',
  },
  {
    id: 'sub-30',
    days: 30,
    label: '1 Month (30 Days)',
    labelHi: '1 महीना (30 दिन)',
    discountPercent: 20,
    badge: 'Best Value • Save 20%',
  },
];

export const deliverySchedules: DeliveryScheduleOption[] = [
  {
    id: 'daily',
    type: 'daily',
    label: 'Daily (All 7 Days)',
    labelHi: 'प्रतिदिन (सातों दिन)',
    description: 'Fresh flowers delivered every morning at dawn before 7:00 AM.',
  },
  {
    id: 'weekdays',
    type: 'weekdays',
    label: 'Weekdays Only (Mon – Fri)',
    labelHi: 'सोमवार से शुक्रवार',
    description: 'Ideal for office altars and weekday work routines.',
  },
  {
    id: 'custom',
    type: 'custom',
    label: 'Custom Occasion Days',
    labelHi: 'कस्टम चयनित दिन',
    description: 'Choose your specific pooja days (e.g. Tuesday, Friday, Sunday).',
  },
];

export function calculateSubscriptionPrice({
  product,
  quantity,
  durationDays,
  frequency = 'daily',
}: {
  product: FlowerProduct;
  quantity: number;
  durationDays: number;
  frequency?: 'daily' | 'weekdays' | 'custom';
}) {
  let activeDeliveryDays = durationDays;
  if (frequency === 'weekdays') {
    activeDeliveryDays = Math.round(durationDays * (5 / 7));
  } else if (frequency === 'custom') {
    activeDeliveryDays = Math.round(durationDays * (3 / 7));
  }

  const standardQuantity = product.defaultQuantity || 50;
  const quantityRatio = quantity / standardQuantity;
  const costPerDelivery = product.discountedPrice * quantityRatio;

  const baseAmount = Math.round(costPerDelivery * activeDeliveryDays);

  const durationOption = subscriptionDurations.find((d) => d.days === durationDays);
  const discountPercent = durationOption ? durationOption.discountPercent : 0;
  const discountAmount = Math.round((baseAmount * discountPercent) / 100);

  const deliveryFee = baseAmount - discountAmount > 499 ? 0 : 49;
  const finalTotal = baseAmount - discountAmount + deliveryFee;

  return {
    activeDeliveryDays,
    costPerDelivery: Math.round(costPerDelivery),
    baseAmount,
    discountPercent,
    discountAmount,
    deliveryFee,
    finalTotal,
    savingsTotal: discountAmount + (deliveryFee === 0 ? 49 : 0),
  };
}
