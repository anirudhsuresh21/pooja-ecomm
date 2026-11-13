'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface CartItem {
  id: string; // product id OR kit id
  type: 'product' | 'kit';
  name: string;
  imageUrl: string;
  price: number; // unit price
  quantity: number;
  // for kits
  kitComponents?: { productId: string; name: string; qty: number }[];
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
