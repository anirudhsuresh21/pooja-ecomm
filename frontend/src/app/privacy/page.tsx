import React from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/common/PageHeader';
import { ShieldCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F0] pb-16">
      <PageHeader
        title="Privacy Policy"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Privacy Policy' }
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl p-8 border border-[#E8DFD2] shadow-xs space-y-6">
          <div className="flex items-center gap-3 text-[#8F1D21] border-b border-stone-200 pb-4">
            <ShieldCheck size={28} />
            <h1 className="text-2xl font-serif font-bold">Privacy & Sacred Devotee Data Protection</h1>
          </div>
          <p className="text-stone-700 text-sm leading-relaxed">
            At Pooja Bhandar, we deeply respect your personal privacy and religious sanctum. Information collected for pooja booking (such as Yajman names, Gotra, address, and contact numbers) is strictly used to conduct authentic Vedic rituals and fulfill sacred samagri deliveries.
          </p>
          <h2 className="text-lg font-serif font-bold text-stone-900">1. Information We Collect</h2>
          <p className="text-stone-600 text-sm leading-relaxed">
            We only collect information necessary to process orders, coordinate verified Vedic Acharyas, and deliver consecrated flowers and pooja kits to your doorstep.
          </p>
          <h2 className="text-lg font-serif font-bold text-stone-900">2. Pandit Booking & Ceremonial Sanctity</h2>
          <p className="text-stone-600 text-sm leading-relaxed">
            Devotee venue locations are shared only with the assigned verified Vedic Pandit on the day of the ceremony to facilitate punctual arrival. We do not sell or monetize personal devotee records.
          </p>
          <div className="pt-4">
            <Link href="/" className="btn-primary inline-block text-xs px-6 py-2.5 rounded-xl">
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
