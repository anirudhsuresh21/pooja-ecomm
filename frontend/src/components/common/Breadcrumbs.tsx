'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  // Normalize items to ensure 'Home' is never duplicated
  const normalizedItems = items.filter(
    (item) => item && item.label && item.label.toLowerCase() !== 'home'
  );

  return (
    <nav aria-label="Breadcrumb" className="py-2.5 text-xs text-[#706862]">
      <ol className="flex items-center flex-wrap gap-1.5">
        <li>
          <Link
            href="/"
            className="flex items-center gap-1 hover:text-[#8F1D21] transition-colors"
          >
            <Home size={13} className="text-[#B78332]" />
            <span>Home</span>
          </Link>
        </li>
        {normalizedItems.map((item, index) => {
          const isLast = index === normalizedItems.length - 1;
          return (
            <React.Fragment key={index}>
              <li>
                <ChevronRight size={12} className="text-[#B78332]/50" />
              </li>
              <li>
                {isLast || !item.href ? (
                  <span className="font-semibold text-[#201B19]" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="hover:text-[#8F1D21] transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
