/**
 * Pooja Bhandar Centralized Backend API Client
 */

function getApiBase(): string {
  const envUrl = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (typeof window !== 'undefined') {
    const isLocalHost =
      window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

    // On a deployed Vercel/production domain, never hit localhost:5000 — use same-origin /api/*
    if (!isLocalHost) {
      if (envUrl && !envUrl.includes('localhost') && !envUrl.includes('127.0.0.1')) {
        return envUrl.replace(/\/+$/, '');
      }
      return '';
    }

    return envUrl ? envUrl.replace(/\/+$/, '') : 'http://localhost:5000';
  }

  // Server-side (SSR)
  if (envUrl && !envUrl.includes('localhost')) {
    return envUrl.replace(/\/+$/, '');
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return envUrl || 'http://localhost:5000';
}

export async function fetchFromApi<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const base = getApiBase();
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${base}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || data.message || `Request failed with status ${res.status}`);
  }

  return data;
}

// ── Auth API ─────────────────────────────────────────────────────────────────
export async function verifyOtpApi(phone: string, otp: string, name?: string) {
  return fetchFromApi('/api/auth/verify-otp', {
    method: 'POST',
    body: JSON.stringify({ phone, otp, name }),
  });
}

export async function updateProfileApi(phone: string, name: string, email?: string) {
  return fetchFromApi('/api/auth/profile', {
    method: 'PATCH',
    body: JSON.stringify({ phone, name, email }),
  });
}

// ── Products API ─────────────────────────────────────────────────────────────
export async function getApiProducts(params: { category?: string; search?: string; page?: number; limit?: number } = {}) {
  const query = new URLSearchParams();
  if (params.category) query.set('category', params.category);
  if (params.search) query.set('search', params.search);
  if (params.page) query.set('page', params.page.toString());
  if (params.limit) query.set('limit', params.limit.toString());

  const qStr = query.toString();
  return fetchFromApi(`/api/products${qStr ? `?${qStr}` : ''}`);
}

export async function getApiProductBySlug(slug: string) {
  return fetchFromApi(`/api/products/${slug}`);
}

// ── Coupons API ──────────────────────────────────────────────────────────────
export async function validateCouponCode(code: string, cartTotal: number) {
  return fetchFromApi('/api/coupons/validate', {
    method: 'POST',
    body: JSON.stringify({ code, cartTotal }),
  });
}

export async function getActiveCoupons() {
  return fetchFromApi('/api/coupons/active');
}

// ── Checkout & Orders API ────────────────────────────────────────────────────
export async function calculateAuthoritativeTotals(items: any[], discountCode?: string) {
  return fetchFromApi('/api/checkout/calculate', {
    method: 'POST',
    body: JSON.stringify({ items, discountCode }),
  });
}

export async function placeAuthoritativeOrder(orderPayload: any) {
  return fetchFromApi('/api/checkout/orders', {
    method: 'POST',
    body: JSON.stringify(orderPayload),
  });
}

export async function getDevoteeOrders(phone: string) {
  return fetchFromApi(`/api/checkout/orders/user/${encodeURIComponent(phone)}`);
}

export async function trackOrderLive(orderNumber: string) {
  return fetchFromApi(`/api/checkout/orders/track/${encodeURIComponent(orderNumber)}`);
}

export async function cancelDevoteeOrder(orderNumber: string, reason?: string) {
  return fetchFromApi(`/api/checkout/orders/${encodeURIComponent(orderNumber)}/cancel`, {
    method: 'PATCH',
    body: JSON.stringify({ reason }),
  });
}

