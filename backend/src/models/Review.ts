import mongoose, { Schema, Document } from 'mongoose';

export interface IReview extends Document {
  product?: mongoose.Types.ObjectId;
  productId: string;
  user?: mongoose.Types.ObjectId;
  userPhone: string;
  userName: string;
  rating: number; // 1 - 5
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  photos: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>(
  {
    product: { type: Schema.Types.ObjectId, ref: 'Product', index: true },
    productId: { type: String, required: true, index: true },
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    userPhone: { type: String, required: true },
    userName: { type: String, required: true, trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, required: true, trim: true },
    comment: { type: String, required: true },
    verifiedPurchase: { type: Boolean, default: true },
    photos: [{ type: String }],
  },
  { timestamps: true }
);

ReviewSchema.index({ productId: 1, createdAt: -1 });

export const Review = mongoose.model<IReview>('Review', ReviewSchema);
