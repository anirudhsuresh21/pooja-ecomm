// ─── API Response Shapes ──────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  pagination?: PaginationMeta;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

// ─── Product ──────────────────────────────────────────────────────────────────

export interface ProductImage {
  url: string;
  alt: string;
  isPrimary: boolean;
}

export interface ProductSpecification {
  key: string;
  value: string;
}

export type ProductAvailability = 'in_stock' | 'out_of_stock' | 'limited';

export interface ProductBase {
  _id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  discountedPrice?: number;
  discountPercent?: number;
  images: ProductImage[];
  category: string;
  subcategory?: string;
  tags: string[];
  specifications: ProductSpecification[];
  availability: ProductAvailability;
  stock: number;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── Category ─────────────────────────────────────────────────────────────────

export interface CategoryBase {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parent?: string;
  isActive: boolean;
}

// ─── Kit ──────────────────────────────────────────────────────────────────────

export interface KitComponent {
  product: string; // product id
  productName: string;
  productPrice: number;
  quantity: number;
  isMandatory: boolean;
  minQty: number;
  maxQty: number;
}

export interface KitBase {
  _id: string;
  name: string;
  slug: string;
  description: string;
  occasion: string;
  images: ProductImage[];
  basePrice: number;
  components: KitComponent[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── User / Auth ──────────────────────────────────────────────────────────────

export type UserRole = 'customer' | 'admin';

export interface UserBase {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  createdAt: string;
}

export interface Address {
  _id?: string;
  label: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  isDefault: boolean;
}

// ─── Cart ─────────────────────────────────────────────────────────────────────

export interface CartItem {
  product: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
}

export interface CartBase {
  items: CartItem[];
  subtotal: number;
}

// ─── Order ────────────────────────────────────────────────────────────────────

export type OrderStatus =
  | 'pending_payment'
  | 'payment_review'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type PaymentMethod = 'upi' | 'cod' | 'bank_transfer';

export interface OrderBase {
  _id: string;
  user: string;
  items: CartItem[];
  shippingAddress: Address;
  subtotal: number;
  shippingCharge: number;
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentScreenshot?: string;
  paymentVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── Pandit ───────────────────────────────────────────────────────────────────

export interface PanditBase {
  _id: string;
  name: string;
  slug: string;
  bio: string;
  photo: string;
  specializations: string[];
  languages: string[];
  experience: number;
  rating: number;
  reviewCount: number;
  isAvailable: boolean;
  pricePerPooja: number;
  createdAt: string;
}

// ─── Review ───────────────────────────────────────────────────────────────────

export interface ReviewBase {
  _id: string;
  user: string;
  userName: string;
  product: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
}
