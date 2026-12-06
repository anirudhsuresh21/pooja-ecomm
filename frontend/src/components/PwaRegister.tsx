'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Download, X, Smartphone } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function PwaRegister() {
  const pathname = usePathname();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIosPrompt, setIsIosPrompt] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Check if already running as installed standalone PWA
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;
    if (standalone) {
      setIsInstalled(true);
      return;
    }

    if (sessionStorage.getItem('pb-pwa-dismissed') === '1') {
      setDismissed(true);
    }

    // Register Service Worker in production or on localhost
    const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if ('serviceWorker' in navigator && (process.env.NODE_ENV === 'production' || isLocalhost)) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((reg) => {
          reg.update();
          console.log('Pooja Bhandar ServiceWorker registered:', reg.scope);
        })
        .catch((err) => {
          console.warn('ServiceWorker registration skipped:', err);
        });
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    // Detect iOS Safari where beforeinstallprompt does not fire
    const ua = window.navigator.userAgent.toLowerCase();
    const isIos = /iphone|ipad|ipod/.test(ua) && !(window as any).MSStream;
    if (isIos && !standalone) {
      setIsIosPrompt(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setDismissed(true);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('pb-pwa-dismissed', '1');
    }
  };

  // Hide on admin routes, when installed, or when dismissed
  if (pathname?.startsWith('/admin') || isInstalled || dismissed || (!deferredPrompt && !isIosPrompt)) {
    return null;
  }

  return (
    <div className="fixed bottom-20 md:bottom-5 left-4 right-4 sm:left-auto sm:right-5 sm:w-80 z-40 bg-white border border-[#E8DFD2] rounded-2xl shadow-xl p-3.5 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3">
      <div className="w-10 h-10 rounded-xl bg-[#8F1D21] text-white flex items-center justify-center shrink-0">
        <Smartphone size={19} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-serif font-bold text-xs text-[#201B19]">Install Pooja Bhandar App</p>
        {deferredPrompt ? (
          <p className="text-[11px] text-[#706862] truncate">Quick access to daily flowers & samagri</p>
        ) : (
          <p className="text-[11px] text-[#706862]">Tap Share → &quot;Add to Home Screen&quot;</p>
        )}
      </div>
      {deferredPrompt && (
        <button
          type="button"
          onClick={handleInstallClick}
          className="px-3 py-1.5 rounded-xl bg-[#8F1D21] hover:bg-[#761519] text-white text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
        >
          <Download size={12} />
          <span>Install</span>
        </button>
      )}
      <button
        type="button"
        onClick={handleDismiss}
        className="p-1 text-stone-400 hover:text-stone-700 shrink-0 cursor-pointer"
        aria-label="Dismiss install prompt"
      >
        <X size={14} />
      </button>
    </div>
  );
}
