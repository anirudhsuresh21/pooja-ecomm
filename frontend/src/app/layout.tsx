import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { PwaRegister } from '@/components/PwaRegister';

export const metadata: Metadata = {
  title: {
    default: 'Pooja Bhandar — Authentic Hindu Pooja Samagri, Kits & Pandit Booking',
    template: '%s | Pooja Bhandar',
  },
  description:
    'Premium Indian religious commerce platform for authentic pooja samagri, handcrafted brass and copper utensils, customizable pooja kits, festival collections, and verified Vedic Pandits.',
  keywords: [
    'pooja bhandar',
    'pooja samagri',
    'pooja kit',
    'brass diya',
    'copper kalash',
    'diwali pooja kit',
    'satyanarayan pooja',
    'book pandit',
    'vedic pandit',
    'agarbatti',
    'bilona ghee',
  ],
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/favicon.ico',
    apple: '/icons/icon-192.svg',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Pooja Bhandar',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#6B2737',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col font-sans antialiased bg-[var(--cream)] text-[var(--brown)] selection:bg-[var(--gold-light)] selection:text-[var(--maroon)]">
        <PwaRegister />
        <AnnouncementBar />
        <Header />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}
