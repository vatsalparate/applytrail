import mongoose from 'mongoose';

export const STATUSES = ['wishlist', 'applied', 'interview', 'offer', 'rejected'];

const applicationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    company: { type: String, required: true, trim: true, maxlength: 80 },
    role: { type: String, required: true, trim: true, maxlength: 80 },
    status: { type: String, enum: STATUSES, default: 'wishlist' },
    location: { type: String, trim: true, maxlength: 80, default: '' },
    jobUrl: { type: String, trim: true, maxlength: 500, default: '' },
    appliedDate: { type: Date, default: null },
    followUpDate: { type: Date, default: null },
    notes: { type: String, trim: true, maxlength: 2000, default: '' },
  },
  { timestamps: true }
);

// The dashboard always queries "this user's applications, grouped or filtered by status".
applicationSchema.index({ user: 1, status: 1, updatedAt: -1 });

applicationSchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.__v;
    return ret;
  },
});

export const Application = mongoose.model('Application', applicationSchema);
