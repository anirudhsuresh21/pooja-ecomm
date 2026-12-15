'use client';

import React, { Suspense } from 'react';
import { usePathname } from 'next/navigation';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { HindiTranslator } from '@/components/common/HindiTranslator';

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  if (isAdminRoute) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <>
      <HindiTranslator />
      <AnnouncementBar />
      <Suspense fallback={<div className="h-[68px] md:h-[118px] bg-[#FFF9EF] border-b border-[#EED6B3]" />}>
        <Header />
      </Suspense>
      <main className="flex-1 pb-16 md:pb-0">{children}</main>
      <Footer />
      <MobileNav />
    </>
  );
}
