import mongoose from 'mongoose';

const doseSchema = new mongoose.Schema({
  doseNumber: Number,
  dayNumber: Number,
  scheduledTime: Date,
  taken: { type: Boolean, default: false },
  takenAt: Date,
  photoUrl: String,
  verified: { type: Boolean, default: false },
  missed: { type: Boolean, default: false },
});

const medicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: Date,
    dosesPerDay: {
      type: Number,
      default: 2,
    },
    totalDays: {
      type: Number,
      default: 3,
    },
    doses: [doseSchema],
    status: {
      type: String,
      enum: ['active', 'completed', 'expired', 'abandoned'],
      default: 'active',
    },
    completionPercentage: {
      type: Number,
      default: 0,
    },
    rewardClaimed: {
      type: Boolean,
      default: false,
    },
    rewardClaimedAt: Date,
  },
  { timestamps: true }
);

// Pre-save hook to calculate completion
medicationSchema.pre('save', function () {
  if (!this.doses || this.doses.length === 0) return;

  const takenCount = this.doses.filter((d) => d.taken).length;
  this.completionPercentage = Math.round((takenCount / this.doses.length) * 100);

  if (this.completionPercentage === 100) {
    this.status = 'completed';
  }
});

const Medication = mongoose.models.Medication || mongoose.model('Medication', medicationSchema);
export default Medication;
