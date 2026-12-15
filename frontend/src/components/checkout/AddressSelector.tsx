'use client';

import React, { useState } from 'react';
import { MapPin, Plus, Check, Home, Building, Church, Edit2, Trash2 } from 'lucide-react';
import { useUserStore, SavedAddress } from '@/store/userStore';

interface AddressSelectorProps {
  selectedAddressId?: string;
  onSelectAddress: (addr: SavedAddress) => void;
  guestAddress?: Partial<SavedAddress>;
  onUpdateGuestAddress?: (addr: Partial<SavedAddress>) => void;
  isGuest?: boolean;
}

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

// Quick PIN code dictionary for auto-fill demo
const PINCODE_MAP: Record<string, { city: string; state: string }> = {
  '201301': { city: 'Noida', state: 'Uttar Pradesh' },
  '201304': { city: 'Noida', state: 'Uttar Pradesh' },
  '110001': { city: 'New Delhi', state: 'Delhi' },
  '110092': { city: 'East Delhi', state: 'Delhi' },
  '249201': { city: 'Rishikesh', state: 'Uttarakhand' },
  '221001': { city: 'Varanasi', state: 'Uttar Pradesh' },
  '400001': { city: 'Mumbai', state: 'Maharashtra' },
  '411001': { city: 'Pune', state: 'Maharashtra' },
  '560001': { city: 'Bengaluru', state: 'Karnataka' },
  '500001': { city: 'Hyderabad', state: 'Telangana' },
  '700001': { city: 'Kolkata', state: 'West Bengal' },
  '302001': { city: 'Jaipur', state: 'Rajasthan' },
  '380001': { city: 'Ahmedabad', state: 'Gujarat' },
};

