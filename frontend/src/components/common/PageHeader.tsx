'use client';

import React from 'react';
import { Breadcrumbs, BreadcrumbItem } from './Breadcrumbs';

interface PageHeaderProps {
  eyebrow?: string;
  badge?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  rightAction?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  badge,
  title,
  subtitle,
  breadcrumbs,
  rightAction,
}: PageHeaderProps) {
  const displayEyebrow = eyebrow || badge;

  return (
    <div className="border-b border-[#E8DFD2] bg-gradient-to-b from-[#F7F2E7]/80 to-[#FAF7F0] py-6 sm:py-8">
      <div className="pb-container space-y-3">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumbs items={breadcrumbs} />
        )}

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-3xl">
            {displayEyebrow && (
              <span className="text-[11px] font-bold text-[#B78332] uppercase tracking-[0.16em] block mb-1">
                {displayEyebrow}
              </span>
            )}
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#201B19] tracking-tight leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs sm:text-sm text-[#706862] mt-1.5 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {rightAction && (
            <div className="self-start sm:self-auto shrink-0">
              {rightAction}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
