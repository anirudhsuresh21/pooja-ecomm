import mongoose, { Schema, Document } from 'mongoose';

export interface ISubscriptionDelivery {
  date: string; // YYYY-MM-DD
  status: 'Scheduled' | 'Delivered' | 'Skipped';
  deliveredAt?: string;
  notes?: string;
}

export interface ISubscription extends Document {
  subscriptionNumber: string;
  user?: mongoose.Types.ObjectId;
  product?: mongoose.Types.ObjectId;
  customer: {
    name: string;
    phone: string;
    email?: string;
  };
  flowerName: string;
  flowerSlug: string;
  frequency: 'daily' | 'alternate' | 'weekly';
  durationMonths: number;
  dailyGrams: number;
  startDate: string;
  status: 'active' | 'paused' | 'cancelled';
  pausedDates: string[]; // List of YYYY-MM-DD dates skipped
  pricePerDelivery: number;
  totalDeliveries: number;
  completedDeliveries: number;
  shippingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  deliveries: ISubscriptionDelivery[];
  createdAt: Date;
  updatedAt: Date;
}

const SubscriptionSchema = new Schema<ISubscription>(
  {
    subscriptionNumber: { type: String, required: true, unique: true, index: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    product: { type: Schema.Types.ObjectId, ref: 'Product' },
    customer: {
      name: { type: String, required: true },
      phone: { type: String, required: true, index: true },
      email: String,
    },
    flowerName: { type: String, required: true },
    flowerSlug: { type: String, required: true },
    frequency: { type: String, enum: ['daily', 'alternate', 'weekly'], default: 'daily' },
    durationMonths: { type: Number, default: 1 },
    dailyGrams: { type: Number, default: 250 },
    startDate: { type: String, required: true },
    status: { type: String, enum: ['active', 'paused', 'cancelled'], default: 'active' },
    pausedDates: [{ type: String }],
    pricePerDelivery: { type: Number, required: true },
    totalDeliveries: { type: Number, required: true },
    completedDeliveries: { type: Number, default: 0 },
    shippingAddress: {
      line1: { type: String, required: true },
      line2: String,
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
    },
    deliveries: [
      {
        date: String,
        status: { type: String, enum: ['Scheduled', 'Delivered', 'Skipped'], default: 'Scheduled' },
        deliveredAt: String,
        notes: String,
      },
    ],
  },
  { timestamps: true }
);

export const Subscription = mongoose.model<ISubscription>('Subscription', SubscriptionSchema);
