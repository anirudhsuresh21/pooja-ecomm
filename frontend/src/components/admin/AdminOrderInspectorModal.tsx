'use client';

import React, { useState, useEffect } from 'react';
import {
  Package,
  Printer,
  X,
  Users,
  Copy,
  Phone,
  MessageSquare,
  Truck,
  CheckCircle,
  RefreshCw,
  FileText,
  CreditCard,
} from 'lucide-react';
import { formatPrice } from '@/lib/mockData';

interface AdminOrderInspectorModalProps {
  order: any | null;
  onClose: () => void;
  onSave: (
    orderId: string,
    payload: {
      status: string;
      paymentStatus: string;
      courierPartner: string;
      trackingNumber: string;
      adminNotes: string;
    }
  ) => Promise<void>;
}

export function AdminOrderInspectorModal({
  order,
  onClose,
  onSave,
}: AdminOrderInspectorModalProps) {
  const [status, setStatus] = useState('Confirmed');
  const [paymentStatus, setPaymentStatus] = useState('Paid');
  const [carrier, setCarrier] = useState('Blue Dart Express');
  const [tracking, setTracking] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (order) {
      setStatus(order.status || 'Confirmed');
      setPaymentStatus(order.paymentStatus || 'Paid');
      setCarrier(order.courierPartner || 'Blue Dart Express');
      setTracking(order.trackingNumber || '');
      setNotes(order.adminNotes || '');
      setNotice(null);
    }
  }, [order]);

  if (!order) return null;

  const orderId = order.orderNumber || order.id || order._id;
  const totalAmount = order.pricing?.finalTotal ?? order.total ?? 0;

  const handleSave = async () => {
    setSaving(true);
    setNotice(null);
    try {
      await onSave(orderId, {
        status,
        paymentStatus,
        courierPartner: carrier,
        trackingNumber: tracking,
        adminNotes: notes,
      });
      setNotice('Order status, payment verification & tracking synced to backend.');
      setTimeout(() => setNotice(null), 3500);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl border border-[#E8DFD2] overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-[#FAF7F0] px-6 py-4 border-b border-[#E8DFD2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#431217] text-[#E5B56A] flex items-center justify-center">
              <Package size={19} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-serif font-bold text-lg text-[#201B19]">
                  Order Inspector · #{orderId}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FAF7F0] text-[#68171B]">
                  {status}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    paymentStatus === 'Paid'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {paymentStatus === 'Paid' ? '✓ Payment Verified' : `Payment: ${paymentStatus}`}
                </span>
              </div>
              <p className="text-xs text-[#7C6F66]">
                Placed on {order.date || (order.createdAt ? new Date(order.createdAt).toISOString().split('T')[0] : 'Today')} · RBAC Admin Dossier
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="p-2 rounded-xl border border-[#E8DFD2] text-[#5C4E46] hover:text-[#68171B] bg-white cursor-pointer"
              title="Print Packing Slip"
            >
              <Printer size={16} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#EFE7DB] hover:bg-[#E4D7C5] text-[#201B19] flex items-center justify-center cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 max-h-[75vh] overflow-y-auto">
          {/* Left */}
          <div className="md:col-span-7 space-y-5">
            <div className="bg-[#FAF7F0] rounded-2xl p-4 border border-[#E8DFD2] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#68171B] uppercase tracking-wider flex items-center gap-1.5">
                  <Users size={13} /> Devotee Customer Details
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#8C7E74] text-[10px] uppercase font-bold block">Full Name</span>
                  <span className="font-bold text-[#201B19] text-sm">
                    {order.customer?.name || 'Devotee'}
                  </span>
                </div>
                <div>
                  <span className="text-[#8C7E74] text-[10px] uppercase font-bold block">Mobile Phone</span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono font-bold text-[#201B19]">
                      {order.customer?.phone || 'N/A'}
                    </span>
                    {order.customer?.phone && (
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(order.customer.phone);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 1800);
                        }}
                        className="p-1 rounded hover:bg-[#E8DFD2] text-[#7C6F66] cursor-pointer"
                      >
                        <Copy size={12} />
                      </button>
                    )}
                  </div>
                  {copied && <span className="text-[10px] text-emerald-700 font-bold">Copied</span>}
                </div>
              </div>

              <div className="text-xs border-t border-[#E8DFD2] pt-2.5">
                <span className="text-[#8C7E74] text-[10px] uppercase font-bold block mb-1">
                  Delivery Address
                </span>
                <p className="text-[#3C312B]">
                  {order.shippingAddress?.line1 || order.address || 'Standard Delivery Address'}
                  {order.shippingAddress?.city && `, ${order.shippingAddress.city}`}
                  {order.shippingAddress?.state && `, ${order.shippingAddress.state}`}
                  {order.shippingAddress?.pincode && ` - ${order.shippingAddress.pincode}`}
                </p>
              </div>

              {order.customer?.phone && (
                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={`tel:${order.customer.phone}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#E8DFD2] text-xs font-semibold text-[#3C312B] hover:border-[#68171B]"
                  >
                    <Phone size={12} /> Call Devotee
                  </a>
                  <a
                    href={`https://wa.me/91${order.customer.phone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800"
                  >
                    <MessageSquare size={12} /> WhatsApp
                  </a>
                </div>
              )}
            </div>

            {/* Line Items */}
            <div className="space-y-2">
              <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-[#7C6F66]">
                Line Items ({order.items?.length || 1})
              </h4>
              <div className="divide-y divide-[#FAF7F0] border border-[#E8DFD2] rounded-2xl overflow-hidden bg-white text-xs">
                {(order.items || []).map((it: any, idx: number) => {
                  const details = it.details || {};
                  return (
                    <div key={idx} className="p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-bold text-[#201B19]">{it.name}</p>
                          <p className="text-[11px] text-[#8C7E74]">Unit: {formatPrice(it.price || 0)}</p>
                        </div>
                        <div className="text-right">
                          <span className="font-semibold text-[#5C4E46] block">Qty: {it.qty || it.quantity || 1}</span>
                          <span className="font-bold text-[#68171B]">
                            {formatPrice((it.price || 0) * (it.qty || it.quantity || 1))}
                          </span>
                        </div>
                      </div>
                      {(details.preferredLanguage || details.panditPreference || details.poojaDate) && (
                        <div className="p-2.5 rounded-xl bg-[#FAF7F0] border border-[#E8DFD2] text-[11px] space-y-1 text-[#3C312B]">
                          {details.poojaDate && (
                            <div>
                              <strong>Pooja Date/Time:</strong> {details.poojaDate} {details.poojaTime || ''}
                            </div>
                          )}
                          {details.preferredLanguage && (
                            <div>
                              <strong>Preferred Pandit Language:</strong> {details.preferredLanguage}
                            </div>
                          )}
                          {details.panditPreference && (
                            <div>
                              <strong>Pandit Preference:</strong>{' '}
                              {details.panditPreference === 'preferred' && details.selectedPandit
                                ? `Preferred — ${details.selectedPandit.name}`
                                : details.panditPreference === 'assign'
                                ? 'Assign Available Pandit'
                                : 'No Pandit Required'}
                            </div>
                          )}
                          {Array.isArray(details.selectedFlowers) && details.selectedFlowers.length > 0 && (
                            <div>
                              <strong>Selected Flowers:</strong>{' '}
                              {details.selectedFlowers.map((f: any) => `${f.name} (x${f.qty})`).join(', ')}
                            </div>
                          )}
                          {Array.isArray(details.extraSamagri) && details.extraSamagri.length > 0 && (
                            <div>
                              <strong>Extra Samagri:</strong>{' '}
                              {details.extraSamagri.map((e: any) => `${e.name} (x${e.qty})`).join(', ')}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#FAF7F0] p-4 rounded-2xl border border-[#E8DFD2] space-y-1 text-xs">
              <div className="flex justify-between font-serif font-bold text-sm text-[#201B19]">
                <span>Total Order Value</span>
                <span className="text-[#68171B]">{formatPrice(totalAmount)}</span>
              </div>
              <div className="flex justify-between text-[11px] text-[#7C6F66]">
                <span>Payment Method</span>
                <span>{order.paymentMethod || 'Online UPI'}</span>
              </div>
            </div>
          </div>

          {/* Right: Fulfillment & Payment Verification */}
          <div className="md:col-span-5 space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-[#E8DFD2] space-y-4">
              <div className="flex items-center gap-2 border-b border-[#FAF7F0] pb-2">
                <Truck size={16} className="text-[#68171B]" />
                <h4 className="font-serif font-bold text-sm text-[#201B19]">
                  Fulfillment & Payment Controls
                </h4>
              </div>

              {notice && (
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle size={14} className="shrink-0" />
                  <span>{notice}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#5C4E46] mb-1">
                  Fulfillment Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-white text-xs font-semibold text-[#201B19] focus:outline-none focus:ring-2 focus:ring-[#68171B]"
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Packed">Packed</option>
                  <option value="Dispatched">Dispatched</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5C4E46] mb-1 flex items-center gap-1">
                  <CreditCard size={12} /> Payment Verification Status
                </label>
                <select
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-white text-xs font-semibold text-[#201B19] focus:outline-none focus:ring-2 focus:ring-[#68171B]"
                >
                  <option value="Paid">Paid (Verified)</option>
                  <option value="Pending">Pending Verification</option>
                  <option value="CashOnDelivery">Cash On Delivery</option>
                  <option value="Refunded">Refunded</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5C4E46] mb-1">
                  Courier Partner
                </label>
                <select
                  value={carrier}
                  onChange={(e) => setCarrier(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-white text-xs text-[#201B19] focus:outline-none focus:ring-2 focus:ring-[#68171B]"
                >
                  <option value="Blue Dart Express">Blue Dart Express</option>
                  <option value="Delhivery Surface">Delhivery Surface</option>
                  <option value="DTDC Priority">DTDC Priority</option>
                  <option value="Pooja Bhandar Dawn Fleet">Pooja Bhandar Dawn Fleet</option>
                  <option value="Local Temple Seva">Local Temple Seva</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5C4E46] mb-1">
                  AWB / Tracking Number
                </label>
                <input
                  type="text"
                  value={tracking}
                  onChange={(e) => setTracking(e.target.value)}
                  placeholder="e.g. BLUEDART-98421034"
                  className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#68171B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5C4E46] mb-1">
                  Admin Remarks
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Packing or delivery remarks..."
                  className="w-full px-3 py-2 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#68171B]"
                />
              </div>

              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="w-full bg-[#8F1D21] hover:bg-[#68171B] text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    <span>Saving to Database...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle size={14} />
                    <span>Save & Sync Live</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="w-full py-2.5 rounded-xl border border-[#E8DFD2] bg-white text-[#3C312B] hover:border-[#68171B] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText size={14} className="text-[#68171B]" />
              <span>Print Tax Invoice</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
