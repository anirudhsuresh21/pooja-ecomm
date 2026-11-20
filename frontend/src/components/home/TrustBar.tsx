'use client';

import React from 'react';
import { ShieldCheck, Flower2, Truck, Headphones } from 'lucide-react';

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Tradition, thoughtfully chosen',
    subtitle: 'Essentials for meaningful rituals',
  },
  {
    icon: Flower2,
    title: 'Flowers with care',
    subtitle: 'Availability confirmed for your location',
  },
  {
    icon: Truck,
    title: 'Clear delivery updates',
    subtitle: 'Follow your order from your account',
  },
  {
    icon: Headphones,
    title: 'Here for your sacred moments',
    subtitle: 'Care that feels personal',
  },
];

export function TrustBar() {
  return (
    <section className="w-full bg-[#FAF7F0] border-b border-[#E8DFD2] py-4 md:py-5">
      <div className="pb-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {TRUST_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex items-start gap-3">
                <div className="shrink-0 p-1 text-[#B78332] mt-0.5">
                  <Icon size={20} className="stroke-[1.6]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs md:text-[13px] font-semibold text-[#201B19] leading-tight">
                    {item.title}
                  </span>
                  <span className="text-[11px] md:text-xs text-[#706862] leading-snug mt-0.5">
                    {item.subtitle}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
