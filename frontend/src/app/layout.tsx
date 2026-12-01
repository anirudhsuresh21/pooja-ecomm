import type { Metadata, Viewport } from 'next';
import './globals.css';
import { PwaRegister } from '@/components/PwaRegister';
import { LayoutShell } from '@/components/layout/LayoutShell';

export const metadata: Metadata = {
  title: {
    default: 'Pooja Bhandar — Har Pooja Ka Aadhar, Pooja Bhandar',
    template: '%s | Pooja Bhandar',
  },
  description:
    'Everything you need for every sacred moment. Fresh flower daily subscriptions, authentic samagri, curated pooja kits, pandit clothing, and verified Vedic Pandit booking.',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Pooja Bhandar',
  },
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
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-sans antialiased bg-[#FAF7F0] text-[#201B19] selection:bg-[#F3EBDD] selection:text-[#8F1D21]" suppressHydrationWarning>
        <PwaRegister />
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
