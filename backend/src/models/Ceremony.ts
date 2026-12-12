import mongoose, { Schema, Document } from 'mongoose';

export interface ICeremony extends Document {
  id: string;
  name: string;
  nameHi: string;
  category: 'festival' | 'griha-pravesh' | 'havan' | 'sanskar' | 'dosh-nivaran' | 'daily';
  categoryLabel: string;
  duration: string;
  priceWithoutSamagri: number;
  priceWithSamagri: number;
  description: string;
  image: string;
  samagriList: string[];
  deities: string[];
  isActive: boolean;
}

const CeremonySchema = new Schema<ICeremony>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    nameHi: { type: String, default: '' },
    category: {
      type: String,
      enum: ['festival', 'griha-pravesh', 'havan', 'sanskar', 'dosh-nivaran', 'daily'],
      default: 'festival',
    },
    categoryLabel: { type: String, default: 'Festival & Vrat' },
    duration: { type: String, default: '2 – 3 Hours' },
    priceWithoutSamagri: { type: Number, required: true },
    priceWithSamagri: { type: Number, required: true },
    description: { type: String, default: '' },
    image: { type: String, default: '/assets/products/satyanarayan-pooja-kit.jpg' },
    samagriList: [{ type: String }],
    deities: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Ceremony = mongoose.model<ICeremony>('Ceremony', CeremonySchema);
