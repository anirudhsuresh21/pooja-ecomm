import React from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/common/PageHeader';
import { FileText } from 'lucide-react';

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F0] pb-16">
      <PageHeader
        title="Terms & Conditions"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Terms & Conditions' }
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl p-8 border border-[#E8DFD2] shadow-xs space-y-6">
          <div className="flex items-center gap-3 text-[#8F1D21] border-b border-stone-200 pb-4">
            <FileText size={28} />
            <h1 className="text-2xl font-serif font-bold">Terms of Service & Ritual Guidelines</h1>
          </div>
          <p className="text-stone-700 text-sm leading-relaxed">
            Welcome to Pooja Bhandar. By ordering fresh flowers, pooja samagri kits, or booking Vedic ceremony services, you agree to our standard platform terms outlined below.
          </p>
          <h2 className="text-lg font-serif font-bold text-stone-900">1. Ritual Timing & Muhurat Punctuality</h2>
          <p className="text-stone-600 text-sm leading-relaxed">
            Our Vedic Acharyas strive to arrive 15 minutes before the selected Muhurat window to consecrate the mandap. Devotees are requested to ensure the altar area is clean and accessible.
          </p>
          <h2 className="text-lg font-serif font-bold text-stone-900">2. Fresh Flower & Samagri Quality</h2>
          <p className="text-stone-600 text-sm leading-relaxed">
            All floral items are harvested at dawn (4:00 AM) and inspected for deity-worthiness. In case of unexpected crop unavailability due to weather, an equivalent sacred bloom will be provided.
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
