'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface KitComponentDetail {
  productId: string;
  name: string;
  qty: number;
  price?: number;
  isMandatory?: boolean;
  imageUrl?: string;
}

export interface SubscriptionDetail {
  durationDays: number;
  durationLabel: string;
  frequency: string;
  quantity: number;
  quantityUnit: string;
  startDate: string;
  deliveriesCount: number;
  pricePerDelivery: number;
  totalCommitment: number;
  subscriptionDiscount?: number;
}

export interface PanditBookingDetail {
  panditId: string;
  panditName: string;
  panditPhoto?: string;
  experience?: number | string;
  rating?: number;
  verification?: string;
  languages?: string[];
  ceremonyId?: string;
  ceremonyName: string;
  serviceDate?: string;
  date?: string;
  timeSlot?: string;
  venueAddress?: string;
  location?: string;
  pincode?: string;
  language?: string;
  isWithSamagri?: boolean;
  withSamagri?: boolean;
  samagriList?: string[];
  dakshinaPrice?: number;
  samagriCost?: number;
  description?: string;
}

export interface ClothesDetail {
  size: string;
  material?: string;
  color?: string;
}

export interface CartItem {
  id: string; // product id OR kit id OR ceremony id OR subscription id
  type: 'product' | 'kit' | 'subscription' | 'pandit' | 'clothes';
  name: string;
  imageUrl: string;
  price: number; // unit price or final booking price
  quantity: number;
  variant?: string;
  originalPrice?: number;
  discount?: number;
  category?: string;

  // Rich workflow specific details
  kitComponents?: { productId: string; name: string; qty: number }[];
  kitDetails?: {
    bookingSessionId?: string;
    kitId?: string;
    kitSlug?: string;
    occasion?: string;
    kitType?: string;
    poojaDate?: string;
    poojaDateIso?: string;
    poojaTime?: string;
    withFlower?: boolean;
    withPandit?: boolean;
    preferredLanguage?: string;
    panditPreference?: 'none' | 'assign' | 'preferred';
    selectedPandit?: any;
    extraSamagri?: Array<{
      productId: string;
      name: string;
      price: number;
      qty: number;
      weight?: string;
      imageUrl?: string;
    }>;
    selectedFlowers?: Array<{
      flowerId: string;
      slug?: string;
      name: string;
      price: number;
      qty: number;
      quantityUnit?: string;
      isMandatory?: boolean;
      imageUrl?: string;
    }>;
    paymentOption?: 'upi' | 'cod';
    components: KitComponentDetail[];
    kitDiscount?: number;
    priceBreakdown?: {
      kitItemsTotal: number;
      extraSamagriTotal: number;
      flowersTotal: number;
      panditCharge: number;
      subtotal: number;
      deliveryCharge: number;
      total: number;
    };
  };
  subscriptionDetails?: SubscriptionDetail;
  panditDetails?: PanditBookingDetail;
  clothesDetails?: ClothesDetail;
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: () => number;
  subtotal: () => number;
  shippingCharge: () => number;
  total: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (newItem) => {
        set((state) => {
          const existing = state.items.find(i => i.id === newItem.id && i.type === newItem.type);
          if (existing) {
            return {
              items: state.items.map(i =>
                i.id === newItem.id && i.type === newItem.type
                  ? { ...i, quantity: i.quantity + (newItem.quantity ?? 1) }
                  : i
              ),
            };
          }
          return {
            items: [...state.items, { ...newItem, quantity: newItem.quantity ?? 1 }],
          };
        });
      },

      removeItem: (id) => {
        set((state) => ({ items: state.items.filter(i => i.id !== id) }));
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set((state) => ({
          items: state.items.map(i => (i.id === id ? { ...i, quantity } : i)),
        }));
      },

      clearCart: () => set({ items: [] }),

      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      subtotal: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),

      shippingCharge: () => {
        const sub = get().subtotal();
        return sub >= 499 ? 0 : 49;
      },

      total: () => get().subtotal() + get().shippingCharge(),
    }),
    {
      name: 'pb-cart',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
