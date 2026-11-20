'use client';

import React from 'react';
import Link from 'next/link';

interface EmptyStateProps {
  icon?: string;
  title: string;
  description: string;
  actionText?: string;
  actionHref?: string;
  onActionClick?: () => void;
}

export function EmptyState({
  icon = '🌸',
  title,
  description,
  actionText,
  actionHref,
  onActionClick,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-2xl border border-dashed border-[#E8DFD2] bg-white my-6 max-w-lg mx-auto">
      <div className="w-16 h-16 rounded-full bg-[#FAF7F0] border border-[#E8DFD2] flex items-center justify-center text-3xl mb-4 shadow-sm">
        <span aria-hidden="true">{icon}</span>
      </div>
      <h3 className="font-serif text-xl font-semibold text-[#201B19] mb-1.5">
        {title}
      </h3>
      <p className="text-xs sm:text-sm text-[#706862] max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      {actionText && (
        actionHref ? (
          <Link
            href={actionHref}
            className="inline-flex items-center gap-2 bg-[#8F1D21] hover:bg-[#721619] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full transition-all shadow-sm"
          >
            {actionText}
          </Link>
        ) : (
          <button
            onClick={onActionClick}
            className="inline-flex items-center gap-2 bg-[#8F1D21] hover:bg-[#721619] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full transition-all shadow-sm"
          >
            {actionText}
          </button>
        )
      )}
    </div>
  );
}

export function LoadingState({ message = 'Loading sacred offerings…' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-12 h-12 rounded-full border-3 border-[#B78332]/20 border-t-[#8F1D21] animate-spin mb-4" />
      <p className="font-serif text-sm text-[#706862] animate-pulse">
        {message}
      </p>
    </div>
  );
}
