import mongoose, { Schema, Document } from 'mongoose';

export interface IFlowerDayRule extends Document {
  day: 'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'daily';
  dayLabel: string;
  sortOrder: number;
  deity: string;
  flowers: string[];
  isActive: boolean;
}

const FlowerDayRuleSchema = new Schema<IFlowerDayRule>(
  {
    day: {
      type: String,
      enum: ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'daily'],
      required: true,
      index: true,
    },
    dayLabel: { type: String, required: true },
    sortOrder: { type: Number, default: 0 },
    deity: { type: String, required: true, trim: true },
    flowers: [{ type: String, lowercase: true }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

FlowerDayRuleSchema.index({ day: 1, deity: 1 }, { unique: true });

export const FlowerDayRule = mongoose.model<IFlowerDayRule>('FlowerDayRule', FlowerDayRuleSchema);
