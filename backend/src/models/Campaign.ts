import mongoose, { Schema, Document } from 'mongoose';

export interface ICampaign extends Document {
  brandId: string;
  brandName: string;
  brandLogoText: string;
  headline: string;
  headlineHi?: string;
  description: string;
  offerTag: string;
  bannerDesktop: string;
  bannerMobile: string;
  ctaText: string;
  ctaUrl: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  order: number;
  badge: string;
  accentColor: string;
  createdAt: Date;
  updatedAt: Date;
}

const CampaignSchema = new Schema<ICampaign>(
  {
    brandId: { type: String, required: true },
    brandName: { type: String, required: true },
    brandLogoText: { type: String, required: true },
    headline: { type: String, required: true },
    headlineHi: String,
    description: { type: String, required: true },
    offerTag: { type: String, required: true },
    bannerDesktop: { type: String, required: true },
    bannerMobile: { type: String, required: true },
    ctaText: { type: String, default: 'Explore Collection' },
    ctaUrl: { type: String, default: '/products' },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 1 },
    badge: { type: String, default: 'OFFICIAL PARTNER' },
    accentColor: { type: String, default: '#8F1D21' },
  },
  { timestamps: true }
);

export const Campaign = mongoose.model<ICampaign>('Campaign', CampaignSchema);
