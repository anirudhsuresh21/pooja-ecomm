import mongoose, { Schema, Document } from 'mongoose';

export interface IPanditVideo {
  title: string;
  url: string;
  duration: string;
  thumbnail: string;
}

export interface IPanditReview {
  author: string;
  rating: number;
  date: string;
  text: string;
  ritual: string;
}

export interface IPandit extends Document {
  id: string; // custom slug/id like 'pandit-1'
  name: string;
  title: string;
  image: string;
  experience: string;
  yearsOfExperience: number;
  location: string;
  rating: number;
  reviewCount: number;
  languages: string[];
  specialties: string[];
  priceWithoutSamagri: number;
  priceWithSamagri: number;
  verified: boolean;
  bio: string;
  videos: IPanditVideo[];
  photos: string[];
  reviews: IPanditReview[];
  isActive: boolean;
}

const PanditSchema = new Schema<IPandit>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    title: { type: String, default: 'Vedic Acharya' },
    image: { type: String, required: true },
    experience: { type: String, required: true },
    yearsOfExperience: { type: Number, default: 15 },
    location: { type: String, required: true },
    rating: { type: Number, default: 4.9 },
    reviewCount: { type: Number, default: 50 },
    languages: [{ type: String }],
    specialties: [{ type: String }],
    priceWithoutSamagri: { type: Number, required: true, default: 2100 },
    priceWithSamagri: { type: Number, required: true, default: 3500 },
    verified: { type: Boolean, default: true },
    bio: { type: String, default: '' },
    videos: [
      {
        title: String,
        url: String,
        duration: String,
        thumbnail: String,
      },
    ],
    photos: [{ type: String }],
    reviews: [
      {
        author: String,
        rating: Number,
        date: String,
        text: String,
        ritual: String,
      },
    ],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Pandit = mongoose.model<IPandit>('Pandit', PanditSchema);
