import mongoose, { Schema, Document } from 'mongoose';

export interface IBrand extends Document {
  name: string;
  slug: string;
  tagline: string;
  logoText: string;
  logoBg: string;
  logoTextColor: string;
  category: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BrandSchema = new Schema<IBrand>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    tagline: { type: String, default: 'Authentic Sacred Essentials' },
    logoText: { type: String, default: 'BRAND' },
    logoBg: { type: String, default: '#8F1D21' },
    logoTextColor: { type: String, default: '#FFFFFF' },
    category: { type: String, default: 'Pooja Essentials' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Brand = mongoose.model<IBrand>('Brand', BrandSchema);