export async function updateOrderStatusAdmin(
  orderNumber: string,
  status: string,
  extra?: { trackingNumber?: string; courierPartner?: string; adminNotes?: string }
) {
  return fetchFromApi(`/api/checkout/orders/${encodeURIComponent(orderNumber)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status, ...extra }),
  });
}

export async function getAdminOrdersList() {
  return fetchFromApi('/api/checkout/orders');
}

// ── Pandit Booking API ───────────────────────────────────────────────────────
export async function getApiPandits(filter: { language?: string; location?: string } = {}) {
  const query = new URLSearchParams();
  if (filter.language && filter.language !== 'all') query.set('language', filter.language);
  if (filter.location && filter.location !== 'all') query.set('location', filter.location);

  const q = query.toString();
  return fetchFromApi(`/api/pandits${q ? `?${q}` : ''}`);
}

export async function getApiPanditProfile(id: string) {
  return fetchFromApi(`/api/pandits/${encodeURIComponent(id)}`);
}

export async function checkPanditMuhuratSlot(panditId: string, date: string, timeSlot: string) {
  return fetchFromApi('/api/pandits/check-availability', {
    method: 'POST',
    body: JSON.stringify({ panditId, date, timeSlot }),
  });
}

// ── Customer Reviews API ─────────────────────────────────────────────────────
export async function getProductReviews(productId: string) {
  return fetchFromApi(`/api/reviews/${encodeURIComponent(productId)}`);
}

export async function submitProductReview(payload: {
  productId: string;
  userName: string;
  userPhone?: string;
  rating: number;
  title: string;
  comment: string;
  photos?: string[];
}) {
  return fetchFromApi('/api/reviews', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// ── Flower Subscriptions API ─────────────────────────────────────────────────
export async function getDevoteeSubscriptions(phone: string) {
  return fetchFromApi(`/api/subscriptions/${encodeURIComponent(phone)}`);
}

export async function createFlowerSubscription(payload: any) {
  return fetchFromApi('/api/subscriptions', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function toggleSubscriptionSkipDate(subscriptionId: string, date: string, action: 'skip' | 'unskip') {
  return fetchFromApi(`/api/subscriptions/${encodeURIComponent(subscriptionId)}/skip-date`, {
    method: 'PATCH',
    body: JSON.stringify({ date, action }),
  });
}

export async function updateSubscriptionState(subscriptionId: string, status: 'active' | 'paused' | 'cancelled') {
  return fetchFromApi(`/api/subscriptions/${encodeURIComponent(subscriptionId)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

// ── Admin Control Centre API ─────────────────────────────────────────────────
export async function getAdminOverview(days = 30) {
  return fetchFromApi(`/api/admin/overview?days=${days}`);
}

export async function getAdminOrders(params: { status?: string; paymentStatus?: string; search?: string } = {}) {
  const query = new URLSearchParams();
  if (params.status && params.status !== 'all') query.set('status', params.status);
  if (params.paymentStatus && params.paymentStatus !== 'all') query.set('paymentStatus', params.paymentStatus);
  if (params.search) query.set('search', params.search);
  const q = query.toString();
  return fetchFromApi(`/api/admin/orders${q ? `?${q}` : ''}`);
}

export async function patchAdminOrder(
  orderNumber: string,
  payload: {
    status?: string;
    paymentStatus?: string;
    courierPartner?: string;
    trackingNumber?: string;
    adminNotes?: string;
    actor?: string;
  }
) {
  return fetchFromApi(`/api/admin/orders/${encodeURIComponent(orderNumber)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function getAdminBookings() {
  return fetchFromApi('/api/admin/bookings');
}

export async function getAdminSubscriptions() {
  return fetchFromApi('/api/admin/subscriptions');
}

export async function patchAdminSubscriptionStatus(id: string, status: 'active' | 'paused' | 'cancelled', actor?: string) {
  return fetchFromApi(`/api/admin/subscriptions/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status, actor }),
  });
}

export async function getAdminProducts() {
  return fetchFromApi('/api/admin/products');
}

