'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Package, ChevronDown, ChevronUp, CheckCircle2, Sparkles, Trash2 } from 'lucide-react';
import { formatPrice } from '@/lib/mockData';
import type { CartItem, KitComponentDetail } from '@/store/cartStore';

interface CustomKitSummaryProps {
  item: CartItem;
  onRemove?: (id: string) => void;
  readOnly?: boolean;
}

export function CustomKitSummary({
  item,
  onRemove,
  readOnly = false,
}: CustomKitSummaryProps) {
  const [expanded, setExpanded] = useState<boolean>(true);

  // Extract kit details or fallback components
  const kitDetails = item.kitDetails;
  const components: KitComponentDetail[] = kitDetails?.components || 
    (item.kitComponents ? item.kitComponents.map(c => ({
      productId: c.productId,
      name: c.name,
      qty: c.qty,
      price: 99,
      isMandatory: true,
      imageUrl: '/assets/products/kumkum.jpg',
    })) : []);

  const totalComponentsCount = components.reduce((sum, c) => sum + c.qty, 0);

  return (
    <div className="p-4 rounded-2xl bg-white border border-[#E8DFD2] shadow-2xs hover:border-[#D4AF37] transition-all space-y-3">
      {/* Kit Header */}
      <div className="flex gap-4">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#FAF7F0] shrink-0 border border-[#D4AF37]">
          <Image
            src={item.imageUrl || '/assets/products/satyanarayan-pooja-kit.jpg'}
            alt={item.name}
            fill
            sizes="96px"
            className="object-cover"
          />
          <span className="absolute bottom-1 right-1 bg-[#D4AF37] text-white p-1 rounded-md text-[9px] font-bold">
            <Package size={10} />
          </span>
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FCECE8] text-[#8F1D21] px-2 py-0.5 rounded-full border border-[#8F1D21]/20">
                  Customized Kit
                </span>
                {kitDetails?.occasion && (
                  <span className="text-[10px] font-semibold text-stone-500">
                    • {kitDetails.occasion}
                  </span>
                )}
              </div>
              <h4 className="font-serif font-bold text-stone-900 text-sm sm:text-base leading-snug mt-1">
                {item.name}
              </h4>
            </div>

            {!readOnly && onRemove && (
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="text-stone-400 hover:text-[#8F1D21] p-1 transition-colors"
                title="Remove kit"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-100">
            <div>
              <span className="text-xs text-stone-500">
                {components.length} distinct items ({totalComponentsCount} units)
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

      {/* Component Checklist Accordion */}
      <div className="pt-2 border-t border-stone-100">
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between text-xs font-bold text-stone-700 hover:text-[#8F1D21] py-1 transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <Sparkles size={13} className="text-[#D4AF37]" />
            <span>Included Kit Components ({components.length})</span>
          </span>
          {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>

        {expanded && (
          <div className="mt-2 space-y-1.5 max-h-56 overflow-y-auto pr-1">
            {components.map((comp, idx) => (
              <div
                key={`${comp.productId}-${idx}`}
                className="flex items-center justify-between text-xs p-2 rounded-xl bg-[#FAF7F0] border border-[#E8DFD2]/60 hover:bg-stone-50 transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-white shrink-0 border border-stone-200">
                    <Image
                      src={comp.imageUrl || '/assets/products/kumkum.jpg'}
                      alt={comp.name}
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-stone-800 truncate">
                      {comp.name}
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] text-stone-500">
                      <span>Qty: {comp.qty}</span>
                      {comp.isMandatory ? (
                        <span className="text-[#8F1D21] font-semibold">
                          [Mandatory]
                        </span>
                      ) : (
                        <span className="text-stone-500">[Customized]</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-semibold text-stone-700">
                    {formatPrice(comp.price ? comp.price * comp.qty : 99 * comp.qty)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
