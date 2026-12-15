'use client';

import React, { useEffect, useState } from 'react';
import { QrCode, Copy, Check, ShieldCheck, ExternalLink, AlertCircle, Sparkles } from 'lucide-react';
import { getUpiConfig, scanUpiScreenshot } from '@/lib/api';
import { formatPrice } from '@/lib/mockData';
import { ImageKitUploadWidget } from '@/components/admin/ImageKitUploadWidget';

export interface UpiProofData {
  utrNumber: string;
  paidAmount: string;
  receiverUpiName: string;
  screenshotUrl: string;
}

interface UpiPaymentProofBoxProps {
  totalAmount: number;
  proof: UpiProofData;
  onChange: (next: UpiProofData) => void;
}

export function UpiPaymentProofBox({ totalAmount, proof, onChange }: UpiPaymentProofBoxProps) {
  const [upiConfig, setUpiConfig] = useState<{ merchantUpiId: string; merchantUpiName: string }>({
    merchantUpiId: 'poojabhandar@okaxis',
    merchantUpiName: 'Pooja Bhandar',
  });
  const [copied, setCopied] = useState(false);
  const [ocrScanning, setOcrScanning] = useState(false);
  const [ocrStatus, setOcrStatus] = useState<string | null>(null);

  const handleScreenshotUploaded = async (url: string) => {
    const nextProof = { ...proof, screenshotUrl: url };
    onChange(nextProof);
    if (!url) return;
    setOcrScanning(true);
    setOcrStatus(null);
    try {
      const res = await scanUpiScreenshot(url);
      const ext = res?.extracted;
      if (ext?.success) {
        onChange({
          ...nextProof,
          utrNumber: ext.utrNumber || nextProof.utrNumber,
          paidAmount: ext.amount ? String(ext.amount) : nextProof.paidAmount,
          receiverUpiName: ext.receiverName || ext.receiverUpiId || nextProof.receiverUpiName,
        });
        setOcrStatus(
          ext.amount || ext.utrNumber
            ? `OCR detected${ext.amount ? ` ₹${ext.amount}` : ''}${ext.utrNumber ? ` • UTR ${ext.utrNumber}` : ''}`
            : 'Screenshot attached; please verify UTR & amount below.'
        );
      }
    } catch {
      setOcrStatus('Screenshot attached; please confirm UTR & amount below.');
    } finally {
      setOcrScanning(false);
    }
  };

  useEffect(() => {
    getUpiConfig()
      .then((res) => {
        if (res?.merchantUpiId) {
          setUpiConfig({
            merchantUpiId: res.merchantUpiId,
            merchantUpiName: res.merchantUpiName || 'Pooja Bhandar',
          });
        }
      })
      .catch(() => {});
  }, []);

  const upiUri = `upi://pay?pa=${encodeURIComponent(upiConfig.merchantUpiId)}&pn=${encodeURIComponent(
    upiConfig.merchantUpiName
  )}&am=${totalAmount.toFixed(2)}&cu=INR&tn=${encodeURIComponent('Pooja Bhandar Order')}`;

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(upiConfig.merchantUpiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-white rounded-3xl border border-[#EED6B3] p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-[#EED6B3]/70 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#FFF9EF] border border-[#EED6B3] flex items-center justify-center text-[#B75A22]">
            <QrCode size={18} />
          </div>
          <div>
            <h4 className="font-serif font-bold text-sm sm:text-base text-[#201B19]">
              Scan & Pay via UPI QR
            </h4>
            <p className="text-[11px] text-[#706862]">
              Pay exact amount & submit UTR for instant pre-verification
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-[#B75A22] bg-[#FFF9EF] border border-[#EED6B3] px-2.5 py-1 rounded-full">
          {formatPrice(totalAmount)}
        </span>
      </div>

      {/* QR Code & Merchant UPI Info */}
      <div className="flex flex-col sm:flex-row items-center gap-4 bg-[#FFF9EF] p-4 rounded-2xl border border-[#EED6B3]">
        <div className="bg-white p-2 rounded-xl border border-[#EED6B3] shrink-0 shadow-2xs">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={qrImageUrl}
            alt={`UPI QR for ${upiConfig.merchantUpiName}`}
            width={140}
            height={140}
            className="w-[130px] h-[130px] object-contain"
          />
        </div>

        <div className="flex-1 space-y-2 text-center sm:text-left min-w-0">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#B75A22] block">
              Receiver Name
            </span>
            <p className="font-serif font-bold text-sm text-[#201B19] truncate">
              {upiConfig.merchantUpiName}
            </p>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#706862] block">
              UPI ID
            </span>
            <div className="inline-flex items-center gap-1.5 bg-white border border-[#EED6B3] px-2.5 py-1 rounded-lg text-xs font-mono text-[#201B19]">
              <span className="truncate max-w-[170px]">{upiConfig.merchantUpiId}</span>
              <button
                type="button"
                onClick={handleCopy}
                className="text-[#B75A22] hover:text-[#934317] cursor-pointer"
                title="Copy UPI ID"
              >
                {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
              </button>
            </div>
          </div>

          <a
            href={upiUri}
            className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#B75A22] hover:underline"
          >
            <span>Open in GPay / PhonePe / Paytm</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {/* Structured Proof Inputs */}
      <div className="space-y-3 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold text-[#5C4E46] mb-1">
              UTR / Transaction Ref No. *
            </label>
            <input
              type="text"
              required
              value={proof.utrNumber}
              onChange={(e) => onChange({ ...proof, utrNumber: e.target.value })}
              placeholder="e.g. 432918475612"
              className="w-full px-3 py-2 rounded-xl border border-[#EED6B3] bg-[#FFF9EF] focus:bg-white focus:outline-none focus:border-[#B75A22]"
            />
          </div>

          <div>
            <label className="block font-bold text-[#5C4E46] mb-1">
              Amount Paid (₹) *
            </label>
            <input
              type="number"
              required
              min={1}
              step="0.01"
              value={proof.paidAmount}
              onChange={(e) => onChange({ ...proof, paidAmount: e.target.value })}
              placeholder={String(totalAmount)}
              className="w-full px-3 py-2 rounded-xl border border-[#EED6B3] bg-[#FFF9EF] focus:bg-white focus:outline-none focus:border-[#B75A22]"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold text-[#5C4E46] mb-1">
            Receiver UPI Name (as shown in your UPI app) *
          </label>
          <input
            type="text"
            required
            value={proof.receiverUpiName}
            onChange={(e) => onChange({ ...proof, receiverUpiName: e.target.value })}
            placeholder={`e.g. ${upiConfig.merchantUpiName}`}
            className="w-full px-3 py-2 rounded-xl border border-[#EED6B3] bg-[#FFF9EF] focus:bg-white focus:outline-none focus:border-[#B75A22]"
          />
        </div>

        <div>
          <label className="block font-bold text-[#5C4E46] mb-1">
            Payment Screenshot (Auto-scans with Tesseract OCR)
          </label>
          <ImageKitUploadWidget
            label="Upload UPI Payment Screenshot"
            initialUrl={proof.screenshotUrl}
            onUploadSuccess={handleScreenshotUploaded}
          />
          {ocrScanning && (
            <p className="mt-1.5 text-[11px] font-semibold text-[#B75A22] flex items-center gap-1.5 animate-pulse">
              <Sparkles size={12} /> Scanning screenshot with Tesseract OCR...
            </p>
          )}
          {!ocrScanning && ocrStatus && (
            <p className="mt-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
              ✓ {ocrStatus}
            </p>
          )}
        </div>

        <div className="flex items-start gap-2 text-[11px] text-[#706862] bg-[#FFF9EF] p-2.5 rounded-xl border border-[#EED6B3]">
          <ShieldCheck size={14} className="text-[#B75A22] shrink-0 mt-0.5" />
          <span>
            Our system automatically pre-checks your paid amount, receiver UPI name, and unique UTR before our team gives final approval.
          </span>
        </div>

        {proof.paidAmount && Number(proof.paidAmount) !== totalAmount && (
          <div className="flex items-center gap-1.5 text-[11px] text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl">
            <AlertCircle size={13} className="shrink-0" />
            <span>
              Entered amount (₹{proof.paidAmount}) differs from order total ({formatPrice(totalAmount)}). It will be flagged for manual review.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
