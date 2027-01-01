'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { CartItem, KitComponentDetail } from './cartStore';

export interface ExtraSamagriSelection {
  productId: string;
  name: string;
  price: number;
  qty: number;
  weight?: string;
  stock?: number;
  imageUrl: string;
}

export interface SelectedFlowerItem {
  flowerId: string;
  slug?: string;
  name: string;
  price: number;
  qty: number;
  quantityUnit?: string;
  stock?: number;
  isMandatory?: boolean;
  imageUrl: string;
}

export interface SelectedPanditSummary {
  id: string;
  name: string;
  photo: string;
  experience: string;
  languages: string[];
  specialties: string[];
  verified: boolean;
  price: number;
  location?: string;
}

export type PanditPreferenceType = 'none' | 'assign' | 'preferred';

export interface KitBookingSession {
  bookingSessionId: string;
  kitId: string;
  kitSlug: string;
  kitName: string;
  kitNameHi?: string;
  occasion: string;
  imageUrl: string;
  mandatoryComponents: KitComponentDetail[];
  optionalComponents: KitComponentDetail[];
  extraSamagri: ExtraSamagriSelection[];
  selectedFlowers: SelectedFlowerItem[];
  poojaDate: string; // dd/mm/yyyy
  poojaDateIso: string; // YYYY-MM-DD (Asia/Kolkata)
  poojaTime: string;
  preferredLanguage: string;
  panditPreference: PanditPreferenceType;
  selectedPandit?: SelectedPanditSummary | null;
  paymentOption: 'upi' | 'cod';
  priceBreakdown: {
    kitItemsTotal: number;
    extraSamagriTotal: number;
    flowersTotal: number;
    panditCharge: number;
    subtotal: number;
    deliveryCharge: number;
    total: number;
  };
  updatedAt: string;
}

interface KitBookingState {
  sessions: Record<string, KitBookingSession>;
  activeBookingId: string | null;
  saveSession: (session: KitBookingSession) => void;
  getSession: (bookingSessionId?: string | null) => KitBookingSession | null;
  clearSession: (bookingSessionId: string) => void;
}

export function buildCartItemFromBookingSession(session: KitBookingSession): CartItem {
  const allComponents: KitComponentDetail[] = [
    ...session.mandatoryComponents,
    ...session.optionalComponents,
  ];
  const panditLabel =
    session.panditPreference === 'preferred' && session.selectedPandit
      ? `Pandit: ${session.selectedPandit.name}`
      : session.panditPreference === 'assign'
      ? 'Assigned Vedic Pandit'
      : null;

  return {
    id: `booking-${session.bookingSessionId}`,
    type: 'kit',
    name: session.kitName,
    imageUrl: session.imageUrl,
    price: session.priceBreakdown.subtotal,
    quantity: 1,
    kitComponents: allComponents.map((c) => ({
      productId: c.productId,
      name: c.name,
      qty: c.qty,
    })),
    kitDetails: {
      bookingSessionId: session.bookingSessionId,
      kitId: session.kitId,
      kitSlug: session.kitSlug,
      occasion: session.occasion,
      kitType: panditLabel || 'Custom Pooja Kit',
      poojaDate: session.poojaDate,
      poojaDateIso: session.poojaDateIso,
      poojaTime: session.poojaTime,
      withFlower: session.selectedFlowers.length > 0,
      withPandit: session.panditPreference !== 'none',
      preferredLanguage: session.preferredLanguage,
      panditPreference: session.panditPreference,
      selectedPandit: session.selectedPandit || null,
      extraSamagri: session.extraSamagri,
      selectedFlowers: session.selectedFlowers,
      paymentOption: session.paymentOption,
      components: allComponents,
      priceBreakdown: session.priceBreakdown,
    },
  };
}

export const useKitBookingStore = create<KitBookingState>()(
  persist(
    (set, get) => ({
      sessions: {},
      activeBookingId: null,

      saveSession: (session) =>
        set((state) => ({
          sessions: {
            ...state.sessions,
            [session.bookingSessionId]: session,
          },
          activeBookingId: session.bookingSessionId,
        })),

      getSession: (bookingSessionId) => {
        const state = get();
        const targetId = bookingSessionId || state.activeBookingId;
        if (!targetId) return null;
        return state.sessions[targetId] || null;
      },

      clearSession: (bookingSessionId) =>
        set((state) => {
          const next = { ...state.sessions };
          delete next[bookingSessionId];
          return {
            sessions: next,
            activeBookingId:
              state.activeBookingId === bookingSessionId ? null : state.activeBookingId,
          };
        }),
    }),
    {
      name: 'pb-kit-booking-sessions',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
