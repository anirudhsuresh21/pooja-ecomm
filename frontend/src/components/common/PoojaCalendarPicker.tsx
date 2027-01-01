'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface PoojaCalendarPickerProps {
  valueDdMmYyyy: string;
  onChange: (ddMmYyyy: string, isoYyyyMmDd: string) => void;
  auspiciousDates?: string[]; // YYYY-MM-DD
  unavailableDates?: string[]; // YYYY-MM-DD
  label?: string;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function getTodayKolkataIso(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export function isoToDdMmYyyy(iso: string): string {
  const [y, m, d] = iso.split('-');
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
}

export function ddMmYyyyToIso(ddmmyyyy: string): string {
  const parts = ddmmyyyy.split('/');
  if (parts.length !== 3) return getTodayKolkataIso();
  const [d, m, y] = parts;
  if (y.length !== 4) return getTodayKolkataIso();
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

export function addDaysToIso(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + days));
  return dt.toISOString().slice(0, 10);
}

export function PoojaCalendarPicker({
  valueDdMmYyyy,
  onChange,
  auspiciousDates = [],
  unavailableDates = [],
  label = 'Pooja Date (dd/mm/yyyy) *',
}: PoojaCalendarPickerProps) {
  const todayIso = useMemo(() => getTodayKolkataIso(), []);
  const selectedIso = useMemo(() => ddMmYyyyToIso(valueDdMmYyyy), [valueDdMmYyyy]);

  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState<number>(() => Number(selectedIso.slice(0, 4)) || Number(todayIso.slice(0, 4)));
  const [viewMonth, setViewMonth] = useState<number>(() => (Number(selectedIso.slice(5, 7)) || Number(todayIso.slice(5, 7))) - 1);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('touchstart', handleOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [open]);

  const auspiciousSet = useMemo(() => new Set(auspiciousDates), [auspiciousDates]);
  const unavailableSet = useMemo(() => new Set(unavailableDates), [unavailableDates]);

  const todayYear = Number(todayIso.slice(0, 4));
  const todayMonth = Number(todayIso.slice(5, 7)) - 1;
  const canGoPrev = viewYear > todayYear || (viewYear === todayYear && viewMonth > todayMonth);

  const handlePrevMonth = () => {
    if (!canGoPrev) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOffset = new Date(viewYear, viewMonth, 1).getDay();

  const cells: Array<{ day: number; iso: string } | null> = [];
  for (let i = 0; i < firstDayOffset; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) {
    const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    cells.push({ day, iso });
  }

  return (
    <div ref={containerRef} className="relative">
      <label className="block font-bold text-[#5C4E46] mb-1.5 flex items-center gap-1.5 text-xs">
        <CalendarIcon size={14} className="text-[#8F1D21]" />
        <span>{label}</span>
      </label>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Open Pooja Date Calendar"
        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] hover:bg-white focus:bg-white focus:outline-none focus:border-[#8F1D21] font-semibold text-xs text-[#201B19] flex items-center justify-between cursor-pointer transition-colors"
      >
        <span>{valueDdMmYyyy || isoToDdMmYyyy(todayIso)}</span>
        <span className="flex items-center gap-1.5 text-[#8F1D21]">
          <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:inline">IST</span>
          <CalendarIcon size={15} />
        </span>
      </button>

      {open && (
        <div className="absolute left-0 right-0 sm:right-auto sm:w-80 mt-2 z-50 bg-white rounded-2xl border border-[#E8DFD2] shadow-xl p-4 space-y-3">
          {/* Month Header */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevMonth}
              disabled={!canGoPrev}
              className="p-1.5 rounded-lg border border-[#E8DFD2] text-[#201B19] hover:bg-[#FAF7F0] disabled:opacity-30 cursor-pointer"
              aria-label="Previous month"
            >
              <ChevronLeft size={15} />
            </button>
            <span className="font-serif font-bold text-sm text-[#8F1D21]">
              {MONTHS[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={handleNextMonth}
              className="p-1.5 rounded-lg border border-[#E8DFD2] text-[#201B19] hover:bg-[#FAF7F0] cursor-pointer"
              aria-label="Next month"
            >
              <ChevronRight size={15} />
            </button>
          </div>

          {/* Weekday labels */}
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-[#8C7E74]">
            {WEEKDAYS.map((w) => (
              <div key={w} className="py-1">
                {w}
              </div>
            ))}
          </div>

          {/* Dates grid */}
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {cells.map((cell, idx) => {
              if (!cell) return <div key={`empty-${idx}`} />;
              const isPast = cell.iso < todayIso;
              const isUnavailable = unavailableSet.has(cell.iso);
              const isDisabled = isPast || isUnavailable;
              const isSelected = cell.iso === selectedIso;
              const isAuspicious = auspiciousSet.has(cell.iso);

              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => {
                    onChange(isoToDdMmYyyy(cell.iso), cell.iso);
                    setOpen(false);
                  }}
                  className={`relative h-9 rounded-xl font-semibold transition-all flex items-center justify-center ${
                    isDisabled
                      ? 'text-stone-300 cursor-not-allowed line-through'
                      : isSelected
                      ? 'bg-[#8F1D21] text-white shadow-sm cursor-pointer'
                      : isAuspicious
                      ? 'bg-[#FAF0E0] text-[#8F1D21] border border-[#E5B56A] hover:bg-[#FCECE8] cursor-pointer'
                      : 'text-[#201B19] hover:bg-[#FAF7F0] cursor-pointer'
                  }`}
                >
                  <span>{cell.day}</span>
                  {isAuspicious && !isSelected && !isDisabled && (
                    <Sparkles size={8} className="absolute top-1 right-1 text-[#B78332]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#E8DFD2] flex items-center justify-between text-[10px] text-[#7C6F66]">
            <span>Timezone: Asia/Kolkata (IST)</span>
            <button
              type="button"
              onClick={() => {
                onChange(isoToDdMmYyyy(todayIso), todayIso);
                setViewYear(todayYear);
                setViewMonth(todayMonth);
                setOpen(false);
              }}
              className="font-bold text-[#8F1D21] hover:underline cursor-pointer"
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
