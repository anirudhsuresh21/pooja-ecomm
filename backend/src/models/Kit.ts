import mongoose, { Schema, Document } from 'mongoose';

export interface IKitComponent {
  product?: mongoose.Types.ObjectId;
  productId: string;
  productName: string;
  price: number;
  defaultQty: number;
  minQty: number;
  maxQty: number;
  isMandatory: boolean;
  isOptional: boolean;
}

export interface IKit extends Document {
  name: string;
  nameHi?: string;
  slug: string;
  occasion: string;
  category: string;
  duration: string;
  deities: string[];
  activeMonths: number[];
  description: string;
  image: string;
  discountPercent: number;
  allowAllProductsAsOptional: boolean;
  components: IKitComponent[];
  isActive: boolean;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const KitComponentSchema = new Schema<IKitComponent>(
  {
    product: { type: Schema.Types.ObjectId, ref: 'Product' },
    productId: { type: String, required: true },
    productName: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    defaultQty: { type: Number, default: 1, min: 1 },
    minQty: { type: Number, default: 1, min: 0 },
    maxQty: { type: Number, default: 5, min: 1 },
    isMandatory: { type: Boolean, default: true },
    isOptional: { type: Boolean, default: false },
  },
  { _id: false }
);

const KitSchema = new Schema<IKit>(
  {
    name: { type: String, required: true, trim: true },
    nameHi: { type: String, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    occasion: { type: String, required: true, trim: true },
    category: { type: String, default: 'Daily & Vrat', trim: true },
    duration: { type: String, default: '60 – 90 mins', trim: true },
    deities: [{ type: String }],
    activeMonths: [{ type: Number, min: 1, max: 12 }],
    description: { type: String, default: '' },
    image: { type: String, default: '/assets/products/satyanarayan-pooja-kit.jpg' },
    discountPercent: { type: Number, default: 10, min: 0, max: 80 },
    allowAllProductsAsOptional: { type: Boolean, default: true },
    components: [KitComponentSchema],
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

KitSchema.index({ occasion: 1, isActive: 1 });

export const Kit = mongoose.model<IKit>('Kit', KitSchema);