export async function createAdminProduct(payload: any) {
  return fetchFromApi('/api/admin/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function patchAdminProduct(id: string, payload: any) {
  return fetchFromApi(`/api/admin/products/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function getAdminCategories() {
  return fetchFromApi('/api/admin/categories');
}

export async function createAdminCategory(payload: { name: string; description?: string; image?: string; actor?: string }) {
  return fetchFromApi('/api/admin/categories', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getAdminCustomers() {
  return fetchFromApi('/api/admin/customers');
}

export async function getAdminCampaigns() {
  return fetchFromApi('/api/admin/campaigns');
}

export async function createAdminCampaign(payload: any) {
  return fetchFromApi('/api/campaigns', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deleteAdminCampaign(id: string) {
  return fetchFromApi(`/api/campaigns/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export async function getAdminAuditLogs() {
  return fetchFromApi('/api/admin/audit-logs');
}

export async function getAdminSettings() {
  return fetchFromApi('/api/admin/settings');
}

export async function saveAdminSettings(payload: any) {
  return fetchFromApi('/api/admin/settings', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function getPublicBrands() {
  return fetchFromApi('/api/products/brands');
}

export async function getPublicCampaigns() {
  return fetchFromApi('/api/campaigns');
}

export async function getAuspiciousDates() {
  return fetchFromApi('/api/pandits/auspicious-dates');
}

export async function getAdminBrands() {
  return fetchFromApi('/api/admin/brands');
}

export async function createAdminBrand(payload: {
  name: string;
  tagline?: string;
  logoText?: string;
  logoBg?: string;
  category?: string;
  actor?: string;
}) {
  return fetchFromApi('/api/admin/brands', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function mapBrandProducts(brandId: string, productIds: string[], actor?: string) {
  return fetchFromApi(`/api/admin/brands/${encodeURIComponent(brandId)}/products`, {
    method: 'PUT',
    body: JSON.stringify({ productIds, actor }),
  });
}

export async function getPublicKits(params: { month?: number; all?: boolean } = {}) {
  const q = new URLSearchParams();
  if (params.month) q.set('month', String(params.month));
  if (params.all) q.set('all', 'true');
  const qStr = q.toString();
  return fetchFromApi(`/api/kits${qStr ? `?${qStr}` : ''}`);
}

export async function getAdminKits() {
  return fetchFromApi('/api/admin/kits');
}

export async function createAdminKit(payload: any) {
  return fetchFromApi('/api/admin/kits', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateAdminKit(id: string, payload: any) {
  return fetchFromApi(`/api/admin/kits/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteAdminKit(id: string) {
  return fetchFromApi(`/api/admin/kits/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

// ── Storefront Catalog API Helpers ───────────────────────────────────────────
export function mapApiProduct(p: any) {
  return {
    id: p.slug || p._id,
    name: p.name,
    nameHi: p.nameHi || p.name,
    slug: p.slug,
    description: p.description || '',
    shortDescription: p.shortDescription || p.description || '',
    price: Number(p.price || 0),
    discountedPrice: Number(p.discountedPrice || p.price || 0),
    discountPercent: Number(p.discountPercent || 0),
    images:
      Array.isArray(p.images) && p.images.length > 0
        ? p.images.map((img: any, idx: number) => ({
            url: typeof img === 'string' ? img : img.url,
            alt: img?.alt || p.name,
            isPrimary: img?.isPrimary ?? idx === 0,
          }))
        : [{ url: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=600&q=80', alt: p.name, isPrimary: true }],
    categoryId: p.category?.slug || p.categoryId || 'pooja-samagri',
    categoryName: p.category?.name || p.categoryName || 'Pooja Samagri',
    brand: p.brand || '',
    rating: Number(p.rating || 4.8),
    reviewCount: Number(p.reviewCount || 25),
    availability: ((p.stock ?? 50) > 0 ? 'in_stock' : 'out_of_stock') as 'in_stock' | 'out_of_stock' | 'limited',
    stock: Number(p.stock ?? 50),
    isBestseller: Boolean(p.isBestseller || p.isFeatured),
    isFeatured: Boolean(p.isFeatured),
    isTrending: Boolean(p.isTrending),
    tags: Array.isArray(p.tags) ? p.tags : ['pooja'],
    specifications: Array.isArray(p.specifications) ? p.specifications : [{ key: 'Purity', value: '100% Vedic Standard' }],
    complementaryProductIds: Array.isArray(p.complementaryProductIds) ? p.complementaryProductIds : [],
    relatedKitIds: Array.isArray(p.relatedKitIds) ? p.relatedKitIds : [],
    occasion: Array.isArray(p.occasion) ? p.occasion : [],
  };
}

export function mapApiPandit(p: any) {
  return {
    id: p.id || p._id,
    name: p.name,
    photo: p.image || p.photo || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    bio: p.bio || '',
    languages: Array.isArray(p.languages) ? p.languages : ['Hindi', 'Sanskrit'],
    experience: Number(p.yearsOfExperience || parseInt(String(p.experience || '15'), 10) || 15),
    specializations: Array.isArray(p.specialties) ? p.specialties : Array.isArray(p.specializations) ? p.specializations : [],
    location: p.location || 'Varanasi, UP',
    rating: Number(p.rating || 4.9),
    reviewCount: Number(p.reviewCount || 100),
    pricePerPooja: Number(p.priceWithoutSamagri || p.pricePerPooja || 2100),
    availableServices: Array.isArray(p.availableServices)
      ? p.availableServices
      : (Array.isArray(p.specialties) ? p.specialties : []).map((s: string) => ({
          name: s,
          price: Number(p.priceWithoutSamagri || 2100),
          duration: '2 hours',
        })),
    isAvailable: p.isActive !== false,
    videos: p.videos || [],
    photos: p.photos || [],
    reviews: p.reviews || [],
  };
}

export async function getPublicCategories() {
  return fetchFromApi('/api/categories');
}

export async function getPublicFlowers(params: { category?: string; search?: string } = {}) {
  const query = new URLSearchParams();
  if (params.category) query.set('category', params.category);
  if (params.search) query.set('search', params.search);
  const qStr = query.toString();
  return fetchFromApi(`/api/flowers${qStr ? `?${qStr}` : ''}`);
}

export async function getFlowerBySlugApi(slug: string) {
  return fetchFromApi(`/api/flowers/${encodeURIComponent(slug)}`);
}

export async function getFlowerWorshipRules() {
  return fetchFromApi('/api/flowers/worship-rules');
}

export async function getPublicCeremonies() {
  return fetchFromApi('/api/pandits/ceremonies');
}

export async function getCeremonyByIdApi(id: string) {
  return fetchFromApi(`/api/pandits/ceremonies/${encodeURIComponent(id)}`);
}

export async function getPanditLanguages() {
  return fetchFromApi('/api/pandits/languages');
}

export async function getPublicPandits(params: {
  language?: string;
  location?: string;
  date?: string;
  timeSlot?: string;
  pooja?: string;
} = {}) {
  const query = new URLSearchParams();
  if (params.language) query.set('language', params.language);
  if (params.location) query.set('location', params.location);
  if (params.date) query.set('date', params.date);
  if (params.timeSlot) query.set('timeSlot', params.timeSlot);
  if (params.pooja) query.set('pooja', params.pooja);
  const qStr = query.toString();
  return fetchFromApi(`/api/pandits${qStr ? `?${qStr}` : ''}`);
}

export async function calculateCheckoutTotals(items: any[], discountCode?: string) {
  return fetchFromApi('/api/checkout/calculate', {
    method: 'POST',
    body: JSON.stringify({ items, discountCode }),
  });
}

export async function getPublicPanditById(id: string) {
  return fetchFromApi(`/api/pandits/${encodeURIComponent(id)}`);
}

export async function getPublicReviews() {
  return fetchFromApi('/api/reviews');
}

export async function getUpiConfig() {
  return fetchFromApi('/api/checkout/upi-config');
}

export async function scanUpiScreenshot(screenshotUrl: string) {
  return fetchFromApi('/api/checkout/scan-upi-screenshot', {
    method: 'POST',
    body: JSON.stringify({ screenshotUrl }),
  });
}
