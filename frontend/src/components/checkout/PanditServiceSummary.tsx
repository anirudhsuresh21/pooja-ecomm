'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Award, Calendar, Clock, MapPin, CheckCircle2, ChevronDown, ChevronUp, Trash2, UserCheck } from 'lucide-react';
import { formatPrice } from '@/lib/mockData';
import type { CartItem } from '@/store/cartStore';

interface PanditServiceSummaryProps {
  item: CartItem;
  onRemove?: (id: string) => void;
  readOnly?: boolean;
}

export function PanditServiceSummary({
  item,
  onRemove,
  readOnly = false,
}: PanditServiceSummaryProps) {
  const [showChecklist, setShowChecklist] = useState<boolean>(false);

  const pandit = item.panditDetails || {
    panditId: 'pandit-1',
    panditName: 'Pt. Ramesh Sharma',
    panditPhoto: '/images/pandits/pandit-1.svg',
    experience: 25,
    rating: 4.9,
    verification: 'Verified Gurukul Acharya',
    ceremonyId: 'satyanarayan-puja',
    ceremonyName: 'Satyanarayan Vrat Katha',
    serviceDate: new Date().toISOString().split('T')[0],
    timeSlot: 'Morning Muhurat (07:00 AM – 09:30 AM)',
    venueAddress: 'B-42, Devotee Enclave, Sector 15, Noida',
    pincode: '201301',
    language: 'Hindi & Sanskrit',
    isWithSamagri: true,
    samagriList: [
      'Pure Brass Kalash & Nariyal (Coconut)',
      'Desi Cow Ghee (500g)',
      'Ganga Jal (250ml)',
      'Panchamrit Ingredients (Milk, Curd, Honey, Sugar, Ghee)',
      'Roli, Kumkum, Chandan & Ashtagandha',
      'Akshat (Unbroken Sacred Rice 500g)',
      'Pure Camphor (Bhimseni Kapoor 100g)',
      'Dhoop Cones & Fragrant Agarbatti',
      'Cotton Phool Batti (100 pcs)',
      'Supari (Betel Nuts - 11 pcs)',
      'Paan Patta (11 fresh betel leaves)',
      'Janeu Sacred Thread & Red Mauli Kalawa',
      'Satyanarayan Vrat Katha Book',
      'Havan Samagri & Mango Samidha Wood Sticks',
      'Panchmeva & Dry Fruits offering'
    ],
    dakshinaPrice: 2100,
    samagriCost: 1199,
  };

  return (
    <div className="p-4 rounded-2xl bg-white border border-[#E8DFD2] shadow-2xs hover:border-[#8F1D21] transition-all space-y-3">
      {/* Ceremony & Pandit Header */}
      <div className="flex gap-4">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#FAF7F0] shrink-0 border border-[#8F1D21]">
          <Image
            src={pandit.panditPhoto || item.imageUrl || '/images/pandits/pandit-1.svg'}
            alt={pandit.panditName}
            fill
            sizes="96px"
            className="object-cover"
          />
          <span className="absolute bottom-1 right-1 bg-[#8F1D21] text-white p-1 rounded-md text-[9px] font-bold">
            <Award size={10} />
          </span>
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FCECE8] text-[#8F1D21] px-2 py-0.5 rounded-full border border-[#8F1D21]/20">
                  Vedic Ceremony Booking
                </span>
                <span className="text-[10px] font-semibold text-[#16A34A] flex items-center gap-1">
                  <CheckCircle2 size={10} /> {pandit.verification}
                </span>
              </div>
              <h4 className="font-serif font-bold text-stone-900 text-sm sm:text-base leading-snug mt-1">
                {pandit.ceremonyName}
              </h4>
              <p className="text-xs text-stone-600 mt-0.5">
                Assigned Acharya: <strong>{pandit.panditName}</strong> ({pandit.experience}+ Yrs Exp • ★ {pandit.rating})
              </p>
            </div>

            {!readOnly && onRemove && (
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="text-stone-400 hover:text-[#8F1D21] p-1 transition-colors"
                title="Remove booking"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-100">
            <div>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                pandit.isWithSamagri ? 'bg-[#FAF7F0] text-[#8F1D21] border border-[#E8DFD2]' : 'bg-stone-100 text-stone-700'
              }`}>
                {pandit.isWithSamagri ? '✓ Booked With Samagri Kit' : 'Dakshina Only'}
              </span>
            </div>
            <div className="text-right">
              <span className="font-bold text-[#8F1D21] text-base sm:text-lg">
                {formatPrice(item.price)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Parameters Grid */}
      <div className="pt-2 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-2 bg-[#FAF7F0] p-2 rounded-xl border border-[#E8DFD2]/60">
          <Calendar size={13} className="text-[#8F1D21] shrink-0" />
          <div>
            <span className="text-[10px] text-stone-500 block">Ceremony Date</span>
            <span className="font-semibold text-stone-800">{pandit.serviceDate}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-[#FAF7F0] p-2 rounded-xl border border-[#E8DFD2]/60">
          <Clock size={13} className="text-[#8F1D21] shrink-0" />
          <div>
            <span className="text-[10px] text-stone-500 block">Muhurat Time Slot</span>
            <span className="font-semibold text-stone-800">{pandit.timeSlot}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-[#FAF7F0] p-2 rounded-xl border border-[#E8DFD2]/60 sm:col-span-2">
          <MapPin size={13} className="text-[#8F1D21] shrink-0" />
          <div className="min-w-0">
            <span className="text-[10px] text-stone-500 block">Ritual Venue</span>
            <span className="font-semibold text-stone-800 truncate block">
              {pandit.venueAddress} (PIN: {pandit.pincode})
            </span>
          </div>
        </div>
      </div>

      {/* Samagri Checklist Accordion (if with samagri) */}
      {pandit.isWithSamagri && pandit.samagriList && pandit.samagriList.length > 0 && (
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowChecklist(!showChecklist)}
            className="w-full flex items-center justify-between text-xs font-semibold text-stone-600 hover:text-[#8F1D21] py-1 transition-colors"
          >
            <span>Included Shudh Samagri ({pandit.samagriList.length} Items)</span>
            {showChecklist ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {showChecklist && (
            <div className="mt-2 max-h-40 overflow-y-auto bg-[#FAF7F0] p-2.5 rounded-xl border border-[#E8DFD2] text-[11px] space-y-1">
              {pandit.samagriList.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-stone-700">
                  <CheckCircle2 size={12} className="text-[#16A34A] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
