import mongoose, { Schema, Document } from 'mongoose';

export interface IAuditLog extends Document {
  actor: string;
  action: string;
  entityType: 'order' | 'product' | 'subscription' | 'campaign' | 'pandit' | 'settings' | 'payment' | 'category';
  entityId: string;
  details: string;
  metadata?: Record<string, any>;
  createdAt: Date;
}

const AuditLogSchema = new Schema<IAuditLog>(
  {
    actor: { type: String, required: true, default: 'Admin' },
    action: { type: String, required: true },
    entityType: {
      type: String,
      enum: ['order', 'product', 'subscription', 'campaign', 'pandit', 'settings', 'payment', 'category'],
      required: true,
    },
    entityId: { type: String, required: true },
    details: { type: String, required: true },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

AuditLogSchema.index({ createdAt: -1 });
AuditLogSchema.index({ entityType: 1, createdAt: -1 });

export const AuditLog = mongoose.model<IAuditLog>('AuditLog', AuditLogSchema);
