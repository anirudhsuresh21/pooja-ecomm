/**
 * Pooja Bhandar Centralized Backend API Client
 */

function getApiBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, '');
  }
  if (typeof window !== 'undefined') {
    // In client browser, empty string hits same-origin domain (/api/...) directly
    return '';
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'http://localhost:5000';
}

const API_BASE = getApiBaseUrl();

export async function fetchFromApi<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  const res = await fetch(url, {
    cache: 'no-store',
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

export async function updateOrderStatusAdmin(orderNumber: string, status: string) {
  return fetchFromApi(`/api/checkout/orders/${encodeURIComponent(orderNumber)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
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
