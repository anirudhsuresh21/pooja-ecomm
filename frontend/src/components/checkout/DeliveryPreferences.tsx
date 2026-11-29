'use client';

import React from 'react';
import { Calendar, Clock, FileText, Sparkles } from 'lucide-react';

interface DeliveryPreferencesProps {
  preferredDate: string;
  preferredTimeSlot: string;
  deliveryInstructions: string;
  bookingNotes: string;
  onChangeDate: (val: string) => void;
  onChangeTimeSlot: (val: string) => void;
  onChangeDeliveryInstructions: (val: string) => void;
  onChangeBookingNotes: (val: string) => void;
  isCeremony?: boolean;
  isSubscription?: boolean;
}

export function DeliveryPreferences({
  preferredDate,
  preferredTimeSlot,
  deliveryInstructions,
  bookingNotes,
  onChangeDate,
  onChangeTimeSlot,
  onChangeDeliveryInstructions,
  onChangeBookingNotes,
  isCeremony = false,
  isSubscription = false,
}: DeliveryPreferencesProps) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2] shadow-2xs space-y-4">
      <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
        <Clock size={18} className="text-[#8F1D21]" />
        <h3 className="font-serif font-bold text-stone-900 text-sm sm:text-base">
          3. {isCeremony ? 'Muhurat & Ritual Preferences' : 'Delivery & Ritual Preferences'}
        </h3>
      </div>

      <div className="space-y-3 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold text-stone-700 mb-1">
              {isCeremony ? 'Ceremony Muhurat Date *' : isSubscription ? 'Subscription Start Date *' : 'Preferred Delivery Date'}
            </label>
            <div className="relative">
              <input
                type="date"
                required={isCeremony || isSubscription}
                value={preferredDate}
                onChange={(e) => onChangeDate(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
              />
              <Calendar size={15} className="absolute left-3 top-3 text-stone-400" />
            </div>
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">
              {isCeremony ? 'Auspicious Muhurat Window *' : 'Delivery Time Window'}
            </label>
            <div className="relative">
              <select
                value={preferredTimeSlot}
                onChange={(e) => onChangeTimeSlot(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
              >
                {isCeremony ? (
                  <>
                    <option value="Dawn Aarti (06:00 AM – 08:30 AM)">Dawn Aarti (06:00 AM – 08:30 AM)</option>
                    <option value="Morning Muhurat (07:00 AM – 09:30 AM)">Morning Muhurat (07:00 AM – 09:30 AM)</option>
                    <option value="Mid-Day Muhurat (10:30 AM – 01:00 PM)">Mid-Day Muhurat (10:30 AM – 01:00 PM)</option>
                    <option value="Afternoon Puja (02:30 PM – 05:00 PM)">Afternoon Puja (02:30 PM – 05:00 PM)</option>
                    <option value="Evening Sandhya (06:00 PM – 08:30 PM)">Evening Sandhya (06:00 PM – 08:30 PM)</option>
                  </>
                ) : (
                  <>
                    <option value="Dawn Harvest (06:00 AM – 07:30 AM)">Dawn Harvest (06:00 AM – 07:30 AM)</option>
                    <option value="Morning Aarti (07:30 AM – 10:00 AM)">Morning Aarti (07:30 AM – 10:00 AM)</option>
                    <option value="Standard Daytime (10:00 AM – 06:00 PM)">Standard Daytime (10:00 AM – 06:00 PM)</option>
                  </>
                )}
              </select>
              <Clock size={15} className="absolute left-3 top-3 text-stone-400" />
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div>
          <label className="block font-bold text-stone-700 mb-1">
            {isCeremony ? 'Devotee Gotra & Special Chanting Notes' : 'Sacred Handling / Altar Delivery Instructions'}
          </label>
          <div className="relative">
            <textarea
              rows={2}
              value={deliveryInstructions}
              onChange={(e) => onChangeDeliveryInstructions(e.target.value)}
              placeholder={
                isCeremony
                  ? 'e.g. Kashyap Gotra, please include special Sankalp for family health and new business...'
                  : 'e.g. Please ring bell twice and leave flowers basket outside mandir door...'
              }
              className="w-full p-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] font-medium text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
