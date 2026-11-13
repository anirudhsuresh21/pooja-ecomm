'use client';

import Link from 'next/link';
import { WifiOff, RefreshCw, ShoppingBag, Package } from 'lucide-react';

export default function OfflinePage() {
  return (
    <div className="pb-container py-16 text-center max-w-md mx-auto">
      <div className="w-20 h-20 rounded-full bg-amber-50 text-[var(--saffron)] flex items-center justify-center mx-auto mb-4">
        <WifiOff size={36} />
      </div>

      <span className="om-decoration block mb-1">ॐ</span>
      <h1 className="font-heading font-bold text-2xl sm:text-3xl mb-2" style={{ color: 'var(--maroon)' }}>
        You Are Offline
      </h1>
      <p className="text-xs sm:text-sm text-stone-500 mb-6 leading-relaxed">
        It appears your internet connection is momentarily disconnected. You can still access your previously browsed items and saved kits.
      </p>

      <div className="p-4 rounded-xl bg-white border mb-6 text-xs text-left space-y-2" style={{ borderColor: 'var(--border)' }}>
        <span className="font-bold text-stone-800 block">Offline Capabilities:</span>
        <div className="flex items-center gap-2 text-stone-600">
          <Package size={14} className="text-emerald-600" />
          <span>Locally cached custom kit builder configurations</span>
        </div>
        <div className="flex items-center gap-2 text-stone-600">
          <ShoppingBag size={14} className="text-emerald-600" />
          <span>Recently viewed sacred brass items & diyas</span>
        </div>
      </div>

      <div className="flex gap-3 justify-center">
        <button
          onClick={() => window.location.reload()}
          className="btn-primary text-xs py-2.5 px-5 font-semibold flex items-center gap-2"
        >
          <RefreshCw size={14} />
          <span>Try Reconnecting</span>
        </button>

        <Link href="/" className="btn-secondary text-xs py-2.5 px-5 font-semibold">
          Home Cache
        </Link>
      </div>
    </div>
  );
}
