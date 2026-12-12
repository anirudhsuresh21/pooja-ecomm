// TypeScript definitions & formatting utilities only.
// All catalog data is fetched dynamically from the backend API.

export interface Product {
  id: string;
  name: string;
  nameHi: string;
  slug: string;
  shortDescription: string;
  description: string;
  price: number;
  discountedPrice: number;
  discountPercent: number;
  images: { url: string; alt: string; isPrimary: boolean }[];
  categoryId: string;
  categoryName: string;
  brand?: string;
  tags: string[];
  specifications: { key: string; value: string }[];
  availability: 'in_stock' | 'limited' | 'out_of_stock';
  stock: number;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isBestseller: boolean;
  isTrending: boolean;
  complementaryProductIds: string[];
  relatedKitIds: string[];
  occasion?: string[];
}

export interface Category {
  id: string;
  name: string;
  nameHi: string;
  slug: string;
  description: string;
  icon: string;
  productCount: number;
  color: string;
}

export interface KitComponent {
  productId: string;
  productName: string;
  productNameHi: string;
  price: number;
  quantity: number;
  isMandatory: boolean;
  minQty: number;
  maxQty: number;
  imageUrl: string;
}

export interface PoojaKit {
  id: string;
  name: string;
  nameHi: string;
  slug: string;
  description: string;
  occasion: string;
  imageUrl: string;
  basePrice: number;
  components: KitComponent[];
  estimatedDuration: string;
  deity?: string;
}

export interface Pandit {
  id: string;
  name: string;
  photo: string;
  bio: string;
  languages: string[];
  experience: number;
  specializations: string[];
  location: string;
  rating: number;
  reviewCount: number;
  pricePerPooja: number;
  availableServices: { name: string; price: number; duration: string }[];
  isAvailable: boolean;
}

export interface Review {
  id: string;
  productId?: string;
  userName: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
  avatar: string;
}

export interface FestivalCollection {
  id: string;
  name: string;
  nameHi: string;
  slug: string;
  description: string;
  color: string;
  itemCount: number;
}

export function formatPrice(price: number | undefined | null): string {
  const safe = Number.isFinite(Number(price)) ? Number(price) : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}
