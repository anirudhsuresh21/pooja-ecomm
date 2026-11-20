'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import {
  Star,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  X,
  Award,
  BookOpen,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { pandits, formatPrice } from '@/lib/mockData';
import type { Pandit } from '@/lib/mockData';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';
import { PageHeader } from '@/components/common/PageHeader';

function PanditBookingContent() {
  const searchParams = useSearchParams();
  const { lang } = useLangStore();

  const preselectedId = searchParams.get('selected');
  const [selectedPandit, setSelectedPandit] = useState<Pandit | null>(() => {
    return pandits.find((p) => p.id === preselectedId) || null;
  });

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(Boolean(preselectedId));
  const [selectedService, setSelectedService] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('07:00 AM - 09:00 AM');
  const [customerName, setCustomerName] = useState('Anirudh Sharma');
  const [customerPhone, setCustomerPhone] = useState('9876543210');
  const [ceremonyAddress, setCeremonyAddress] = useState('B-42, Sector 15, Noida');
  const [specialRequests, setSpecialRequests] = useState('');
  const [bookingConfirmedId, setBookingConfirmedId] = useState<string | null>(null);

  // Filter State for directory
  const [languageFilter, setLanguageFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  const filteredPandits = useMemo(() => {
    return pandits.filter((p) => {
      if (languageFilter !== 'all' && !p.languages.includes(languageFilter)) return false;
      if (locationFilter !== 'all' && !p.location.toLowerCase().includes(locationFilter.toLowerCase())) return false;
      return true;
    });
  }, [languageFilter, locationFilter]);

  const handleOpenBooking = (pandit: Pandit) => {
    setSelectedPandit(pandit);
    setSelectedService(pandit.availableServices[0]?.name || '');
    setBookingConfirmedId(null);
    setIsModalOpen(true);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPandit || !selectedService || !bookingDate || !customerName || !customerPhone) {
      alert('Please fill in all mandatory fields.');
      return;
    }

    const bookingId = `PB-BK-${Date.now().toString().slice(-6)}`;
    const newBooking = {
      bookingId,
      panditId: selectedPandit.id,
      panditName: selectedPandit.name,
      service: selectedService,
      date: bookingDate,
      timeSlot,
      location: ceremonyAddress,
      customerName,
      customerPhone,
      specialRequests,
      status: 'confirmed',
      bookedAt: new Date().toISOString(),
    };

    // Save to localStorage 'pb-bookings'
    const existing = JSON.parse(localStorage.getItem('pb-bookings') || '[]');
    localStorage.setItem('pb-bookings', JSON.stringify([newBooking, ...existing]));

    setBookingConfirmedId(bookingId);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0]">
      <PageHeader
        breadcrumbs={[
          { label: 'Book a Pandit', href: '/pandits' },
        ]}
        badge="VERIFIED VEDIC ACHARYAS"
        title={t('section.bookPandit', lang)}
        subtitle="Connect with experienced, background-verified Vedic Pandits for Griha Pravesh, Satyanarayan Vrat, Vivah ceremonies, Rudrabhishek, and festival rituals."
        rightAction={
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-[#E8DFD2] px-3.5 py-1.5 rounded-full text-xs text-[#8F1D21] font-medium shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B78332]" />
            <span>100% Background Verified</span>
          </div>
        }
      />

      <div className="pb-container py-8 sm:py-10">

      {/* Directory Filter Bar */}
      <div className="bg-white p-4 rounded-xl border mb-8 flex flex-wrap items-center justify-between gap-4 text-xs shadow-sm" style={{ borderColor: 'var(--border)' }}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-bold text-stone-700">Filter By:</span>

          {/* Language filter */}
          <select
            value={languageFilter}
            onChange={(e) => setLanguageFilter(e.target.value)}
            className="p-1.5 rounded-lg border bg-stone-50 cursor-pointer"
          >
            <option value="all">All Languages</option>
            <option value="Hindi">Hindi</option>
            <option value="Sanskrit">Sanskrit</option>
            <option value="Tamil">Tamil</option>
            <option value="Telugu">Telugu</option>
            <option value="Gujarati">Gujarati</option>
            <option value="Marathi">Marathi</option>
          </select>

          {/* Location filter */}
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="p-1.5 rounded-lg border bg-stone-50 cursor-pointer"
          >
            <option value="all">All Locations</option>
            <option value="Varanasi">Varanasi</option>
            <option value="Ayodhya">Ayodhya</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Ahmedabad">Ahmedabad</option>
            <option value="Pune">Pune</option>
            <option value="Ujjain">Ujjain</option>
          </select>
        </div>

        <span className="text-stone-500 font-medium">
          Showing {filteredPandits.length} of {pandits.length} Verified Acharyas
        </span>
      </div>

      {/* Pandit Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPandits.map((pandit) => (
          <div
            key={pandit.id}
            className="bg-white rounded-2xl border p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-200"
            style={{ borderColor: 'var(--border)' }}
          >
            <div>
              {/* Header profile info */}
              <div className="flex items-start gap-3.5 mb-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[var(--gold)] shadow-sm shrink-0 bg-amber-50">
                  <Image
                    src={pandit.photo}
                    alt={pandit.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-base sm:text-lg truncate" style={{ color: 'var(--maroon)' }}>
                      {pandit.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-stone-500 mt-0.5">
                    <MapPin size={13} className="text-stone-400" />
                    <span>{pandit.location}</span>
                  </div>

                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex items-center text-amber-500">
                      <Star size={13} className="fill-amber-400 text-amber-400 mr-1" />
                      <span className="text-xs font-bold text-stone-800">{pandit.rating}</span>
                      <span className="text-[11px] text-stone-400 ml-1">({pandit.reviewCount})</span>
                    </div>
                    <span className="text-stone-300">•</span>
                    <span className="text-xs text-stone-600 flex items-center gap-1">
                      <Award size={13} className="text-stone-400" />
                      {pandit.experience}+ yrs exp
                    </span>
                  </div>
                </div>
              </div>

              {/* Bio */}
              <p className="text-xs text-stone-600 line-clamp-3 mb-4 leading-relaxed">
                {pandit.bio}
              </p>

              {/* Languages */}
              <div className="mb-3 text-xs">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
                  Languages:
                </span>
                <div className="flex flex-wrap gap-1">
                  {pandit.languages.map((l) => (
                    <span key={l} className="text-[11px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded">
                      {l}
                    </span>
                  ))}
                </div>
              </div>

              {/* Available Services */}
              <div className="mb-4 text-xs">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
                  Key Rituals & Poojas:
                </span>
                <div className="space-y-1">
                  {pandit.availableServices.slice(0, 3).map((s) => (
                    <div key={s.name} className="flex justify-between text-stone-700">
                      <span>• {s.name} ({s.duration})</span>
                      <span className="font-semibold text-[var(--saffron)]">{formatPrice(s.price)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Card Actions */}
            <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-stone-400 uppercase tracking-wide block">Starting Dakshina</span>
                <span className="text-lg font-bold" style={{ color: 'var(--saffron)' }}>
                  {formatPrice(pandit.pricePerPooja)}
                </span>
              </div>

              <button
                onClick={() => handleOpenBooking(pandit)}
                className="btn-primary text-xs py-2 px-4 font-semibold shadow-sm flex items-center gap-1.5"
              >
                <Calendar size={14} />
                <span>{t('pandit.book', lang)}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Dialog Modal */}
      {isModalOpen && selectedPandit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 p-1"
            >
              <X size={20} />
            </button>

            {bookingConfirmedId ? (
              /* Booking Success Confirmation State */
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="font-heading font-bold text-xl sm:text-2xl" style={{ color: 'var(--maroon)' }}>
                  {t('pandit.bookingConfirmed', lang)}
                </h3>
                <div className="p-4 rounded-xl bg-stone-50 border text-left text-xs sm:text-sm space-y-1.5">
                  <p><strong>Booking Reference:</strong> {bookingConfirmedId}</p>
                  <p><strong>Vedic Pandit:</strong> {selectedPandit.name}</p>
                  <p><strong>Ritual:</strong> {selectedService}</p>
                  <p><strong>Date & Time:</strong> {bookingDate} ({timeSlot})</p>
                  <p><strong>Yajman Name:</strong> {customerName}</p>
                  <p><strong>Address:</strong> {ceremonyAddress}</p>
                </div>

                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs text-left">
                  <strong className="block mb-0.5">⚠️ Demonstration Note:</strong>
                  {t('pandit.demoNote', lang)} In the live application, the Pandit receives SMS and WhatsApp alerts to confirm auspicious muhurat timing.
                </div>

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="btn-primary text-xs py-2.5 px-6 font-semibold"
                >
                  Close & View Pandits
                </button>
              </div>
            ) : (
              /* Booking Form */
              <form onSubmit={handleConfirmBooking} className="space-y-4 text-xs">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--saffron)] block">
                    Vedic Ceremony Booking
                  </span>
                  <h3 className="font-heading font-bold text-xl" style={{ color: 'var(--maroon)' }}>
                    Book with {selectedPandit.name}
                  </h3>
                  <p className="text-stone-500">{selectedPandit.location} • {selectedPandit.experience}+ Years Experience</p>
                </div>

                {/* Service Selection */}
                <div>
                  <label className="font-bold text-stone-700 block mb-1">
                    {t('pandit.selectService', lang)} *
                  </label>
                  <select
                    required
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full p-2.5 rounded-lg border bg-stone-50 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[var(--saffron)]"
                  >
                    {selectedPandit.availableServices.map((srv) => (
                      <option key={srv.name} value={srv.name}>
                        {srv.name} ({srv.duration}) — {formatPrice(srv.price)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date & Time Slot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-stone-700 block mb-1">
                      {t('pandit.selectDate', lang)} *
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full p-2 rounded-lg border bg-stone-50 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-stone-700 block mb-1">
                      {t('pandit.selectTime', lang)} *
                    </label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full p-2 rounded-lg border bg-stone-50 text-xs"
                    >
                      <option value="07:00 AM - 09:00 AM">Morning (07:00 AM - 09:00 AM)</option>
                      <option value="09:30 AM - 12:00 PM">Late Morning (09:30 AM - 12:00 PM)</option>
                      <option value="01:00 PM - 03:00 PM">Afternoon (01:00 PM - 03:00 PM)</option>
                      <option value="05:30 PM - 08:00 PM">Evening Aarti (05:30 PM - 08:00 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Customer Contact Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-stone-700 block mb-1">Yajman (Customer) Name *</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full p-2 rounded-lg border bg-stone-50 text-xs"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-stone-700 block mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full p-2 rounded-lg border bg-stone-50 text-xs"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="font-bold text-stone-700 block mb-1">Ceremony Venue Address *</label>
                  <input
                    type="text"
                    required
                    value={ceremonyAddress}
                    onChange={(e) => setCeremonyAddress(e.target.value)}
                    placeholder="House no., society, city, pincode"
                    className="w-full p-2 rounded-lg border bg-stone-50 text-xs"
                  />
                </div>

                {/* Special Requests */}
                <div>
                  <label className="font-bold text-stone-700 block mb-1">Gotra or Specific Shloka Needs (Optional)</label>
                  <textarea
                    rows={2}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Mention gotra or family rituals..."
                    className="w-full p-2 rounded-lg border bg-stone-50 text-xs resize-none"
                  />
                </div>

                {/* Notice */}
                <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
                  ⚠️ This is a simulated demo booking. No fee is collected online. Dakshina is payable directly upon ritual completion.
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn-primary w-full py-3 text-xs sm:text-sm font-bold shadow-md"
                >
                  Confirm Demo Booking
                </button>
              </form>
            )}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

export default function PanditsPage() {
  return (
    <Suspense fallback={<div className="pb-container py-16 text-center">Loading Pandits directory...</div>}>
      <PanditBookingContent />
    </Suspense>
  );
}
