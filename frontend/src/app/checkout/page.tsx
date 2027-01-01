'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { UnifiedCheckoutLayout } from '@/components/checkout';
import {
  useKitBookingStore,
  buildCartItemFromBookingSession,
} from '@/store/kitBookingStore';

function CheckoutPageContent() {
  const searchParams = useSearchParams();
  const checkoutType = searchParams.get('type') as any;
  const bookingId = searchParams.get('bookingId');
  const [hydrated, setHydrated] = useState(false);

  const getSession = useKitBookingStore((s) => s.getSession);
  const clearSession = useKitBookingStore((s) => s.clearSession);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (checkoutType === 'kit' && bookingId) {
    if (!hydrated) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAF7F0]">
          <div className="w-8 h-8 border-2 border-[#8F1D21] border-t-transparent rounded-full animate-spin" />
        </div>
      );
    }

    const session = getSession(bookingId);
    if (session) {
      const dedicatedItem = buildCartItemFromBookingSession(session);
      const sub = session.priceBreakdown.subtotal;
      const ship = session.priceBreakdown.deliveryCharge;
      const tot = session.priceBreakdown.total;

      return (
        <div className="min-h-screen bg-[#FAF7F0] pb-16">
          <UnifiedCheckoutLayout
            workflowType="kit"
            customItems={[dedicatedItem]}
            customSubtotal={sub}
            customShipping={ship}
            customTotal={tot}
            bookingSessionId={bookingId}
            initialPreferredDate={session.poojaDateIso}
            initialPreferredTime={session.poojaTime}
            pageTitle="Pooja Kit Booking Checkout"
            pageSubtitle={`Dedicated booking for ${session.kitName} — isolated from general cart`}
            onOrderSuccess={() => {
              clearSession(bookingId);
            }}
          />
        </div>
      );
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF7F0] pb-16">
      <UnifiedCheckoutLayout workflowType={checkoutType} />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FAF7F0]">
          <div className="w-8 h-8 border-2 border-[#8F1D21] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <CheckoutPageContent />
    </Suspense>
  );
}
