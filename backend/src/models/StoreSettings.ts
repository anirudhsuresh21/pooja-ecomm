import mongoose, { Schema, Document } from 'mongoose';

export interface IStoreSettings extends Document {
  key: string;
  storeName: string;
  tagline: string;
  supportPhone: string;
  supportEmail: string;
  freeDeliveryThreshold: number;
  standardDeliveryCharge: number;
  lowStockThreshold: number;
  dawnCutoffHour: string;
  enableCod: boolean;
  enableDawnDelivery: boolean;
  merchantUpiId: string;
  merchantUpiName: string;
  auspiciousDates: string[];
  updatedAt: Date;
}

const StoreSettingsSchema = new Schema<IStoreSettings>(
  {
    key: { type: String, required: true, unique: true, default: 'default' },
    storeName: { type: String, default: 'Pooja Bhandar' },
    tagline: { type: String, default: 'Har Pooja Ka Aadhar, Pooja Bhandar' },
    supportPhone: { type: String, default: '+91 98765 43210' },
    supportEmail: { type: String, default: 'seva@poojabhandar.com' },
    freeDeliveryThreshold: { type: Number, default: 499 },
    standardDeliveryCharge: { type: Number, default: 49 },
    lowStockThreshold: { type: Number, default: 15 },
    dawnCutoffHour: { type: String, default: '07:00 AM' },
    enableCod: { type: Boolean, default: true },
    enableDawnDelivery: { type: Boolean, default: true },
    merchantUpiId: { type: String, default: 'poojabhandar@okaxis' },
    merchantUpiName: { type: String, default: 'Pooja Bhandar' },
    auspiciousDates: {
      type: [String],
      default: [
        '2026-12-06',
        '2026-12-11',
        '2026-12-14',
        '2026-12-18',
        '2026-12-21',
        '2026-12-25',
        '2026-12-28',
      ],
    },
  },
  { timestamps: true }
);

export const StoreSettings = mongoose.model<IStoreSettings>('StoreSettings', StoreSettingsSchema);
