'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Package,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Trash2,
  Calendar,
  Clock,
  Languages,
  UserCheck,
  Flower2,
  Pencil,
} from 'lucide-react';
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

  const extraSamagri = kitDetails?.extraSamagri || [];
  const selectedFlowers = kitDetails?.selectedFlowers || [];
  const totalComponentsCount =
    components.reduce((sum, c) => sum + c.qty, 0) +
    extraSamagri.reduce((sum, e) => sum + e.qty, 0) +
    selectedFlowers.reduce((sum, f) => sum + f.qty, 0);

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
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FAF7F0] text-[#8F1D21] px-2 py-0.5 rounded-full border border-[#8F1D21]/20">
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

            <div className="flex items-center gap-2">
              {!readOnly && kitDetails?.kitSlug && (
                <Link
                  href={`/kits/book?kit=${encodeURIComponent(kitDetails.kitSlug)}`}
                  className="text-[11px] font-bold text-[#8F1D21] hover:underline flex items-center gap-1"
                >
                  <Pencil size={12} />
                  <span>Edit Customization</span>
                </Link>
              )}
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

      {/* Pooja Schedule, Language & Pandit Metadata */}
      {(kitDetails?.poojaDate || kitDetails?.preferredLanguage || kitDetails?.panditPreference) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3 rounded-xl bg-[#FAF7F0] border border-[#E8DFD2]/80 text-[11px]">
          {kitDetails?.poojaDate && (
            <div className="flex items-center gap-1.5 text-stone-700">
              <Calendar size={13} className="text-[#8F1D21] shrink-0" />
              <span>
                <strong>Pooja Date:</strong> {kitDetails.poojaDate}
              </span>
            </div>
          )}
          {kitDetails?.poojaTime && (
            <div className="flex items-center gap-1.5 text-stone-700">
              <Clock size={13} className="text-[#8F1D21] shrink-0" />
              <span>
                <strong>Pooja Time:</strong> {kitDetails.poojaTime}
              </span>
            </div>
          )}
          {kitDetails?.preferredLanguage && (
            <div className="flex items-center gap-1.5 text-stone-700">
              <Languages size={13} className="text-[#8F1D21] shrink-0" />
              <span>
                <strong>Pandit Language:</strong> {kitDetails.preferredLanguage}
              </span>
            </div>
          )}
          <div className="flex items-center gap-1.5 text-stone-700">
            <UserCheck size={13} className="text-[#8F1D21] shrink-0" />
            <span>
              <strong>Pandit:</strong>{' '}
              {kitDetails?.panditPreference === 'preferred' && kitDetails?.selectedPandit
                ? `${kitDetails.selectedPandit.name} (${formatPrice(kitDetails.selectedPandit.price || 0)})`
                : kitDetails?.panditPreference === 'assign'
                ? 'Assigned Available Pandit'
                : 'No Pandit Required'}
            </span>
          </div>
        </div>
      )}

      {/* Extra Samagri & Selected Flowers */}
      {(extraSamagri.length > 0 || selectedFlowers.length > 0) && (
        <div className="space-y-2 pt-1">
          {extraSamagri.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8F1D21] block">
                Extra Samagri ({extraSamagri.length})
              </span>
              <div className="space-y-1">
                {extraSamagri.map((ex, idx) => (
                  <div
                    key={`${ex.productId}-${idx}`}
                    className="flex items-center justify-between text-xs p-2 rounded-xl bg-[#FAF7F0] border border-[#E8DFD2]/60"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-white shrink-0 border border-stone-200">
                        <Image
                          src={ex.imageUrl || '/assets/products/kumkum.jpg'}
                          alt={ex.name}
                          fill
                          sizes="32px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-stone-800 truncate">{ex.name}</p>
                        <span className="text-[10px] text-stone-500">
                          Qty: {ex.qty} {ex.weight ? `· ${ex.weight}` : ''}
                        </span>
                      </div>
                    </div>
                    <span className="font-semibold text-stone-700 shrink-0">
                      {formatPrice(ex.price * ex.qty)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedFlowers.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8F1D21] flex items-center gap-1">
                <Flower2 size={11} /> Selected Flowers ({selectedFlowers.length})
              </span>
              <div className="space-y-1">
                {selectedFlowers.map((fl, idx) => (
                  <div
                    key={`${fl.flowerId}-${idx}`}
                    className="flex items-center justify-between text-xs p-2 rounded-xl bg-[#FAF7F0] border border-[#E8DFD2]/60"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-white shrink-0 border border-stone-200">
                        <Image
                          src={fl.imageUrl || '/assets/products/marigold.jpg'}
                          alt={fl.name}
                          fill
                          sizes="32px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-stone-800 truncate">{fl.name}</p>
                        <span className="text-[10px] text-stone-500">
                          Qty: {fl.qty} {fl.quantityUnit || 'pack'}
                        </span>
                      </div>
                    </div>
                    <span className="font-semibold text-stone-700 shrink-0">
                      {formatPrice(fl.price * fl.qty)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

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
