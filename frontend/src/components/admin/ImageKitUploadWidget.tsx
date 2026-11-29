'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { UploadCloud, CheckCircle2, AlertCircle, X, Sparkles, Loader2 } from 'lucide-react';

interface ImageKitUploadWidgetProps {
  onUploadSuccess: (url: string) => void;
  folder?: string;
  label?: string;
  initialUrl?: string;
}

export function ImageKitUploadWidget({
  onUploadSuccess,
  folder = '/pooja-bhandar/uploads',
  label = 'Upload Image to ImageKit Cloud',
  initialUrl = '',
}: ImageKitUploadWidgetProps) {
  const [previewUrl, setPreviewUrl] = useState<string>(initialUrl);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file (PNG, JPG, WEBP).');
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setError('File size must be under 8MB.');
      return;
    }

    setError(null);
    setIsUploading(true);

    try {
      // Convert to base64
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = reader.result as string;
        try {
          const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
          const res = await fetch(`${apiBase}/api/upload/image`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fileBase64: base64Data,
              fileName: `pb-${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, '')}`,
              folder,
            }),
          });

          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.error || 'Failed to upload to ImageKit.');
          }

          setPreviewUrl(data.url);
          onUploadSuccess(data.url);
        } catch (err: any) {
          setError(err.message || 'ImageKit upload failed.');
        } finally {
          setIsUploading(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      setError(err.message || 'Error processing file.');
      setIsUploading(false);
    }
  };

  const handleClear = () => {
    setPreviewUrl('');
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    onUploadSuccess('');
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-stone-700">{label}</label>

      {error && (
        <div className="p-2 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-1.5">
          <AlertCircle size={14} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {previewUrl ? (
        <div className="relative rounded-2xl overflow-hidden border border-[#E8DFD2] bg-stone-50 p-2 flex items-center gap-3">
          <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-stone-200 shrink-0">
            <Image src={previewUrl} alt="Uploaded Image" fill className="object-cover" />
          </div>
          <div className="flex-1 min-w-0 text-xs">
            <span className="font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 size={13} />
              <span>ImageKit CDN Live</span>
            </span>
            <p className="text-[11px] text-stone-500 font-mono truncate mt-0.5">{previewUrl}</p>
          </div>
          <button
            type="button"
            onClick={handleClear}
            className="p-1.5 rounded-full hover:bg-stone-200 text-stone-400 hover:text-stone-700"
            title="Remove image"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-[#E8DFD2] hover:border-[#8F1D21] rounded-2xl p-5 text-center cursor-pointer bg-[#FAF7F0]/50 hover:bg-[#FAF7F0] transition-colors"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          {isUploading ? (
            <div className="flex flex-col items-center justify-center space-y-2 py-2">
              <Loader2 size={24} className="animate-spin text-[#8F1D21]" />
              <span className="text-xs font-semibold text-stone-700">Uploading to ImageKit Storage...</span>
            </div>
          ) : (
            <div className="space-y-1">
              <UploadCloud size={24} className="mx-auto text-[#B78332]" />
              <p className="text-xs font-bold text-stone-800">
                Click to browse or drop image here
              </p>
              <p className="text-[10px] text-stone-400">
                PNG, JPG, WEBP up to 8MB • Consecrated high-res optimization
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
