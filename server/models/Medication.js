// models/Medication.js
import mongoose from 'mongoose';

const doseSchema = new mongoose.Schema({
  scheduledTime: Date,
  taken: { type: Boolean, default: false },
  takenAt: Date,
  photoUrl: String,
  verified: { type: Boolean, default: false }
});

const medicationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  startTime: String,
  dosesPerDay: Number,
  totalDays: Number,
  doses: [doseSchema],
  status: {
    type: String,
    enum: ['active', 'completed', 'expired'],
    default: 'active'
  },
  rewardClaimed: {
    type: Boolean,
    default: false
  },
  rewardClaimedAt: Date
}, { timestamps: true });

const Medication = mongoose.models.Medication || mongoose.model('Medication', medicationSchema);
export default Medication;