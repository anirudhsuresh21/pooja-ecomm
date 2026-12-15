'use client';

import React from 'react';
import { User, Phone, Mail } from 'lucide-react';

interface CustomerInformationFormProps {
  fullName: string;
  phone: string;
  email: string;
  onChangeName: (val: string) => void;
  onChangePhone: (val: string) => void;
  onChangeEmail: (val: string) => void;
  disabled?: boolean;
}

export function CustomerInformationForm({
  fullName,
  phone,
  email,
  onChangeName,
  onChangePhone,
  onChangeEmail,
  disabled = false,
}: CustomerInformationFormProps) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2] shadow-2xs space-y-4">
      <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
        <User size={18} className="text-[#8F1D21]" />
        <h3 className="font-serif font-bold text-stone-900 text-sm sm:text-base">
          1. Customer Information
        </h3>
        <span className="ml-auto text-[11px] text-stone-400 font-medium">Required for order tracking</span>
      </div>

      <div className="space-y-3 text-xs">
        <div>
          <label className="block font-bold text-stone-700 mb-1">
            Full Name (Yajman / Devotee) *
          </label>
          <div className="relative">
            <input
              type="text"
              required
              disabled={disabled}
              value={fullName}
              onChange={(e) => onChangeName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
            />
            <User size={15} className="absolute left-3 top-3 text-stone-400" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold text-stone-700 mb-1">
              Mobile Number (WhatsApp Updates) *
            </label>
            <div className="relative flex">
              <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-[#E8DFD2] bg-stone-100 text-stone-600 font-bold text-xs">
                +91
              </span>
              <input
                type="tel"
                required
                maxLength={10}
                disabled={disabled}
                value={phone}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10);
                  onChangePhone(cleaned);
                }}
                placeholder="10-digit mobile number"
                className="w-full px-3 py-2.5 rounded-r-xl border border-[#E8DFD2] bg-[#FAF7F0] font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
              />
            </div>
            <span className="text-[10px] text-stone-500 mt-1 block">
              Used for delivery OTP & Muhurat call
            </span>
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">
              Email Address (Optional)
            </label>
            <div className="relative">
              <input
                type="email"
                disabled={disabled}
                value={email}
                onChange={(e) => onChangeEmail(e.target.value)}
                placeholder="devotee@example.com"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
              />
              <Mail size={15} className="absolute left-3 top-3 text-stone-400" />
            </div>
            <span className="text-[10px] text-stone-500 mt-1 block">
              For tax invoice & ritual certificates
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
