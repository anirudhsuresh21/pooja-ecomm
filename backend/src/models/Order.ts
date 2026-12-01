import mongoose, { Schema, Document } from 'mongoose';

export interface IOrderItem {
  productId: string;
  name: string;
  price: number;
  qty: number;
  type: 'product' | 'kit' | 'subscription' | 'pandit' | 'clothes';
  variant?: string;
  details?: Record<string, any>;
}

export interface IOrder extends Document {
  orderNumber: string;
  user?: mongoose.Types.ObjectId;
  customer: {
    name: string;
    phone: string;
    email?: string;
  };
  shippingAddress: {
    label?: string;
    fullName?: string;
    phone?: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
    landmark?: string;
  };
  deliveryPreferences?: {
    preferredDate?: string;
    preferredTimeSlot?: string;
    deliveryInstructions?: string;
    bookingNotes?: string;
  };
  items: IOrderItem[];
  pricing: {
    subtotal: number;
    discount: number;
    deliveryCharge: number;
    taxes: number;
    finalTotal: number;
  };
  status: 'Pending' | 'Confirmed' | 'Packed' | 'Dispatched' | 'Delivered' | 'Completed' | 'Cancelled';
  paymentStatus: 'Pending' | 'Paid' | 'CashOnDelivery' | 'Refunded';
  paymentMethod: string;
  courierPartner?: string;
  trackingNumber?: string;
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    customer: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      email: String,
    },
    shippingAddress: {
      label: String,
      fullName: String,
      phone: String,
      line1: { type: String, required: true },
      line2: String,
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
      landmark: String,
    },
    deliveryPreferences: {
      preferredDate: String,
      preferredTimeSlot: String,
      deliveryInstructions: String,
      bookingNotes: String,
    },
    items: [
      {
        productId: { type: String, required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        qty: { type: Number, required: true, default: 1 },
        type: {
          type: String,
          enum: ['product', 'kit', 'subscription', 'pandit', 'clothes'],
          default: 'product',
        },
        variant: String,
        details: Schema.Types.Mixed,
      },
    ],
    pricing: {
      subtotal: { type: Number, required: true },
      discount: { type: Number, default: 0 },
      deliveryCharge: { type: Number, default: 0 },
      taxes: { type: Number, default: 0 },
      finalTotal: { type: Number, required: true },
    },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Packed', 'Dispatched', 'Delivered', 'Completed', 'Cancelled'],
      default: 'Confirmed',
    },
    paymentStatus: {
      type: String,
      enum: ['Pending', 'Paid', 'CashOnDelivery', 'Refunded'],
      default: 'Paid',
    },
    paymentMethod: { type: String, default: 'Simulated Demo UPI' },
    courierPartner: { type: String },
    trackingNumber: { type: String },
    adminNotes: { type: String },
  },
  { timestamps: true }
);

export const Order = mongoose.model<IOrder>('Order', OrderSchema);
