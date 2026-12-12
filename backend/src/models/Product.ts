import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  nameHi?: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  discountedPrice?: number;
  discountPercent?: number;
  images: Array<{ url: string; alt: string; isPrimary: boolean }>;
  category: mongoose.Types.ObjectId;
  subcategory?: mongoose.Types.ObjectId;
  brandId?: mongoose.Types.ObjectId;
  brand?: string;
  tags: string[];
  specifications: Array<{ key: string; value: string }>;
  availability: 'in_stock' | 'out_of_stock' | 'limited';
  stock: number;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isBestseller?: boolean;
  isTrending?: boolean;
  occasion?: string[];
  complementaryProductIds?: string[];
  relatedKitIds?: string[];
  isActive: boolean;
  complementaryProducts: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    nameHi: { type: String, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    shortDescription: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    discountedPrice: { type: Number, min: 0 },
    discountPercent: { type: Number, min: 0, max: 100 },
    images: [
      {
        url: { type: String, required: true },
        alt: { type: String, default: '' },
        isPrimary: { type: Boolean, default: false },
      },
    ],
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    subcategory: { type: Schema.Types.ObjectId, ref: 'Category' },
    brandId: { type: Schema.Types.ObjectId, ref: 'Brand', index: true },
    brand: { type: String, trim: true, index: true },
    tags: [{ type: String, lowercase: true }],
    specifications: [
      {
        key: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
    availability: {
      type: String,
      enum: ['in_stock', 'out_of_stock', 'limited'],
      default: 'in_stock',
    },
    stock: { type: Number, default: 0, min: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isBestseller: { type: Boolean, default: false },
    isTrending: { type: Boolean, default: false },
    occasion: [{ type: String }],
    complementaryProductIds: [{ type: String }],
    relatedKitIds: [{ type: String }],
    isActive: { type: Boolean, default: true },
    complementaryProducts: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
  },
  { timestamps: true }
);

// Text search index
ProductSchema.index({ name: 'text', description: 'text', tags: 'text' });
ProductSchema.index({ category: 1, isActive: 1 });
ProductSchema.index({ isFeatured: 1, isActive: 1 });

export const Product = mongoose.model<IProduct>('Product', ProductSchema);
