'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { UnifiedCheckoutLayout } from '@/components/checkout';

function CheckoutPageContent() {
  const searchParams = useSearchParams();
  const checkoutType = searchParams.get('type') as any;

  return (
    <div className="min-h-screen bg-[#F8E5C2] pb-16">
      <UnifiedCheckoutLayout workflowType={checkoutType} />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F8E5C2]">
          <div className="w-8 h-8 border-2 border-[#B75A22] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <CheckoutPageContent />
    </Suspense>
  );
}
