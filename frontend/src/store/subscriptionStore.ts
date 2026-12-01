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

export const useSubscriptionStore = create<SubscriptionState>()(
  persist(
    (set) => ({
      subscriptions: [],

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
      version: 2,
      storage: createJSONStorage(() => localStorage),
      migrate: (persistedState: any, version: number) => {
        if (version < 2) {
          return { subscriptions: [] };
        }
        return persistedState;
      },
    }
  )
);
