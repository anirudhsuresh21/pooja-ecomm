import mongoose, { Schema, Document } from 'mongoose';

export interface IFlower extends Document {
  id: string;
  name: string;
  nameHi: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  price: number;
  discountedPrice: number;
  discountPercent: number;
  images: Array<{ url: string; alt: string; isPrimary: boolean }>;
  availableQuantities: number[];
  defaultQuantity: number;
  quantityUnit: string;
  isSubscriptionAvailable: boolean;
  freshnessGuarantee: string;
  rating: number;
  reviewCount: number;
  stock: number;
  availability: 'in_stock' | 'limited' | 'out_of_stock';
  tags: string[];
  deityOffering: string[];
  complementaryProductIds: string[];
  isActive: boolean;
}

const FlowerSchema = new Schema<IFlower>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    nameHi: { type: String, default: '' },
    slug: { type: String, required: true, unique: true, lowercase: true },
    categoryId: { type: String, required: true, index: true },
    categoryName: { type: String, required: true },
    shortDescription: { type: String, default: '' },
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    discountedPrice: { type: Number, required: true, min: 0 },
    discountPercent: { type: Number, default: 0 },
    images: [
      {
        url: { type: String, required: true },
        alt: { type: String, default: '' },
        isPrimary: { type: Boolean, default: true },
      },
    ],
    availableQuantities: [{ type: Number }],
    defaultQuantity: { type: Number, default: 1 },
    quantityUnit: { type: String, default: 'pack' },
    isSubscriptionAvailable: { type: Boolean, default: true },
    freshnessGuarantee: { type: String, default: 'Plucked fresh at 4:00 AM daily' },
    rating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 0 },
    stock: { type: Number, default: 100 },
    availability: { type: String, enum: ['in_stock', 'limited', 'out_of_stock'], default: 'in_stock' },
    tags: [{ type: String }],
    deityOffering: [{ type: String }],
    complementaryProductIds: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Flower = mongoose.model<IFlower>('Flower', FlowerSchema);
