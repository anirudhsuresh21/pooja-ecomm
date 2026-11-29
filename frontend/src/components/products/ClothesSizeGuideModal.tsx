'use client';

import React from 'react';
import { Ruler, X, ShieldCheck, Sparkles, Check } from 'lucide-react';

interface ClothesSizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ClothesSizeGuideModal({ isOpen, onClose }: ClothesSizeGuideModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-[#E8DFD2] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-[#FAF7F0] to-[#FCECE8] border-b border-[#E8DFD2] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#8F1D21] text-white flex items-center justify-center">
              <Ruler size={18} />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900">
                Vedic Pandit Clothes Sizing & Purity Guide
              </h3>
              <p className="text-[11px] text-stone-500">
                Standard ritual dimensions & sacred pure fabric guidelines
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-200 text-stone-400 hover:text-stone-700 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Scrollable */}
        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto text-xs text-stone-700">
          {/* 1. Kurta Size Chart */}
          <div className="space-y-2.5">
            <h4 className="font-serif font-bold text-sm text-[#8F1D21] flex items-center gap-1.5">
              <span>1. Vedic Kurta Measurements (Inches)</span>
            </h4>
            <div className="border border-[#E8DFD2] rounded-2xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF7F0] text-[11px] font-bold text-stone-800 border-b border-[#E8DFD2]">
                    <th className="p-2.5">Size</th>
                    <th className="p-2.5">Chest</th>
                    <th className="p-2.5">Shoulder</th>
                    <th className="p-2.5">Kurta Length</th>
                    <th className="p-2.5">Sleeve Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-stone-600">
                  <tr>
                    <td className="p-2.5 font-bold text-stone-900">38 (S)</td>
                    <td className="p-2.5">40" (Fits 38" Chest)</td>
                    <td className="p-2.5">17.5"</td>
                    <td className="p-2.5">40"</td>
                    <td className="p-2.5">24.5"</td>
                  </tr>
                  <tr className="bg-stone-50/50">
                    <td className="p-2.5 font-bold text-stone-900">40 (M)</td>
                    <td className="p-2.5">42" (Fits 40" Chest)</td>
                    <td className="p-2.5">18.0"</td>
                    <td className="p-2.5">41"</td>
                    <td className="p-2.5">25.0"</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-stone-900">42 (L)</td>
                    <td className="p-2.5">44" (Fits 42" Chest)</td>
                    <td className="p-2.5">18.5"</td>
                    <td className="p-2.5">42"</td>
                    <td className="p-2.5">25.5"</td>
                  </tr>
                  <tr className="bg-stone-50/50">
                    <td className="p-2.5 font-bold text-stone-900">44 (XL)</td>
                    <td className="p-2.5">46" (Fits 44" Chest)</td>
                    <td className="p-2.5">19.0"</td>
                    <td className="p-2.5">43"</td>
                    <td className="p-2.5">26.0"</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-stone-900">46 (XXL)</td>
                    <td className="p-2.5">48" (Fits 46" Chest)</td>
                    <td className="p-2.5">19.5"</td>
                    <td className="p-2.5">44"</td>
                    <td className="p-2.5">26.5"</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 2. Dhoti & Angavastram Dimensions */}
          <div className="space-y-2.5">
            <h4 className="font-serif font-bold text-sm text-[#8F1D21]">
              2. Dhoti (धोती) & Angavastram Specifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] space-y-1">
                <span className="font-bold text-stone-900 block">Single Dhoti (4.5 Meters)</span>
                <p className="text-[11px] text-stone-500">
                  Standard length for traditional Veshti and single wrap style. Suitable for heights 5'4" to 6'2". Width: 48 inches (1.22 meters).
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#E8DFD2] space-y-1">
                <span className="font-bold text-stone-900 block">Kacha / 9-Gaj Dhoti (8.2 Meters)</span>
                <p className="text-[11px] text-stone-500">
                  Extended ceremonial length for Panchakacham and traditional Vedic pleated draping style with back tuck.
                </p>
              </div>
            </div>
          </div>

          {/* 3. Sacred Purity Certification */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
            <div className="flex items-center gap-2 font-bold text-xs">
              <ShieldCheck size={16} className="text-emerald-600" />
              <span>100% Shuddha Vedic Weave Commitment</span>
            </div>
            <ul className="space-y-1 text-[11px] text-emerald-800">
              <li className="flex items-center gap-1.5">
                <Check size={13} className="text-emerald-600 shrink-0" />
                <span>Woven without animal fat or bone tallow starch sizing.</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Check size={13} className="text-emerald-600 shrink-0" />
                <span>Pure unbleached organic cotton and certified Ahimsa silk threads.</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Check size={13} className="text-emerald-600 shrink-0" />
                <span>Aroma-sealed packaging ensuring zero altar contamination.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-100 flex justify-end">
          <button
            onClick={onClose}
            className="btn-primary py-2 px-6 rounded-xl font-bold text-xs"
          >
            Got It, Close Guide
          </button>
        </div>
      </div>
    </div>
  );
}
