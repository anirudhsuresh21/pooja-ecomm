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
  },
  { timestamps: true }
);

export const StoreSettings = mongoose.model<IStoreSettings>('StoreSettings', StoreSettingsSchema);