export function AddressSelector({
  selectedAddressId,
  onSelectAddress,
  guestAddress,
  onUpdateGuestAddress,
  isGuest = false,
}: AddressSelectorProps) {
  const { user, addresses, addAddress, setDefaultAddress } = useUserStore();
  const [isAddingNew, setIsAddingNew] = useState<boolean>(addresses.length === 0);
  const [pinError, setPinError] = useState<string | null>(null);

  // Form for new address (clean dynamic defaults, no hardcoded user)
  const [newAddr, setNewAddr] = useState<Omit<SavedAddress, 'id'>>({
    label: 'Home',
    fullName: user?.name || '',
    phone: user?.phone ? user.phone.replace('+91', '').trim() : '',
    line1: '',
    line2: '',
    city: '',
    state: 'Uttar Pradesh',
    pincode: '',
    landmark: '',
    isDefault: addresses.length === 0,
  });

  // Sync with user name & phone when user logs in
  React.useEffect(() => {
    if (user) {
      setNewAddr((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || '',
        phone: prev.phone || (user.phone ? user.phone.replace('+91', '').trim() : ''),
      }));
    }
  }, [user]);

  const handlePincodeChange = (pincode: string) => {
    const cleaned = pincode.replace(/\D/g, '').slice(0, 6);
    if (cleaned.length === 6) {
      if (PINCODE_MAP[cleaned]) {
        setNewAddr((prev) => ({
          ...prev,
          pincode: cleaned,
          city: PINCODE_MAP[cleaned].city,
          state: PINCODE_MAP[cleaned].state,
        }));
        setPinError(null);
      } else {
        setNewAddr((prev) => ({ ...prev, pincode: cleaned }));
        setPinError(null);
      }
    } else {
      setNewAddr((prev) => ({ ...prev, pincode: cleaned }));
      if (cleaned.length > 0 && cleaned.length < 6) {
        setPinError('PIN code must be 6 digits');
      } else {
        setPinError(null);
      }
    }
  };

  const handleSaveNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.line1.trim() || newAddr.pincode.length !== 6) {
      setPinError('Please enter street address and a valid 6-digit PIN code.');
      return;
    }

    const created = addAddress(newAddr);
    onSelectAddress(created);
    setIsAddingNew(false);
  };

  const getLabelIcon = (label: string) => {
    switch (label) {
      case 'Home':
        return <Home size={14} className="text-[#8F1D21]" />;
      case 'Office':
        return <Building size={14} className="text-[#8F1D21]" />;
      case 'Mandir':
        return <Church size={14} className="text-[#8F1D21]" />;
      default:
        return <MapPin size={14} className="text-[#8F1D21]" />;
    }
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2] shadow-2xs space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-stone-100">
        <div className="flex items-center gap-2">
          <MapPin size={18} className="text-[#8F1D21]" />
          <h3 className="font-serif font-bold text-stone-900 text-sm sm:text-base">
            2. Delivery & Venue Address
          </h3>
        </div>
        {!isAddingNew && !isGuest && (
          <button
            type="button"
            onClick={() => setIsAddingNew(true)}
            className="text-xs font-bold text-[#8F1D21] hover:underline flex items-center gap-1"
          >
            <Plus size={14} />
            <span>Add New Address</span>
          </button>
        )}
      </div>

      {/* Saved Addresses Cards (Radio) */}
      {!isGuest && !isAddingNew && (
        <div className="space-y-2.5">
          {addresses.map((addr) => {
            const isSelected = selectedAddressId === addr.id;
            return (
              <div
                key={addr.id}
                onClick={() => onSelectAddress(addr)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                  isSelected
                    ? 'border-[#8F1D21] bg-[#FAF7F0] shadow-xs'
                    : 'border-stone-200 hover:border-[#D4AF37] bg-white'
                }`}
              >
                <div className="pt-0.5">
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      isSelected
                        ? 'border-[#8F1D21] bg-[#8F1D21]'
                        : 'border-stone-300 bg-white'
                    }`}
                  >
                    {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>

                <div className="flex-1 min-w-0 text-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="flex items-center gap-1 font-bold text-stone-800 bg-white px-2 py-0.5 rounded-md border border-stone-200">
                      {getLabelIcon(addr.label)}
                      {addr.label}
                    </span>
                    {addr.isDefault && (
                      <span className="text-[10px] font-semibold text-[#16A34A] bg-emerald-50 px-1.5 py-0.5 rounded-sm">
                        Default
                      </span>
                    )}
                    <span className="font-medium text-stone-600 truncate">
                      {addr.fullName} • {addr.phone}
                    </span>
                  </div>

                  <p className="text-stone-700 leading-relaxed">
                    {addr.line1}
                    {addr.line2 ? `, ${addr.line2}` : ''}, {addr.city}, {addr.state} —{' '}
                    <strong className="text-stone-900">{addr.pincode}</strong>
                  </p>
                  {addr.landmark && (
                    <p className="text-stone-500 text-[11px] mt-0.5">
                      Landmark: {addr.landmark}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add New Address Form */}
      {(isAddingNew || isGuest) && (
        <div className="space-y-3 pt-2 text-xs">
          <div className="flex items-center justify-between font-bold text-stone-800">
            <span>Enter Address Details</span>
            {isAddingNew && !isGuest && (
              <button
                type="button"
                onClick={() => setIsAddingNew(false)}
                className="text-stone-500 hover:text-stone-800 text-xs"
              >
                Cancel
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(['Home', 'Office', 'Mandir', 'Other'] as const).map((lbl) => (
              <button
                key={lbl}
                type="button"
                onClick={() => setNewAddr((prev) => ({ ...prev, label: lbl }))}
                className={`py-1.5 px-3 rounded-lg border font-semibold flex items-center justify-center gap-1.5 transition-all ${
                  newAddr.label === lbl
                    ? 'border-[#8F1D21] bg-[#FAF7F0] text-[#8F1D21]'
                    : 'border-stone-200 bg-white text-stone-600'
                }`}
              >
                {getLabelIcon(lbl)}
                <span>{lbl}</span>
              </button>
            ))}
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">
              House / Flat / Pooja Mandir Details *
            </label>
            <input
              type="text"
              required
              value={newAddr.line1}
              onChange={(e) => setNewAddr((prev) => ({ ...prev, line1: e.target.value }))}
              placeholder="e.g. Flat 402, Shanti Kunj, Near Shiv Mandir"
              className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium"
            />
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">
              Street / Colony / Area (Optional)
            </label>
            <input
              type="text"
              value={newAddr.line2 || ''}
              onChange={(e) => setNewAddr((prev) => ({ ...prev, line2: e.target.value }))}
              placeholder="e.g. Sector 15 / Temple Road"
              className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-stone-700 mb-1">PIN Code *</label>
              <input
                type="text"
                required
                maxLength={6}
                value={newAddr.pincode}
                onChange={(e) => handlePincodeChange(e.target.value)}
                placeholder="201301"
                className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-bold"
              />
              {pinError && <p className="text-[#8F1D21] text-[10px] mt-1">{pinError}</p>}
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">City *</label>
              <input
                type="text"
                required
                value={newAddr.city}
                onChange={(e) => setNewAddr((prev) => ({ ...prev, city: e.target.value }))}
                className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">State *</label>
              <select
                value={newAddr.state}
                onChange={(e) => setNewAddr((prev) => ({ ...prev, state: e.target.value }))}
                className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-semibold"
              >
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">
              Landmark (Optional)
            </label>
            <input
              type="text"
              value={newAddr.landmark || ''}
              onChange={(e) => setNewAddr((prev) => ({ ...prev, landmark: e.target.value }))}
              placeholder="e.g. Near Big Banyan Tree or Main Ghat Gate"
              className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="set-default-check"
              checked={newAddr.isDefault}
              onChange={(e) => setNewAddr((prev) => ({ ...prev, isDefault: e.target.checked }))}
              className="accent-[#8F1D21]"
            />
            <label htmlFor="set-default-check" className="text-stone-700 font-medium">
              Save as my default sacred address
            </label>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleSaveNewAddress}
              className="btn-primary text-xs py-2 px-5 rounded-xl font-bold"
            >
              Save Address & Use
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
