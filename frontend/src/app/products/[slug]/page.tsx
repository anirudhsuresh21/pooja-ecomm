'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Heart,
  ShoppingCart,
  Star,
  CheckCircle,
  Truck,
  ShieldCheck,
  RotateCcw,
  Package,
  Plus,
  Minus,
  Check,
  MapPin,
  Share2,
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
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore';
import { useLangStore } from '@/store/langStore';
import { t } from '@/lib/translations';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { slug } = resolvedParams;
  const { lang } = useLangStore();

  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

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

  const wishlisted = isWishlisted(product.id);

  // Track recently viewed
  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
    }
  }, [product, addRecentlyViewed]);

  // Dynamic recommendations
  const recommendedProducts = getRecommendedProducts(product, 4);
  const complementaryProducts = product.complementaryProductIds
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));
  const relatedKits = getRelatedKits(product.id);

  const recentlyViewedProducts = recentlyViewedIds
    .filter((id) => id !== product.id)
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 4);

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
    const days = parseInt(pincode.slice(0, 2), 10) % 3 + 2;
    setDeliveryResult(`✅ Demo Delivery: Guaranteed dispatch to ${pincode} in ${days} days. Free delivery eligible. Cash on delivery available.`);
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

  return (
    <div className="pb-container py-6 sm:py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-stone-500 mb-6 flex-wrap">
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:underline">{t('nav.products', lang)}</Link>
        <span>/</span>
        <Link href={`/products?category=${product.categoryId}`} className="hover:underline">
          {product.categoryName}
        </Link>
        <span>/</span>
        <span className="font-semibold text-stone-800 truncate max-w-xs" style={{ color: 'var(--maroon)' }}>
          {displayName}
        </span>
      </nav>

      {/* Main Product Display: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white p-5 sm:p-8 rounded-2xl border shadow-sm" style={{ borderColor: 'var(--border)' }}>
        {/* Left Column: Image Gallery & Zoom */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {/* Main Hero Image */}
          <div
            className="relative aspect-square w-full rounded-xl overflow-hidden bg-stone-50 border cursor-zoom-in"
            style={{ borderColor: 'var(--border)' }}
            onClick={() => setImgZoom(!imgZoom)}
            title="Click to toggle zoom"
          >
            {product.discountPercent > 0 && (
              <span className="absolute top-3 left-3 z-10 pb-badge pb-badge-saffron shadow">
                {product.discountPercent}% {t('product.off', lang)}
              </span>
            )}

            <button
              onClick={(e) => {
                e.stopPropagation();
                toggle(product.id);
              }}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 border border-stone-200 flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
              aria-label="Wishlist"
            >
              <Heart
                size={18}
                className={wishlisted ? 'fill-red-500 text-red-500' : 'text-stone-600'}
              />
            </button>

            <Image
              src={product.images[selectedImageIndex]?.url || product.images[0]?.url}
              alt={product.images[selectedImageIndex]?.alt || product.name}
              fill
              priority
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`object-cover object-center transition-transform duration-300 ${
                imgZoom ? 'scale-150' : 'hover:scale-105'
              }`}
            />
          </div>

          {/* Thumbnail strip if multiple images */}
          {product.images.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImageIndex === idx ? 'border-[var(--saffron)] ring-1 ring-[var(--saffron)]' : 'border-stone-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image src={img.url} alt={img.alt} fill unoptimized className="object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-stone-100 text-center text-xs text-stone-600">
            <div className="flex flex-col items-center p-2 rounded-lg bg-stone-50">
              <ShieldCheck size={18} className="text-[var(--saffron)] mb-1" />
              <span className="font-semibold text-stone-800">100% Pure</span>
              <span className="text-[10px] text-stone-400">Artisan Crafted</span>
            </div>
            <div className="flex flex-col items-center p-2 rounded-lg bg-stone-50">
              <Truck size={18} className="text-[var(--saffron)] mb-1" />
              <span className="font-semibold text-stone-800">Safe Delivery</span>
              <span className="text-[10px] text-stone-400">Protective Packing</span>
            </div>
            <div className="flex flex-col items-center p-2 rounded-lg bg-stone-50">
              <RotateCcw size={18} className="text-[var(--saffron)] mb-1" />
              <span className="font-semibold text-stone-800">7-Day Returns</span>
              <span className="text-[10px] text-stone-400">Hassle-free</span>
            </div>
          </div>
        </div>

        {/* Right Column: Information, Pricing & Actions */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Category & Tag badges */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold tracking-wider uppercase text-stone-500 bg-stone-100 px-2.5 py-0.5 rounded">
                {product.categoryName}
              </span>
              {product.isBestseller && (
                <span className="pb-badge pb-badge-gold">
                  ★ Bestseller
                </span>
              )}
              {product.isTrending && (
                <span className="pb-badge pb-badge-maroon">
                  ⚡ Trending
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight" style={{ color: 'var(--maroon)' }}>
              {displayName}
            </h1>

            {/* Rating Row */}
            <div className="flex items-center gap-3 text-xs sm:text-sm">
              <div className="flex items-center text-amber-500 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                <Star size={14} className="fill-amber-400 text-amber-400 mr-1" />
                <span className="font-bold text-stone-800">{product.rating}</span>
                <span className="text-stone-400 mx-1">/ 5</span>
              </div>
              <span className="text-stone-500 underline cursor-pointer" onClick={() => setActiveTab('reviews')}>
                {product.reviewCount} {t('product.reviews', lang)}
              </span>
              <span className="text-stone-300">•</span>
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle size={14} /> Verified Religious Product
              </span>
            </div>

            {/* Price Box */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50/50 to-orange-50/30 border border-amber-100">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold" style={{ color: 'var(--saffron)' }}>
                  {formatPrice(product.discountedPrice)}
                </span>
                {product.price > product.discountedPrice && (
                  <span className="text-base text-stone-400 line-through">
                    {formatPrice(product.price)}
                  </span>
                )}
                {product.discountPercent > 0 && (
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                    Save {formatPrice(product.price - product.discountedPrice)} ({product.discountPercent}% OFF)
                  </span>
                )}
              </div>
              <p className="text-[11px] text-stone-500 mt-1">Inclusive of all local taxes. Free shipping on orders ₹499+.</p>
            </div>

            {/* Short Description */}
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Stock Availability */}
            <div className="flex items-center gap-2 text-xs">
              <span className="font-medium text-stone-500">Availability:</span>
              {product.availability === 'in_stock' && (
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  ● In Stock ({product.stock} units left)
                </span>
              )}
              {product.availability === 'limited' && (
                <span className="text-amber-700 font-semibold flex items-center gap-1">
                  ● Only {product.stock} left in stock - order soon
                </span>
              )}
              {product.availability === 'out_of_stock' && (
                <span className="text-red-700 font-semibold">● Currently Out of Stock</span>
              )}
            </div>

            {/* Quantity Selector + Add to Cart */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Qty Counter */}
              <div className="flex items-center border border-stone-300 rounded-lg bg-stone-50 self-start sm:self-auto">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2.5 hover:bg-stone-200 transition-colors rounded-l-lg text-stone-700 disabled:opacity-40"
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="w-12 text-center text-sm font-bold text-stone-800">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-2.5 hover:bg-stone-200 transition-colors rounded-r-lg text-stone-700"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Add to Cart CTA */}
              <button
                onClick={handleAddToCart}
                className={`btn-primary flex-1 py-3 px-6 text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 ${
                  added ? 'bg-emerald-600' : ''
                }`}
                style={added ? { backgroundColor: '#059669' } : undefined}
              >
                {added ? (
                  <>
                    <Check size={18} className="stroke-[3]" />
                    <span>Added {quantity} Item(s) to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart size={18} />
                    <span>{t('product.addToCart', lang)}</span>
                  </>
                )}
              </button>

              {/* Wishlist CTA */}
              <button
                onClick={() => toggle(product.id)}
                className={`p-3 rounded-lg border flex items-center justify-center transition-colors ${
                  wishlisted ? 'border-red-300 bg-red-50 text-red-600' : 'border-stone-300 hover:bg-stone-50 text-stone-700'
                }`}
                title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart size={20} className={wishlisted ? 'fill-red-500 text-red-500' : ''} />
              </button>
            </div>

            {/* Delivery Pincode Checker */}
            <div className="pt-4 border-t border-stone-100">
              <span className="text-xs font-bold text-stone-800 block mb-2 flex items-center gap-1.5">
                <MapPin size={14} className="text-[var(--saffron)]" />
                {t('product.checkDelivery', lang)}
              </span>
              <form onSubmit={handleCheckDelivery} className="flex gap-2 max-w-sm">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit PIN code"
                  className="flex-1 px-3 py-1.5 text-xs rounded-lg border bg-white focus:outline-none focus:ring-1 focus:ring-[var(--saffron)]"
                  style={{ borderColor: 'var(--border)' }}
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-[var(--maroon)] text-white hover:opacity-90 transition-opacity"
                >
                  {t('product.checkPin', lang)}
                </button>
              </form>
              {deliveryResult && (
                <p className="mt-2 text-xs font-medium text-emerald-800 bg-emerald-50 p-2 rounded border border-emerald-200">
                  {deliveryResult}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Description, Specifications, Devotee Reviews */}
      <div className="mt-10 bg-white rounded-2xl border p-6 sm:p-8 shadow-sm" style={{ borderColor: 'var(--border)' }}>
        <div className="flex border-b border-stone-200 gap-4 sm:gap-8 overflow-x-auto mb-6">
          <button
            onClick={() => setActiveTab('desc')}
            className={`pb-3 text-sm font-heading font-bold transition-all relative ${
              activeTab === 'desc' ? 'text-[var(--maroon)] border-b-2 border-[var(--saffron)]' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            {t('product.description', lang)}
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-3 text-sm font-heading font-bold transition-all relative ${
              activeTab === 'specs' ? 'text-[var(--maroon)] border-b-2 border-[var(--saffron)]' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            {t('product.specifications', lang)}
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 text-sm font-heading font-bold transition-all relative ${
              activeTab === 'reviews' ? 'text-[var(--maroon)] border-b-2 border-[var(--saffron)]' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            {t('product.reviews', lang)} ({product.reviewCount})
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'desc' && (
          <div className="prose prose-stone max-w-none text-xs sm:text-sm text-stone-700 leading-relaxed space-y-4">
            <p>{product.description}</p>
            <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 text-amber-950 text-xs">
              <strong className="block font-heading font-bold mb-1">Ritual Significance & Devotional Note:</strong>
              This product is sanctified and crafted following traditional Vedic guidelines. Proper care includes washing with pitambari for brass or clean lukewarm water, avoiding abrasive chemicals.
            </div>
          </div>
        )}

        {activeTab === 'specs' && (
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <tbody>
                {product.specifications.map((spec, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-stone-50' : 'bg-white'}>
                    <td className="py-2.5 px-4 font-semibold text-stone-700 w-1/3 border-b border-stone-200">
                      {spec.key}
                    </td>
                    <td className="py-2.5 px-4 text-stone-600 border-b border-stone-200">
                      {spec.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-6">
            {/* Reviews Summary */}
            <div className="flex flex-col sm:flex-row items-center gap-6 p-5 rounded-xl bg-stone-50 border">
              <div className="text-center sm:text-left">
                <span className="text-4xl font-extrabold text-stone-900">{product.rating}</span>
                <div className="flex items-center justify-center sm:justify-start gap-1 my-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs text-stone-500">Based on {product.reviewCount} customer reviews</span>
              </div>

              <div className="flex-1 w-full space-y-1.5 text-xs text-stone-600 max-w-xs">
                <div className="flex items-center gap-2">
                  <span>5★</span>
                  <div className="flex-1 h-2 bg-stone-200 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400 w-[82%]" />
                  </div>
                  <span className="w-8 text-right">82%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>4★</span>
                  <div className="flex-1 h-2 bg-stone-200 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400 w-[14%]" />
                  </div>
                  <span className="w-8 text-right">14%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>3★</span>
                  <div className="flex-1 h-2 bg-stone-200 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400 w-[3%]" />
                  </div>
                  <span className="w-8 text-right">3%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>2★</span>
                  <div className="flex-1 h-2 bg-stone-200 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400 w-[1%]" />
                  </div>
                  <span className="w-8 text-right">1%</span>
                </div>
              </div>
            </div>

            {/* List of Reviews */}
            <div className="space-y-4">
              {reviewsToShow.map((rev) => (
                <div key={rev.id} className="p-4 rounded-xl border border-stone-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[var(--maroon)] text-white text-xs font-bold flex items-center justify-center">
                        {rev.avatar}
                      </div>
                      <span className="text-xs font-bold text-stone-800">{rev.userName}</span>
                      <span className="text-[11px] text-stone-400">({rev.location})</span>
                    </div>
                    <span className="text-[11px] text-stone-400">{rev.date}</span>
                  </div>

                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className={i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'} />
                    ))}
                  </div>

                  <h4 className="font-heading font-bold text-xs sm:text-sm text-stone-900">{rev.title}</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">{rev.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Frequently Bought Together Bundle */}
      {bundleCompanion && (
        <div className="mt-10 p-6 rounded-2xl bg-white border shadow-sm" style={{ borderColor: 'var(--border)' }}>
          <h2 className="font-heading font-bold text-lg sm:text-xl mb-4" style={{ color: 'var(--maroon)' }}>
            {t('section.frequentlyBought', lang)}
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
              {/* Product 1 */}
              <div className="flex items-center gap-3 p-3 rounded-xl border bg-stone-50 max-w-xs">
                <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-stone-200">
                  <Image src={product.images[0]?.url} alt={product.name} fill unoptimized className="object-cover" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-stone-800 line-clamp-1">{product.name}</span>
                  <span className="text-xs font-bold text-[var(--saffron)]">{formatPrice(product.discountedPrice)}</span>
                </div>
              </div>

              <span className="text-xl font-bold text-stone-400">+</span>

              {/* Product 2 */}
              <Link href={`/products/${bundleCompanion.slug}`} className="flex items-center gap-3 p-3 rounded-xl border bg-stone-50 max-w-xs hover:border-[var(--saffron)] transition-colors">
                <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-stone-200">
                  <Image src={bundleCompanion.images[0]?.url} alt={bundleCompanion.name} fill unoptimized className="object-cover" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-stone-800 line-clamp-1">{bundleCompanion.name}</span>
                  <span className="text-xs font-bold text-[var(--saffron)]">{formatPrice(bundleCompanion.discountedPrice)}</span>
                </div>
              </Link>
            </div>

            {/* Total + Bundle Button */}
            <div className="flex items-center gap-4 border-t md:border-t-0 pt-3 md:pt-0 w-full md:w-auto justify-between md:justify-end">
              <div>
                <span className="text-xs text-stone-400 block">Bundle Price:</span>
                <span className="text-xl font-extrabold text-[var(--saffron)]">
                  {formatPrice(bundleTotal)}
                </span>
              </div>

              <button
                onClick={handleAddBundleToCart}
                className="btn-primary text-xs py-2.5 px-4 font-bold shadow"
              >
                {bundleAdded ? '✓ Bundle Added!' : 'Add Both to Cart'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Related Pooja Kits */}
      {relatedKits.length > 0 && (
        <div className="mt-12">
          <div className="mb-4">
            <h2 className="font-heading font-bold text-xl" style={{ color: 'var(--maroon)' }}>
              {t('product.relatedKits', lang)}
            </h2>
            <p className="text-xs text-stone-500">This item is also included in these complete ready-to-use ritual kits</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {relatedKits.map((kit) => (
              <div key={kit.id} className="p-4 rounded-xl border bg-white flex items-center justify-between gap-4 shadow-sm" style={{ borderColor: 'var(--border)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center text-xl shrink-0">
                    📦
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm text-stone-900">{kit.name}</h3>
                    <span className="text-xs text-stone-500">{kit.occasion}</span>
                  </div>
                </div>
                <Link
                  href="/kits"
                  className="btn-secondary text-xs py-1.5 px-3 font-semibold shrink-0"
                >
                  View Kit
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Similar Products */}
      <div className="mt-12">
        <div className="mb-6 pb-2 border-b border-stone-200">
          <h2 className="font-heading font-bold text-xl sm:text-2xl" style={{ color: 'var(--maroon)' }}>
            {t('product.similarProducts', lang)}
          </h2>
          <p className="text-xs text-stone-500">Carefully curated companions for your puja alter</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {recommendedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      {/* Recently Viewed Products */}
      {recentlyViewedProducts.length > 0 && (
        <div className="mt-12 pt-8 border-t border-stone-200">
          <div className="mb-6">
            <h2 className="font-heading font-bold text-xl" style={{ color: 'var(--maroon)' }}>
              {t('section.recentlyViewed', lang)}
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {recentlyViewedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
