'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface SavedAddress {
  id: string;
  label: 'Home' | 'Office' | 'Mandir' | 'Other';
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  isDefault: boolean;
}

export interface UserProfile {
  uid: string;
  phone: string;
  name: string;
  email?: string;
  role: 'customer' | 'admin';
  isLoggedIn: boolean;
}

interface UserState {
  user: UserProfile | null;
  addresses: SavedAddress[];
  setUser: (user: UserProfile | null) => void;
  loginWithPhone: (phone: string, name?: string) => void;
  logout: () => void;
  addAddress: (addr: Omit<SavedAddress, 'id'>) => SavedAddress;
  editAddress: (id: string, addr: Partial<SavedAddress>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  getDefaultAddress: () => SavedAddress | undefined;
}

const INITIAL_DEMO_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr-home-1',
    label: 'Home',
    fullName: 'Anirudh Sharma',
    phone: '9876543210',
    line1: 'B-42, Devotee Enclave, Near Shiv Temple',
    line2: 'Sector 15',
    city: 'Noida',
    state: 'Uttar Pradesh',
    pincode: '201301',
    landmark: 'Opposite Community Center',
    isDefault: true,
  },
  {
    id: 'addr-work-2',
    label: 'Office',
    fullName: 'Anirudh Sharma',
    phone: '9876543210',
    line1: 'Tower B, 4th Floor, Tech Boulevard',
    line2: 'Sector 127',
    city: 'Noida',
    state: 'Uttar Pradesh',
    pincode: '201304',
    landmark: 'Near Express Highway',
    isDefault: false,
  },
  {
    id: 'addr-mandir-3',
    label: 'Mandir',
    fullName: 'Sharma Family Altar',
    phone: '9876543210',
    line1: '108, Gayatri Kunj, Haridwar Road',
    line2: 'Tapovan',
    city: 'Rishikesh',
    state: 'Uttarakhand',
    pincode: '249201',
    landmark: 'Near Ganga Ghat',
    isDefault: false,
  },
];

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: {
        uid: 'user-demo-108',
        phone: '9876543210',
        name: 'Anirudh Sharma',
        email: 'anirudh.demo@poojabhandar.com',
        role: 'customer',
        isLoggedIn: true,
      },
      addresses: INITIAL_DEMO_ADDRESSES,

      setUser: (user) => set({ user }),

      loginWithPhone: (phone, name = 'Devotee') => {
        set({
          user: {
            uid: `user-${Date.now()}`,
            phone,
            name,
            role: 'customer',
            isLoggedIn: true,
          },
        });
      },

      logout: () => set({ user: null }),

      addAddress: (addrData) => {
        const newAddress: SavedAddress = {
          ...addrData,
          id: `addr-${Date.now()}`,
        };
        set((state) => {
          let updated = [...state.addresses];
          if (newAddress.isDefault) {
            updated = updated.map((a) => ({ ...a, isDefault: false }));
          }
          return { addresses: [newAddress, ...updated] };
        });
        return newAddress;
      },

      editAddress: (id, updatedFields) => {
        set((state) => {
          let updated = state.addresses.map((a) =>
            a.id === id ? { ...a, ...updatedFields } : a
          );
          if (updatedFields.isDefault) {
            updated = updated.map((a) => (a.id === id ? a : { ...a, isDefault: false }));
          }
          return { addresses: updated };
        });
      },

      deleteAddress: (id) => {
        set((state) => {
          const filtered = state.addresses.filter((a) => a.id !== id);
          if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
            filtered[0].isDefault = true;
          }
          return { addresses: filtered };
        });
      },

      setDefaultAddress: (id) => {
        set((state) => ({
          addresses: state.addresses.map((a) => ({
            ...a,
            isDefault: a.id === id,
          })),
        }));
      },

      getDefaultAddress: () => {
        const { addresses } = get();
        return addresses.find((a) => a.isDefault) || addresses[0];
      },
    }),
    {
      name: 'pb-user-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
