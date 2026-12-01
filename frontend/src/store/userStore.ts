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
  gotra?: string;
  role: 'customer' | 'admin';
  isLoggedIn: boolean;
  isProfileComplete: boolean;
}

interface UserState {
  user: UserProfile | null;
  addresses: SavedAddress[];
  setUser: (user: UserProfile | null) => void;
  loginWithPhone: (phone: string, existingName?: string) => { isNewUser: boolean };
  updateProfile: (details: { name: string; email?: string; gotra?: string }) => void;
  logout: () => void;
  addAddress: (addr: Omit<SavedAddress, 'id'>) => SavedAddress;
  editAddress: (id: string, addr: Partial<SavedAddress>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  getDefaultAddress: () => SavedAddress | undefined;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      // Clean dynamic default: Not logged in, no hardcoded user
      user: null,
      addresses: [],

      setUser: (user) => set({ user }),

      loginWithPhone: (rawPhone: string, existingName?: string) => {
        const cleanedPhone = rawPhone.replace(/\D/g, '').slice(-10);
        const formattedPhone = `+91 ${cleanedPhone}`;
        const current = get().user;

        // Check if existing user with same phone already has a completed profile
        const hasExistingName = (current && current.phone.includes(cleanedPhone) && current.name?.trim().length > 0) || (existingName && existingName.trim().length > 0);
        const nameToUse = hasExistingName ? (existingName || current?.name || '') : '';
        const isProfileComplete = Boolean(nameToUse && nameToUse.trim().length > 0);

        const newUser: UserProfile = {
          uid: current?.uid || `usr_${cleanedPhone}_${Date.now()}`,
          phone: formattedPhone,
          name: nameToUse,
          email: current?.email || '',
          gotra: current?.gotra || '',
          role: 'customer',
          isLoggedIn: true,
          isProfileComplete,
        };

        set({ user: newUser });
        return { isNewUser: !isProfileComplete };
      },

      updateProfile: (details: { name: string; email?: string; gotra?: string }) => {
        set((state) => {
          if (!state.user) return state;
          return {
            user: {
              ...state.user,
              name: details.name.trim(),
              email: details.email?.trim() || state.user.email,
              gotra: details.gotra?.trim() || state.user.gotra,
              isProfileComplete: Boolean(details.name.trim().length > 0),
            },
          };
        });
      },

      logout: () => {
        set({ user: null });
      },

      addAddress: (addrData) => {
        const newAddress: SavedAddress = {
          ...addrData,
          id: `addr-${Date.now()}`,
        };
        set((state) => {
          let updated = [...state.addresses];
          if (newAddress.isDefault || updated.length === 0) {
            newAddress.isDefault = true;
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
      version: 3,
      storage: createJSONStorage(() => localStorage),
      // Automatically wipe legacy hardcoded "Anirudh Sharma" data from localStorage
      migrate: (persistedState: any, version: number) => {
        if (
          version < 3 ||
          persistedState?.user?.uid === 'user-demo-108' ||
          persistedState?.user?.name === 'Anirudh Sharma'
        ) {
          return {
            user: null,
            addresses: [],
          };
        }
        return persistedState;
      },
    }
  )
);
