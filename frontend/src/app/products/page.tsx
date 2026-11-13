'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Filter, SlidersHorizontal, X, Search, RotateCcw } from 'lucide-react';
import { products, categories } from '@/lib/mockData';
import type { Product } from '@/lib/mockData';
import { ProductCard } from '@/components/products/ProductCard';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

function ProductCatalogContent() {
  const searchParams = useSearchParams();
  const { lang } = useLangStore();

  // Filters State
  const initialCategory = searchParams.get('category') || '';
  const initialSearch = searchParams.get('search') || '';
  const initialFestival = searchParams.get('festival') || '';
  const initialFilter = searchParams.get('filter') || '';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [priceRange, setPriceRange] = useState<string>('all');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('popular');
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Sync with searchParams if navigated
  useEffect(() => {
    if (searchParams.get('category')) setSelectedCategory(searchParams.get('category') || '');
    if (searchParams.get('search')) setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

  // Materials available across products
  const materials = ['Brass', 'Copper', 'Terracotta', 'Cotton', 'Wood', 'Marble'];

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (selectedCategory && p.categoryId !== selectedCategory) {
        // also check slug matching
        const cat = categories.find((c) => c.slug === selectedCategory);
        if (!cat || p.categoryId !== cat.id) return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q) || (p.nameHi && p.nameHi.includes(q));
        const matchesDesc = p.description.toLowerCase().includes(q);
        const matchesTag = p.tags.some((tag) => tag.toLowerCase().includes(q));
        const matchesCat = p.categoryName.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesTag && !matchesCat) return false;
      }

      // Festival filter
      if (initialFestival) {
        if (!p.occasion || !p.occasion.includes(initialFestival.toLowerCase())) {
          // If not in occasion tags, check general tags
          if (!p.tags.some(t => t.includes(initialFestival.toLowerCase()))) return false;
        }
      }

      // Special Filter
      if (initialFilter === 'bestseller' && !p.isBestseller) return false;
      if (initialFilter === 'trending' && !p.isTrending) return false;
      if (initialFilter === 'featured' && !p.isFeatured) return false;

      // Price filter
      if (priceRange === 'under-200' && p.discountedPrice >= 200) return false;
      if (priceRange === '200-500' && (p.discountedPrice < 200 || p.discountedPrice > 500)) return false;
      if (priceRange === '500-1000' && (p.discountedPrice < 500 || p.discountedPrice > 1000)) return false;
      if (priceRange === 'above-1000' && p.discountedPrice <= 1000) return false;

      // Material filter
      if (selectedMaterial !== 'all') {
        const mat = selectedMaterial.toLowerCase();
        const hasSpec = p.specifications.some((s) => s.value.toLowerCase().includes(mat));
        const hasTag = p.tags.some((t) => t.toLowerCase().includes(mat));
        const inName = p.name.toLowerCase().includes(mat);
        if (!hasSpec && !hasTag && !inName) return false;
      }

      // Availability filter
      if (inStockOnly && p.availability === 'out_of_stock') return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.discountedPrice - b.discountedPrice;
      if (sortBy === 'price-high') return b.discountedPrice - a.discountedPrice;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return b.id.localeCompare(a.id);
      // default: popular / bestsellers
      return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0) || b.reviewCount - a.reviewCount;
    });
  }, [selectedCategory, searchQuery, priceRange, selectedMaterial, inStockOnly, sortBy, initialFestival, initialFilter]);

  const activeFilterCount =
    (selectedCategory ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    (selectedMaterial !== 'all' ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (searchQuery ? 1 : 0);

  const clearAllFilters = () => {
    setSelectedCategory('');
    setSearchQuery('');
    setPriceRange('all');
    setSelectedMaterial('all');
    setInStockOnly(false);
  };

  return (
    <div className="pb-container py-6 sm:py-10">
      {/* Breadcrumb & Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs text-stone-500 mb-2">
          <a href="/" className="hover:underline">Home</a>
          <span>/</span>
          <span className="font-semibold text-stone-800" style={{ color: 'var(--maroon)' }}>
            {t('nav.products', lang)}
          </span>
          {initialFestival && (
            <>
              <span>/</span>
              <span className="capitalize">{initialFestival.replace('-', ' ')}</span>
            </>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading font-bold text-2xl sm:text-3xl" style={{ color: 'var(--maroon)' }}>
              {lang === 'hi' ? 'समस्त पूजा उत्पाद' : 'Sacred Pooja Samagri & Kits'}
            </h1>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              {filteredProducts.length} {lang === 'hi' ? 'उत्पाद उपलब्ध' : 'authentic products available'}
            </p>
          </div>

          {/* Search bar + Mobile filter toggle */}
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('nav.search', lang)}
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-lg border bg-white focus:outline-none focus:ring-1 focus:ring-[var(--saffron)]"
                style={{ borderColor: 'var(--border)' }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="md:hidden flex items-center gap-1.5 px-3 py-2 rounded-lg border bg-white text-xs font-semibold shadow-sm"
              style={{ borderColor: 'var(--border)', color: 'var(--maroon)' }}
            >
              <Filter size={15} />
              <span>{t('filter.title', lang)}</span>
              {activeFilterCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-[var(--saffron)] text-white text-[10px] flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Sort & Active Chips Bar */}
        <div className="mt-4 pt-3 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Active Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {activeFilterCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-[11px]"
              >
                <RotateCcw size={11} />
                <span>{t('filter.clear', lang)} ({activeFilterCount})</span>
              </button>
            )}

            {selectedCategory && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px]">
                <span>Category: {categories.find(c => c.id === selectedCategory || c.slug === selectedCategory)?.name || selectedCategory}</span>
                <X size={12} className="cursor-pointer" onClick={() => setSelectedCategory('')} />
              </span>
            )}

            {priceRange !== 'all' && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px]">
                <span>Price: {priceRange}</span>
                <X size={12} className="cursor-pointer" onClick={() => setPriceRange('all')} />
              </span>
            )}

            {selectedMaterial !== 'all' && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px]">
                <span>Material: {selectedMaterial}</span>
                <X size={12} className="cursor-pointer" onClick={() => setSelectedMaterial('all')} />
              </span>
            )}

            {inStockOnly && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[11px]">
                <span>In Stock Only</span>
                <X size={12} className="cursor-pointer" onClick={() => setInStockOnly(false)} />
              </span>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-stone-500 font-medium">{t('sort.label', lang)}:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="py-1 px-2.5 rounded-lg border bg-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[var(--saffron)] cursor-pointer"
              style={{ borderColor: 'var(--border)', color: 'var(--maroon)' }}
            >
              <option value="popular">{t('sort.popular', lang)}</option>
              <option value="price-low">{t('sort.priceLow', lang)}</option>
              <option value="price-high">{t('sort.priceHigh', lang)}</option>
              <option value="rating">{t('sort.rating', lang)}</option>
              <option value="newest">{t('sort.newest', lang)}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Layout: Sidebar Filters + Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden md:block md:col-span-1 space-y-6 bg-white p-4 rounded-xl border h-fit shadow-sm" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center justify-between pb-3 border-b border-stone-200">
            <h2 className="font-heading font-bold text-sm tracking-wide uppercase" style={{ color: 'var(--maroon)' }}>
              {t('filter.title', lang)}
            </h2>
            {activeFilterCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-[11px] text-[var(--saffron)] hover:underline font-semibold"
              >
                {t('filter.clear', lang)}
              </button>
            )}
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5">
              {t('filter.category', lang)}
            </h3>
            <div className="space-y-1.5">
              <button
                onClick={() => setSelectedCategory('')}
                className={`w-full text-left text-xs py-1 px-2 rounded-md transition-colors flex justify-between ${
                  selectedCategory === '' ? 'bg-[var(--cream-dark)] font-bold text-[var(--maroon)]' : 'text-stone-600 hover:bg-stone-50'
                }`}
              >
                <span>All Categories</span>
                <span>{products.length}</span>
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(selectedCategory === cat.id ? '' : cat.id)}
                  className={`w-full text-left text-xs py-1 px-2 rounded-md transition-colors flex justify-between ${
                    selectedCategory === cat.id || selectedCategory === cat.slug
                      ? 'bg-[var(--cream-dark)] font-bold text-[var(--maroon)]'
                      : 'text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span className="text-stone-400 text-[11px]">{cat.productCount}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="pt-4 border-t border-stone-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5">
              {t('filter.price', lang)}
            </h3>
            <div className="space-y-1.5 text-xs">
              {[
                { label: 'All Prices', val: 'all' },
                { label: 'Under ₹200', val: 'under-200' },
                { label: '₹200 - ₹500', val: '200-500' },
                { label: '₹500 - ₹1,000', val: '500-1000' },
                { label: 'Above ₹1,000', val: 'above-1000' },
              ].map((range) => (
                <label key={range.val} className="flex items-center gap-2 cursor-pointer text-stone-600 hover:text-stone-900">
                  <input
                    type="radio"
                    name="priceRangeDesktop"
                    checked={priceRange === range.val}
                    onChange={() => setPriceRange(range.val)}
                    className="accent-[var(--saffron)] cursor-pointer"
                  />
                  <span>{range.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Material */}
          <div className="pt-4 border-t border-stone-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5">
              {t('filter.material', lang)}
            </h3>
            <div className="space-y-1.5 text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-stone-600">
                <input
                  type="radio"
                  name="materialDesktop"
                  checked={selectedMaterial === 'all'}
                  onChange={() => setSelectedMaterial('all')}
                  className="accent-[var(--saffron)]"
                />
                <span>All Materials</span>
              </label>
              {materials.map((mat) => (
                <label key={mat} className="flex items-center gap-2 cursor-pointer text-stone-600 hover:text-stone-900">
                  <input
                    type="radio"
                    name="materialDesktop"
                    checked={selectedMaterial === mat}
                    onChange={() => setSelectedMaterial(mat)}
                    className="accent-[var(--saffron)] cursor-pointer"
                  />
                  <span>{mat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div className="pt-4 border-t border-stone-100">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-stone-700">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded accent-[var(--saffron)] cursor-pointer"
              />
              <span>In Stock Items Only</span>
            </label>
          </div>
        </aside>

        {/* Product Grid Area */}
        <main className="md:col-span-3 lg:col-span-4">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 px-4 bg-white rounded-xl border" style={{ borderColor: 'var(--border)' }}>
              <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4 text-2xl">
                🪔
              </div>
              <h3 className="font-heading font-bold text-lg text-stone-800 mb-2">
                {t('common.noProducts', lang)}
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 max-w-sm mx-auto mb-5">
                We couldn't find any items matching your selected criteria. Try adjusting or clearing your filters.
              </p>
              <button
                onClick={clearAllFilters}
                className="btn-primary text-xs py-2 px-5"
              >
                {t('filter.clear', lang)}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Slide-in Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl p-5 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b">
                <h3 className="font-heading font-bold text-base" style={{ color: 'var(--maroon)' }}>
                  {t('filter.title', lang)}
                </h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 text-stone-400 hover:text-stone-700"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Categories */}
              <div>
                <h4 className="text-xs font-bold text-stone-700 mb-2">
                  {t('filter.category', lang)}
                </h4>
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={`w-full text-left text-xs py-1.5 px-2 rounded ${
                      selectedCategory === '' ? 'bg-amber-100 font-bold' : ''
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCategory(c.id)}
                      className={`w-full text-left text-xs py-1.5 px-2 rounded ${
                        selectedCategory === c.id ? 'bg-amber-100 font-bold' : ''
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="pt-3 border-t">
                <h4 className="text-xs font-bold text-stone-700 mb-2">
                  {t('filter.price', lang)}
                </h4>
                <div className="space-y-1.5 text-xs">
                  {['all', 'under-200', '200-500', '500-1000', 'above-1000'].map((val) => (
                    <label key={val} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="mobilePrice"
                        checked={priceRange === val}
                        onChange={() => setPriceRange(val)}
                        className="accent-[var(--saffron)]"
                      />
                      <span className="capitalize">{val.replace('-', ' ')}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Material */}
              <div className="pt-3 border-t">
                <h4 className="text-xs font-bold text-stone-700 mb-2">
                  {t('filter.material', lang)}
                </h4>
                <div className="space-y-1.5 text-xs">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="mobileMat"
                      checked={selectedMaterial === 'all'}
                      onChange={() => setSelectedMaterial('all')}
                      className="accent-[var(--saffron)]"
                    />
                    <span>All Materials</span>
                  </label>
                  {materials.map((m) => (
                    <label key={m} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="mobileMat"
                        checked={selectedMaterial === m}
                        onChange={() => setSelectedMaterial(m)}
                        className="accent-[var(--saffron)]"
                      />
                      <span>{m}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Stock */}
              <div className="pt-3 border-t">
                <label className="flex items-center gap-2 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="accent-[var(--saffron)]"
                  />
                  <span>In Stock Items Only</span>
                </label>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t flex gap-2">
              <button
                onClick={clearAllFilters}
                className="flex-1 py-2 text-xs font-bold rounded border border-stone-300"
              >
                Clear
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2 text-xs font-bold rounded bg-[var(--saffron)] text-white shadow"
              >
                Apply ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="pb-container py-12 text-center">Loading product catalog...</div>}>
      <ProductCatalogContent />
    </Suspense>
  );
}
