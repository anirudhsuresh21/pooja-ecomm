import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { PwaRegister } from '@/components/PwaRegister';

export const metadata: Metadata = {
  title: {
    default: 'Pooja Bhandar — Har Pooja Ka Aadhar, Pooja Bhandar',
    template: '%s | Pooja Bhandar',
  },
  description:
    'Everything you need for every sacred moment. Fresh flower daily subscriptions, authentic samagri, curated pooja kits, pandit clothing, and verified Vedic Pandit booking.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/assets/pooja-bhandar-emblem.png',
    apple: '/assets/pooja-bhandar-emblem.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#8F1D21',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col font-sans antialiased bg-[#FAF7F0] text-[#201B19] selection:bg-[#F3EBDD] selection:text-[#8F1D21]">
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
