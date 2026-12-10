'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Filter, X, Search, RotateCcw, ArrowUpDown, Check } from 'lucide-react';
import { products, categories, Product } from '@/lib/mockData';
import { ProductCard } from '@/components/products/ProductCard';
import { PageHeader } from '@/components/common/PageHeader';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';
import { getApiProducts, getPublicBrands } from '@/lib/api';
import { familiarBrands, inferProductBrand } from '@/lib/brandsData';

function ProductCatalogContent() {
  const searchParams = useSearchParams();
  const { lang } = useLangStore();

  const [liveProducts, setLiveProducts] = useState<Product[]>(products);

  // Load from MongoDB backend
  useEffect(() => {
    let isMounted = true;
    getApiProducts({ limit: 50 })
      .then((res) => {
        if (isMounted && res?.data && Array.isArray(res.data) && res.data.length > 0) {
          // Format backend products to match frontend Product interface
          const formatted: Product[] = res.data.map((p: any) => ({
            id: p.slug || p._id,
            name: p.name,
            nameHi: p.name,
            slug: p.slug,
            description: p.description,
            shortDescription: p.shortDescription || p.description,
            price: p.price,
            discountedPrice: p.discountedPrice || p.price,
            discountPercent: p.discountPercent || 0,
            images: p.images?.map((img: any) => ({ url: typeof img === 'string' ? img : img.url, alt: p.name, isPrimary: true })) || [{ url: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=600&q=80', alt: p.name, isPrimary: true }],
            categoryId: p.category?.slug || 'pooja-samagri',
            categoryName: p.category?.name || 'Pooja Samagri',
            brand: p.brand || '',
            rating: p.rating || 4.9,
            reviewCount: p.reviewCount || 25,
            availability: (p.stock ?? 50) > 0 ? 'in_stock' : 'out_of_stock',
            stock: p.stock ?? 50,
            isBestseller: p.isFeatured || false,
            isFeatured: p.isFeatured || false,
            isTrending: false,
            tags: p.tags || ['pooja'],
            specifications: p.specifications || [{ key: 'Purity', value: '100% Vedic Standard' }],
            complementaryProductIds: [],
            relatedKitIds: [],
          }));

          // Merge without duplicates
          const seen = new Set(formatted.map((f) => f.slug));
          const remaining = products.filter((p) => !seen.has(p.slug));
          setLiveProducts([...formatted, ...remaining]);
        }
      })
      .catch((err) => console.warn('Backend products fetch notice:', err.message));

    return () => {
      isMounted = false;
    };
  }, []);

  // Filters State
  const initialCategory = searchParams.get('category') || '';
  const initialSearch = searchParams.get('search') || '';
  const initialFestival = searchParams.get('festival') || '';
  const initialFilter = searchParams.get('filter') || '';
  const initialBrand = searchParams.get('brand') || '';

  const [brandsList, setBrandsList] = useState<any[]>(familiarBrands);
  const [sidebarMode, setSidebarMode] = useState<'brands' | 'categories'>(
    initialCategory ? 'categories' : 'brands'
  );
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [priceRange, setPriceRange] = useState<string>('all');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('popular');
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  useEffect(() => {
    getPublicBrands()
      .then((res) => {
        if (res?.data && res.data.length > 0) {
          setBrandsList(res.data);
        }
      })
      .catch(() => {});
  }, []);

  // Sync with searchParams if navigated
  useEffect(() => {
    const catParam = searchParams.get('category');
    const brandParam = searchParams.get('brand');
    if (catParam !== null) {
      setSelectedCategory(catParam || '');
      setSidebarMode(catParam ? 'categories' : 'brands');
    } else if (brandParam !== null) {
      setSelectedBrand(brandParam || '');
      setSidebarMode('brands');
    } else {
      setSelectedCategory('');
      setSidebarMode('brands');
    }
    if (searchParams.get('search') !== null) setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

  // Materials available across products
  const materials = ['Brass', 'Copper', 'Terracotta', 'Cotton', 'Wood', 'Marble'];

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return liveProducts.filter((p) => {
      // Category filter
      if (selectedCategory && p.categoryId !== selectedCategory) {
        const cat = categories.find((c) => c.slug === selectedCategory);
        if (!cat || p.categoryId !== cat.id) return false;
      }

      // Brand filter
      if (selectedBrand) {
        const bLower = selectedBrand.toLowerCase();
        const brandObj = brandsList.find(
          (b) => (b.slug || b.id || '').toLowerCase() === bLower || b.name.toLowerCase() === bLower
        );
        const brandNameLower = (brandObj?.name || selectedBrand).toLowerCase();
        const inferred = inferProductBrand(p);
        const pBrand = ((p as any).brand || inferred || '').toLowerCase();
        const matchesBrandField = pBrand === bLower || pBrand === brandNameLower || pBrand.includes(bLower);
        const matchesName = p.name.toLowerCase().includes(brandNameLower) || p.name.toLowerCase().includes(bLower);
        const matchesTag = p.tags.some((t) => t.toLowerCase().includes(bLower) || t.toLowerCase().includes(brandNameLower));
        if (!matchesBrandField && !matchesName && !matchesTag) return false;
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
      return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0) || b.reviewCount - a.reviewCount;
    });
  }, [liveProducts, selectedCategory, selectedBrand, brandsList, searchQuery, priceRange, selectedMaterial, inStockOnly, sortBy, initialFestival, initialFilter]);

  const activeFilterCount =
    (selectedCategory ? 1 : 0) +
    (selectedBrand ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    (selectedMaterial !== 'all' ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (searchQuery ? 1 : 0);

  const clearAllFilters = () => {
    setSelectedCategory('');
    setSelectedBrand('');
    setSearchQuery('');
    setPriceRange('all');
    setSelectedMaterial('all');
    setInStockOnly(false);
  };

  const selectedCatObj = categories.find(c => c.id === selectedCategory || c.slug === selectedCategory);

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#201B19]">
      {/* Unified Page Header */}
      <PageHeader
        eyebrow={sidebarMode === 'categories' ? 'SACRED POOJA ESSENTIALS' : 'A PLACE FOR EVERY TRADITION'}
        title={
          sidebarMode === 'categories'
            ? selectedCatObj
              ? `${selectedCatObj.name} (${selectedCatObj.nameHi})`
              : lang === 'hi'
                ? 'समस्त पूजा सामग्री'
                : 'Sacred Pooja Samagri & Kits'
            : selectedBrand
              ? `${brandsList.find((b) => (b.slug || b.id || '').toLowerCase() === selectedBrand.toLowerCase())?.name || selectedBrand} Collection`
              : lang === 'hi'
                ? 'सभी प्रतिष्ठित ब्रांड'
                : 'All Sacred Brands & Products'
        }
        subtitle="Handcrafted brassware, pure cow ghee, authentic dhoop, and certified Vedic ritual essentials."
        breadcrumbs={
          sidebarMode === 'categories'
            ? [
                { label: 'Samagri', href: '/products?category=pooja-samagri' },
                ...(selectedCatObj ? [{ label: selectedCatObj.name }] : []),
              ]
            : [
                { label: 'All Brands', href: '/products' },
                ...(selectedBrand ? [{ label: selectedBrand }] : []),
              ]
        }
      />

      <div className="pb-container py-8 sm:py-12">
        {/* Brand-Wise Filter Strip (only shown in All Brands mode) */}
        {sidebarMode === 'brands' && (
          <div className="mb-6 bg-white rounded-2xl p-4 border border-[#E8DFD2] shadow-2xs">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8F1D21]">
                Filter by Sacred Brand
              </span>
              {selectedBrand && (
                <button
                  type="button"
                  onClick={() => setSelectedBrand('')}
                  className="text-[11px] font-semibold text-[#8F1D21] hover:underline cursor-pointer"
                >
                  Clear Brand
                </button>
              )}
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedBrand('')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 border transition-all cursor-pointer ${
                  selectedBrand === ''
                    ? 'bg-[#8F1D21] text-white border-[#8F1D21]'
                    : 'bg-[#FAF7F0] text-stone-700 border-[#E8DFD2] hover:border-[#8F1D21]'
                }`}
              >
                All Brands
              </button>
              {brandsList.map((b) => {
                const bKey = b.slug || b.id || b.name;
                const isActive =
                  selectedBrand.toLowerCase() === bKey.toLowerCase() ||
                  selectedBrand.toLowerCase() === b.name.toLowerCase();
                return (
                  <button
                    key={bKey}
                    type="button"
                    onClick={() => setSelectedBrand(isActive ? '' : bKey)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#8F1D21] text-white border-[#8F1D21]'
                        : 'bg-white text-stone-700 border-[#E8DFD2] hover:border-[#8F1D21]'
                    }`}
                  >
                    {b.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar Filters (Desktop) — Categories for Samagri, Brands for All Brands */}
          <aside className="hidden lg:block lg:col-span-3 space-y-6">
            <div className="bg-white rounded-2xl p-5 border border-[#E8DFD2] shadow-sm space-y-6">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#E8DFD2]">
                <h3 className="font-serif text-base font-bold text-[#201B19] flex items-center gap-2">
                  <Filter size={16} className="text-[#8F1D21]" />
                  <span>{sidebarMode === 'categories' ? 'Categories' : 'Brands'}</span>
                </h3>
                {activeFilterCount > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="text-[11px] text-[#8F1D21] hover:underline font-semibold cursor-pointer"
                  >
                    Reset All
                  </button>
                )}
              </div>

              {sidebarMode === 'categories' ? (
                /* Old Categories Sidebar for Samagri */
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      selectedCategory === ''
                        ? 'bg-[#8F1D21] text-white shadow-xs'
                        : 'text-stone-700 hover:bg-[#FAF7F0]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>🪔</span>
                      <span>All Sacred Items</span>
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        selectedCategory === '' ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500'
                      }`}
                    >
                      {liveProducts.length}
                    </span>
                  </button>

                  {categories.map((cat) => {
                    const isSelected =
                      selectedCategory === cat.id || selectedCategory === cat.slug;
                    const catCount = liveProducts.filter((p) => p.categoryId === cat.id).length;

                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(isSelected ? '' : cat.id)}
                        className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition-all text-left group cursor-pointer ${
                          isSelected
                            ? 'bg-[#FCECE8] text-[#8F1D21] font-bold border border-[#8F1D21]/30 shadow-xs'
                            : 'text-stone-700 hover:bg-[#FAF7F0]'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span>{cat.icon}</span>
                          <span className="truncate">{cat.name}</span>
                        </span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full shrink-0 ml-1.5 ${
                            isSelected ? 'bg-[#8F1D21] text-white' : 'bg-stone-100 text-stone-500'
                          }`}
                        >
                          {catCount}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                /* Brands List Sidebar for All Brands */
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedBrand('')}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      selectedBrand === ''
                        ? 'bg-[#8F1D21] text-white shadow-xs'
                        : 'text-stone-700 hover:bg-[#FAF7F0]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>🪔</span>
                      <span>All Sacred Brands</span>
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        selectedBrand === '' ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500'
                      }`}
                    >
                      {liveProducts.length}
                    </span>
                  </button>

                  {brandsList.map((brand) => {
                    const bKey = brand.slug || brand.id || brand.name;
                    const bLower = bKey.toLowerCase();
                    const bNameLower = brand.name.toLowerCase();
                    const isSelected =
                      selectedBrand.toLowerCase() === bLower ||
                      selectedBrand.toLowerCase() === bNameLower;
                    const brandCount = liveProducts.filter((p) => {
                      const inferred = inferProductBrand(p);
                      const pBrand = ((p as any).brand || inferred || '').toLowerCase();
                      return (
                        pBrand === bLower ||
                        pBrand === bNameLower ||
                        p.name.toLowerCase().includes(bNameLower) ||
                        p.tags.some((t) => t.toLowerCase().includes(bLower) || t.toLowerCase().includes(bNameLower))
                      );
                    }).length;

                    return (
                      <button
                        key={bKey}
                        onClick={() => setSelectedBrand(isSelected ? '' : bKey)}
                        className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition-all text-left group cursor-pointer ${
                          isSelected
                            ? 'bg-[#FCECE8] text-[#8F1D21] font-bold border border-[#8F1D21]/30 shadow-xs'
                            : 'text-stone-700 hover:bg-[#FAF7F0]'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span
                            className="w-5 h-5 rounded-md text-[9px] font-bold flex items-center justify-center shrink-0"
                            style={{
                              backgroundColor: brand.logoBg || '#8F1D21',
                              color: brand.logoTextColor || '#FFFFFF',
                            }}
                          >
                            {(brand.logoText || brand.name).slice(0, 2)}
                          </span>
                          <span className="truncate">{brand.name}</span>
                        </span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full shrink-0 ml-1.5 ${
                            isSelected ? 'bg-[#8F1D21] text-white' : 'bg-stone-100 text-stone-500'
                          }`}
                        >
                          {brandCount}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Price Filter */}
              <div className="pt-4 border-t border-[#E8DFD2]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#201B19] mb-3">
                  Price Range
                </h4>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { label: 'All', val: 'all' },
                    { label: '< ₹200', val: 'under-200' },
                    { label: '₹200–₹500', val: '200-500' },
                    { label: '₹500–₹1K', val: '500-1000' },
                    { label: '> ₹1,000', val: 'above-1000' },
                  ].map((p) => (
                    <button
                      key={p.val}
                      type="button"
                      onClick={() => setPriceRange(p.val)}
                      className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-all text-center ${
                        priceRange === p.val
                          ? 'bg-[#8F1D21] text-white border-[#8F1D21]'
                          : 'bg-[#FAF7F0] text-stone-700 border-[#E8DFD2] hover:bg-stone-100'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Material Filter */}
              <div className="pt-4 border-t border-[#E8DFD2]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#201B19] mb-3">
                  Sacred Material
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedMaterial('all')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                      selectedMaterial === 'all'
                        ? 'bg-[#8F1D21] text-white border-[#8F1D21]'
                        : 'bg-[#FAF7F0] text-stone-700 border-[#E8DFD2] hover:bg-stone-100'
                    }`}
                  >
                    All
                  </button>
                  {materials.map((mat) => (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => setSelectedMaterial(selectedMaterial === mat ? 'all' : mat)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                        selectedMaterial === mat
                          ? 'bg-[#8F1D21] text-white border-[#8F1D21]'
                          : 'bg-[#FAF7F0] text-stone-700 border-[#E8DFD2] hover:bg-stone-100'
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* In-Stock Toggle */}
              <div className="pt-4 border-t border-[#E8DFD2]">
                <label className="flex items-center gap-2.5 text-xs text-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 rounded text-[#8F1D21] accent-[#8F1D21] cursor-pointer"
                  />
                  <span className="font-semibold text-[#201B19]">In Stock items only</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Right Product Grid Area */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Search & Sort Controls Bar */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DFD2] shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              {/* Search Box */}
              <div className="relative flex-1">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search thali, kalash, ghee, camphor, dhoop..."
                  className="w-full pl-9 pr-8 py-2.5 text-xs sm:text-sm rounded-xl border border-stone-200 bg-[#FAF7F0] focus:outline-none focus:ring-1 focus:ring-[#8F1D21] focus:border-[#8F1D21] transition-all"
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

              {/* Mobile Filter Trigger */}
              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="lg:hidden flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E8DFD2] bg-[#FAF7F0] text-xs font-bold text-[#8F1D21]"
              >
                <Filter size={15} />
                <span>Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}</span>
              </button>

              {/* Sort Selector */}
              <div className="flex items-center gap-1.5 text-xs bg-[#FAF7F0] border border-stone-200 rounded-xl px-3 py-2">
                <ArrowUpDown size={13} className="text-stone-500" />
                <span className="text-stone-500 font-medium">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs font-bold text-[#201B19] focus:outline-none cursor-pointer"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest Arrivals</option>
                </select>
              </div>
            </div>

            {/* Status bar */}
            <div className="flex items-center justify-between text-xs text-[#706862] px-1">
              <span>
                Showing <strong>{filteredProducts.length}</strong> authentic spiritual{' '}
                {filteredProducts.length === 1 ? 'item' : 'items'}
                {selectedCatObj && ` in ${selectedCatObj.name}`}
              </span>

              {activeFilterCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="text-[#8F1D21] font-semibold hover:underline flex items-center gap-1"
                >
                  <RotateCcw size={11} />
                  <span>Clear All Filters</span>
                </button>
              )}
            </div>

            {/* Product Cards Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-10 text-center border border-[#E8DFD2] space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#FAF0E0] text-[#B78332] flex items-center justify-center mx-auto text-2xl">
                  🪔
                </div>
                <h3 className="font-serif text-lg font-bold text-[#201B19]">
                  No products found
                </h3>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">
                  We couldn&apos;t find any items matching your active search and filter choices.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="bg-[#8F1D21] text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-sm hover:bg-[#721619] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-stone-500">Loading Sacred Catalog...</div>}>
      <ProductCatalogContent />
    </Suspense>
  );
}
