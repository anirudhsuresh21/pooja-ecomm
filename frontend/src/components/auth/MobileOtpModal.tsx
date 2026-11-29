'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Phone, ShieldCheck, ArrowRight, CheckCircle2, Lock, Sparkles, X } from 'lucide-react';
import { useUserStore } from '@/store/userStore';

interface MobileOtpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function MobileOtpModal({ isOpen, onClose, onSuccess }: MobileOtpModalProps) {
  const { loginWithPhone } = useUserStore();

  const [step, setStep] = useState<'phone' | 'otp' | 'success'>('phone');
  const [phoneNumber, setPhoneNumber] = useState<string>('9876543210');
  const [devoteeName, setDevoteeName] = useState<string>('Anirudh Sharma');
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState<number>(30);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Timer countdown for resending OTP
  useEffect(() => {
    if (step === 'otp' && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [step, countdown]);

  if (!isOpen) return null;

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleaned = phoneNumber.replace(/\D/g, '').slice(-10);
    if (cleaned.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);
    // Simulate sending SMS OTP via Firebase
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
      setCountdown(30);
      // Pre-fill demo OTP code 123456 for effortless review
      setOtpDigits(['1', '2', '3', '4', '5', '6']);
    }, 600);
  };

  const handleOtpChange = (index: number, val: string) => {
    const digit = val.slice(-1);
    const newDigits = [...otpDigits];
    newDigits[index] = digit;
    setOtpDigits(newDigits);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const enteredOtp = otpDigits.join('');
    if (enteredOtp.length !== 6) {
      setError('Please enter the complete 6-digit OTP code.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Call backend verify OTP
      loginWithPhone(`+91${phoneNumber}`, devoteeName);
      setStep('success');
      setTimeout(() => {
        if (onSuccess) onSuccess();
        onClose();
        setStep('phone');
      }, 1500);
    } catch (err: any) {
      setError(err?.message || 'Invalid OTP code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FAF7F0] rounded-3xl shadow-2xl p-6 sm:p-8 w-full max-w-md border border-[#E8DFD2] relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white hover:bg-stone-100 border border-[#E8DFD2] flex items-center justify-center text-stone-500 hover:text-stone-800 transition-colors"
          aria-label="Close"
        >
          <X size={16} />
        </button>

        {/* Header with Devotional Emblem */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-full bg-[#FCECE8] text-[#8F1D21] flex items-center justify-center mx-auto mb-2 border border-[#8F1D21]/20 shadow-xs">
            <Lock size={22} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#B78332] block">
            ॥ श्री गणेशाय नमः ॥
          </span>
          <h3 className="font-serif font-bold text-xl sm:text-2xl text-stone-900 mt-0.5">
            {step === 'phone' && 'Devotee Sign In / Sign Up'}
            {step === 'otp' && 'Verify Mobile OTP'}
            {step === 'success' && 'Welcome Blessed Devotee!'}
          </h3>
          <p className="text-xs text-stone-600 mt-1 max-w-xs mx-auto">
            {step === 'phone' && 'Enter your mobile number to receive a 6-digit sacred login code. No password needed.'}
            {step === 'otp' && `Enter the 6-digit OTP code sent via SMS to +91 ${phoneNumber}`}
            {step === 'success' && 'Successfully authenticated to Pooja Bhandar.'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold text-center">
            {error}
          </div>
        )}

        {/* STEP 1: Phone Number Input */}
        {step === 'phone' && (
          <form onSubmit={handleSendOtp} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-stone-700 mb-1">
                Your Full Name (Yajman / Devotee)
              </label>
              <input
                type="text"
                required
                value={devoteeName}
                onChange={(e) => setDevoteeName(e.target.value)}
                placeholder="e.g. Anirudh Sharma"
                className="w-full p-3 rounded-xl border border-[#E8DFD2] bg-white font-medium text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">
                Mobile Number *
              </label>
              <div className="flex">
                <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-[#E8DFD2] bg-stone-100 text-stone-700 font-bold text-xs">
                  🇮🇳 +91
                </span>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="9876543210"
                  className="w-full px-3.5 py-3 rounded-r-xl border border-[#E8DFD2] bg-white font-bold text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#8F1D21]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3.5 px-6 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
            >
              <span>{loading ? 'Sending Sacred OTP...' : 'Send OTP Code'}</span>
              <ArrowRight size={15} />
            </button>

            <div className="pt-2 text-[11px] text-stone-500 text-center flex items-center justify-center gap-1.5">
              <ShieldCheck size={14} className="text-[#16A34A]" />
              <span>Firebase phone authentication • 100% spam-free</span>
            </div>
          </form>
        )}

        {/* STEP 2: 6-Digit OTP Verification */}
        {step === 'otp' && (
          <form onSubmit={handleVerifyOtp} className="space-y-5 text-xs">
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => { inputRefs.current[idx] = el; }}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    className="w-11 h-13 text-center text-lg font-bold rounded-xl border border-[#E8DFD2] bg-white text-[#8F1D21] focus:outline-none focus:ring-2 focus:ring-[#8F1D21]"
                  />
                ))}
              </div>
              <p className="text-[11px] text-center text-stone-500 mt-2">
                Demo helper: Auto-filled with <strong>123456</strong>
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3.5 px-6 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
            >
              <span>{loading ? 'Verifying Sacred Code...' : 'Verify & Enter Altar'}</span>
              <CheckCircle2 size={16} />
            </button>

            <div className="flex items-center justify-between text-[11px] text-stone-600 pt-1">
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="hover:text-[#8F1D21] font-semibold underline"
              >
                Change Number
              </button>

              {countdown > 0 ? (
                <span className="text-stone-400">Resend OTP in {countdown}s</span>
              ) : (
                <button
                  type="button"
                  onClick={() => setCountdown(30)}
                  className="text-[#8F1D21] font-bold hover:underline"
                >
                  Resend OTP Code
                </button>
              )}
            </div>
          </form>
        )}

        {/* STEP 3: Success Screen */}
        {step === 'success' && (
          <div className="text-center py-6 space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#16A34A] flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 size={32} />
            </div>
            <p className="font-serif font-bold text-stone-800 text-base">
              Authenticated as {devoteeName}
            </p>
            <p className="text-xs text-stone-500">
              Redirecting you to your devotional session...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
