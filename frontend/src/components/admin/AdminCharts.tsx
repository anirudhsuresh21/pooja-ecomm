'use client';

import React, { useState } from 'react';
import { formatPrice } from '@/lib/mockData';

export interface SalesPoint {
  date: string;
  revenue: number;
  orders: number;
}

export interface CategorySlice {
  name: string;
  amount: number;
  percent: number;
}

export function SalesPerformanceChart({
  data,
  mode,
}: {
  data: SalesPoint[];
  mode: 'revenue' | 'orders';
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const points = data.length > 0 ? data : [
    { date: '2026-11-24', revenue: 3900, orders: 3 },
    { date: '2026-11-26', revenue: 1200, orders: 1 },
    { date: '2026-11-28', revenue: 2800, orders: 2 },
    { date: '2026-11-30', revenue: 4200, orders: 4 },
  ];

  const width = 680;
  const height = 220;
  const padL = 44;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const values = points.map((p) => (mode === 'revenue' ? p.revenue : p.orders));
  const rawMax = Math.max(...values, 1);
  const maxVal = mode === 'revenue' ? Math.ceil(rawMax / 1000) * 1000 || 4000 : Math.max(rawMax + 1, 4);

  const coords = points.map((p, i) => {
    const x = padL + (points.length === 1 ? innerW / 2 : (i / (points.length - 1)) * innerW);
    const val = mode === 'revenue' ? p.revenue : p.orders;
    const y = padT + innerH - (val / maxVal) * innerH;
    return { x, y, val, date: p.date };
  });

  // Smooth cubic bezier path
  const linePath = coords.reduce((acc, pt, idx) => {
    if (idx === 0) return `M ${pt.x} ${pt.y}`;
    const prev = coords[idx - 1];
    const cx = (prev.x + pt.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x} ${padT + innerH} L ${coords[0].x} ${padT + innerH} Z`
      : '';

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    y: padT + innerH - t * innerH,
    label:
      mode === 'revenue'
        ? t === 0
          ? '₹0'
          : `₹${Math.round((maxVal * t) / 1000)}k`
        : `${Math.round(maxVal * t)}`,
  }));

  const labelStep = Math.max(1, Math.floor(points.length / 7));

  return (
    <div className="relative w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-56 overflow-visible">
        <defs>
          <linearGradient id="pbSalesArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C86418" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#C86418" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Grid lines & Y-axis labels */}
        {yTicks.map((tick, idx) => (
          <g key={idx}>
            <line
              x1={padL}
              y1={tick.y}
              x2={width - padR}
              y2={tick.y}
              stroke="#EFE7DB"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <text
              x={padL - 8}
              y={tick.y + 3}
              textAnchor="end"
              fontSize="10"
              fill="#8C7E74"
              fontFamily="sans-serif"
            >
              {tick.label}
            </text>
          </g>
        ))}

        {/* Area & Line */}
        {areaPath && <path d={areaPath} fill="url(#pbSalesArea)" />}
        {linePath && (
          <path
            d={linePath}
            fill="none"
            stroke="#C86418"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* X-axis labels */}
        {coords.map((pt, idx) => {
          if (idx % labelStep !== 0 && idx !== coords.length - 1) return null;
          const d = new Date(pt.date);
          const label = Number.isNaN(d.getTime())
            ? pt.date
            : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
          return (
            <text
              key={idx}
              x={pt.x}
              y={height - 6}
              textAnchor="middle"
              fontSize="10"
              fill="#8C7E74"
            >
              {label}
            </text>
          );
        })}

        {/* Hover targets */}
        {coords.map((pt, idx) => (
          <g key={idx}>
            {hoverIdx === idx && (
              <>
                <line
                  x1={pt.x}
                  y1={padT}
                  x2={pt.x}
                  y2={padT + innerH}
                  stroke="#D4A359"
                  strokeDasharray="2 2"
                />
                <circle cx={pt.x} cy={pt.y} r="4.5" fill="#C86418" stroke="#FFFFFF" strokeWidth="2" />
              </>
            )}
            <rect
              x={pt.x - 12}
              y={padT}
              width="24"
              height={innerH}
              fill="transparent"
              onMouseEnter={() => setHoverIdx(idx)}
              onMouseLeave={() => setHoverIdx(null)}
              className="cursor-pointer"
            />
          </g>
        ))}
      </svg>

      {hoverIdx !== null && coords[hoverIdx] && (
        <div
          className="absolute top-2 right-3 bg-[#431217] text-white text-[11px] px-3 py-1.5 rounded-lg shadow-md pointer-events-none"
        >
          <span className="text-[#E5B56A] font-semibold mr-2">{coords[hoverIdx].date}</span>
          <span className="font-bold">
            {mode === 'revenue' ? formatPrice(coords[hoverIdx].val) : `${coords[hoverIdx].val} orders`}
          </span>
        </div>
      )}
    </div>
  );
}

const DONUT_COLORS = ['#68171B', '#5A3A29', '#C86418', '#C9A24D', '#8F4F3E'];

export function CategoryDonutChart({ data }: { data: CategorySlice[] }) {
  const slices =
    data.length > 0
      ? data
      : [
          { name: 'Pooja Kits', amount: 40, percent: 40 },
          { name: 'Brass & Copper', amount: 31, percent: 31 },
          { name: 'Pandit Clothes', amount: 16, percent: 16 },
          { name: 'Flowers', amount: 13, percent: 13 },
        ];

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  return (
    <div className="space-y-5">
      <div className="flex justify-center">
        <div className="relative w-40 h-40">
          <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
            <circle cx="70" cy="70" r={radius} fill="none" stroke="#F3EDE3" strokeWidth="18" />
            {slices.map((slice, idx) => {
              const dashLen = (slice.percent / 100) * circumference;
              const dashOffset = -cumulative;
              cumulative += dashLen;
              return (
                <circle
                  key={slice.name}
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke={DONUT_COLORS[idx % DONUT_COLORS.length]}
                  strokeWidth="18"
                  strokeDasharray={`${Math.max(0, dashLen - 2)} ${circumference}`}
                  strokeDashoffset={dashOffset}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-serif text-2xl font-bold text-[#201B19]">{slices.length}</span>
            <span className="text-[11px] text-[#8C7E74]">Categories</span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {slices.map((slice, idx) => (
          <div key={slice.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: DONUT_COLORS[idx % DONUT_COLORS.length] }}
              />
              <span className="text-[#3C312B] font-medium">{slice.name}</span>
            </div>
            <span className="font-semibold text-[#201B19]">{slice.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
