'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { FlowerSubscriptionRecord } from '@/lib/flowersData';

interface SubscriptionState {
  subscriptions: FlowerSubscriptionRecord[];
  addSubscription: (sub: Omit<FlowerSubscriptionRecord, 'id' | 'createdAt' | 'deliveriesCompleted' | 'totalDeliveries' | 'nextDeliveryDate'>) => FlowerSubscriptionRecord;
  pauseSubscription: (id: string) => void;
  resumeSubscription: (id: string) => void;
  cancelSubscription: (id: string) => void;
  updateQuantity: (id: string, newQuantity: number) => void;
  updateAddress: (id: string, newAddress: FlowerSubscriptionRecord['deliveryAddress']) => void;
}

const INITIAL_DEMO_SUBSCRIPTIONS: FlowerSubscriptionRecord[] = [
  {
    id: 'SUB-2026-88412',
    productId: 'flw-mix-daily',
    productName: 'Daily Devotion Mix Blooms (Pooja Pushp)',
    productImage: '/assets/fresh-flowers-market.jpg',
    quantity: 50,
    quantityUnit: 'flowers',
    durationDays: 30,
    durationLabel: '1 Month (30 Days)',
    frequency: 'daily',
    timeSlot: 'Morning (6:00 AM – 7:30 AM)',
    startDate: '2026-11-21',
    nextDeliveryDate: 'Tomorrow at 6:30 AM',
    deliveriesCompleted: 14,
    totalDeliveries: 30,
    status: 'active',
    createdAt: '2026-11-07',
    deliveryAddress: {
      fullName: 'Anirudh Devotee',
      phone: '+91 98765 43210',
      addressLine: 'Flat 402, Shanti Niketan, Temple Road',
      city: 'Delhi NCR',
      state: 'Delhi',
      pincode: '110001',
    },
    pricing: {
      baseAmount: 1170,
      discountAmount: 234,
      deliveryFee: 0,
      finalTotal: 936,
    },
  },
  {
    id: 'SUB-2026-44109',
    productId: 'flw-leaf-belpatra',
    productName: 'Fresh Bilva Patra (Set of 21 Tri-Leaf)',
    productImage: '/assets/flowers/green-leaf.svg',
    quantity: 21,
    quantityUnit: 'leaves',
    durationDays: 14,
    durationLabel: '14 Days (Fortnight)',
    frequency: 'daily',
    timeSlot: 'Morning (6:00 AM – 7:30 AM)',
    startDate: '2026-11-15',
    nextDeliveryDate: 'Tomorrow at 6:30 AM',
    deliveriesCompleted: 6,
    totalDeliveries: 14,
    status: 'active',
    createdAt: '2026-11-15',
    deliveryAddress: {
      fullName: 'Anirudh Devotee',
      phone: '+91 98765 43210',
      addressLine: 'Flat 402, Shanti Niketan, Temple Road',
      city: 'Delhi NCR',
      state: 'Delhi',
      pincode: '110001',
    },
    pricing: {
      baseAmount: 406,
      discountAmount: 41,
      deliveryFee: 49,
      finalTotal: 414,
    },
  },
];

export const useSubscriptionStore = create<SubscriptionState>()(
  persist(
    (set) => ({
      subscriptions: INITIAL_DEMO_SUBSCRIPTIONS,

      addSubscription: (subData) => {
        const id = `SUB-2026-${Math.floor(10000 + Math.random() * 90000)}`;
        const now = new Date().toISOString().split('T')[0];
        const newRecord: FlowerSubscriptionRecord = {
          ...subData,
          id,
          createdAt: now,
          deliveriesCompleted: 0,
          totalDeliveries: subData.durationDays,
          nextDeliveryDate: `${subData.startDate} at 6:30 AM`,
        };
        set((state) => ({
          subscriptions: [newRecord, ...state.subscriptions],
        }));
        return newRecord;
      },

      pauseSubscription: (id) => {
        set((state) => ({
          subscriptions: state.subscriptions.map((s) =>
            s.id === id ? { ...s, status: 'paused' as const } : s
          ),
        }));
      },

      resumeSubscription: (id) => {
        set((state) => ({
          subscriptions: state.subscriptions.map((s) =>
            s.id === id ? { ...s, status: 'active' as const } : s
          ),
        }));
      },

      cancelSubscription: (id) => {
        set((state) => ({
          subscriptions: state.subscriptions.map((s) =>
            s.id === id ? { ...s, status: 'cancelled' as const } : s
          ),
        }));
      },

      updateQuantity: (id, newQuantity) => {
        set((state) => ({
          subscriptions: state.subscriptions.map((s) =>
            s.id === id ? { ...s, quantity: newQuantity } : s
          ),
        }));
      },

      updateAddress: (id, newAddress) => {
        set((state) => ({
          subscriptions: state.subscriptions.map((s) =>
            s.id === id ? { ...s, deliveryAddress: newAddress } : s
          ),
        }));
      },
    }),
    {
      name: 'pb-subscriptions',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
