'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight } from 'lucide-react';

export function NotFoundSearch() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/products?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="max-w-md mx-auto flex items-center rounded-2xl bg-white border border-[#E8DFD2] p-1.5 shadow-sm focus-within:ring-2 focus-within:ring-[#8F1D21] focus-within:border-[#8F1D21] transition-all"
    >
      <Search size={18} className="text-stone-400 ml-3 mr-2 shrink-0" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search flowers, pooja essentials, kits, pandits..."
        className="w-full bg-transparent outline-none text-xs sm:text-sm text-[#201B19] placeholder:text-stone-400 py-2"
      />
      <button
        type="submit"
        className="bg-[#8F1D21] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#761519] transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
      >
        <span>Search</span>
        <ArrowRight size={13} />
      </button>
    </form>
  );
}
