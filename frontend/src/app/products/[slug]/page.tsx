'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Heart,
  ShoppingCart,
  Star,
  CheckCircle2,
  Truck,
  ShieldCheck,
  RotateCcw,
  Package,
  Plus,
  Minus,
  Check,
  MapPin,
  Share2,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import {
  getProductBySlug,
  getProductById,
  getRecommendedProducts,
  getRelatedKits,
  formatPrice,
  reviews as allReviews,
  products,
} from '@/lib/mockData';
import type { Product } from '@/lib/mockData';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductReviewsSection } from '@/components/products/ProductReviewsSection';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';
import { getApiProductBySlug } from '@/lib/api';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { slug } = resolvedParams;
  const { lang } = useLangStore();

  const mockProduct = getProductBySlug(slug);
  const [product, setProduct] = useState<Product | null>(mockProduct || null);
  const [loading, setLoading] = useState<boolean>(!mockProduct);

  useEffect(() => {
    if (!mockProduct) {
      getApiProductBySlug(slug)
        .then((res) => {
          if (res?.data) {
            const p = res.data;
            const formatted: Product = {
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
            };
            setProduct(formatted);
          }
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [slug, mockProduct]);

  // State
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [pincode, setPincode] = useState('');
  const [deliveryResult, setDeliveryResult] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [bundleAdded, setBundleAdded] = useState(false);
  const [imgZoom, setImgZoom] = useState(false);

  // Stores
  const addItem = useCartStore((s) => s.addItem);
  const { toggle, isWishlisted } = useWishlistStore();
  const { ids: recentlyViewedIds, addProduct: addRecentlyViewed } = useRecentlyViewedStore();

  const wishlisted = product ? isWishlisted(product.id) : false;

  // Track recently viewed
  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
    }
  }, [product, addRecentlyViewed]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center text-xs text-stone-500">
        Loading sacred product details...
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  // Dynamic recommendations
  const recommendedProducts = getRecommendedProducts(product, 4);
  const complementaryProducts = (product.complementaryProductIds || [])
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));

  // Bundle calculations (Current product + first complementary product)
  const bundleCompanion = complementaryProducts[0];
  const bundleTotal = product.discountedPrice + (bundleCompanion ? bundleCompanion.discountedPrice : 0);

  // Pincode validation
  const handleCheckDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode || pincode.length !== 6 || !/^\d+$/.test(pincode)) {
      setDeliveryResult('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    const days = (parseInt(pincode.slice(0, 2), 10) % 3) + 2;
    setDeliveryResult(`✅ Guaranteed dispatch to ${pincode} in ${days} days. Free delivery eligible.`);
  };

  const handleAddToCart = () => {
    const primaryImg = product.images[selectedImageIndex] || product.images[0];
    addItem({
      id: product.id,
      type: 'product',
      name: product.name,
      imageUrl: primaryImg?.url || '',
      price: product.discountedPrice,
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const handleAddBundleToCart = () => {
    const primaryImg = product.images[0];
    addItem({
      id: product.id,
      type: 'product',
      name: product.name,
      imageUrl: primaryImg?.url || '',
      price: product.discountedPrice,
      quantity: 1,
    });
    if (bundleCompanion) {
      const companionImg = bundleCompanion.images[0];
      addItem({
        id: bundleCompanion.id,
        type: 'product',
        name: bundleCompanion.name,
        imageUrl: companionImg?.url || '',
        price: bundleCompanion.discountedPrice,
        quantity: 1,
      });
    }
    setBundleAdded(true);
    setTimeout(() => setBundleAdded(false), 2000);
  };

  // Product reviews
  const productReviews = allReviews.filter((r) => r.productId === product.id);
  const reviewsToShow = productReviews.length > 0 ? productReviews : allReviews.slice(0, 3);
  const displayName = lang === 'hi' && product.nameHi ? product.nameHi : product.name;
  const activeImage = product.images[selectedImageIndex]?.url || product.images[0]?.url;

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#201B19]">
      {/* Breadcrumb Header */}
      <div className="border-b border-[#E8DFD2] bg-[#F7F2E7]/70 py-3">
        <div className="pb-container">
          <Breadcrumbs
            items={[
              { label: 'All Products', href: '/products' },
              { label: product.categoryName, href: `/products?category=${product.categoryId}` },
              { label: displayName },
            ]}
          />
        </div>
      </div>

      {/* Main Product Showcase */}
      <div className="pb-container py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Image Gallery & Badges */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square w-full rounded-3xl overflow-hidden border border-[#E8DFD2] bg-white shadow-md flex items-center justify-center">
              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 items-start">
                <span className="bg-[#8F1D21] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {product.categoryName}
                </span>
                {product.discountPercent > 0 && (
                  <span className="bg-white/95 text-[#8F1D21] text-xs font-bold px-2.5 py-0.5 rounded-md shadow-xs border border-[#E8DFD2]">
                    {product.discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => toggle(product.id)}
                className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  wishlisted
                    ? 'bg-[#8F1D21] text-white shadow-md'
                    : 'bg-white/90 hover:bg-white text-stone-600 hover:text-[#8F1D21] shadow-sm'
                }`}
                aria-label="Wishlist"
              >
                <Heart size={18} className={wishlisted ? 'fill-current' : ''} />
              </button>

              {/* Product Visual */}
              <div
                className="relative w-full h-full p-6 cursor-zoom-in flex items-center justify-center"
                onClick={() => setImgZoom(!imgZoom)}
                title="Click to toggle zoom"
              >
                <Image
                  src={activeImage}
                  alt={product.images[selectedImageIndex]?.alt || product.name}
                  fill
                  priority
                  unoptimized
                  className={`object-contain transition-transform duration-300 ${
                    imgZoom ? 'scale-125' : 'hover:scale-105'
                  }`}
                />
              </div>
            </div>

            {/* Thumbnail Row */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 bg-white p-1 transition-all ${
                      selectedImageIndex === idx
                        ? 'border-[#8F1D21] ring-2 ring-[#8F1D21]/20'
                        : 'border-[#E8DFD2] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image src={img.url} alt={img.alt} fill unoptimized className="object-contain" />
                  </button>
                ))}
              </div>
            )}

            {/* Sacred Purity & Authenticity Promise */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DFD2] shadow-sm space-y-3">
              <h4 className="font-serif text-sm font-bold text-[#201B19] flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#16A34A]" />
                <span>The Pooja Bhandar Authenticity Promise</span>
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs text-stone-600">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B78332]" />
                  <span>100% Pure & Untampered</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B78332]" />
                  <span>Traditional Artisan Origin</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B78332]" />
                  <span>Vedic Sanctity Guaranteed</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B78332]" />
                  <span>Free Shipping on Orders ₹499+</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing, Info, and Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              {/* Category & Tags */}
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span className="text-[11px] font-bold text-[#B78332] uppercase tracking-wider">
                  {product.categoryName}
                </span>
                {product.isBestseller && (
                  <span className="text-[10px] font-bold text-[#8F1D21] bg-[#FCECE8] px-2 py-0.5 rounded-full border border-[#8F1D21]/20">
                    ★ Bestseller
                  </span>
                )}
                {product.isTrending && (
                  <span className="text-[10px] font-bold text-[#B78332] bg-[#FAF0E0] px-2 py-0.5 rounded-full border border-[#E5B56A]/50">
                    ⚡ Trending
                  </span>
                )}
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#201B19] leading-tight">
                {displayName}
              </h1>

              {/* Rating & Stock */}
              <div className="flex items-center gap-4 mt-3 text-xs">
                <div className="flex items-center gap-1 font-bold text-[#B78332]">
                  <span>★</span>
                  <span>{product.rating}</span>
                  <span className="text-stone-400 font-normal">({product.reviewCount} reviews)</span>
                </div>
                <div className="h-3 w-px bg-stone-300" />
                <span className="text-[#16A34A] font-semibold flex items-center gap-1">
                  <CheckCircle2 size={13} />
                  <span>In Stock ({product.stock} units left)</span>
                </span>
              </div>
            </div>

            {/* Pricing Box */}
            <div className="bg-white rounded-2xl p-5 border border-[#E8DFD2] shadow-sm space-y-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-3xl font-bold text-[#8F1D21]">
                    {formatPrice(product.discountedPrice)}
                  </span>
                  {product.price > product.discountedPrice && (
                    <span className="text-base text-stone-400 line-through ml-2">
                      {formatPrice(product.price)}
                    </span>
                  )}
                  <span className="text-xs text-stone-500 block mt-0.5">
                    Inclusive of all taxes • Free shipping on ₹499+
                  </span>
                </div>
                {product.discountPercent > 0 && (
                  <span className="text-xs font-bold text-[#16A34A] bg-[#E8F5E9] px-2.5 py-1 rounded-full">
                    Save {formatPrice(product.price - product.discountedPrice)} ({product.discountPercent}% OFF)
                  </span>
                )}
              </div>

              {/* Quantity Selector & Action Buttons */}
              <div className="pt-2 border-t border-stone-100 space-y-3">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Quantity:
                  </span>
                  <div className="flex items-center border border-stone-300 rounded-xl bg-[#FAF7F0] overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 text-stone-600 hover:bg-stone-200 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center font-bold text-sm text-[#201B19]">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 text-stone-600 hover:bg-stone-200 transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    onClick={handleAddToCart}
                    className={`w-full py-3.5 px-4 rounded-full font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 ${
                      added
                        ? 'bg-[#16A34A] text-white'
                        : 'bg-[#8F1D21] hover:bg-[#721619] text-white'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check size={16} />
                        <span>Added to Cart!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={16} />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>

                  <Link
                    href="/checkout"
                    onClick={handleAddToCart}
                    className="w-full bg-[#B78332] hover:bg-[#9E6E25] text-white py-3.5 px-4 rounded-full font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center text-center"
                  >
                    <span>Buy Now</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Pincode Delivery Checker */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DFD2] shadow-sm space-y-2">
              <span className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                <MapPin size={14} className="text-[#8F1D21]" />
                Check Delivery & Availability in Your Area
              </span>
              <form onSubmit={handleCheckDelivery} className="flex gap-2">
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter 6-digit PIN code (e.g. 110001)"
                  className="flex-1 p-2.5 rounded-xl border border-stone-300 bg-[#FAF7F0] text-xs focus:outline-[#8F1D21]"
                />
                <button
                  type="submit"
                  className="bg-[#201B19] hover:bg-[#8F1D21] text-white text-xs font-semibold px-4 rounded-xl transition-colors"
                >
                  Check
                </button>
              </form>
              {deliveryResult && (
                <p className="text-xs text-[#16A34A] font-medium pt-1">
                  {deliveryResult}
                </p>
              )}
            </div>

            {/* Tabbed Info: Description, Specifications, Reviews */}
            <div className="bg-white rounded-2xl border border-[#E8DFD2] shadow-sm overflow-hidden">
              <div className="flex border-b border-[#E8DFD2] bg-[#FAF7F0]/60">
                {[
                  { key: 'desc', label: 'Description' },
                  { key: 'specs', label: 'Specifications' },
                  { key: 'reviews', label: `Reviews (${productReviews.length || 3})` },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`py-3 px-5 text-xs sm:text-sm font-bold transition-all border-b-2 ${
                      activeTab === tab.key
                        ? 'border-[#8F1D21] text-[#8F1D21] bg-white'
                        : 'border-transparent text-stone-500 hover:text-[#201B19]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-5 sm:p-6 text-xs sm:text-sm text-[#706862] leading-relaxed">
                {activeTab === 'desc' && (
                  <div className="space-y-3">
                    <p>{product.description}</p>
                    <p className="text-xs text-stone-500 font-medium pt-2 border-t border-stone-100">
                      Crafted specifically for sacred Hindu worship. Each piece is cleansed and packed with utmost sanctity.
                    </p>
                  </div>
                )}

                {activeTab === 'specs' && (
                  <div className="divide-y divide-stone-100">
                    {product.specifications.map((spec, i) => (
                      <div key={i} className="py-2 flex justify-between text-xs">
                        <span className="font-semibold text-stone-800">{spec.key}</span>
                        <span className="text-stone-600">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-4">
                    {reviewsToShow.map((rev, i) => (
                      <div key={i} className="pb-3 border-b border-stone-100 last:border-0 space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-stone-800 text-xs">{rev.userName}</span>
                          <span className="text-[10px] text-stone-400">{rev.date}</span>
                        </div>
                        <div className="flex text-amber-500 text-xs">
                          {'★'.repeat(rev.rating)}
                        </div>
                        <p className="text-xs text-stone-600">{rev.body}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Frequently Bought Together Bundle */}
        {bundleCompanion && (
          <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD2] shadow-sm">
            <span className="text-[11px] font-bold text-[#B78332] uppercase tracking-wider block mb-1">
              AUSPICIOUS PAIRING
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#201B19] mb-4">
              Frequently Bought Together
            </h3>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden relative border border-stone-200 bg-[#FAF7F0] p-2">
                  <Image src={product.images[0]?.url} alt={product.name} fill unoptimized className="object-contain" />
                </div>
                <span className="text-xl font-bold text-[#B78332]">+</span>
                <div className="w-20 h-20 rounded-xl overflow-hidden relative border border-stone-200 bg-[#FAF7F0] p-2">
                  <Image src={bundleCompanion.images[0]?.url} alt={bundleCompanion.name} fill unoptimized className="object-contain" />
                </div>
                <div className="text-xs text-stone-700">
                  <p className="font-bold text-sm text-[#201B19]">{product.name} + {bundleCompanion.name}</p>
                  <p className="text-stone-500">Perfect complementary pair for daily devotion</p>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <span className="text-xs text-stone-400 block">Combo Price:</span>
                  <span className="text-2xl font-bold text-[#8F1D21]">{formatPrice(bundleTotal)}</span>
                </div>
                <button
                  onClick={handleAddBundleToCart}
                  className={`py-3 px-5 rounded-full font-bold text-xs sm:text-sm shadow-md transition-all ${
                    bundleAdded ? 'bg-[#16A34A] text-white' : 'bg-[#8F1D21] hover:bg-[#721619] text-white'
                  }`}
                >
                  {bundleAdded ? 'Added Both to Cart!' : 'Add Both to Cart'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Verified Customer Reviews & Testimonials Section */}
        <ProductReviewsSection
          productId={product.slug || product.id}
          productName={product.name}
          initialRating={product.rating}
          initialReviewsCount={product.reviewCount || 38}
        />

        {/* Recommended Products Carousel/Grid */}
        {recommendedProducts.length > 0 && (
          <div className="mt-14 sm:mt-20 pt-10 border-t border-[#E8DFD2]">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold text-[#B78332] uppercase tracking-wider block mb-1">
                  DEVOTEES ALSO PURCHASED
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#201B19]">
                  Related Sacred Samagri
                </h2>
              </div>
              <Link
                href="/products"
                className="text-xs sm:text-sm font-semibold text-[#8F1D21] hover:underline flex items-center gap-1"
              >
                <span>View All Products</span>
                <ChevronRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {recommendedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
