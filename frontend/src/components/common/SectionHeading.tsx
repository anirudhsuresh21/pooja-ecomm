'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actionText?: string;
  actionHref?: string;
  centered?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  actionText,
  actionHref,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-8 md:mb-10 ${
        centered
          ? 'text-center flex flex-col items-center max-w-2xl mx-auto'
          : 'flex flex-col sm:flex-row sm:items-end justify-between gap-3'
      }`}
    >
      <div className={centered ? 'text-center' : 'text-left'}>
        {eyebrow && <span className="pb-eyebrow">{eyebrow}</span>}
        <h2 className="pb-section-title">{title}</h2>
        {subtitle && <p className="pb-section-subtitle">{subtitle}</p>}
      </div>

      {actionText && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#B78332] hover:text-[#8F1D21] transition-colors group self-start sm:self-auto shrink-0 mt-2 sm:mt-0"
        >
          <span>{actionText}</span>
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      )}
    </div>
  );
}
