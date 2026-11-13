'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface RecentlyViewedState {
  ids: string[];
  addProduct: (productId: string) => void;
  clear: () => void;
}

const MAX_RECENTLY_VIEWED = 8;

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      ids: [],
      addProduct: (productId) => {
        set((state) => {
          const filtered = state.ids.filter(id => id !== productId);
          return { ids: [productId, ...filtered].slice(0, MAX_RECENTLY_VIEWED) };
        });
      },
      clear: () => set({ ids: [] }),
    }),
    {
      name: 'pb-recently-viewed',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
